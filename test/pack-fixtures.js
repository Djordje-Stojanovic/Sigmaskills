import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { deflateSync } from 'node:zlib';
import { runCli } from '../src/cli.js';

/** A sandbox: a project folder, a fake home, a folder of local git "remotes", and an env that points at them. */
export function createSandbox() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'sigma-packs-'));
  const project = path.join(root, 'project');
  const home = path.join(root, 'home');
  const remotes = path.join(root, 'remotes');
  for (const dir of [project, home, remotes]) fs.mkdirSync(dir, { recursive: true });
  const env = {
    ...process.env,
    HOME: home,
    USERPROFILE: home,
    SIGMA_GIT_BASE: `${remotes.replace(/\\/g, '/')}/`,
    CI: '',
  };
  delete env.NO_COLOR;
  delete env.SIGMA_STATE_DIR;
  delete env.CLAUDE_CONFIG_DIR;
  return {
    root, project, home, remotes, env,
    cleanup: () => fs.rmSync(root, { recursive: true, force: true }),
  };
}

/** What `git init` and `git config` leave, without starting git: the suite makes over 50 of these repos. */
function initRepo(dir) {
  for (const sub of ['objects', 'refs']) fs.mkdirSync(path.join(dir, '.git', sub), { recursive: true });
  fs.writeFileSync(path.join(dir, '.git', 'HEAD'), 'ref: refs/heads/main\n');
  fs.writeFileSync(path.join(dir, '.git', 'config'), '[core]\n\trepositoryformatversion = 0\n\tbare = false\n[uploadpack]\n\tallowAnySHA1InWant = true\n');
}

const GIT = ['-c', 'user.email=test@example.com', '-c', 'user.name=Test', '-c', 'commit.gpgsign=false'];

export function git(cwd, ...args) {
  return execFileSync('git', [...GIT, ...args], { cwd, stdio: ['ignore', 'pipe', 'pipe'], encoding: 'utf8' }).trim();
}

/**
 * Create a local git repo at <remotes>/<owner>/<name> with skills under `skillsPath`.
 * `skills` maps skill id to the body text of its SKILL.md.
 */
export function createRemote(remotes, repo, skills, skillsPath = 'skills') {
  const dir = path.join(remotes, ...repo.split('/'));
  fs.mkdirSync(dir, { recursive: true });
  initRepo(dir);
  writeSkills(dir, skills, skillsPath);
  commitAll(dir, 'init');
  return dir;
}

export function writeSkills(dir, skills, skillsPath = 'skills') {
  for (const [id, body] of Object.entries(skills)) {
    const skillDir = path.join(dir, skillsPath, id);
    fs.mkdirSync(path.join(skillDir, 'references'), { recursive: true });
    fs.writeFileSync(path.join(skillDir, 'SKILL.md'), `---\nname: ${id}\ndescription: ${body}\n---\n\n# ${id}\n`);
    fs.writeFileSync(path.join(skillDir, 'references', 'note.md'), `note for ${id}\n`);
  }
}

/** Write one git object and return its SHA. */
function writeObject(dir, type, body) {
  const data = Buffer.concat([Buffer.from(`${type} ${body.length}\0`), body]);
  const sha = createHash('sha1').update(data).digest('hex');
  const file = path.join(dir, '.git', 'objects', sha.slice(0, 2), sha.slice(2));
  if (!fs.existsSync(file)) {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, deflateSync(data));
  }
  return sha;
}

function writeTree(dir, folder) {
  const entries = fs.readdirSync(folder, { withFileTypes: true }).filter((entry) => entry.name !== '.git').map((entry) => {
    const full = path.join(folder, entry.name);
    return entry.isDirectory()
      ? { mode: '40000', name: entry.name, order: `${entry.name}/`, sha: writeTree(dir, full) }
      : { mode: '100644', name: entry.name, order: entry.name, sha: writeObject(dir, 'blob', fs.readFileSync(full)) };
  }).sort((a, b) => Buffer.compare(Buffer.from(a.order), Buffer.from(b.order)));
  return writeObject(dir, 'tree', Buffer.concat(entries.flatMap(({ mode, name, sha }) => [Buffer.from(`${mode} ${name}\0`), Buffer.from(sha, 'hex')])));
}

let clock = 1700000000;

/** `git add -A` and `git commit` without starting git, which costs up to a second per call on a busy Windows PC. */
export function commitAll(dir, message = 'change') {
  const who = `Test <test@example.com> ${clock++} +0000`;
  const head = path.join(dir, '.git', 'refs', 'heads', 'main');
  const parent = fs.existsSync(head) ? `parent ${headSha(dir)}\n` : '';
  const commit = `tree ${writeTree(dir, dir)}\n${parent}author ${who}\ncommitter ${who}\n\n${message}\n`;
  const sha = writeObject(dir, 'commit', Buffer.from(commit));
  fs.mkdirSync(path.dirname(head), { recursive: true });
  fs.writeFileSync(head, `${sha}\n`);
}

/** Write files (relative path to text) into a remote and commit them. Returns the new commit SHA. */
export function commitFiles(dir, files, message = 'files') {
  for (const [rel, text] of Object.entries(files)) {
    const target = path.join(dir, ...rel.split('/'));
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, text);
  }
  commitAll(dir, message);
  return headSha(dir);
}

export function headSha(dir) {
  return fs.readFileSync(path.join(dir, '.git', 'refs', 'heads', 'main'), 'utf8').trim();
}

/** An empty remote at <remotes>/<owner>/<name> that accepts a fetch of any commit. */
export function createEmptyRemote(remotes, repo) {
  const dir = path.join(remotes, ...repo.split('/'));
  fs.mkdirSync(dir, { recursive: true });
  initRepo(dir);
  return dir;
}

/** Tag the current commit of a remote made by createRemote(). */
export function tagRemote(dir, name) {
  const tags = path.join(dir, '.git', 'refs', 'tags');
  fs.mkdirSync(tags, { recursive: true });
  fs.writeFileSync(path.join(tags, name), `${headSha(dir)}\n`);
}

/** Remove a skill folder from a remote and commit, like an upstream that moved a skill. */
export function removeSkillFromRemote(dir, id, skillsPath = 'skills') {
  fs.rmSync(path.join(dir, skillsPath, id), { recursive: true, force: true });
  commitAll(dir, `remove ${id}`);
}

/** Write the owner's config with a git pack called `acme` and a folder pack called `local`. */
export function writeUserConfig(home, config) {
  const dir = path.join(home, '.sigmaskills');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'packs.json'), JSON.stringify(config, null, 2));
}

export const ACME_PACK = {
  id: 'acme',
  title: 'Acme',
  blurb: 'Test pack.',
  aliases: ['ac'],
  sources: [{ type: 'git', repo: 'acme/skills', path: 'skills', skills: [{ id: 'alpha', description: 'Alpha skill.' }, { id: 'beta', description: 'Beta skill.' }] }],
};

export function createMockIo(env) {
  let stdout = '';
  let stderr = '';
  return {
    env,
    stdout: { write: (text) => { stdout += text; } },
    stderr: { write: (text) => { stderr += text; } },
    getStdout: () => stdout,
    getStderr: () => stderr,
  };
}

/** Run the CLI in the sandbox's project, without colour. */
export function runner(box) {
  return async (args) => {
    const io = createMockIo(box.env);
    const code = await runCli([...args, '--project', box.project, '--no-color'], io);
    return { code, out: io.getStdout(), err: io.getStderr() };
  };
}

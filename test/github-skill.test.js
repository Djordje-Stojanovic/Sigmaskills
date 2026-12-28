import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { PassThrough } from 'node:stream';
import {
  assertSafeRelativePath,
  fetchGitHubSkill,
  isSkillUrl,
  parseGitHubSkillUrl,
  parseRemoteSkillMetadata,
  sanitizeSkillName,
} from '../src/github-skill.js';
import { parseCliArgs, runCli } from '../src/cli.js';
import { installPackSkills, packStatus } from '../src/pack-install.js';
import { createSourceFetcher } from '../src/pack-source.js';

const PACKAGE_ROOT = path.resolve(import.meta.dirname, '..');

function makeTempDir(prefix = 'sigmaskills-gh-test-') {
  return fs.mkdtempSync(path.join(os.tmpdir(), prefix));
}

function makeResponse(status, body, headers = {}) {
  const map = new Map(Object.entries(headers).map(([k, v]) => [k.toLowerCase(), v]));
  const buf = Buffer.isBuffer(body)
    ? body
    : typeof body === 'string'
      ? Buffer.from(body, 'utf8')
      : Buffer.from(JSON.stringify(body), 'utf8');
  return {
    ok: status >= 200 && status < 300,
    status,
    headers: { get: (name) => map.get(String(name).toLowerCase()) ?? null },
    async json() { return JSON.parse(buf.toString('utf8')); },
    async arrayBuffer() { return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength); },
    body: new ReadableStream({ start(c) { c.enqueue(new Uint8Array(buf)); c.close(); } }),
  };
}

function createMockFetch(routes) {
  const calls = [];
  const fetchImpl = async (url, init = {}) => {
    const key = String(url);
    calls.push({ url: key, headers: init.headers || {}, redirect: init.redirect });
    const handler = routes[key];
    if (!handler) return makeResponse(404, { message: 'Not Found' });
    return typeof handler === 'function' ? handler(key, init) : handler;
  };
  fetchImpl.calls = calls;
  return fetchImpl;
}

function makeTtyIo(keys, env) {
  const stdin = new PassThrough();
  stdin.isTTY = true;
  stdin.setRawMode = () => {};
  const stdoutChunks = [];
  const stderrChunks = [];
  const stdout = { isTTY: true, columns: 100, rows: 36, write: (s) => { stdoutChunks.push(String(s)); return true; } };
  const stderr = { isTTY: true, write: (s) => { stderrChunks.push(String(s)); return true; } };
  setTimeout(async () => {
    for (const chunk of keys) {
      stdin.write(chunk);
      await new Promise((r) => setTimeout(r, 15));
    }
    stdin.end();
  }, 20);
  return {
    io: { stdin, stdout, stderr, env },
    stdout: () => stdoutChunks.join(''),
    stderr: () => stderrChunks.join(''),
  };
}

function makeCliIo(env, fetchImpl) {
  let out = '';
  let err = '';
  return {
    io: {
      stdout: { write: (s) => { out += String(s); return true; } },
      stderr: { write: (s) => { err += String(s); return true; } },
      env,
      fetch: fetchImpl,
    },
    stdout: () => out,
    stderr: () => err,
  };
}

function standardReframeRoutes(skillMd = '---\nname: reframe\ndescription: Reframe a problem.\n---\n# Reframe\n\nBody.\n') {
  return {
    'https://api.github.com/repos/cursor/plugins/contents/pstack/skills/reframe?ref=main': () => makeResponse(200, [
      { name: 'SKILL.md', type: 'file' },
      { name: 'references', type: 'dir' },
      { name: '.DS_Store', type: 'file' },
    ]),
    'https://api.github.com/repos/cursor/plugins/contents/pstack/skills/reframe/references?ref=main': () => makeResponse(200, [
      { name: 'guide.md', type: 'file' },
    ]),
    'https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/reframe/SKILL.md': () => makeResponse(200, skillMd),
    'https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/reframe/references/guide.md': () => makeResponse(200, '# Guide\n'),
  };
}

test('parseGitHubSkillUrl: parses blob, tree, raw, refs/heads, encoded slash ref, and strips query/hash', () => {
  assert.equal(isSkillUrl('https://github.com/cursor/plugins/blob/main/pstack/skills/reframe/SKILL.md'), true);
  assert.equal(isSkillUrl('sigmawrite'), false);

  const blob = parseGitHubSkillUrl('https://github.com/cursor/plugins/blob/main/pstack/skills/reframe/SKILL.md?plain=1#L1');
  assert.deepEqual(
    { kind: blob.kind, owner: blob.owner, repo: blob.repo, ref: blob.ref, skillPath: blob.skillPath, folderName: blob.folderName },
    { kind: 'blob', owner: 'cursor', repo: 'plugins', ref: 'main', skillPath: 'pstack/skills/reframe', folderName: 'reframe' },
  );
  assert.equal(blob.url, 'https://github.com/cursor/plugins/blob/main/pstack/skills/reframe/SKILL.md');

  const tree = parseGitHubSkillUrl('https://www.github.com/cursor/plugins/tree/main/pstack/skills/reframe/');
  assert.equal(tree.kind, 'tree');
  assert.equal(tree.skillPath, 'pstack/skills/reframe');

  const raw = parseGitHubSkillUrl('https://raw.githubusercontent.com/cursor/plugins/refs/heads/main/pstack/skills/reframe/SKILL.md');
  assert.equal(raw.kind, 'raw');
  assert.equal(raw.ref, 'refs/heads/main');
  assert.equal(raw.skillPath, 'pstack/skills/reframe');

  const encoded = parseGitHubSkillUrl('https://github.com/acme/repo/blob/feat%2Fnew/skills/demo/SKILL.md');
  assert.equal(encoded.ref, 'feat/new');
  assert.equal(encoded.skillPath, 'skills/demo');
});

test('parseGitHubSkillUrl: rejects non-https, credentials, untrusted hosts, non-SKILL.md, and traversal', () => {
  const bad = [
    '',
    'http://github.com/a/b/blob/main/x/SKILL.md',
    'https://user:pass@github.com/a/b/blob/main/x/SKILL.md',
    'https://evil.example/a/b/blob/main/x/SKILL.md',
    'https://github.com/a/b/blob/main/x/README.md',
    'https://raw.githubusercontent.com/a/b/main/x/README.md',
    'https://github.com/a/b/blob/main/skills/../../etc/SKILL.md',
    'https://github.com/a/b/blob/main/skills/%2e%2e/etc/SKILL.md',
    'https://github.com/a/b/blob/main/skills/%5cevil/SKILL.md',
  ];
  for (const url of bad) assert.throws(() => parseGitHubSkillUrl(url), `expected rejection for ${url}`);
});

test('metadata parsing, skill name sanitization, and strict relative path guard', () => {
  const meta = parseRemoteSkillMetadata('---\nname: My Skill # inline\ndescription: >\n  Line one.\n  Line two.\n---\n# Heading\n');
  assert.equal(meta.name, 'My Skill');
  assert.equal(meta.description, 'Line one. Line two.');
  assert.equal(meta.heading, 'Heading');
  assert.equal(meta.hasFrontmatter, true);

  assert.equal(parseRemoteSkillMetadata('---\nname: null\ndescription: true\n---\n# Title\n\nFallback.\n').name, '');
  assert.equal(sanitizeSkillName('My Skill', 'fallback'), 'my-skill');
  assert.equal(sanitizeSkillName('', 'reframe'), 'reframe');

  for (const bad of ['../evil', 'a/b', 'a\\b', '.hidden', 'con', 'nul.txt', 'C:evil', 'bad.', 'bad\x00']) {
    assert.throws(() => sanitizeSkillName(bad, ''), `expected unsafe name: ${bad}`);
  }
  assert.equal(assertSafeRelativePath('references/guide.md'), 'references/guide.md');
  for (const bad of ['', '../x', 'a/../b', '/abs', 'a\\b', 'C:file', 'a/%2e%2e/b', 'dir/con.md', 'dir/file.', 'a:stream']) {
    assert.throws(() => assertSafeRelativePath(bad), `expected unsafe path: ${bad}`);
  }
});

test('fetchGitHubSkill: downloads SKILL.md + siblings, resolves slash branch, blocks untrusted redirects, scopes token, and cleans up', async () => {
  const routes = {
    'https://api.github.com/repos/acme/repo/contents/branch/skills/demo?ref=feat': makeResponse(404, { message: 'Not Found' }),
    'https://api.github.com/repos/acme/repo/contents/skills/demo?ref=feat%2Fbranch': makeResponse(200, [
      { name: 'SKILL.md', type: 'file' },
      { name: 'references', type: 'dir' },
    ]),
    'https://api.github.com/repos/acme/repo/contents/skills/demo/references?ref=feat%2Fbranch': makeResponse(200, [
      { name: 'notes.md', type: 'file' },
    ]),
    'https://raw.githubusercontent.com/acme/repo/feat/branch/skills/demo/SKILL.md': makeResponse(200, '---\nname: demo\ndescription: Demo.\n---\n# Demo\n'),
    'https://raw.githubusercontent.com/acme/repo/feat/branch/skills/demo/references/notes.md': makeResponse(404, 'Not Found'),
    'https://api.github.com/repos/acme/repo/contents/skills/demo/references/notes.md?ref=feat%2Fbranch': makeResponse(200, 'private note'),
  };
  const mockFetch = createMockFetch(routes);
  const fetched = await fetchGitHubSkill('https://github.com/acme/repo/blob/feat/branch/skills/demo/SKILL.md', {
    env: { GITHUB_TOKEN: 'secret-tok' },
    fetch: mockFetch,
  });
  try {
    assert.equal(fetched.id, 'demo');
    assert.equal(fetched.revision, 'feat/branch');
    assert.deepEqual(fetched.files, ['SKILL.md', 'references/notes.md']);
    assert.equal(fs.readFileSync(path.join(fetched.skillDir, 'references', 'notes.md'), 'utf8'), 'private note');
    const rawCalls = mockFetch.calls.filter((c) => c.url.startsWith('https://raw.githubusercontent.com/'));
    assert.ok(rawCalls.length >= 1 && rawCalls.every((c) => !c.headers.Authorization), 'token must never be sent to raw');
    const apiCalls = mockFetch.calls.filter((c) => c.url.startsWith('https://api.github.com/'));
    assert.ok(apiCalls.every((c) => c.headers.Authorization === 'Bearer secret-tok'), 'token sent to api.github.com');
  } finally {
    fetched.cleanup();
  }
  assert.equal(fs.existsSync(fetched.tempDir), false);

  // Untrusted redirect blocked
  const redirectFetch = createMockFetch({
    'https://api.github.com/repos/cursor/plugins/contents/pstack/skills/reframe?ref=main': makeResponse(302, '', { location: 'https://evil.example/steal' }),
  });
  await assert.rejects(
    () => fetchGitHubSkill('https://github.com/cursor/plugins/blob/main/pstack/skills/reframe/SKILL.md', { env: {}, fetch: redirectFetch }),
    /untrusted origin/,
  );
});

test('fetchGitHubSkill: rate-limit raw fallback, nested failure, symlinks, collisions, binary SKILL.md, and 20 MiB streaming cap', async () => {
  // Top-level 403 -> raw fallback with notice
  const fallbackFetch = createMockFetch({
    'https://api.github.com/repos/cursor/plugins/contents/pstack/skills/reframe?ref=main': makeResponse(403, { message: 'rate limit' }),
    'https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/reframe/SKILL.md': makeResponse(200, '---\nname: reframe\ndescription: Raw ok.\n---\n# Reframe\n'),
  });
  const fb = await fetchGitHubSkill('https://github.com/cursor/plugins/blob/main/pstack/skills/reframe/SKILL.md', { env: {}, fetch: fallbackFetch });
  try {
    assert.equal(fb.partial, true);
    assert.match(fb.fallbackNotice, /rate-limited/i);
  } finally {
    fb.cleanup();
  }

  // Raw symlink target (no frontmatter) rejected
  const rawSymlinkFetch = createMockFetch({
    'https://api.github.com/repos/cursor/plugins/contents/pstack/skills/reframe?ref=main': makeResponse(429, {}),
    'https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/reframe/SKILL.md': makeResponse(200, '../other/SKILL.md'),
  });
  await assert.rejects(
    () => fetchGitHubSkill('https://github.com/cursor/plugins/blob/main/pstack/skills/reframe/SKILL.md', { env: {}, fetch: rawSymlinkFetch }),
    /frontmatter/,
  );

  // Symlink in API listing rejected
  const symlinkFetch = createMockFetch({
    'https://api.github.com/repos/cursor/plugins/contents/pstack/skills/reframe?ref=main': makeResponse(200, [
      { name: 'SKILL.md', type: 'file' },
      { name: 'leak.md', type: 'symlink' },
    ]),
  });
  await assert.rejects(
    () => fetchGitHubSkill('https://github.com/cursor/plugins/blob/main/pstack/skills/reframe/SKILL.md', { env: {}, fetch: symlinkFetch }),
    /symlink/,
  );

  // Case-insensitive collision rejected
  const collisionFetch = createMockFetch({
    'https://api.github.com/repos/cursor/plugins/contents/pstack/skills/reframe?ref=main': makeResponse(200, [
      { name: 'SKILL.md', type: 'file' },
      { name: 'Notes.md', type: 'file' },
      { name: 'notes.md', type: 'file' },
    ]),
    'https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/reframe/SKILL.md': makeResponse(200, '# X\n'),
    'https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/reframe/Notes.md': makeResponse(200, 'a'),
  });
  await assert.rejects(
    () => fetchGitHubSkill('https://github.com/cursor/plugins/blob/main/pstack/skills/reframe/SKILL.md', { env: {}, fetch: collisionFetch }),
    /colliding/,
  );

  // Binary SKILL.md rejected
  const binFetch = createMockFetch({
    'https://api.github.com/repos/cursor/plugins/contents/pstack/skills/reframe?ref=main': makeResponse(200, [{ name: 'SKILL.md', type: 'file' }]),
    'https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/reframe/SKILL.md': makeResponse(200, Buffer.from([0x23, 0x00, 0x41])),
  });
  await assert.rejects(
    () => fetchGitHubSkill('https://github.com/cursor/plugins/blob/main/pstack/skills/reframe/SKILL.md', { env: {}, fetch: binFetch }),
    /NUL/,
  );

  // Streaming size cap cancels stream immediately
  let cancelled = false;
  const bigStream = new ReadableStream({
    pull(controller) { controller.enqueue(new Uint8Array(5 * 1024 * 1024)); },
    cancel() { cancelled = true; },
  });
  const bigFetch = createMockFetch({
    'https://api.github.com/repos/cursor/plugins/contents/pstack/skills/reframe?ref=main': makeResponse(200, [{ name: 'SKILL.md', type: 'file' }]),
    'https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/reframe/SKILL.md': {
      ok: true, status: 200, headers: { get: () => null }, body: bigStream,
    },
  });
  await assert.rejects(
    () => fetchGitHubSkill('https://github.com/cursor/plugins/blob/main/pstack/skills/reframe/SKILL.md', { env: {}, fetch: bigFetch }),
    /size limit/,
  );
  assert.equal(cancelled, true);
});

test('wizard & classic single-skill menu modes: show ONLY fetched skill, default project scope, block home dir until s, sanitize ANSI, never mutate manifest.json', async () => {
  const manifestBefore = fs.readFileSync(path.join(PACKAGE_ROOT, 'manifest.json'), 'utf8');
  const tmp = makeTempDir();
  const home = path.join(tmp, 'home');
  const project = path.join(tmp, 'proj');
  fs.mkdirSync(home, { recursive: true });
  fs.mkdirSync(project, { recursive: true });
  const env = { HOME: home, USERPROFILE: home, TERM: 'xterm-256color' };
  const url = 'https://github.com/cursor/plugins/blob/main/pstack/skills/reframe/SKILL.md';
  const mockFetch = createMockFetch(standardReframeRoutes('---\nname: reframe\ndescription: "Safe \x1b[31mred\x1b[0m text"\n---\n# Reframe\n'));

  try {
    // Wizard mode: Enter (what) -> Enter (where) -> Enter (review/install)
    const tty = makeTtyIo(['\r', '\r', '\r'], env);
    const code = await runCli([url, '--project', project], { ...tty.io, fetch: mockFetch });
    assert.equal(code, 0, tty.stderr());
    const out = tty.stdout();
    assert.match(out, /Install skill from GitHub/);
    assert.match(out, /reframe/);
    assert.doesNotMatch(out, /sigmareview/);
    assert.doesNotMatch(out, /\x1b\[31mred/);
    assert.equal(fs.existsSync(path.join(project, '.agents', 'skills', 'reframe', 'SKILL.md')), true);
    assert.equal(fs.existsSync(path.join(project, '.agents', 'skills', 'reframe', 'references', 'guide.md')), true);
    assert.equal(fs.existsSync(path.join(home, '.agents', 'skills', 'reframe', 'SKILL.md')), false);

    // Wizard mode in home dir: blocks project install until user presses 'b' then 's' to opt into Global, then 'y'
    const ttyGlobal = makeTtyIo(['\r', '\r', '\r', 'b', 'b', 's', '\r', '\r', 'y'], env);
    const gCode = await runCli([url, '--project', home], { ...ttyGlobal.io, fetch: mockFetch });
    assert.equal(gCode, 0, ttyGlobal.stderr());
    assert.match(ttyGlobal.stdout(), /resolves to your global/);
    assert.equal(fs.existsSync(path.join(home, '.agents', 'skills', 'reframe', 'SKILL.md')), true);

    // Classic fallback mode: pre-selected skill + Enter -> Enter -> y
    const proj2 = path.join(tmp, 'proj2');
    fs.mkdirSync(proj2, { recursive: true });
    const ttyClassic = makeTtyIo(['\r', '\r', 'y'], env);
    const cCode = await runCli([url, '--project', proj2, '--classic', '--copy'], { ...ttyClassic.io, fetch: mockFetch });
    assert.equal(cCode, 0, ttyClassic.stderr());
    assert.match(ttyClassic.stdout(), /\[x\] Reframe \(reframe\)/);
    assert.equal(fs.existsSync(path.join(proj2, '.agents', 'skills', 'reframe', 'SKILL.md')), true);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
  assert.equal(fs.readFileSync(path.join(PACKAGE_ROOT, 'manifest.json'), 'utf8'), manifestBefore);
});

test('CLI non-interactive flags, scope guards, source conflict protection, update, and uninstall', async () => {
  const parsed = parseCliArgs(['https://github.com/cursor/plugins/tree/main/pstack/skills/reframe', '--yes', '--agent', 'claude']);
  assert.deepEqual(parsed.skillUrls, ['https://github.com/cursor/plugins/tree/main/pstack/skills/reframe']);

  const tmp = makeTempDir();
  const home = path.join(tmp, 'home');
  const project = path.join(tmp, 'proj');
  fs.mkdirSync(home, { recursive: true });
  fs.mkdirSync(project, { recursive: true });
  const env = { ...process.env, HOME: home, USERPROFILE: home };
  const url = 'https://github.com/cursor/plugins/tree/main/pstack/skills/reframe';
  let skillMd = '---\nname: reframe\ndescription: v1\n---\n# Reframe\n\nv1\n';
  const mockFetch = createMockFetch({
    ...standardReframeRoutes(),
    'https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/reframe/SKILL.md': () => makeResponse(200, skillMd),
  });

  try {
    // Rejects project install in home dir without --global
    const homeRun = makeCliIo(env, mockFetch);
    assert.equal(await runCli([url, '--project', home, '--yes'], homeRun.io), 1);
    assert.match(homeRun.stderr(), /refusing Project Installation in your home directory/);

    // Rejects --global without --yes
    const noYes = makeCliIo(env, mockFetch);
    assert.equal(await runCli([url, '--global', '--agent', 'claude'], noYes.io), 1);
    assert.match(noYes.stderr(), /requires both --global and --yes/);

    // Installs into project with --yes --agent claude --copy --json
    const inst = makeCliIo(env, mockFetch);
    assert.equal(await runCli([url, '--project', project, '--yes', '--agent', 'claude', '--copy', '--json'], inst.io), 0, inst.stderr());
    const payload = JSON.parse(inst.stdout());
    assert.equal(payload.scope, 'project');
    assert.equal(payload.entries[0].status, 'installed');
    assert.equal(fs.existsSync(path.join(project, '.agents', 'skills', 'reframe', 'SKILL.md')), true);
    assert.equal(fs.existsSync(path.join(project, '.claude', 'skills', 'reframe', 'SKILL.md')), true);

    // Source conflict: different pack with same id refused without --force, allowed with --force
    const otherSource = path.join(tmp, 'other-src');
    fs.mkdirSync(path.join(otherSource, 'reframe'), { recursive: true });
    fs.writeFileSync(path.join(otherSource, 'reframe', 'SKILL.md'), '# Other\n');
    const fetcher = createSourceFetcher({ env });
    try {
      const otherSkill = { id: 'reframe', pack: 'other-pack', kind: 'external', source: { type: 'dir', path: otherSource } };
      const conflict = installPackSkills({ scope: 'project', projectRoot: project, homeDir: home, skills: [otherSkill], fetcher });
      assert.equal(conflict.results[0].status, 'conflict');
    } finally {
      fetcher.close();
    }

    // Update --check detects upstream change, update --yes applies it
    skillMd = '---\nname: reframe\ndescription: v2\n---\n# Reframe\n\nv2\n';
    const check = makeCliIo(env, mockFetch);
    assert.equal(await runCli(['update', '--project', project, '--check'], check.io), 1);
    assert.match(check.stdout(), /reframe.*out of date/);

    const upd = makeCliIo(env, mockFetch);
    assert.equal(await runCli(['update', '--project', project, '--yes'], upd.io), 0, upd.stderr());
    assert.match(fs.readFileSync(path.join(project, '.agents', 'skills', 'reframe', 'SKILL.md'), 'utf8'), /v2/);

    assert.equal(fs.existsSync(path.join(home, '.sigmaskills', 'cache')), false, 'a skill from a URL never downloads the pack that has a skill of that name');

    // Uninstall removes it cleanly
    const uninst = makeCliIo(env, mockFetch);
    assert.equal(await runCli(['uninstall', '--skill', 'reframe', '--project', project, '--yes'], uninst.io), 0, uninst.stderr());
    assert.equal(fs.existsSync(path.join(project, '.agents', 'skills', 'reframe')), false);
    assert.equal(packStatus({ scope: 'project', projectRoot: project, homeDir: home }).length, 0);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

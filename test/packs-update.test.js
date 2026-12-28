import assert from 'node:assert/strict';
import { execFile, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it as test } from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { stageSkills } from '../src/pack-source.js';
import { commitAll, createRemote, createSandbox, headSha, writeSkills } from './pack-fixtures.js';

const script = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'scripts', 'packs-update.js');

function pack(id, repo, ref, ids, extra = {}) {
  return {
    id, title: id, blurb: 'Test.', aliases: [],
    sources: [{ type: 'git', repo, path: 'skills', ...(ref ? { ref } : {}), skills: ids.map((name) => ({ id: name, description: `${name} skill.` })), ...extra }],
  };
}

function setup(box, packs) {
  const file = path.join(fs.mkdtempSync(path.join(box.root, 'packs-')), 'packs.json');
  fs.writeFileSync(file, `${JSON.stringify({ schemaVersion: 1, packs }, null, 2)}\n`);
  return file;
}

async function runScript(box, file, ...args) {
  const { status, stdout } = await new Promise((done) => {
    execFile(process.execPath, [script, '--file', file, ...args], { env: box.env, encoding: 'utf8' },
      (err, stdout) => done({ status: err ? err.code : 0, stdout }));
  });
  const lines = stdout.trimEnd().split('\n');
  lines.status = status;
  return lines;
}

const read = (file) => JSON.parse(fs.readFileSync(file, 'utf8')).packs;

// Each test owns its sandbox and waits on child processes, so the file's tests run at once (the suite budget).
describe('packs-update', { concurrency: true }, () => {

test('packs-update: a passing pack moves its pin and skill list; a failing pack keeps its pin; no install happens', async () => {
  const box = createSandbox();
  try {
    const good = createRemote(box.remotes, 'acme/good', { alpha: 'Alpha.' });
    const bad = createRemote(box.remotes, 'acme/bad', { beta: 'Beta.' });
    createRemote(box.remotes, 'acme/head', { gamma: 'Gamma.' });
    const goodOld = 'v1.0.0';
    const badOld = headSha(bad);
    writeSkills(good, { delta: 'Delta.', excluded: 'Do not restore.' });
    fs.writeFileSync(path.join(good, 'skills', 'excluded', 'SKILL.md'), 'No frontmatter');
    commitAll(good, 'add delta');
    fs.writeFileSync(path.join(bad, 'skills', 'beta', 'SKILL.md'), '---\nname: beta\n---\n');
    commitAll(bad, 'break beta');
    const file = setup(box, [
      { id: 'sigma', title: 'Sigma', blurb: 'x', aliases: [], bundled: true },
      pack('good', 'acme/good', goodOld, ['alpha'], { skip: ['excluded'] }),
      pack('bad', 'acme/bad', badOld, ['beta']),
      pack('head', 'acme/head', null, ['gamma']),
    ]);

    const lines = await runScript(box, file);
    assert.equal(lines.length, 3, 'one line per pack that has a git source (bundled packs have none)');
    assert.equal(lines.status, 1, 'a failing pack gives exit code 1');
    const goodNew = headSha(good);
    assert.match(lines.find((line) => line.startsWith('good')), new RegExp(`${goodOld.slice(0, 7)} -> ${goodNew.slice(0, 7)}\\s+PASS`));
    assert.match(lines.find((line) => line.startsWith('bad')), new RegExp(`${badOld.slice(0, 7)} kept\\s+FAIL.*beta.*must include description`));
    assert.match(lines.find((line) => line.startsWith('head')), /unpinned/);

    const after = read(file);
    const goodSource = after.find((entry) => entry.id === 'good').sources[0];
    assert.equal(goodSource.ref, goodNew);
    assert.deepEqual(goodSource.skills.map((skill) => skill.id), ['alpha', 'delta']);
    assert.equal(after.find((entry) => entry.id === 'bad').sources[0].ref, badOld, 'a failing pack keeps its old pin');
    assert.equal(after.find((entry) => entry.id === 'head').sources[0].ref, undefined);
    assert.ok(!fs.existsSync(path.join(box.home, '.sigmaskills', 'cache')), 'nothing is cached or installed');
  } finally {
    box.cleanup();
  }
});

test('packs-update: a new upstream skill whose name an earlier pack or a Sigma skill owns is not listed', async () => {
  const box = createSandbox();
  try {
    createRemote(box.remotes, 'acme/first', { shared: 'Shared.' });
    const later = createRemote(box.remotes, 'acme/later', { own: 'Own.' });
    const old = headSha(later);
    writeSkills(later, { shared: 'Shared again.', sigmaship: 'A copy.', fresh: 'Fresh.' });
    commitAll(later, 'add three');
    const file = setup(box, [pack('first', 'acme/first', null, ['shared']), pack('later', 'acme/later', old, ['own'])]);

    await runScript(box, file);
    assert.deepEqual(read(file).find((entry) => entry.id === 'later').sources[0].skills.map((skill) => skill.id), ['fresh', 'own']);
  } finally {
    box.cleanup();
  }
});

test('packs-update: a skill under a narrower sibling source of the same pack stays with that sibling', async () => {
  // claude-plugins lists `plugins` and `plugins/claude-security/skills`; the second carries the licence files.
  const box = createSandbox();
  try {
    const repo = createRemote(box.remotes, 'acme/plugins', { alpha: 'Alpha.' });
    writeSkills(repo, { sec: 'Sec.' }, 'skills/security/skills');
    commitAll(repo, 'security');
    const old = headSha(repo);
    writeSkills(repo, { beta: 'Beta.' });
    writeSkills(repo, { 'sec-two': 'Sec two.' }, 'skills/security/skills');
    commitAll(repo, 'add two');
    const entry = pack('plugins', 'acme/plugins', old, ['alpha']);
    entry.sources.push({ ...entry.sources[0], path: 'skills/security/skills', licenses: ['LICENSE'], skills: [{ id: 'sec', description: 'Sec.' }] });
    const file = setup(box, [entry]);
    // Five independent cases: start them all, then check each.
    const run = runScript(box, file);
    const slashed = pack('plugins', 'acme/plugins', old, ['alpha']);
    slashed.sources[0].path = 'skills/';
    slashed.sources.push({ ...slashed.sources[0], path: 'skills/security/skills/', skills: [{ id: 'sec', description: 'Sec.' }] });
    const slashFile = setup(box, [slashed]);
    const slashRun = runScript(box, slashFile);
    const other = createRemote(box.remotes, 'acme/other', { lone: 'Lone.' }, 'skills/security/skills');
    const mixed = pack('plugins', 'acme/plugins', old, ['alpha', 'sec']);
    mixed.sources.push({ type: 'git', repo: 'acme/other', path: 'skills/security/skills', ref: headSha(other), skills: [{ id: 'lone', description: 'Lone.' }] });
    const mixedFile = setup(box, [mixed]);
    const mixedRun = runScript(box, mixedFile);
    const twin = pack('plugins', 'acme/plugins', old, ['alpha']);
    twin.sources.push({ ...twin.sources[0], licenses: ['LICENSE'], skills: [{ id: 'sec', description: 'Sec.' }] });
    const twinFile = setup(box, [twin]);
    const twinRun = runScript(box, twinFile);
    const licensed = pack('plugins', 'acme/plugins', old, ['alpha'], { licenses: ['LICENSE'] });
    licensed.sources.push({ ...licensed.sources[0], path: 'skills/security/skills', skills: [{ id: 'sec', description: 'Sec.' }] });
    const licensedFile = setup(box, [licensed]);
    const licensedRun = runScript(box, licensedFile);
    assert.match((await run).find((line) => line.startsWith('plugins')), /PASS/);
    const [broad, narrow] = read(file)[0].sources;
    assert.deepEqual(broad.skills.map((skill) => skill.id), ['alpha', 'beta']);
    assert.deepEqual(narrow.skills.map((skill) => skill.id), ['sec', 'sec-two']);

    // A trailing slash on either path changes nothing.
    await slashRun;
    assert.deepEqual(read(slashFile)[0].sources.map((source) => source.skills.map((skill) => skill.id)), [['alpha', 'beta'], ['sec', 'sec-two']]);

    // Another repo whose path only looks nested takes nothing away.
    await mixedRun;
    assert.deepEqual(read(mixedFile)[0].sources[0].skills.map((skill) => skill.id), ['alpha', 'beta', 'sec', 'sec-two']);

    // Two sources on the same repo and path: a new skill goes to the first one only.
    await twinRun;
    const ids = read(twinFile)[0].sources.flatMap((source) => source.skills.map((skill) => skill.id));
    assert.equal(new Set(ids).size, ids.length, `no id listed twice: ${ids}`);

    // A broad source with `licenses` is staged flat; its nested sibling still keeps its skills.
    await licensedRun;
    assert.deepEqual(read(licensedFile)[0].sources.map((source) => source.skills.map((skill) => skill.id)), [['alpha', 'beta'], ['sec', 'sec-two']]);
  } finally {
    box.cleanup();
  }
});

test('packs-update: a pack that fails or does not move claims nothing, so a later pack keeps its skill', async () => {
  const box = createSandbox();
  try {
    const first = createRemote(box.remotes, 'acme/first', { own: 'Own.' });
    const firstOld = headSha(first);
    writeSkills(first, { shared: 'Shared.' });
    commitAll(first, 'add shared');
    const bad = createRemote(box.remotes, 'acme/bad', { beta: 'Beta.' });
    const badOld = headSha(bad);
    fs.writeFileSync(path.join(bad, 'skills', 'beta', 'SKILL.md'), '---\nname: beta\n---\n');
    commitAll(bad, 'break beta');
    const later = createRemote(box.remotes, 'acme/later', { shared: 'Later shared.' });
    const laterOld = headSha(later);
    writeSkills(later, { more: 'More.' });
    commitAll(later, 'add more');
    const failing = pack('first', 'acme/first', firstOld, ['own']);
    failing.sources.push(pack('x', 'acme/bad', badOld, ['beta']).sources[0]);
    const file = setup(box, [failing, pack('later', 'acme/later', laterOld, ['shared'])]);
    await runScript(box, file);
    assert.deepEqual(read(file)[1].sources[0].skills.map((skill) => skill.id), ['more', 'shared']);
  } finally {
    box.cleanup();
  }
});

test('packs-update: an unmoved source claims only its kept list, so a moved sibling keeps its skill', async () => {
  const box = createSandbox();
  try {
    const first = createRemote(box.remotes, 'acme/first', { own: 'Own.', shared: 'Shared.' });
    const second = createRemote(box.remotes, 'acme/second', { shared: 'Second shared.' });
    const secondOld = headSha(second);
    writeSkills(second, { more: 'More.' });
    commitAll(second, 'add more');
    const entry = pack('two', 'acme/first', headSha(first), ['own']);
    entry.sources.push(pack('x', 'acme/second', secondOld, ['shared']).sources[0]);
    const file = setup(box, [entry]);
    assert.match((await runScript(box, file)).find((line) => line.startsWith('two')), /PASS/);
    assert.deepEqual(read(file)[0].sources.map((source) => source.skills.map((skill) => skill.id)), [['own'], ['more', 'shared']]);
  } finally {
    box.cleanup();
  }
});

test('packs-update: a router that names a skill its pack does not install fails; a rename makes the route resolve', async () => {
  const box = createSandbox();
  try {
    createRemote(box.remotes, 'acme/first', { shared: 'Shared.' });
    const later = createRemote(box.remotes, 'acme/later', { own: 'Own.' });
    const old = headSha(later);
    writeSkills(later, { shared: 'Game version.', router: 'Routes. For low FPS load `shared`.' });
    fs.writeFileSync(path.join(later, 'LICENSE'), 'Apache-2.0\n');
    commitAll(later, 'router and licence');
    const packs = (extra) => [pack('first', 'acme/first', null, ['shared']), pack('later', 'acme/later', old, ['own'], extra)];

    const plain = setup(box, packs());
    const lines = await runScript(box, plain);
    assert.match(lines.find((line) => line.startsWith('later')), /FAIL: .*router routes to shared, which this pack does not install/);
    assert.equal(lines.status, 1);

    const renamed = setup(box, packs({ licenses: ['LICENSE'], rename: { shared: 'game-shared' } }));
    assert.match((await runScript(box, renamed)).find((line) => line.startsWith('later')), /PASS/);
    assert.deepEqual(read(renamed).find((entry) => entry.id === 'later').sources[0].skills.map((skill) => skill.id), ['game-shared', 'own', 'router']);
  } finally {
    box.cleanup();
  }
});

test('packs-update: a router that still names a skill upstream deleted fails', async () => {
  const box = createSandbox();
  try {
    const repo = createRemote(box.remotes, 'acme/gone', { router: 'Routes. For speed load `some-skill`.', 'some-skill': 'Some.' });
    const old = headSha(repo);
    fs.rmSync(path.join(repo, 'skills', 'some-skill'), { recursive: true, force: true });
    commitAll(repo, 'delete some-skill');
    const file = setup(box, [pack('gone', 'acme/gone', old, ['router', 'some-skill'])]);
    const lines = await runScript(box, file);
    assert.match(lines.find((line) => line.startsWith('gone')), /FAIL: .*router routes to some-skill, which this pack does not install/);
    assert.equal(lines.status, 1);
    assert.equal(read(file)[0].sources[0].ref, old, 'the pack keeps its old pin');
  } finally {
    box.cleanup();
  }
});

test('a fetched pack source holds the pinned bytes even when the machine sets core.autocrlf=true', async () => {
  const box = createSandbox();
  try {
    const repo = createRemote(box.remotes, 'acme/eol', { alpha: 'Alpha.' });
    fs.writeFileSync(path.join(repo, 'LICENSE'), 'line one\nline two\n');
    commitAll(repo, 'licence');
    const system = path.join(box.root, 'system.gitconfig');
    fs.writeFileSync(system, '[core]\n\tautocrlf = true\n'); // what Git for Windows ships
    const source = { type: 'git', repo: 'acme/eol', path: 'skills', ref: headSha(repo) };
    const code = `import { createSourceFetcher } from ${JSON.stringify(pathToFileURL(path.join(path.dirname(script), '..', 'src', 'pack-source.js')).href)};
      import fs from 'node:fs'; import path from 'node:path';
      const f = createSourceFetcher(); const s = ${JSON.stringify(source)};
      await f.warm([s]); const r = f.fetch(s);
      process.stdout.write(JSON.stringify([fs.readFileSync(path.join(r.repoRoot, 'LICENSE'), 'utf8'), fs.readFileSync(path.join(r.root, 'alpha', 'SKILL.md'), 'utf8')]));`;
    const run = spawnSync(process.execPath, ['--input-type=module', '-e', code], { env: { ...box.env, GIT_CONFIG_SYSTEM: system }, encoding: 'utf8' });
    assert.equal(run.status, 0, run.stderr);
    const [licence, skill] = JSON.parse(run.stdout);
    assert.equal(licence, 'line one\nline two\n');
    assert.ok(!skill.includes('\r'), 'no CRLF in a fetched skill file');
  } finally {
    box.cleanup();
  }
});

test('stageSkills: licence files go into every skill folder, and a renamed skill is renamed in every Markdown file', async () => {
  const box = createSandbox();
  try {
    const repo = path.join(box.root, 'repo');
    fs.mkdirSync(path.join(repo, 'skills', 'perf-check'), { recursive: true });
    fs.mkdirSync(path.join(repo, 'skills', 'router', 'references'), { recursive: true });
    fs.writeFileSync(path.join(repo, 'LICENSE'), 'L');
    // A licence below the root (cursor/plugins keeps pstack's at harness/pstack/claude-code/LICENSE) lands by its file name.
    fs.mkdirSync(path.join(repo, 'legal'));
    fs.writeFileSync(path.join(repo, 'legal', 'NOTICE'), 'N');
    fs.writeFileSync(path.join(repo, 'skills', 'perf-check', 'SKILL.md'), '---\nname: perf-check\ndescription: P.\n---\n');
    fs.writeFileSync(path.join(repo, 'skills', 'router', 'SKILL.md'), '---\nname: router\ndescription: R.\n---\nLoad perf-check, not perf-check-tools.\n');
    fs.writeFileSync(path.join(repo, 'skills', 'router', 'references', 'table.md'), '| slow | `perf-check` |\n');
    const out = path.join(box.root, 'out');
    stageSkills({ licenses: ['LICENSE', 'legal/NOTICE', 'MISSING'], rename: { 'perf-check': 'game-perf-check' } }, path.join(repo, 'skills'), repo, out);
    assert.deepEqual(fs.readdirSync(out).sort(), ['game-perf-check', 'router']);
    assert.deepEqual(fs.readdirSync(path.join(out, 'router')).sort(), ['LICENSE', 'NOTICE', 'SKILL.md', 'references']);
    assert.match(fs.readFileSync(path.join(out, 'game-perf-check', 'SKILL.md'), 'utf8'), /name: game-perf-check/);
    assert.match(fs.readFileSync(path.join(out, 'router', 'SKILL.md'), 'utf8'), /Load game-perf-check, not perf-check-tools\./);
    assert.match(fs.readFileSync(path.join(out, 'router', 'references', 'table.md'), 'utf8'), /`game-perf-check`/);
    // A name that is a plain word (pstack's teach) is renamed where it is written as a name, never in prose.
    fs.mkdirSync(path.join(repo, 'skills', 'teach'));
    fs.writeFileSync(path.join(repo, 'skills', 'teach', 'SKILL.md'), '---\nname: teach\ndescription: T.\n---\nRun /teach, `teach` or the **teach** skill. Then teach the words. State: `~/x/teach.json`. Or /teach.\n');
    const out2 = path.join(box.root, 'out2');
    stageSkills({ rename: { teach: 'pstack-teach' } }, path.join(repo, 'skills'), repo, out2);
    assert.equal(fs.readFileSync(path.join(out2, 'pstack-teach', 'SKILL.md'), 'utf8'),
      '---\nname: pstack-teach\ndescription: T.\n---\nRun /pstack-teach, `pstack-teach` or the **pstack-teach** skill. Then teach the words. State: `~/x/teach.json`. Or /pstack-teach.\n');
  } finally {
    box.cleanup();
  }
});

test('packs-update: --dry-run reports the move and writes nothing; an unchanged pack says so', async () => {
  const box = createSandbox();
  try {
    const repo = createRemote(box.remotes, 'acme/same', { alpha: 'Alpha.' });
    const moved = createRemote(box.remotes, 'acme/moved', { beta: 'Beta.' });
    const movedOld = headSha(moved);
    writeSkills(moved, { beta: 'Beta two.' });
    commitAll(moved, 'edit beta');
    const file = setup(box, [pack('same', 'acme/same', headSha(repo), ['alpha']), pack('moved', 'acme/moved', movedOld, ['beta'])]);
    const before = fs.readFileSync(file, 'utf8');

    const lines = await runScript(box, file, '--dry-run');
    assert.match(lines.find((line) => line.startsWith('same')), /unchanged\s+PASS/);
    assert.match(lines.find((line) => line.startsWith('moved')), /->.*PASS/);
    assert.equal(fs.readFileSync(file, 'utf8'), before);
    assert.equal(lines.status, 0);
  } finally {
    box.cleanup();
  }
});

});

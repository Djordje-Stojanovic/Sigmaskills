import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { buildHelpText, parseCliArgs, runCli } from '../src/cli.js';
import { getCatalog } from '../src/catalog.js';
import { ACME_PACK, commitAll, createMockIo, createRemote, createSandbox, headSha, writeSkills, writeUserConfig } from './pack-fixtures.js';
import test from './sharded.js';

async function run(box, args) {
  const io = createMockIo(box.env);
  const code = await runCli([...args, '--project', box.project, '--no-color'], io);
  return { code, out: io.getStdout(), err: io.getStderr() };
}

test('parse: --preset, --pack, --agent, -a, --force, --classic and --packs', () => {
  const parsed = parseCliArgs(['install', '--preset', 'sigma,matt', '--pack', 'threejs', '-a', 'claude', '--agent=codex', '--force', '--classic']);
  assert.equal(parsed.command, 'install');
  assert.deepEqual(parsed.presets, ['sigma,matt', 'threejs']);
  assert.deepEqual(parsed.agents, ['claude', 'codex']);
  assert.equal(parsed.force, true);
  assert.equal(parsed.classic, true);
  assert.equal(parseCliArgs(['list', '--packs']).packs, true);
  assert.throws(() => parseCliArgs(['install', '--preset']), /--preset requires a value/);
  assert.throws(() => parseCliArgs(['install', '--agent', '--copy']), /--agent requires a value/);
  assert.deepEqual(parseCliArgs(['install', 'sigmawrite']).presets, []);
});

test('help: lists the presets, agents and force flags', () => {
  const text = buildHelpText(getCatalog());
  assert.match(text, /--preset <pack>/);
  assert.match(text, /-a, --agent <host>/);
  assert.match(text, /--force/);
  assert.match(text, /sigmaskills install --preset sigma --preset mattpocock --agent claude/);
});

test('list --packs: prints every pack, and --json prints the same data', async () => {
  const box = createSandbox();
  try {
    writeUserConfig(box.home, { packs: [ACME_PACK] });
    const human = await run(box, ['list', '--packs']);
    assert.equal(human.code, 0, human.err);
    assert.match(human.out, /Matt Pocock\s+40 skills/);
    assert.match(human.out, /--preset threejs/);
    assert.match(human.out, /Acme\s+2 skills/);
    assert.match(human.out, /Local.*not available/);
    assert.match(human.out, /--preset all/);

    const json = await run(box, ['list', '--packs', '--json']);
    const parsed = JSON.parse(json.out);
    assert.equal(parsed.packs.find((pack) => pack.id === 'local').available, false);
    assert.equal(parsed.packs.find((pack) => pack.id === 'hyperframes').skills.length, 20);
  } finally {
    box.cleanup();
  }
});

test('--latest discovers new skills at HEAD, respects exclusions and leaves the pin intact', async (t) => {
  const box = createSandbox();
  t.after(box.cleanup);
  const dir = createRemote(box.remotes, 'acme/skills', { alpha: 'Old', beta: 'Beta' });
  const pack = structuredClone(ACME_PACK);
  pack.sources[0].ref = headSha(dir);
  pack.sources[0].skip = ['excluded'];
  writeUserConfig(box.home, { packs: [pack] });
  writeSkills(dir, { alpha: 'Fresh', gamma: 'New', excluded: 'Excluded', sigmawrite: 'Collision' });
  commitAll(dir);
  const read = (id) => fs.readFileSync(path.join(box.project, '.agents/skills', id, 'SKILL.md'), 'utf8');
  const install = ['install', '--preset', 'ac'];
  assert.equal((await run(box, install)).code, 0);
  assert.match(read('alpha'), /Old/);
  const latest = await run(box, [...install, '--latest']);
  assert.equal(latest.code, 0, latest.err);
  assert.match(read('alpha'), /Fresh/);
  assert.match(read('gamma'), /New/);
  const status = JSON.parse((await run(box, ['status', '--json'])).out);
  assert.equal(status.packs.find((row) => row.id === 'beta').revision, headSha(dir));
  assert.throws(() => read('excluded'), /ENOENT/);
  assert.throws(() => read('sigmawrite'), /ENOENT/);
  writeSkills(dir, { gamma: 'Newer' });
  commitAll(dir);
  const check = await run(box, ['update', '--latest', '--check']);
  assert.match(check.out, /sigmaskills update --latest --yes/);
  const update = await run(box, ['update', '--latest', '--yes']);
  assert.equal(update.code, 0, update.err);
  assert.match(read('gamma'), /Newer/);
  assert.equal((await run(box, install)).code, 0);
  assert.match(read('alpha'), /Old/);
});

test('--latest rejects invalid requests before contacting an unreachable source', async (t) => {
  const box = createSandbox();
  t.after(box.cleanup);
  writeUserConfig(box.home, { packs: [ACME_PACK] });
  for (const command of ['install', 'update']) {
    const result = await run(box, [command, '--global', '--latest', 'alpha']);
    assert.match(result.err, /requires both --global and --yes/);
  }
  assert.match((await run(box, ['install', '--all', '--latest', 'alpha'])).err, /cannot be combined/);
});

test('install: an unknown preset names the choices', async () => {
  const box = createSandbox();
  try {
    const { code, err } = await run(box, ['install', '--preset', 'nope']);
    assert.equal(code, 1);
    assert.match(err, /unknown preset 'nope'/);
    assert.match(err, /mattpocock/);
    assert.ok(!fs.existsSync(path.join(box.project, '.agents')));
  } finally {
    box.cleanup();
  }
});

test('install: an unavailable pack stops with the reason', async () => {
  const box = createSandbox();
  try {
    const { code, err } = await run(box, ['install', '--preset', 'local']);
    assert.equal(code, 1);
    assert.match(err, /pack 'local' is not available on this machine/);
    assert.match(err, /SIGMA_LOCAL_SKILLS_DIR/);
  } finally {
    box.cleanup();
  }
});

test('install: an unknown agent suggests close names', async () => {
  const box = createSandbox();
  try {
    const { code, err } = await run(box, ['install', 'sigmawrite', '--agent', 'claud']);
    assert.equal(code, 1);
    assert.match(err, /unknown agent 'claud'/);
    assert.match(err, /claude-code/);
  } finally {
    box.cleanup();
  }
});

test('install: --preset sigma needs no network and --agent adds the host folder', async () => {
  const box = createSandbox();
  try {
    const { code, out, err } = await run(box, ['install', '--preset', 'sigma', '--agent', 'claude,codex']);
    assert.equal(code, 0, err);
    const count = getCatalog().skills.length;
    assert.match(out, new RegExp(`${count} skills installed`));
    assert.match(out, /\.claude\/skills\s+linked\s+Claude Code/);
    assert.ok(fs.existsSync(path.join(box.project, '.agents', 'skills', 'sigmawrite', 'SKILL.md')));
    assert.ok(fs.existsSync(path.join(box.project, '.claude', 'skills', 'sigmawrite', 'SKILL.md')));
    assert.ok(!fs.existsSync(path.join(box.project, '.codex')), 'Codex reads .agents/skills and needs no folder');
  } finally {
    box.cleanup();
  }
});

test('install: --global --agent detected finds agy and writes a real copy in ~/.gemini/config/skills, a junction is invisible to agy', async () => {
  const box = createSandbox();
  try {
    fs.mkdirSync(path.join(box.home, '.gemini', 'antigravity'), { recursive: true });
    const { code, out, err } = await run(box, ['install', 'sigmawrite', '--global', '--yes', '--agent', 'detected']);
    assert.equal(code, 0, err);
    assert.match(out, /\.gemini\/config\/skills\s+copied\s+Antigravity CLI/);
    const folder = path.join(box.home, '.gemini', 'config', 'skills', 'sigmawrite');
    assert.ok(fs.existsSync(path.join(folder, 'SKILL.md')));
    assert.ok(!fs.lstatSync(folder).isSymbolicLink(), 'a real folder, not a link');
    assert.ok(!fs.existsSync(path.join(box.home, '.cursor', 'skills')), 'a host not found gets no folder');
  } finally {
    box.cleanup();
  }
});

test('install: --all still means every Sigma skill and keeps the old output', async () => {
  const box = createSandbox();
  try {
    const { code, out } = await run(box, ['install', '--all']);
    assert.equal(code, 0);
    assert.match(out, /✔ Installed SigmaWrite \(sigmawrite\)/);
  } finally {
    box.cleanup();
  }
});

test('install: --all with skill ids and an empty preset list are refused', async () => {
  const box = createSandbox();
  try {
    const both = await run(box, ['install', 'sigmawrite', '--all', '--preset', 'sigma']);
    assert.equal(both.code, 1);
    assert.match(both.err, /install --all cannot be combined with skill ids/);
    const none = await run(box, ['install', '--agent', 'claude']);
    assert.equal(none.code, 1);
    assert.match(none.err, /missing required skill name for install command/);
  } finally {
    box.cleanup();
  }
});

test('install: a preset without a command installs too', async () => {
  const box = createSandbox();
  try {
    const { code, err } = await run(box, ['--preset', 'sigma', '--dry-run']);
    assert.equal(code, 0, err);
    assert.ok(!fs.existsSync(path.join(box.project, '.agents')));
  } finally {
    box.cleanup();
  }
});

test('install: an unknown skill id mentions packs', async () => {
  const box = createSandbox();
  try {
    const { code, err } = await run(box, ['install', 'not-a-skill']);
    assert.equal(code, 1);
    assert.match(err, /unknown skill 'not-a-skill'/);
    assert.match(err, /list --packs/);
  } finally {
    box.cleanup();
  }
});

test('uninstall and update: Sigma skills and an unknown id keep their old behavior', async () => {
  const box = createSandbox();
  try {
    await run(box, ['install', 'sigmawrite']);
    const unknown = await run(box, ['uninstall', '--skill', 'ghost', '--yes']);
    assert.equal(unknown.code, 1);
    assert.match(unknown.err, /unknown skill 'ghost'/);
    const removed = await run(box, ['uninstall', '--skill', 'sigmawrite', '--yes']);
    assert.equal(removed.code, 0, removed.err);
    assert.ok(!fs.existsSync(path.join(box.project, '.agents', 'skills', 'sigmawrite')));
    const update = await run(box, ['update', '--dry-run']);
    assert.equal(update.code, 0, update.err);
  } finally {
    box.cleanup();
  }
});

test('packs: the command lists every pack with its skill count and source, like list --packs', async () => {
  const box = createSandbox();
  try {
    writeUserConfig(box.home, { packs: [ACME_PACK] });
    const packs = await run(box, ['packs']);
    assert.equal(packs.code, 0, packs.err);
    assert.match(packs.out, /Three\.js\s+13 skills/);
    assert.match(packs.out, /source CloudAI-X\/threejs-skills@0e18186/);
    assert.match(packs.out, /source folder \$SIGMA_LOCAL_SKILLS_DIR/);
    assert.match(packs.out, /source acme\/skills@newest commit/);
    assert.equal(packs.out, (await run(box, ['list', '--packs'])).out);
    const json = JSON.parse((await run(box, ['packs', '--json'])).out);
    assert.deepEqual(json.packs.find((pack) => pack.id === 'threejs').sources, ['CloudAI-X/threejs-skills@0e18186']);
  } finally {
    box.cleanup();
  }
});

test('install: --pack puts one pack into one project, and may repeat', async () => {
  const box = createSandbox();
  try {
    createRemote(box.remotes, 'acme/skills', { alpha: 'Alpha skill.', beta: 'Beta skill.' });
    writeUserConfig(box.home, { packs: [ACME_PACK] });
    const { code, out, err } = await run(box, ['install', '--pack', 'acme', '--pack', 'sigma']);
    assert.equal(code, 0, err);
    assert.match(out, new RegExp(`${getCatalog().skills.length + 2} skills installed`));
    for (const id of ['alpha', 'beta', 'sigmawrite']) assert.ok(fs.existsSync(path.join(box.project, '.agents', 'skills', id, 'SKILL.md')), id);
  } finally {
    box.cleanup();
  }
});

test('install: --global --yes with no pack picks the core pack (Sigma + Matt Pocock + tstack)', async () => {
  const box = createSandbox();
  try {
    // The sandbox has no network copy of Matt Pocock's repo, so the pack part fails; the run still shows which pack it chose.
    const { code, out, err } = await run(box, ['install', '--global', '--yes']);
    assert.equal(code, 1);
    assert.match(out + err, /mattpocock\/skills/);
    assert.ok(fs.existsSync(path.join(box.home, '.agents', 'skills', 'sigmawrite', 'SKILL.md')), 'the Sigma skills install first');
    assert.doesNotMatch(out + err, /missing required skill name/);
  } finally {
    box.cleanup();
  }
});

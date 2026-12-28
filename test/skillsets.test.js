import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PassThrough } from 'node:stream';
import test, { describe } from 'node:test';
import { runCli } from '../src/cli.js';
import { findPackageRoot, getCatalog } from '../src/catalog.js';
import { createSourceFetcher } from '../src/pack-source.js';
import { buildTransform } from '../src/pack-transform.js';
import { CATEGORIES, findPack, loadPackCatalog } from '../src/packs.js';
import {
  commitFiles, createEmptyRemote, createMockIo, createSandbox, writeUserConfig,
} from './pack-fixtures.js';

const packageRoot = findPackageRoot();
const catalog = getCatalog(packageRoot);
const registry = JSON.parse(fs.readFileSync(path.join(packageRoot, 'registry', 'packs.json'), 'utf8'));
const ESC = '\x1b';

function boxWithCache() {
  const box = createSandbox();
  box.env.SIGMA_CACHE_DIR = path.join(box.root, 'cache');
  return box;
}

async function run(box, args, project = box.project) {
  const io = createMockIo(box.env);
  const code = await runCli([...args, '--project', project, '--no-color'], io);
  return { code, out: io.getStdout(), err: io.getStderr() };
}

const skillFile = (box, id, ...rest) => path.join(box.project, '.agents', 'skills', id, ...rest);

// ---- the Looks pack, shared by the design-md tests and the picker ---------------------------

const BRANDS = [
  ['alpha', 'design-alpha', 'Alpha', 'Travel marketplace.'],
  ['beta.co', 'design-beta-co', 'Beta', 'Project management.'],
  ['gamma', 'design-gamma', 'Gamma', 'Payments.'],
  ['delta', 'design-delta', 'Delta', 'Consumer electronics.'],
  ['epsilon', 'design-epsilon', 'Epsilon', 'Athletic retail.'],
];

function designRemote(box) {
  const dir = createEmptyRemote(box.remotes, 'acme/designs');
  const files = { LICENSE: 'MIT License\nCopyright acme\n', 'README.md': 'list' };
  for (const [slug, , brand] of BRANDS) files[`design-md/${slug}/DESIGN.md`] = `# ${brand}\n\nTokens.\n`;
  return commitFiles(dir, files, 'designs');
}

const looksPack = (sha) => ({
  id: 'looks',
  title: 'Looks',
  blurb: 'Brand looks.',
  aliases: ['lk'],
  limit: { max: 3, counts: 'installed', onFourth: 'choose-drop' },
  sources: [{
    type: 'git',
    repo: 'acme/designs',
    ref: sha,
    path: 'design-md',
    transform: 'design-md',
    skills: BRANDS.map(([, id, brand, blurb]) => ({ id, description: `Use when building UI in the ${brand} look: ${blurb}`, group: 'Brands' })),
  }],
});

function looksBox() {
  const box = boxWithCache();
  const sha = designRemote(box);
  writeUserConfig(box.home, { packs: [looksPack(sha)] });
  return box;
}

// Each test owns its sandbox and waits on git, so these run at once (the suite budget). The picker tests below stay serial: they time keys.
describe('skillsets', { concurrency: true }, () => {

// ---- pinned sources -------------------------------------------------------------------------

function pinnedRemote(box) {
  const dir = createEmptyRemote(box.remotes, 'acme/skills');
  const first = commitFiles(dir, { 'skills/alpha/SKILL.md': '---\nname: alpha\ndescription: Alpha first.\n---\n\n# alpha\n' }, 'first');
  const second = commitFiles(dir, { 'skills/alpha/SKILL.md': '---\nname: alpha\ndescription: Alpha second.\n---\n\n# alpha\n' }, 'second');
  return { dir, first, second };
}

const acmeAt = (ref) => ({
  id: 'acme', title: 'Acme', aliases: [],
  sources: [{ type: 'git', repo: 'acme/skills', path: 'skills', ...(ref ? { ref } : {}), skills: [{ id: 'alpha', description: 'Alpha.' }] }],
});

test('pin: a full commit SHA installs that commit and records it', async () => {
  const box = boxWithCache();
  try {
    const { first } = pinnedRemote(box);
    writeUserConfig(box.home, { packs: [acmeAt(first)] });
    const { code, err } = await run(box, ['install', '--preset', 'acme']);
    assert.equal(code, 0, err);
    assert.match(fs.readFileSync(skillFile(box, 'alpha', 'SKILL.md'), 'utf8'), /Alpha first/);
    const state = JSON.parse(fs.readFileSync(path.join(box.project, '.agents', '.sigmaskills', 'packs.json'), 'utf8'));
    assert.equal(state.skills.alpha.revision, first);
  } finally {
    box.cleanup();
  }
});

test('pin: a commit the remote does not have fails with a could-not-fetch note', async () => {
  const box = boxWithCache();
  try {
    pinnedRemote(box);
    writeUserConfig(box.home, { packs: [acmeAt('0'.repeat(40))] });
    const { code, out } = await run(box, ['install', '--preset', 'acme']);
    assert.equal(code, 1);
    assert.match(out, /could not fetch acme\/skills/);
  } finally {
    box.cleanup();
  }
});

test('cache: a pinned source is fetched once; a second project installs with the remote gone', async () => {
  const box = boxWithCache();
  try {
    const { dir, first } = pinnedRemote(box);
    writeUserConfig(box.home, { packs: [acmeAt(first)] });
    assert.equal((await run(box, ['install', '--preset', 'acme'])).code, 0);
    fs.rmSync(dir, { recursive: true, force: true });
    const other = path.join(box.root, 'project2');
    fs.mkdirSync(other);
    const again = await run(box, ['install', '--preset', 'acme'], other);
    assert.equal(again.code, 0, again.err + again.out);
    assert.ok(fs.existsSync(path.join(other, '.agents', 'skills', 'alpha', 'SKILL.md')));
  } finally {
    box.cleanup();
  }
});

test('fetcher: warm gets every source in parallel and fetch() then needs no remote', async () => {
  const box = boxWithCache();
  try {
    const a = createEmptyRemote(box.remotes, 'acme/one');
    const b = createEmptyRemote(box.remotes, 'acme/two');
    const shaA = commitFiles(a, { 'skills/one/SKILL.md': '---\nname: one\ndescription: One.\n---\n' });
    const shaB = commitFiles(b, { 'skills/two/SKILL.md': '---\nname: two\ndescription: Two.\n---\n' });
    const sources = [
      { type: 'git', repo: 'acme/one', path: 'skills', ref: shaA },
      { type: 'git', repo: 'acme/two', path: 'skills', ref: shaB },
    ];
    const fetcher = createSourceFetcher({ env: box.env });
    try {
      await fetcher.warm(sources);
      fs.rmSync(box.remotes, { recursive: true, force: true });
      assert.equal(fetcher.fetch(sources[0]).revision, shaA);
      assert.equal(fetcher.fetch(sources[1]).revision, shaB);
    } finally {
      fetcher.close();
    }
  } finally {
    box.cleanup();
  }
});

// ---- design-md: one skill per DESIGN.md, three at a time -----------------------------------

test('design-md: --latest finds a new brand without installing the whole pack', async (t) => {
  const box = looksBox();
  t.after(box.cleanup);
  commitFiles(path.join(box.remotes, 'acme/designs'), { 'design-md/zeta/DESIGN.md': '# Zeta' });
  const result = await run(box, ['install', '--latest', '--pack', 'lk', 'design-zeta']);
  assert.equal(result.code, 0, result.err);
  assert.equal(fs.readFileSync(skillFile(box, 'design-zeta', 'DESIGN.md'), 'utf8'), '# Zeta');
  assert.ok(!fs.existsSync(skillFile(box, 'design-alpha')));
});

test('design-md: one pick becomes a skill with a generated SKILL.md, the DESIGN.md and the licence', async () => {
  const box = looksBox();
  try {
    const { code, out, err } = await run(box, ['install', 'design-beta-co']);
    assert.equal(code, 0, err + out);
    assert.match(out, /1 skill installed/);
    assert.ok(!/failed/.test(out), out);
    const skill = fs.readFileSync(skillFile(box, 'design-beta-co', 'SKILL.md'), 'utf8');
    assert.match(skill, /^---\nname: design-beta-co\ndescription: "Use when building UI in the Beta look: Project management\."\n---\n/);
    assert.match(skill, /Read DESIGN\.md in this folder/);
    assert.match(fs.readFileSync(skillFile(box, 'design-beta-co', 'DESIGN.md'), 'utf8'), /^# Beta/);
    assert.match(fs.readFileSync(skillFile(box, 'design-beta-co', 'LICENSE'), 'utf8'), /MIT License/);
    assert.ok(!fs.existsSync(skillFile(box, 'design-gamma')), 'only the pick is written');
  } finally {
    box.cleanup();
  }
});

// The one-pick test above covers 1; picks of 1 and 2 again run only with SIGMA_SLOW_TESTS=1 (suite budget).
// ---- financial-services: plugins to skills --------------------------------------------------

function financeRemote(box) {
  const dir = createEmptyRemote(box.remotes, 'acme/fin');
  const skill = (name, text) => `---\nname: ${name}\ndescription: ${text}\n---\n\n# ${name}\n\nSteps.\n`;
  return commitFiles(dir, {
    LICENSE: 'Apache License\n',
    'plugins/vertical-plugins/equity/skills/zed-preview/SKILL.md': skill('zed-preview', 'Build earnings previews.'),
    'plugins/vertical-plugins/equity/skills/zed-preview/LICENSE': 'Apache License\n',
    'plugins/vertical-plugins/equity/skills/zed-strip/SKILL.md': skill('fsi-zed-strip', 'Make strip profiles.'),
    'plugins/vertical-plugins/equity/skills/skill-creator/SKILL.md': skill('skill-creator', 'Guide for skills.'),
    'plugins/vertical-plugins/equity/commands/zed-preview.md': '---\ndescription: Run an earnings preview\nargument-hint: "[ticker]"\n---\n\nLoad the `zed-preview` skill for the ticker.\n',
    'plugins/vertical-plugins/equity/commands/zed-screen.md': '---\ndescription: Screen ideas\nargument-hint: "[theme]"\n---\n\nScreen the market for the theme.\n',
    'plugins/agent-plugins/zed-pitcher/agents/zed-pitcher.md': '---\nname: zed-pitcher\ndescription: End-to-end pitch agent. Use when a banker asks for a first draft.\ntools: Read, Write, mcp__capiq__*\n---\n\nYou are the zed pitcher.\n',
    'plugins/agent-plugins/zed-pitcher/skills/zed-preview/SKILL.md': skill('zed-preview', 'Build earnings previews.'),
    'plugins/agent-plugins/zed-pitcher/skills/zed-model/SKILL.md': skill('zed-model', 'Build DCF models.'),
  }, 'plugins');
}

test('financial-services: skills, agents and commands become skills; a command with a skill of the same name folds into it', (t) => {
  const box = createSandbox();
  try {
    const sha = financeRemote(box);
    const repoRoot = path.join(box.root, 'checkout');
    fs.mkdirSync(repoRoot, { recursive: true });
    const fetcher = createSourceFetcher({ env: box.env });
    t.after(() => fetcher.close());
    const fetched = fetcher.fetch({ type: 'git', repo: 'acme/fin', ref: sha, path: 'plugins' });
    const out = path.join(box.root, 'out');
    const list = buildTransform('financial-services', {
      repoRoot: path.dirname(fetched.root), sourcePath: 'plugins', outDir: out, revision: sha, skills: [],
    });
    const ids = list.map((item) => item.id).sort();
    assert.deepEqual(ids, ['zed-model', 'zed-pitcher', 'zed-preview', 'zed-screen', 'zed-strip']);
    assert.ok(!fs.existsSync(path.join(out, 'skill-creator')), 'skill-creator is left out');
    const preview = fs.readFileSync(path.join(out, 'zed-preview', 'SKILL.md'), 'utf8');
    assert.match(preview, /When called as \/zed-preview/);
    assert.match(preview, /\[ticker\]/);
    assert.match(fs.readFileSync(path.join(out, 'zed-strip', 'SKILL.md'), 'utf8'), /^---\nname: zed-strip\n/, 'the name follows the folder');
    const agent = fs.readFileSync(path.join(out, 'zed-pitcher', 'SKILL.md'), 'utf8');
    assert.match(agent, /^---\nname: zed-pitcher\ndescription: End-to-end pitch agent\./);
    assert.ok(!/^tools:/m.test(agent.split('---')[1]), 'tools leave the frontmatter');
    assert.match(agent, /Tools this skill expects[\s\S]*mcp__capiq__\*/);
    assert.match(agent, /zed-model/, 'the skills the agent bundles are named');
    const command = fs.readFileSync(path.join(out, 'zed-screen', 'SKILL.md'), 'utf8');
    assert.match(command, /description: "?Screen ideas/);
    assert.match(command, /Usage: \/zed-screen \[theme\]/);
    assert.ok(list.find((item) => item.id === 'zed-pitcher').description.startsWith('End-to-end pitch agent'));
  } finally {
    box.cleanup();
  }
});

// ---- the registry ---------------------------------------------------------------------------

const pack = (id) => registry.packs.find((entry) => entry.id === id);

test('registry: the four new sets are pinned and listed, before Local', () => {
  const ids = registry.packs.map((entry) => entry.id);
  assert.deepEqual(ids, ['sigma', 'mattpocock', 'threejs', 'hyperframes', 'minimax-h3', 'anthropic', 'design-md', 'last30days', 'financial-services', 'tstack', 'superpowers', 'impeccable', 'security-audit', 'anatomy', 'diagram-design', 'taste-skill', 'ponytail', 'anthropic-engineering', 'agent-skills', 'caveman', 'claude-red', 'dev-browser', 'emil-kowalski', 'marketingskills', 'linkedin', 'i-have-adhd', 'baoyu', 'gamedev', 'monorepo-doctor', 'design-kit', 'motion-kit', 'engineering-kit', 'threejs-graphics', 'threejs-games', 'pstack', 'karpathy', 'comfyui-nodes', 'claude-plugins', 'trading', 'frontend', 'nano-coding', 'blender-arjun', 'blender-el4cteo', 'local']);
  for (const id of ['anthropic', 'design-md', 'last30days', 'financial-services', 'superpowers', 'impeccable', 'security-audit', 'anatomy', 'diagram-design', 'taste-skill', 'ponytail', 'design-kit', 'motion-kit', 'engineering-kit', 'threejs-graphics', 'threejs-games', 'pstack', 'karpathy', 'comfyui-nodes', 'claude-plugins', 'trading', 'frontend', 'nano-coding', 'blender-arjun', 'blender-el4cteo']) {
    for (const source of pack(id).sources) assert.match(source.ref, /^([0-9a-f]{40}|v\d+\.\d+\.\d+)$/, `${id} is pinned`);
  }
  assert.equal(pack('anthropic').sources[0].skills.length, 19);
  assert.equal(pack('anthropic').sources[0].ref, 'c82f95bc9d46711013adb11f692bcd915f559ce0');
  assert.deepEqual(pack('last30days').sources[0].skills.map((skill) => skill.id), ['last30days']);
  assert.ok(registry.packs.flatMap((p) => p.sources || []).filter((s) => s.type === 'git').every((s) => /^[0-9a-f]{40}$/.test(s.ref)));
  const design = pack('design-md');
  assert.equal(design.sources[0].skills.length, 134);
  assert.equal(design.limit.max, 3);
  assert.equal(design.sources[0].transform, 'design-md');
  assert.ok(design.sources[0].skills.every((skill) => skill.description.length <= 200 && skill.group));
  // The owner's November 2026 list (#338): each pinned to a commit, baoyu to the English fork.
  for (const id of ['anthropic-engineering', 'agent-skills', 'caveman', 'claude-red', 'dev-browser', 'emil-kowalski', 'marketingskills', 'linkedin', 'i-have-adhd', 'baoyu']) {
    for (const source of pack(id).sources) assert.match(source.ref, /^[0-9a-f]{40}$/, `${id} is pinned`);
  }
  assert.equal(pack('baoyu').sources[0].repo, 'Djordje-Stojanovic/baoyu-skills');
  assert.ok(!pack('caveman').sources[0].skills.some((skill) => ['caveman-setup', 'caveman-stats', 'cavecrew'].includes(skill.id)), 'caveman ships only the skills that work as plain files');
  const finance = pack('financial-services').sources[0];
  assert.equal(finance.path, 'plugins');
  assert.equal(finance.transform, 'financial-services');
  assert.ok(finance.skills.length >= 62 + 10);
});

test('registry: every pack has one category from the fixed list', () => {
  for (const entry of registry.packs) assert.ok(CATEGORIES.includes(entry.category), `${entry.id} has category ${entry.category}`);
});

test('registry: no skill name is listed by two registry packs, and none shadows a Sigma skill', () => {
  const seen = new Map();
  for (const entry of registry.packs) {
    for (const source of entry.sources || []) {
      for (const skill of source.skills || []) {
        assert.ok(!seen.has(skill.id), `${skill.id} is in ${seen.get(skill.id)} and ${entry.id}`);
        seen.set(skill.id, entry.id);
      }
    }
  }
  for (const skill of catalog.skills) assert.ok(!seen.has(skill.id), `${skill.id} is a Sigma skill`);
});

test('registry: every set in a fresh catalog keeps all its skills (N of N)', () => {
  const box = createSandbox();
  try {
    const packs = loadPackCatalog({ catalog, packageRoot, homeDir: box.home, env: box.env });
    for (const id of ['anthropic', 'design-md', 'last30days', 'financial-services']) {
      const listed = pack(id).sources.reduce((n, source) => n + source.skills.length, 0);
      assert.equal(findPack(packs, id).skills.length, listed, id);
    }
  } finally {
    box.cleanup();
  }
});

});

// ---- the picker -----------------------------------------------------------------------------

function terminal(box, keys) {
  const stdin = new PassThrough();
  stdin.isTTY = true;
  stdin.setRawMode = () => {};
  const stdout = new PassThrough();
  stdout.isTTY = true;
  stdout.columns = 110;
  stdout.rows = 30;
  stdout.getColorDepth = () => 24;
  const stderr = new PassThrough();
  let out = '';
  stdout.setEncoding('utf8');
  stdout.on('data', (chunk) => { out += chunk; });
  if (Array.isArray(keys)) {
    // Staged keys: a lone Esc must arrive on its own, or the terminal reads it as Alt+Enter.
    // readline waits 500 ms after a lone Esc before it calls it a key. The next chunk waits until the screen changes (the Esc was read),
    // not a fixed time: on a loaded PC two timers can fire in one turn and the order flips.
    const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    (async () => {
      for (const [index, chunk] of keys.entries()) {
        await sleep(60);
        if (index > 0 && keys[index - 1] === ESC) {
          const seen = out.length;
          for (let waited = 0; out.length === seen && waited < 15000; waited += 50) await sleep(50);
        }
        if (index === keys.length - 1) stdin.end(chunk); else stdin.write(chunk);
      }
    })();
  } else {
    queueMicrotask(() => stdin.end(keys));
  }
  return { stdin, stdout, stderr, env: { ...box.env, TERM: 'xterm-256color' }, text: () => out.replace(/\x1b\[[0-9;?]*[A-Za-z]/g, '') };
}


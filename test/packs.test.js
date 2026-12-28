import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { describeRoots, resolveAgentRoots, suggestAgents } from '../src/agents.js';
import { findPackageRoot, getCatalog } from '../src/catalog.js';
import {
  listGlobalDestinationGroups,
  listProjectDestinationGroups,
  loadHostRegistry,
} from '../src/destinations.js';
import { findPack, loadPackCatalog, resolveSelection } from '../src/packs.js';
import { ACME_PACK, createSandbox, writeSkills, writeUserConfig } from './pack-fixtures.js';

const packageRoot = findPackageRoot();
const catalog = getCatalog(packageRoot);

function load(box, extra) {
  if (extra) writeUserConfig(box.home, extra);
  return loadPackCatalog({ catalog, packageRoot, homeDir: box.home, env: box.env });
}

test('packs: the registry lists the bundled Sigma pack and the forty-four outside packs', () => {
  const box = createSandbox();
  try {
    const packs = load(box);
    assert.deepEqual(packs.packs.map((pack) => pack.id), ['sigma', 'mattpocock', 'threejs', 'hyperframes', 'minimax-h3', 'anthropic', 'design-md', 'last30days', 'financial-services', 'tstack', 'superpowers', 'impeccable', 'security-audit', 'anatomy', 'diagram-design', 'taste-skill', 'ponytail', 'anthropic-engineering', 'agent-skills', 'caveman', 'claude-red', 'dev-browser', 'emil-kowalski', 'marketingskills', 'linkedin', 'i-have-adhd', 'baoyu', 'gamedev', 'monorepo-doctor', 'design-kit', 'motion-kit', 'engineering-kit', 'threejs-graphics', 'threejs-games', 'pstack', 'karpathy', 'comfyui-nodes', 'claude-plugins', 'trading', 'frontend', 'nano-coding', 'blender-arjun', 'blender-el4cteo', 'local']);
    const sigma = findPack(packs, 'sigma');
    assert.equal(sigma.skills.length, catalog.skills.length);
    assert.ok(sigma.skills.every((skill) => skill.kind === 'bundled'));
    assert.equal(findPack(packs, 'matt').id, 'mattpocock');
    assert.equal(findPack(packs, 'THREE').id, 'threejs');
    assert.ok(findPack(packs, 'mattpocock').skills.some((skill) => skill.id === 'tdd'));
    assert.equal(findPack(packs, 'threejs').skills.length, 13);
    assert.ok(findPack(packs, 'hyperframes').skills.some((skill) => skill.id === 'hyperframes'));
    assert.ok(findPack(packs, 'hyperframes').skills.some((skill) => skill.id === 'cut-silences'), 'the student kit is part of the HyperFrames pack');
    // #273: the top-10 packs of October 2026, each pinned; anatomy is the one whose skill is the repo root
    assert.equal(findPack(packs, 'superpowers').skills.length, 15);
    assert.equal(findPack(packs, 'ponytail').skills.length, 7);
    for (const id of ['impeccable', 'security-audit', 'anatomy', 'diagram-design', 'taste-skill', 'frontend', 'nano-coding']) assert.equal(findPack(packs, id).skills.length, 1, id);
    assert.equal(findPack(packs, 'anatomy').skills[0].source.rootSkill, 'anatomy');
    assert.equal(findPack(packs, 'arjun988').skills.length, 16);
    assert.equal(findPack(packs, 'el4cteo').skills.length, 28);
    assert.equal(findPack(packs, 'nano').id, 'nano-coding');
    assert.deepEqual(findPack(packs, 'nano-coding').skills.map((skill) => skill.id), ['nano-coding']);
    assert.equal(findPack(packs, 'obra').id, 'superpowers');
    // #408: one pack per category holds several one-skill repos; three of the four skills are their repo root
    assert.deepEqual(findPack(packs, 'design-kit').skills.map((skill) => skill.id), ['logo-design', 'lieflat-charts']);
    assert.deepEqual(findPack(packs, 'motion-kit').skills.map((skill) => skill.id), ['pixel2motion', 'line-art-animation']);
    assert.deepEqual(findPack(packs, 'engineering-kit').skills.map((skill) => skill.id), ['inference-optimisation']);
    assert.equal(findPack(packs, 'logo').id, 'design-kit');
    assert.equal(findPack(packs, 'animation').id, 'motion-kit');
    assert.equal(findPack(packs, 'inference').id, 'engineering-kit');
    // N696: two three.js packs with routers, pstack (Matt Pocock owns tdd and teach, so pstack's are renamed), Karpathy
    assert.ok(findPack(packs, 'threejs-graphics').skills.some((skill) => skill.id === 'threejs-skill-router'));
    assert.ok(findPack(packs, 'majid').skills.some((skill) => skill.id === 'threejs-game-director'));
    const pstack = findPack(packs, 'poteto').skills.map((skill) => skill.id);
    assert.ok(pstack.includes('poteto-mode') && pstack.includes('pstack-tdd') && pstack.includes('pstack-teach') && !pstack.includes('tdd'));
    assert.deepEqual(findPack(packs, 'karpathy').skills.map((skill) => skill.id), ['karpathy-guidelines']);
    // N709: ComfyUI custom nodes (9), Anthropic's official plugins (62 upstream: three names stay with their first owner,
    // and the three chat plugins' access and configure get the plugin's name in front), trading skills (81)
    assert.equal(findPack(packs, 'comfyui').skills.length, 9);
    const plugins = findPack(packs, 'claude-plugins-official').skills.map((skill) => skill.id);
    assert.equal(plugins.length, 59);
    assert.ok(plugins.includes('telegram-access') && plugins.includes('claude-security') && !plugins.includes('access') && !plugins.includes('skill-creator'));
    assert.equal(findPack(packs, 'tradermonty').skills.length, 81);
    assert.equal(findPack(packs, 'nope'), null);
  } finally {
    box.cleanup();
  }
});

test('mattpocock pack: takes every skill in upstream skills/in-progress and is pinned to the newest upstream commit (#268 followed the head)', () => {
  const box = createSandbox();
  try {
    const matt = findPack(load(box), 'mattpocock');
    const ids = matt.skills.map((skill) => skill.id);
    for (const id of ['chief-of-staff', 'claude-handoff', 'loop-me', 'setup-ts-deep-modules', 'software-factory', 'writing-beats', 'writing-fragments', 'writing-shape']) {
      assert.ok(ids.includes(id), `${id} is in the mattpocock pack`);
    }
    assert.match(matt.sources[0].ref, /^[0-9a-f]{40}$/, 'a full commit, so a project installs the same skills each time');
  } finally {
    box.cleanup();
  }
});

test('tstack pack: pinned to one upstream commit, found by its alias, and lists the nine skills', () => {
  const box = createSandbox();
  try {
    const packs = load(box);
    assert.equal(findPack(packs, 'theo').id, 'tstack');
    assert.deepEqual(findPack(packs, 'tstack').skills.map((skill) => skill.id), [
      'babysit-pr', 'catch-up', 'council', 'file-pr', 'full-send', 'full-stop', 'modernize', 'sol-loop', 'takeover',
    ]);
    const entry = JSON.parse(fs.readFileSync(path.join(packageRoot, 'registry', 'packs.json'), 'utf8')).packs.find((pack) => pack.id === 'tstack');
    assert.match(entry.sources[0].ref, /^[0-9a-f]{40}$/, 'a full commit, never the head');
  } finally {
    box.cleanup();
  }
});

test('packs: Local is unavailable until a folder is set, then lists its skills; a prefix keeps only matching ids', () => {
  const box = createSandbox();
  try {
    let packs = load(box);
    const own = findPack(packs, 'own');
    assert.equal(own.available, false);
    assert.match(own.note, /SIGMA_LOCAL_SKILLS_DIR/);

    const folder = path.join(box.root, 'skills-folder');
    writeSkills(folder, { 'studio-film': 'Make films.', 'studio-audio': 'Make audio.', 'unrelated-skill': 'Other.' }, '.');
    packs = load(box, { dirs: { local: folder } });
    const found = findPack(packs, 'local');
    assert.equal(found.available, true);
    assert.deepEqual(found.skills.map((skill) => skill.id), ['studio-audio', 'studio-film', 'unrelated-skill']);
    assert.equal(found.skills[0].description, 'Make audio.');

    const viaEnv = loadPackCatalog({ catalog, packageRoot, homeDir: path.join(box.root, 'other-home'), env: { ...box.env, SIGMA_LOCAL_SKILLS_DIR: folder } });
    assert.equal(findPack(viaEnv, 'local').skills.length, 3);

    const studio = { id: 'studio', title: 'Studio', sources: [{ type: 'dir', path: folder, prefix: 'studio-' }] };
    const prefixed = load(box, { packs: [studio] });
    assert.deepEqual(findPack(prefixed, 'studio').skills.map((skill) => skill.id), ['studio-audio', 'studio-film']);
  } finally {
    box.cleanup();
  }
});

test('packs: the owner config can add a whole pack', () => {
  const box = createSandbox();
  try {
    const packs = load(box, { packs: [ACME_PACK] });
    assert.deepEqual(findPack(packs, 'ac').skills.map((skill) => skill.id), ['alpha', 'beta']);
    assert.equal(packs.skills.get('alpha').pack, 'acme');
  } finally {
    box.cleanup();
  }
});

test('packs: a broken owner config stops with the file name', () => {
  const box = createSandbox();
  try {
    fs.mkdirSync(path.join(box.home, '.sigmaskills'));
    fs.writeFileSync(path.join(box.home, '.sigmaskills', 'packs.json'), '{ not json');
    assert.throws(() => load(box), /packs\.json/);
  } finally {
    box.cleanup();
  }
});

test('packs: resolveSelection joins presets and skill ids and reports what it cannot use', () => {
  const box = createSandbox();
  try {
    const packs = load(box, { packs: [ACME_PACK] });
    const picked = resolveSelection(packs, { presets: ['sigma,ac', 'nope'], skillIds: ['tdd', 'alpha', 'missing'] });
    assert.equal(picked.skills.length, catalog.skills.length + 2 + 1, 'sigma + acme(2) + tdd; alpha is not repeated');
    assert.deepEqual(picked.unknownPresets, ['nope']);
    assert.deepEqual(picked.unknownSkills, ['missing']);

    const own = resolveSelection(packs, { presets: ['local'] });
    assert.equal(own.skills.length, 0);
    assert.deepEqual(own.unavailable.map((pack) => pack.id), ['local']);

    const all = resolveSelection(packs, { presets: ['all'] });
    assert.ok(all.skills.length > 80);
    assert.deepEqual(all.unavailable, [], 'all skips unavailable packs without complaint');

    const core = resolveSelection(packs, { presets: ['core'] });
    const sigma = packs.packs.find((pack) => pack.id === 'sigma').skills.map((skill) => skill.id);
    const matt = packs.packs.find((pack) => pack.id === 'mattpocock').skills.map((skill) => skill.id);
    const pack = (id) => packs.packs.find((p) => p.id === id).skills.map((skill) => skill.id);
    assert.deepEqual(core.skills.map((skill) => skill.id), [...sigma, ...matt, ...['tstack', 'anatomy', 'design-kit', 'motion-kit', 'engineering-kit', 'frontend'].flatMap(pack)],
      'core is every Sigma skill plus the Matt Pocock, tstack, Anatomy, Design Kit, Motion Kit, Engineering Kit and Frontend packs');
  } finally {
    box.cleanup();
  }
});

test('packs: design-pack is impeccable, taste-skill and frontend in one flag, and `design` stays design-md', () => {
  const box = createSandbox();
  try {
    const packs = load(box);
    const ids = (preset) => resolveSelection(packs, { presets: [preset] }).skills.map((skill) => skill.id);
    const pack = (id) => packs.packs.find((p) => p.id === id).skills.map((skill) => skill.id);
    assert.deepEqual(ids('design-pack'), [...pack('impeccable'), ...pack('taste-skill'), ...pack('frontend')]);
    assert.equal(ids('design-pack').length, 3);
    assert.deepEqual(resolveSelection(packs, { presets: ['design'] }).wholeLimited.map((p) => p.id), ['design-md']);
  } finally {
    box.cleanup();
  }
});

test('agents: friendly names resolve to destination roots and the universal root is always kept', () => {
  const box = createSandbox();
  try {
    const registry = loadHostRegistry(packageRoot);
    const groups = listProjectDestinationGroups({ registry, projectRoot: box.project, env: box.env });
    const claude = resolveAgentRoots(['claude'], groups);
    assert.deepEqual(claude.roots.sort(), ['.agents/skills', '.claude/skills']);
    assert.deepEqual(claude.unknown, []);

    const many = resolveAgentRoots(['codex,gemini', 'agy', 'pi', 'cursor', 'opencode'], groups);
    assert.deepEqual(many.roots, ['.agents/skills'], 'these hosts all read .agents/skills');
    assert.deepEqual(many.hosts.map((host) => host.id).sort(), ['antigravity-cli', 'codex', 'cursor', 'gemini-cli', 'opencode', 'pi']);

    const bad = resolveAgentRoots(['claud', 'claude'], groups);
    assert.deepEqual(bad.unknown, ['claud']);
    assert.ok(suggestAgents('claud', groups).includes('claude-code'));

    const every = resolveAgentRoots(['*'], groups);
    assert.ok(every.roots.length > 20);
  } finally {
    box.cleanup();
  }
});

test('agents: global groups resolve the same friendly names', () => {
  const box = createSandbox();
  try {
    const registry = loadHostRegistry(packageRoot);
    const groups = listGlobalDestinationGroups({ registry, homeDir: box.home, env: box.env });
    const claude = resolveAgentRoots(['claude'], groups);
    assert.ok(claude.roots.includes('.claude/skills'));
    const names = describeRoots(groups);
    assert.match(names.get('.agents/skills'), /Codex/);
    assert.equal(names.get('.claude/skills'), 'Claude Code');
  } finally {
    box.cleanup();
  }
});

test('packs: the per-project packs are registered and every outside source is pinned', () => {
  const box = createSandbox();
  try {
    const packs = load(box);
    for (const id of ['mattpocock', 'threejs', 'hyperframes']) {
      const pack = findPack(packs, id);
      assert.ok(pack.skills.length > 0, `${id} lists skills`);
      for (const source of pack.sources) assert.match(source.ref, /^([0-9a-f]{40}|v\d[\w.]*)$/, `${id} ${source.repo} is pinned`);
    }
  } finally {
    box.cleanup();
  }
});

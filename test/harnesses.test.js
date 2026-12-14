import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { ROOT, SOURCE, TARGETS, copyPath } from '../scripts/sync-harnesses.js';
import {
  HARNESS_REGISTRY_PATH,
  REQUIRED_HARNESS_IDS,
  checkHarnesses,
} from '../scripts/check-harnesses.mjs';
import { loadHostRegistry, listProjectDestinationGroups } from '../src/destinations.js';
import { resolveAgentRoots } from '../src/agents.js';

const source = fs.readFileSync(path.join(ROOT, SOURCE), 'utf8');
const skillMarkdown = (skill) =>
  fs.readdirSync(path.join(ROOT, skill), { recursive: true })
    .filter((f) => f.endsWith('.md'))
    .map((f) => [path.join(skill, f).replaceAll('\\', '/'), fs.readFileSync(path.join(ROOT, skill, f), 'utf8')]);
const skills = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.json'), 'utf8')).skills.map((s) => s.id);

test('every skill that starts agents ships a byte-exact copy of registry/harnesses.md (run npm run harnesses:sync)', () => {
  for (const skill of TARGETS) {
    assert.equal(fs.readFileSync(path.join(ROOT, copyPath(skill)), 'utf8'), source, `${copyPath(skill)} drifted`);
  }
});

test('no skill keeps a harnesses.md the sync script does not own', () => {
  for (const skill of skills.filter((s) => !TARGETS.includes(s))) {
    assert.ok(!skillMarkdown(skill).some(([f]) => f.endsWith('/harnesses.md')), `${skill} has its own harnesses.md`);
  }
});

test('every target skill links its harnesses.md', () => {
  for (const skill of TARGETS) {
    const linked = skillMarkdown(skill).some(([f, text]) => !f.endsWith('/harnesses.md') && text.includes('harnesses.md)'));
    assert.ok(linked, `${skill} never links harnesses.md`);
  }
});

test('the source holds all 8 first-class harnesses, the T3 Code bridge and the Antigravity quota rule', () => {
  for (const fact of [
    'acp-mcp-call delegate_task',
    '$env:T3_ACP_MCP_CALL delegate_task -',
    'T3_ACP_MCP_NODE',
    'orchestrator_capabilities',
    'watch_pull_request',
    '**1x quota**',
    '**4x quota**',
    '`agy --agent <name>`',
    '`.agents/agents/*`',
    'invoke_subagent',
    'spawn_agent',
    '`Agent`',
    'subagent_fork',
    'interrupt_agent',
    'dsh --profile headless',
    'pause`, `resume` and `clear` do not exist',
  ]) {
    assert.ok(source.includes(fact), `registry/harnesses.md lost: ${fact}`);
  }
  for (const host of ['Claude Code', 'Codex', 'DeepSeek Harness', 'Antigravity', 'T3 Code', 'Cursor', 'OpenCode', 'pi', 'Gemini CLI']) {
    assert.match(source, new RegExp(`^\\| ${host}[ ,|/]`, 'm'), `no row for ${host}`);
  }
});

test('harness facts live only in harnesses.md: no other skill file repeats the quota rule or the bridge', () => {
  for (const skill of skills) {
    for (const [file, text] of skillMarkdown(skill)) {
      if (file.endsWith('/harnesses.md')) continue;
      assert.doesNotMatch(text, /\b[14]x quota\b(?! rule)|acp-mcp-call|T3_ACP_MCP/, `${file} repeats a harnesses.md fact: link it instead`);
    }
  }
});

test('harnesses:check validates all 8 harnesses, metadata schema, sync parity and public safety', () => {
  const reg = JSON.parse(fs.readFileSync(path.join(ROOT, HARNESS_REGISTRY_PATH), 'utf8'));
  const latestChecked = reg.harnesses.map((h) => h.lastChecked).sort().at(-1);
  // Anchor `now` at latestChecked so CI passes deterministically on historical commits; CLI uses wall clock.
  const res = checkHarnesses({ rootDir: ROOT, now: new Date(`${latestChecked}T12:00:00Z`) });
  assert.equal(res.ok, true, res.errors.join('\n'));
  assert.deepEqual(
    res.harnesses.map((h) => h.id).sort(),
    [...REQUIRED_HARNESS_IDS].sort(),
  );
});

test('harnesses:check flags stale metadata, synced-copy drift, and leaked private paths', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sigma-harnesses-check-'));
  try {
    // Copy only the files checkHarnesses inspects.
    for (const rel of [
      HARNESS_REGISTRY_PATH,
      SOURCE,
      'sigmaloop/SKILL.md',
      'sigmaloop/references/hosts.md',
      'sigmaclimb/references/run.md',
      'sigmasetup/references/packs/sigma.md',
      ...TARGETS.map((s) => copyPath(s)),
    ]) {
      const dst = path.join(tmp, rel);
      fs.mkdirSync(path.dirname(dst), { recursive: true });
      fs.copyFileSync(path.join(ROOT, rel), dst);
    }

    // 1. Stale date (> maxAgeDays) fails.
    const stale = checkHarnesses({ rootDir: tmp, now: new Date('2027-06-01T00:00:00Z'), maxAgeDays: 60 });
    assert.equal(stale.ok, false);
    assert.ok(stale.errors.some((e) => e.includes('stale metadata')), stale.errors.join('\n'));

    // 2. Drifted copy fails.
    fs.appendFileSync(path.join(tmp, copyPath('sigmaloop')), '\ndrift\n');
    const drifted = checkHarnesses({ rootDir: tmp, now: new Date('2026-12-15T00:00:00Z') });
    assert.equal(drifted.ok, false);
    assert.ok(drifted.errors.some((e) => e.includes('drifted from registry/harnesses.md')), drifted.errors.join('\n'));

    // 3. Leaked private paths (Windows backslash/forward-slash & macOS/Linux home) fail.
    fs.appendFileSync(path.join(tmp, 'sigmaloop/references/hosts.md'), '\nC:/Users/alice/secret\n/Users/bob/notes\n');
    const leaked = checkHarnesses({ rootDir: tmp, now: new Date('2026-12-15T00:00:00Z') });
    assert.equal(leaked.ok, false);
    assert.ok(leaked.errors.some((e) => e.includes('Windows user path')), leaked.errors.join('\n'));
    assert.ok(leaked.errors.some((e) => e.includes('Unix/macOS home user path')), leaked.errors.join('\n'));
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('deepseek-harness (dsh) is registered as a first-class universal host in the installer', () => {
  const registry = loadHostRegistry(ROOT);
  const dsh = registry.hosts.find((h) => h.id === 'deepseek-harness');
  assert.ok(dsh, 'deepseek-harness missing from loadHostRegistry');
  assert.equal(dsh.destinations.project.path, '.agents/skills');

  const groups = listProjectDestinationGroups({
    registry,
    projectRoot: path.join(os.tmpdir(), 'sigma-dsh-host'),
    env: {},
  });
  const resolved = resolveAgentRoots(['dsh'], groups);
  assert.deepEqual(resolved.unknown, []);
  assert.ok(resolved.hosts.some((h) => h.id === 'deepseek-harness'));
  assert.ok(resolved.roots.includes('.agents/skills'));
});

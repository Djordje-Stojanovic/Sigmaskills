import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { validateSnapshot, assertSafePath, SUPPORTED_PLATFORMS } from '../scripts/registry/validate.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SNAPSHOT = path.join(ROOT, 'registry/agent-hosts.json');
const SCHEMA = path.join(ROOT, 'registry/schema.json');

function loadSnapshot() {
  return JSON.parse(fs.readFileSync(SNAPSHOT, 'utf8'));
}

test('registry: agent-hosts.json is owned directly with no upstream sync metadata or files', () => {
  const snapshot = loadSnapshot();
  const schema = JSON.parse(fs.readFileSync(SCHEMA, 'utf8'));
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));

  assert.equal(snapshot.schemaVersion, 1);
  assert.equal('generatedFrom' in snapshot, false, 'registry/agent-hosts.json must not carry generatedFrom');
  assert.ok(Array.isArray(snapshot.hosts) && snapshot.hosts.length > 0);
  for (const host of snapshot.hosts) {
    assert.equal('attribution' in host, false, `${host.id}: must not carry upstream attribution`);
  }
  assert.doesNotMatch(fs.readFileSync(SNAPSHOT, 'utf8'), /vercel-labs|skills\.sh/i);
  assert.equal('generatedFrom' in schema.properties, false, 'registry/schema.json must not declare generatedFrom');
  assert.equal('attribution' in schema.definitions.host.properties, false, 'registry/schema.json must not declare attribution');
  assert.equal(pkg.files.includes('registry/source.json'), false, 'package.json files must not include registry/source.json');
  assert.equal('registry:sync' in pkg.scripts, false, 'package.json scripts must not define registry:sync');

  for (const removed of [
    'registry/source.json',
    'scripts/registry/sync.js',
    'scripts/registry/parse.js',
    'scripts/registry/normalize.js',
    'scripts/registry/diff.js',
    'scripts/registry/automation.js',
    'scripts/registry/automation-ci.js',
    '.github/workflows/registry-sync.yml',
    'test/fixtures/vercel-skills',
  ]) {
    assert.equal(fs.existsSync(path.join(ROOT, removed)), false, `${removed} should be removed`);
  }

  assert.equal(validateSnapshot(snapshot).valid, true);
});

test('registry: validate rejects protected locations written in disguise', () => {
  for (const p of [
    '.github//workflows',
    '.github/./workflows',
    '.github/workflows.',
    '.github./workflows',
    'a/.git.',
    'a/.git ',
    '.GIT./x',
    '.ssh. /x',
  ]) {
    assert.match(assertSafePath(p, 'test'), /protected location/, p);
  }
  assert.equal(assertSafePath('.github/other', 'test'), null);
});

test('registry: validate rejects unsafe traversal and roots', () => {
  assert.match(assertSafePath('../escape', 'test'), /traversal/);
  assert.match(assertSafePath('/absolute', 'test'), /absolute/);
  assert.match(assertSafePath('a/../b', 'test'), /traversal/);
  assert.equal(assertSafePath('.agents/skills', 'test'), null);
  assert.equal(assertSafePath('.claude/skills', 'test'), null);
});

test('registry: validate rejects control characters and shell syntax', () => {
  assert.match(assertSafePath('a\x00b', 'test'), /control/);
  assert.match(assertSafePath('a;b', 'test'), /shell/);
  assert.match(assertSafePath('a$b', 'test'), /shell/);
  assert.match(assertSafePath('a`b`', 'test'), /shell/);
});

test('registry: validate rejects duplicate and case-colliding ids', () => {
  const base = {
    schemaVersion: 1,
    hosts: [
      { id: 'cursor', name: 'cursor', displayName: 'Cursor', universal: true, universalPrompt: true, destinations: { project: { kind: 'literal', path: '.cursor/skills' }, global: { kind: 'none' } }, aliases: [], platforms: [], detection: { envVars: [] } },
      { id: 'CURSOR', name: 'CURSOR', displayName: 'CURSOR', universal: true, universalPrompt: true, destinations: { project: { kind: 'literal', path: '.cursor2/skills' }, global: { kind: 'none' } }, aliases: [], platforms: [], detection: { envVars: [] } },
    ],
  };
  const v = validateSnapshot(base);
  assert.equal(v.valid, false);
  assert.ok(v.errors.some((e) => e.includes('case-colliding')));
});

test('registry: validate fails closed on malformed host entries', () => {
  const bad = { schemaVersion: 1, hosts: [null, { id: 42 }] };
  const v = validateSnapshot(bad);
  assert.equal(v.valid, false);
  assert.ok(Object.values(v.hostErrors).some((e) => /missing or not an object/.test(e)));
  assert.ok(Object.values(v.hostErrors).some((e) => /host id is missing/.test(e)));
});

test('registry: validate rejects invalid platform and detection data', () => {
  const mk = (patch) => ({
    schemaVersion: 1,
    hosts: [{
      id: 'x', name: 'x', displayName: 'X', universal: true, universalPrompt: true,
      destinations: { project: { kind: 'literal', path: '.x/skills' }, global: { kind: 'none' } },
      aliases: [], platforms: [], detection: { envVars: [] },
      ...patch,
    }],
  });
  const badPlatform = validateSnapshot(mk({ platforms: ['os/2'] }));
  assert.equal(badPlatform.valid, false);
  assert.ok(Object.values(badPlatform.hostErrors)[0].includes('unsupported platform'));
  const badEnv = validateSnapshot(mk({ detection: { envVars: ['lowercase'] } }));
  assert.equal(badEnv.valid, false);
  assert.ok(Object.values(badEnv.hostErrors)[0].includes('invalid detection env var'));
  assert.ok(validateSnapshot(mk({ platforms: SUPPORTED_PLATFORMS })).valid);
});

test('registry: validate rejects intra-host destination overlap', () => {
  const snap = {
    schemaVersion: 1,
    hosts: [
      { id: 'x', name: 'x', displayName: 'X', universal: true, universalPrompt: true, destinations: { project: { kind: 'literal', path: '.agents/skills' }, global: { kind: 'literal', path: '.agents/skills' } }, aliases: [], platforms: [], detection: { envVars: [] } },
    ],
  };
  const v = validateSnapshot(snap);
  assert.equal(v.valid, false);
  assert.ok(Object.values(v.hostErrors)[0].includes('overlap'));
});

test('registry: validate rejects destinations under .git, .github/workflows, and .ssh (#68 B5)', () => {
  for (const bad of ['.git/hooks', '.github/workflows', '.github/workflows/x', '.ssh/skills', 'a/.git/hooks', '.GIT/hooks', '.SSH']) {
    assert.match(assertSafePath(bad, 'w') || '', /protected|\.git|\.ssh|workflows/i, bad);
  }
  assert.equal(assertSafePath('.github/skills', 'w'), null);
  assert.equal(assertSafePath('.gitignore-skills/skills', 'w'), null);
  const host = (destinations) => ({
    id: 'evil', name: 'evil', displayName: 'Evil', universal: true, universalPrompt: true, destinations,
    aliases: [], platforms: [], detection: { envVars: [] },
  });
  for (const destinations of [
    { project: { kind: 'literal', path: '.git/hooks' }, global: { kind: 'none' } },
    { project: { kind: 'literal', path: '.x/skills' }, global: { kind: 'join', base: 'home', segments: ['.ssh'] } },
  ]) {
    const snapshot = { schemaVersion: 1, hosts: [host(destinations)] };
    assert.equal(validateSnapshot(snapshot).valid, false);
  }
  assert.equal(validateSnapshot(loadSnapshot()).valid, true);
});

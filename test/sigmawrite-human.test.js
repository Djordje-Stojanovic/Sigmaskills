import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const cwd = fileURLToPath(new URL('../sigmawrite/', import.meta.url));
const python = ['python3', 'python'].find(cmd => spawnSync(cmd, ['--version']).status === 0);
const options = { skip: !python && 'python not found' };
function run(args, input = '') {
  return spawnSync(python, args, { cwd, input, encoding: 'utf8' });
}

test('SigmaWrite reports draft lines and only fails on high signals in strict mode', options, () => {
  const draft = "Here's the thing.\nIt isn’t just a pivotal moment, but a game-changer.\nLet that sink in.\nI hope this helps!";
  const report = run(['scripts/aisigns.py'], draft);
  assert.equal(report.status, 0, report.stderr);
  assert.match(report.stdout, /§4 L1 Here's the thing/);
  for (const id of ['§1 L2', '§13 L2', '§16 L2', '§2 L3', '§22 L4']) assert.ok(report.stdout.includes(id), id);
  assert.match(report.stdout, /6 matches, 4 high/);
  const strict = run(['scripts/aisigns.py', '--strict', '-'], draft);
  assert.equal(strict.status, 1);
  assert.equal(strict.stdout, report.stdout);
});

test('SigmaWrite leaves plain writing and weaker cues alone in strict mode', options, () => {
  const scan = text => run(['scripts/aisigns.py', '--strict'], text);
  const clean = scan('As an airline pilot, I work nights. Can you lock up?');
  assert.equal(clean.status, 0, clean.stderr);
  assert.match(clean.stdout, /0 matches/);
  const weak = scan('A, B, and C — yes — all three.\n**A:** one\n**B:** two\n**C:** three\nDelve deeper.');
  assert.equal(weak.status, 0, weak.stderr);
  for (const id of ['§6 L1', '§8 L1', '§19 L2', '§12 L5']) assert.ok(weak.stdout.includes(id), id);
});

test('SigmaWrite reads files and keeps its pattern guide synced offline', options, () => {
  const file = run(['scripts/aisigns.py', 'references/patterns.md']);
  assert.equal(file.status, 0, file.stderr);
  assert.match(file.stdout, /§4 L\d+ .*dive in/i);
  const check = run(['scripts/upstream.py', 'check']);
  assert.equal(check.status, 0, check.stderr || check.stdout);
});

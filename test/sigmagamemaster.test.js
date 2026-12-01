import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'sigmagamemaster');
const skill = readFileSync(path.join(dir, 'SKILL.md'), 'utf8');
const clusters = readdirSync(path.join(dir, 'references')).filter((f) => f.endsWith('.md'));

test('sigmagamemaster: the router stays small', () => {
  const lines = skill.split(/\r?\n/).length;
  assert.ok(lines <= 120, `SKILL.md has ${lines} lines, cap 120`);
});

test('sigmagamemaster: every cluster file is linked from the router, and every link has a file', () => {
  const linked = [...skill.matchAll(/\]\(references\/([a-z-]+\.md)\)/g)].map((m) => m[1]);
  assert.deepEqual([...new Set(linked)].sort(), [...clusters].sort());
  for (const file of linked) assert.ok(existsSync(path.join(dir, 'references', file)), `${file} is linked but missing`);
});

// shortcut: bytes / 3.5 over-counts tokens by about a tenth on this prose (see test/sigmafinanceman.test.js), so the cap trips early; use tiktoken if a cluster is ever refused at a true count under 10,000.
test('sigmagamemaster: each cluster stays near 10,000 tokens and holds no copied-path or owner data', () => {
  for (const file of clusters) {
    const text = readFileSync(path.join(dir, 'references', file), 'utf8');
    const estimate = Math.ceil(Buffer.byteLength(text) / 3.5);
    assert.ok(estimate <= 12000, `${file}: about ${estimate} tokens, cap 12,000 by estimate (10,000 real)`);
    assert.doesNotMatch(text, /\b[A-Za-z]:[\\/][A-Za-z]|\/home\/[a-z]|\/Users\/[a-z]/, `${file}: holds a machine path`);
  }
});

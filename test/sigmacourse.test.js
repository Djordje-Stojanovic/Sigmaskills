import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const skill = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'sigmacourse');
const read = (rel) => fs.readFileSync(path.join(skill, rel), 'utf8');
const docs = ['SKILL.md', ...fs.readdirSync(path.join(skill, 'references')).map((f) => `references/${f}`)];

test('sigmacourse: every numbered lessons.md pointer names a lesson that exists', () => {
  const lessons = new Set([...read('references/lessons.md').matchAll(/^(\d+)\. \*\*/gm)].map((m) => Number(m[1])));
  const pointers = docs.flatMap((rel) =>
    [...read(rel).matchAll(/`lessons\.md`,? (?:rule )?(\d+)/g)].map((m) => ({ rel, n: Number(m[1]) })));
  assert.ok(pointers.length > 0, 'expected at least one numbered lessons.md pointer');
  const broken = pointers.filter((p) => !lessons.has(p.n)).map((p) => `${p.rel} -> lessons.md ${p.n}`);
  assert.deepEqual(broken, []);
});

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { loopFileProblems } from '../scripts/check-loop-file.js';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => fs.readFileSync(path.join(ROOT, 'sigmaloop', file), 'utf8').replace(/\r\n/g, '\n');
const template = read('references/loop-file.md').match(/^## Template\n[\s\S]*?^```markdown\n([\s\S]*?)^```/m)?.[1] ?? '';

test('the one-agent template opens with the goal and score, says how much to test, and leaves room to fill', () => {
  assert.deepEqual(loopFileProblems(template, { maxWords: 340 }), []);
});

test('a loop file that opens with process, runs long or carries crew rules is reported', () => {
  const bad = template.replace('## Goal', '## Stance').replace('## Cap', `## Cap\nThe watchdog wakes ${'on '.repeat(400)}`).replace(/^- \*\*Testing.*\n/m, '');
  assert.equal(loopFileProblems(bad).length, 4);
});

test('a reworded testing line that keeps the meaning is accepted', () => {
  const reworded = template.replace(/^- \*\*Testing.*$/m, '- Test changes via `t <filter>`, then the full check once at Finish. Retry failures only.');
  assert.deepEqual(loopFileProblems(reworded), []);
});

test('SKILL.md gives each first-class harness a start line', () => {
  const rows = read('SKILL.md').split('\n').filter((l) => /^\| .*(\/goal|plain)/.test(l)).join('\n');
  for (const name of ['Claude Code', 'Codex', 'DeepSeek Harness', 'Antigravity', 'Pi', 'T3 Code', 'Cursor', 'OpenCode']) {
    assert.match(rows, new RegExp(`^\\| ${name}`, 'm'));
  }
});

import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const script = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'sigmafinanceman', 'scripts', 'finman.py');
const python = ['python3', 'python'].find((cmd) => spawnSync(cmd, ['-c', 'import openpyxl, pptx']).status === 0);

test('sigmafinanceman: offline selftest of every model, the reverse DCF, the scenarios and the page', { skip: !python && 'python with openpyxl and python-pptx not found' }, () => {
  const r = spawnSync(python, [script, 'selftest'], { encoding: 'utf8', env: { ...process.env, FINMAN_NO_SOFFICE: '1' } });
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.match(r.stdout, /PASS {2}Reverse DCF: the implied growth gives back the price/);
  assert.match(r.stdout, /PASS {2}Post-money SAFE owns amount \/ cap/);
});

// The skill is one file, SKILL.md, with a token budget per topic on the OpenAI tokenizer (o200k_base).
// A topic runs from its `## ` heading to the next one; `heading: null` is the text above the first `## `.
// With tiktoken installed the count is exact; without it, bytes / 3.5 stands in. That over-counts this prose
// by about a tenth, so the estimate fails before the real cap does.
const BUDGET = [
  { heading: null, cap: 3000 },
  { heading: '## Grill', cap: 6000 },
  { heading: '## Method', cap: 10000 },
  { heading: '## Numbers', cap: 6000 },
  { heading: '## Stocks: valuation', cap: 18000 },
  { heading: '## Stocks: the business', cap: 17000 },
  { heading: '## Other investments', cap: 12000 },
  { heading: '## Personal finance', cap: 6000 },
  { heading: '## Buying, selling, planning', cap: 5000 },
  { heading: '## Austria', cap: 4000 },
  { heading: '## Europe and other countries', cap: 3000 },
  { heading: '## Output', cap: 10000 },
  // The installer's block every skill ends with (test/repo-invariants.test.js); the user's own text is not in the repo.
  { heading: '## Personal instructions', cap: 100 },
];
const TOTAL_CAP = 100000;

test('sigmafinanceman: each topic of SKILL.md stays within its o200k_base token budget', (t) => {
  const file = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'sigmafinanceman', 'SKILL.md');
  const topics = [{ heading: null, lines: [] }];
  let fenced = false;
  for (const line of readFileSync(file, 'utf8').split('\n')) {
    if (/^ {0,3}(```|~~~)/.test(line)) fenced = !fenced;
    if (!fenced && line.startsWith('## ')) topics.push({ heading: line.trimEnd(), lines: [] });
    topics.at(-1).lines.push(line);
  }
  assert.deepEqual(topics.map((x) => x.heading), BUDGET.map((b) => b.heading), 'the `## ` headings must be exactly the budget list, in its order');

  const texts = topics.map((x) => x.lines.join('\n'));
  const code = [
    'import json, sys, tiktoken',
    'e = tiktoken.get_encoding("o200k_base")',
    'print(json.dumps([len(e.encode(s)) for s in json.load(sys.stdin)]))',
  ].join('\n');
  let counts;
  for (const cmd of ['python3', 'python']) {
    const r = spawnSync(cmd, ['-c', code], { input: JSON.stringify(texts), encoding: 'utf8' });
    if (r.status === 0) {
      counts = JSON.parse(r.stdout);
      break;
    }
  }
  const how = counts ? 'tiktoken o200k_base' : 'tiktoken not installed: estimate from bytes / 3.5 (pip install tiktoken for the exact count)';
  counts ??= texts.map((s) => Math.ceil(Buffer.byteLength(s) / 3.5));

  const over = [];
  BUDGET.forEach(({ heading, cap }, i) => {
    const name = heading ?? '(above the first ##)';
    t.diagnostic(`${name}: ${counts[i]}/${cap}`);
    if (counts[i] > cap) over.push(`${name}: ${counts[i]}/${cap}`);
  });
  const total = counts.reduce((a, b) => a + b, 0);
  t.diagnostic(`total: ${total}/${TOTAL_CAP} (${how})`);
  if (total > TOTAL_CAP) over.push(`total: ${total}/${TOTAL_CAP}`);
  assert.deepEqual(over, [], `over budget (${how})`);
});

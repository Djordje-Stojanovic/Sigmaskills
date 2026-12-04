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
// Heading order is always enforced; exact token caps run when tiktoken is installed and skip cleanly when absent.
const BUDGET = [
  { heading: null, cap: 4800 },
  { heading: '## Grill', cap: 5300 },
  { heading: '## Method', cap: 15500 },
  { heading: '## Numbers', cap: 8750 },
  { heading: '## Stocks: valuation', cap: 19500 },
  { heading: '## Stocks: the business', cap: 16450 },
  { heading: '## Other investments', cap: 11000 },
  { heading: '## Personal finance', cap: 6300 },
  { heading: '## Buying, selling, planning', cap: 4300 },
  { heading: '## Austria', cap: 5300 },
  { heading: '## Europe and other countries', cap: 3000 },
  { heading: '## Output', cap: 6850 },
  // The installer's block every skill ends with (test/repo-invariants.test.js); the user's own text is not in the repo.
  { heading: '## Personal instructions', cap: 500 },
];
const TOTAL_CAP = 105600;

test('sigmafinanceman: each topic of SKILL.md stays within its o200k_base token budget', (t) => {
  const file = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'sigmafinanceman', 'SKILL.md');
  const raw = readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const topics = [{ heading: null, lines: [] }];
  let fenced = false;
  for (const line of raw.split('\n')) {
    if (/^ {0,3}(```|~~~)/.test(line)) fenced = !fenced;
    if (!fenced && line.startsWith('## ')) topics.push({ heading: line.trimEnd(), lines: [] });
    topics.at(-1).lines.push(line);
  }
  assert.deepEqual(topics.map((x) => x.heading), BUDGET.map((b) => b.heading), 'the `## ` headings must be exactly the budget list, in its order');

  const texts = topics.map((x) => x.lines.join('\n'));
  const env = { ...process.env, PYTHONUTF8: '1' };
  const tiktokenPython = ['python3', 'python'].find(
    (cmd) => spawnSync(cmd, ['-c', 'import tiktoken'], { env }).status === 0,
  );
  if (!tiktokenPython) {
    const msg = 'tiktoken not installed; install tiktoken for exact o200k_base budget check';
    if (process.env.REQUIRE_TIKTOKEN === '1') {
      assert.fail(`${msg} (REQUIRE_TIKTOKEN=1)`);
    }
    t.skip(msg);
    return;
  }
  const code = [
    'import json, sys, tiktoken',
    'e = tiktoken.get_encoding("o200k_base")',
    'd = json.load(sys.stdin.buffer)',
    'print(json.dumps({"sections": [len(e.encode(s)) for s in d["sections"]], "total": len(e.encode(d["full"]))}))',
  ].join('\n');
  const r = spawnSync(tiktokenPython, ['-c', code], {
    input: JSON.stringify({ sections: texts, full: raw }),
    encoding: 'utf8',
    env,
  });
  assert.equal(r.status, 0, r.stderr || r.stdout || 'tiktoken encoding failed');
  const { sections: counts, total: fullTotal } = JSON.parse(r.stdout);
  const how = 'tiktoken o200k_base';

  const over = [];
  BUDGET.forEach(({ heading, cap }, i) => {
    const name = heading ?? '(above the first ##)';
    t.diagnostic(`${name}: ${counts[i]}/${cap}`);
    if (counts[i] > cap) over.push(`${name}: ${counts[i]}/${cap}`);
  });
  t.diagnostic(`total: ${fullTotal}/${TOTAL_CAP} (${how})`);
  if (fullTotal > TOTAL_CAP) over.push(`total: ${fullTotal}/${TOTAL_CAP}`);
  assert.deepEqual(over, [], `over budget (${how})`);
});

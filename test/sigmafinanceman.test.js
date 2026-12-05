import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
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

// SKILL.md is the lean core and router; each topic lives in references/<file>.md and starts with its `## ` heading.
// Every topic has a token budget on the OpenAI tokenizer (o200k_base). The file list and each file's first heading are
// always enforced, and SKILL.md must link every topic file; exact token caps run when tiktoken is installed.
const BUDGET = [
  { file: 'SKILL.md', heading: '# SigmaFinanceMan', cap: 3800 },
  { file: 'references/legend.md', heading: '### Legend', cap: 2100 },
  { file: 'references/grill.md', heading: '## Grill', cap: 5300 },
  { file: 'references/method.md', heading: '## Method', cap: 15600 },
  { file: 'references/numbers.md', heading: '## Numbers', cap: 8950 },
  { file: 'references/stocks-valuation.md', heading: '## Stocks: valuation', cap: 19500 },
  { file: 'references/stocks-business.md', heading: '## Stocks: the business', cap: 16450 },
  { file: 'references/other-investments.md', heading: '## Other investments', cap: 11000 },
  { file: 'references/personal-finance.md', heading: '## Personal finance', cap: 6300 },
  { file: 'references/buying-selling-planning.md', heading: '## Buying, selling, planning', cap: 4300 },
  { file: 'references/austria.md', heading: '## Austria', cap: 5300 },
  { file: 'references/europe-other-countries.md', heading: '## Europe and other countries', cap: 3000 },
  { file: 'references/output.md', heading: '## Output', cap: 6950 },
];
const TOTAL_CAP = 108000;

test('sigmafinanceman: each topic file stays within its o200k_base token budget', (t) => {
  const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'sigmafinanceman');
  const onDisk = ['SKILL.md', ...readdirSync(path.join(dir, 'references')).filter((n) => n.endsWith('.md')).map((n) => `references/${n}`)];
  assert.deepEqual(onDisk.sort(), BUDGET.map((b) => b.file).sort(), 'every topic file needs a budget row, and every row a file');
  const texts = BUDGET.map((b) => readFileSync(path.join(dir, b.file), 'utf8').replace(/\r\n/g, '\n'));
  BUDGET.forEach((b, i) => {
    const first = texts[i].split('\n').find((l) => l.startsWith('#'));
    assert.equal(first, b.heading, `${b.file} must start with its heading`);
    if (b.file !== 'SKILL.md') assert.ok(texts[0].includes(`](${b.file})`), `SKILL.md must link ${b.file}`);
  });
  const raw = texts.join('\n');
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
  BUDGET.forEach(({ file, cap }, i) => {
    t.diagnostic(`${file}: ${counts[i]}/${cap}`);
    if (counts[i] > cap) over.push(`${file}: ${counts[i]}/${cap}`);
  });
  t.diagnostic(`total: ${fullTotal}/${TOTAL_CAP} (${how})`);
  if (fullTotal > TOTAL_CAP) over.push(`total: ${fullTotal}/${TOTAL_CAP}`);
  assert.deepEqual(over, [], `over budget (${how})`);
});

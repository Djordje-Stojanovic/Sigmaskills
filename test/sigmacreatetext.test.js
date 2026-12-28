import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SKILL_DIR = path.join(ROOT, 'sigmacreatetext');
const REFS_DIR = path.join(SKILL_DIR, 'references');
const SCRIPTS_DIR = path.join(SKILL_DIR, 'scripts');

function findPython() {
  for (const bin of process.platform === 'win32' ? ['python', 'py', 'python3'] : ['python3', 'python']) {
    const res = spawnSync(bin, ['--version'], { encoding: 'utf8' });
    if (res.status === 0) return bin;
  }
  return null;
}

test('sigmacreatetext: SKILL.md links all 16 sections + harnesses.md, each under 46,080 bytes, with zero private/vendor hardcoding', () => {
  const skillMd = fs.readFileSync(path.join(SKILL_DIR, 'SKILL.md'), 'utf8');
  const refs = fs.readdirSync(REFS_DIR).filter((f) => f.endsWith('.md')).sort();
  assert.ok(refs.length >= 17, `expected 16 sections + harnesses.md, got ${refs.length}`);
  assert.ok(refs.includes('harnesses.md'), 'missing synced references/harnesses.md');
  assert.ok(refs.includes('16-forecasts-ebook-edition-and-late-rounds.md'), 'missing section 16');

  for (const ref of refs) {
    assert.ok(skillMd.includes(`references/${ref}`), `SKILL.md must link references/${ref}`);
    const size = fs.statSync(path.join(REFS_DIR, ref)).size;
    assert.ok(size < 46_080, `references/${ref} is ${size} bytes (must be < 46,080)`);
  }

  assert.ok(skillMd.includes('references/questioning.md'), 'SKILL.md should reference sigmawrite questioning.md');
  assert.ok(skillMd.includes('references/amazon-memo.md'), 'SKILL.md should reference sigmawrite amazon-memo.md');

  const allFiles = [
    path.join(SKILL_DIR, 'SKILL.md'),
    ...refs.map((f) => path.join(REFS_DIR, f)),
    ...fs.readdirSync(SCRIPTS_DIR).map((f) => path.join(SCRIPTS_DIR, f)),
  ];
  const forbidden = /\bstorge\w*-|\btextmaster\b|\btextmaster_|CLAUDE_SKILL_DIR|artifact-emulator|\bNEXT TOKEN\b/i;
  for (const file of allFiles) {
    const text = fs.readFileSync(file, 'utf8');
    assert.doesNotMatch(text, forbidden, `${path.relative(ROOT, file)} contains legacy or vendor-hardcoded reference`);
  }
});

test('sigmacreatetext: round runners cover all 8 first-class harnesses and auto-detect without hardcoding one vendor', () => {
  const sh = fs.readFileSync(path.join(SCRIPTS_DIR, 'createtext_round.sh'), 'utf8');
  const ps1 = fs.readFileSync(path.join(SCRIPTS_DIR, 'createtext_round.ps1'), 'utf8');
  for (const [label, text] of [['createtext_round.sh', sh], ['createtext_round.ps1', ps1]]) {
    assert.match(text, /CREATETEXT_HARNESS/, `${label}: missing CREATETEXT_HARNESS`);
    assert.match(text, /Use sigmacreatetext, mode U/, `${label}: prompt must invoke sigmacreatetext`);
    for (const cli of ['codex', 'claude', 'dsh', 'agy', 'opencode', 'grok', 'agent', 'pi', 'gemini']) {
      assert.match(text, new RegExp(`\\b${cli}\\b`), `${label}: missing auto-detect/example for ${cli}`);
    }
  }
});

test('sigmacreatetext: Python scripts work end-to-end on a standalone test document outside the repo', (t) => {
  const py = findPython();
  if (!py) {
    t.skip('Python not available');
    return;
  }
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sigmacreatetext-test-'));
  try {
    // 1. randomise.py deterministic roll
    const rand = spawnSync(py, [path.join(SCRIPTS_DIR, 'randomise.py'), 'aqueducts', '42', 'one-pager'], { encoding: 'utf8' });
    assert.equal(rand.status, 0, rand.stderr);
    const rolled = JSON.parse(rand.stdout);
    assert.equal(rolled.form, 'one-pager');
    assert.equal(rolled.seed, 42);

    // 2. forecast_spine.py produces month table and HTML dial band
    const spine = spawnSync(
      py,
      [path.join(SCRIPTS_DIR, 'forecast_spine.py'), path.join(SCRIPTS_DIR, 'forecast_spine.example.json'), '--band', '2027-06'],
      { encoding: 'utf8' },
    );
    assert.equal(spine.status, 0, spine.stderr);
    assert.match(spine.stdout, /class="dials"/);
    assert.match(spine.stdout, /June 2027/);

    // 3. createtext_check.py --init + HTML check on a real standalone one-pager
    const gatesPath = path.join(tmp, 'gates.json');
    const init = spawnSync(
      py,
      [path.join(SCRIPTS_DIR, 'createtext_check.py'), '--init', gatesPath, '--form', 'one-pager', '--html'],
      { encoding: 'utf8' },
    );
    assert.equal(init.status, 0, init.stderr);
    assert.ok(fs.existsSync(gatesPath));
    const gates = JSON.parse(fs.readFileSync(gatesPath, 'utf8'));
    delete gates.pages_exact;
    gates.words_target = 64;
    fs.writeFileSync(gatesPath, JSON.stringify(gates, null, 2), 'utf8');

    const htmlDoc = path.join(tmp, 'brief.html');
    fs.writeFileSync(
      htmlDoc,
      `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Grid Storage Brief</title></head><body>
<h1>Big grid packs now beat gas plants at dusk</h1>
<p>Power crews built large pack banks in Texas last year. Those banks cut evening price spikes without new gas plants. Grid teams watched load curves stay flat through hot nights. The shift came much faster than most plans said.</p>
<p>Each site pairs iron packs with plain switch gear. Crews charge at noon when sun power sells cheap, then send power back after dark.</p>
<h2>Sources</h2>
<p>Grid operator quarterly summary, 2026.</p>
</body></html>`,
      'utf8',
    );
    const reportPath = path.join(tmp, 'report.md');
    const check = spawnSync(
      py,
      [path.join(SCRIPTS_DIR, 'createtext_check.py'), htmlDoc, '--config', gatesPath, '--report', reportPath],
      { encoding: 'utf8' },
    );
    assert.equal(check.status, 0, `${check.stdout}\n${check.stderr}`);
    assert.ok(fs.existsSync(reportPath));
    assert.match(fs.readFileSync(reportPath, 'utf8'), /# sigmacreatetext check: brief\.html/);

    // 4. facts_scan.py & measure_voice.py
    const chDir = path.join(tmp, 'chapters');
    fs.mkdirSync(chDir);
    fs.writeFileSync(path.join(chDir, '01.md'), 'Capacity reached 45 GW across the region. Plants ran cleanly. Grids stayed steady.\n', 'utf8');
    fs.writeFileSync(path.join(chDir, '02.md'), 'By winter, the same 45 GW figure anchored every plan.\n', 'utf8');
    const scan = spawnSync(py, [path.join(SCRIPTS_DIR, 'facts_scan.py'), chDir], { encoding: 'utf8' });
    assert.equal(scan.status, 0, scan.stderr);
    assert.match(scan.stdout, /45GW: 2 mentions in 2 files/);

    const voice = spawnSync(py, [path.join(SCRIPTS_DIR, 'measure_voice.py'), path.join(chDir, '01.md')], { encoding: 'utf8' });
    assert.equal(voice.status, 0, voice.stderr);
    assert.match(voice.stdout, /grade /);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('sigmacreatetext: store_book.py sizes a print book from the store data, and its self-test passes', (t) => {
  const py = findPython();
  if (!py) {
    t.skip('Python not available');
    return;
  }
  const script = path.join(SCRIPTS_DIR, 'store_book.py');
  const spec = spawnSync(py, [script, 'spec', '100', '--trim', '6x9', '--paper', 'white'], { encoding: 'utf8' });
  assert.equal(spec.status, 0, spec.stderr);
  assert.match(spec.stdout, /cover +12\.4752 x 9\.2500 in, spine 0\.2252 in/);
  const over = spawnSync(py, [script, 'spec', '600', '--trim', '8.5x11', '--paper', 'white'], { encoding: 'utf8' });
  assert.equal(over.status, 1, 'the store prints 8.5x11 up to 590 pages');
  const store = JSON.parse(fs.readFileSync(path.join(SCRIPTS_DIR, 'store_book.json'), 'utf8')).kdp;
  for (const url of Object.values(store.sources)) assert.match(url, /^https:\/\/kdp\.amazon\.com\//);
  if (spawnSync(py, ['-c', 'import pymupdf']).status !== 0) return;
  const self = spawnSync(py, [script, '--selftest'], { encoding: 'utf8' });
  assert.equal(self.status, 0, `${self.stdout}\n${self.stderr}`);
});

test('sigmacreatetext: probe only marker names and request plain T3 replies', () => {
  const probe = fs.readFileSync(path.join(REFS_DIR, '01-environment-and-mode.md'), 'utf8');
  assert.doesNotMatch(probe, /\u00e2\u20ac/);
  assert.match(probe, /Get-ChildItem env: -Name/);
  assert.match(probe, /CODEX_\.\*.*T3_\.\*/);
  const adapters = fs.readFileSync(path.join(REFS_DIR, '12-loops-and-harness-adapters.md'), 'utf8');
  assert.ok(adapters.includes('`t3 thread send <id> - --wait`'));
});

test('sigmacreatetext: the round status parser refuses ambiguous JSON', (t) => {
  const py = findPython();
  if (!py) return t.skip('Python not available');
  for (const [reply, status] of [
    ['{"status":"OK",}', ''], ['{"status":"BLOCKED","status":"OK"}', ''], ['{"status":"OK","other":NaN}', ''], ['{"status":"OK"}', 'OK'],
  ]) {
    const result = spawnSync(py, [path.join(SCRIPTS_DIR, 'createtext_check.py'), '--round-status'], { input: reply, encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stdout, status, reply);
  }
});

const psFlags = ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File'];
for (const [shell, flags, ext] of [['bash', [], 'sh'], ['powershell', psFlags, 'ps1'], ['pwsh', psFlags, 'ps1']]) {
  test(`sigmacreatetext: ${shell} passes quoted arguments and reads only the round status`, (t) => {
    const py = findPython();
    if (!py || spawnSync(shell, ['-c', 'exit 0']).status !== 0) return t.skip('runner unavailable');
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'round test '));
    t.after(() => fs.rmSync(tmp, { recursive: true, force: true }));
    fs.writeFileSync(path.join(tmp, 'fake cli.py'), [
      'import sys, os',
      'assert sys.argv[1:] == ["thread $id"]',
      'assert sys.stdin.read().startswith("Use sigmacreatetext")',
      'print(os.environ["REPLY"])',
    ].join('\n'));
    for (const [REPLY, code] of [
      ['{"status":"BLOCKED","previous":{"status":"OK"}}', 3], ['{bad "status":"OK"}', 1],
      ['{"status":"OK"}', 0], ['ROUND r4 OK', 0],
    ]) {
      const result = spawnSync(shell, [...flags, path.join(SCRIPTS_DIR, 'createtext_round.' + ext), tmp], {
        encoding: 'utf8', timeout: 30000,
        env: { ...process.env, CREATETEXT_HARNESS: py + ' "fake cli.py" "thread $id"', CREATETEXT_PROMPT_VIA: 'stdin', id: 'expanded', REPLY },
      });
      assert.equal(result.status, code, REPLY + result.stdout + result.stderr);
    }
  });
}

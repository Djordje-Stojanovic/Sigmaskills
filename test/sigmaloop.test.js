import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { loopFileProblems } from '../scripts/check-loop-file.js';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const SCRIPT = path.join(ROOT, 'scripts', 'check-loop-file.js');
const readRoot = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8').replace(/\r\n/g, '\n');
const read = (file) => readRoot(path.join('sigmaloop', file));
const template = read('references/loop-file.md').match(/^## Template\n[\s\S]*?^```markdown\n([\s\S]*?)^```/m)?.[1] ?? '';
const filled = readRoot('test/fixtures/sigmaloop-s.md');
const testing = (line) => filled.replace(/^- \*\*Testing.*$/m, () => `- ${line}`).replace('Run the full gate and fix what fails. ', '');
const withUrgency = filled
  .replace(
    'Stop line: 2026-12-02, 07:00, Europe/Vienna.',
    'Stop line: 2026-12-02, 07:00, Europe/Vienna (P50: 05:30). Limiter: app.js LCP 4.1s on mobile. Regime: Dragon (100%).',
  )
  .replace(
    'Re-read this file and `out/state.md`.',
    'Re-read this file and `out/state.md`; print remaining wall-clock and limiter.',
  );

test('the one-agent template and a filled file pass, and the template leaves room to fill', () => {
  assert.deepEqual(loopFileProblems(template, { maxWords: 370, allowPlaceholders: true }), []);
  assert.deepEqual(loopFileProblems(template, { maxWords: 370, requireUrgency: true, allowPlaceholders: true }), []);
  // Real strict runs reject unfilled template placeholders.
  const unfilledStrict = loopFileProblems(template, { maxWords: 370, requireUrgency: true });
  assert.ok(unfilledStrict.length >= 4, JSON.stringify(unfilledStrict));
  assert.deepEqual(loopFileProblems(filled), []);
});

test('urgency fields validate cleanly with strict mode, backward compatibility, bold labels, Unicode and multiline edges', () => {
  assert.deepEqual(loopFileProblems(withUrgency), []);
  assert.deepEqual(loopFileProblems(withUrgency, { requireUrgency: true }), []);

  // Legacy fixtures (including missing Stop line) remain 100% valid in default mode.
  assert.deepEqual(loopFileProblems(filled.replace('Stop line: 2026-12-02, 07:00, Europe/Vienna. ', '')), []);

  // Strict mode requires P50, Limiter, Regime, and Each turn clock/limiter output.
  const strictLegacy = loopFileProblems(filled, { requireUrgency: true });
  assert.equal(strictLegacy.length, 4, JSON.stringify(strictLegacy));
  assert.match(strictLegacy[0], /^cap: missing P50 deadline/);
  assert.match(strictLegacy[1], /^cap: missing named Limiter/);
  assert.match(strictLegacy[2], /^cap: missing Regime/);
  assert.match(strictLegacy[3], /^each turn: must print remaining wall-clock and current limiter/);

  // Bold colons (outside and inside bold) + Unicode / approx. / semicolon Limiters pass.
  const boldAndUnicode = filled
    .replace(
      'Stop line: 2026-12-02, 07:00, Europe/Vienna. Spend: none. Critic rounds: 1. At a cap: Finish; unmet stays unmet.',
      '- **Stop line**: 2026-12-02, 07:00, Europe/Vienna\n- **P50**: 05:30\n- **Limiter**: render approx. 4.1s; durée 6.2s\n- **Regime**: Starship\n- Spend: none. Critic rounds: 1. At cap: Finish; unmet stays unmet.',
    )
    .replace(
      'Re-read this file and `out/state.md`.',
      'Re-read this file and `out/state.md`; print remaining wall-clock and limiter.',
    );
  assert.deepEqual(loopFileProblems(boldAndUnicode, { requireUrgency: true }), []);

  const unicodeCjk = withUrgency.replace('Limiter: app.js LCP 4.1s on mobile.', 'Limiter: 渲染耗时 approx. 4.1s.');
  assert.deepEqual(loopFileProblems(unicodeCjk, { requireUrgency: true }), []);

  const boldColonInside = boldAndUnicode
    .replace('**Stop line**:', '**Stop line:**')
    .replace('**P50**:', '**P50:**')
    .replace('**Limiter**:', '**Limiter:**')
    .replace('**Regime**:', '**Regime:**');
  assert.deepEqual(loopFileProblems(boldColonInside, { requireUrgency: true }), []);

  // Malformed urgency fields fail, including P50: same, placeholders, and multiline empty fields.
  const badDefaultCases = [
    ['P50 same rejected', withUrgency.replace('P50: 05:30', 'P50: same'), /^cap: P50 deadline must be an earlier/],
    ['P50 equal to Stop line', withUrgency.replace('P50: 05:30', 'P50: 07:00'), /^cap: P50 deadline must be an earlier/],
    ['P50 after Stop line date', withUrgency.replace('P50: 05:30', 'P50: 2026-12-02 07:30'), /^cap: P50 deadline must be an earlier/],
    ['vague P50', withUrgency.replace('P50: 05:30', 'P50: soon'), /^cap: P50 deadline must be an earlier/],
    ['placeholder P50 rejected by default', withUrgency.replace('P50: 05:30', 'P50: <time>'), /^cap: P50 deadline must be an earlier/],
    ['empty P50', withUrgency.replace('P50: 05:30', 'P50: '), /^cap: P50 deadline must be an earlier/],
    ['unmeasured limiter', withUrgency.replace('Limiter: app.js LCP 4.1s on mobile.', 'Limiter: slow mobile render.'), /^cap: Limiter needs/],
    ['unnamed numeric limiter', withUrgency.replace('Limiter: app.js LCP 4.1s on mobile.', 'Limiter: 4100.'), /^cap: Limiter needs/],
    ['placeholder limiter rejected by default', withUrgency.replace('Limiter: app.js LCP 4.1s on mobile.', 'Limiter: <x>.'), /^cap: Limiter needs/],
    ['multiline empty limiter does not read next line', boldAndUnicode.replace('**Limiter**: render approx. 4.1s; durée 6.2s', '**Limiter**:'), /^cap: Limiter needs/],
    ['multiline empty P50 does not read next line', boldAndUnicode.replace('**P50**: 05:30', '**P50**:'), /^cap: P50 deadline must be an earlier/],
    ['multiline empty Regime does not read next line', boldAndUnicode.replace('**Regime**: Starship', '**Regime**:'), /^cap: Regime must name Starship or Dragon/],
    ['unknown regime', withUrgency.replace('Regime: Dragon (100%).', 'Regime: balanced.'), /^cap: Regime must name Starship or Dragon/],
    ['placeholder regime rejected by default', withUrgency.replace('Regime: Dragon (100%).', 'Regime: <Starship | Dragon>.'), /^cap: Regime must name Starship or Dragon/],
  ];
  for (const [name, loop, expected] of badDefaultCases) {
    const problems = loopFileProblems(loop);
    assert.equal(problems.length, 1, `${name}: ${JSON.stringify(problems)}`);
    assert.match(problems[0], expected, name);
  }

  // Missing Stop line and multiline empty Stop line fail in strict mode.
  const missingStopStrict = loopFileProblems(
    withUrgency.replace('Stop line: 2026-12-02, 07:00, Europe/Vienna ', ''),
    { requireUrgency: true },
  );
  assert.equal(missingStopStrict.length, 1, JSON.stringify(missingStopStrict));
  assert.match(missingStopStrict[0], /^cap: missing Stop line/);

  const emptyStopMultiline = loopFileProblems(
    boldAndUnicode.replace('**Stop line**: 2026-12-02, 07:00, Europe/Vienna', '**Stop line**:'),
    { requireUrgency: true },
  );
  assert.equal(emptyStopMultiline.length, 1, JSON.stringify(emptyStopMultiline));
  assert.match(emptyStopMultiline[0], /^cap: missing Stop line/);

  // Missing Regime fails in strict mode even when P50 and Limiter are valid.
  const missingRegimeStrict = loopFileProblems(
    withUrgency.replace(' Regime: Dragon (100%).', ''),
    { requireUrgency: true },
  );
  assert.equal(missingRegimeStrict.length, 1, JSON.stringify(missingRegimeStrict));
  assert.match(missingRegimeStrict[0], /^cap: missing Regime/);
});

test('check-loop-file CLI handles --strict, usage errors, unknown flags and missing files cleanly', () => {
  const runCli = (...args) => spawnSync(process.execPath, [SCRIPT, ...args], { encoding: 'utf8' });

  const noArgs = runCli();
  assert.notEqual(noArgs.status, 0);
  assert.match(noArgs.stderr, /Usage:/);

  const strictNoFile = runCli('--strict');
  assert.notEqual(strictNoFile.status, 0);
  assert.match(strictNoFile.stderr, /Usage:/);

  const badFlag = runCli('--unknown', 'test/fixtures/sigmaloop-s.md');
  assert.notEqual(badFlag.status, 0);
  assert.match(badFlag.stderr, /Unknown flag: --unknown/);
  assert.match(badFlag.stderr, /Usage:/);

  const missingFile = runCli('--strict', path.join(ROOT, 'test', 'fixtures', 'does-not-exist-loop.md'));
  assert.notEqual(missingFile.status, 0);
  assert.match(missingFile.stderr, /^FAIL /);
  assert.doesNotMatch(missingFile.stderr, /\bat Object\.readFileSync\b/);

  const legacyStrict = runCli('--strict', path.join(ROOT, 'test', 'fixtures', 'sigmaloop-s.md'));
  assert.equal(legacyStrict.status, 1);
  assert.match(legacyStrict.stdout, /^FAIL /);
  assert.match(legacyStrict.stdout, /cap: missing Regime/);

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sigmaloop-cli-'));
  try {
    const okFile = path.join(tmpDir, 'ok.md');
    fs.writeFileSync(okFile, withUrgency);
    const strictPass = runCli('--strict', okFile);
    assert.equal(strictPass.status, 0, strictPass.stdout + strictPass.stderr);
    assert.match(strictPass.stdout, /^PASS /);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('each fault in a filled file is reported on its own', () => {
  const faults = [
    ['process first', filled.replace('## Goal', '## Stance'), /^opens with Stance/],
    ['a long process', filled.replace('## Cap\n', `## Cap\n${'word '.repeat(60)}`), /words of process; at most 400$/],
    ['a goal without end', filled.replace('## Goal\n', `## Goal\n${'word '.repeat(800)}`), /words in all; at most 600$/],
    ['a crew rule', filled.replace('Spend: none.', 'Spend: none. The watchdog is on.'), /^crew rule in a one-agent file: "watchdog"/],
    ['an empty Score', filled.replace(/^## Score\n[\s\S]*?(?=^## )/m, '## Score\n\n'), /^Score is empty/],
    ['a Score that is only Done', filled.replace(/^## Score\n[\s\S]*?(?=^Done:)/m, '## Score\n'), /^Score is empty/],
    ['a Score with no Done command', filled.replace(/^Done:.*\n/m, ''), /^Score has no Done command/],
    ['nothing limits the tests', testing('Run the full gate once, at Finish; re-run only what failed.'), /^testing: .*changed/],
    ['no full gate at the end', testing('Check only what you changed; re-run only what failed.'), /^testing: .*full gate/],
    ['no word on re-runs', testing('Check only what you changed; run the full gate once, at Finish.'), /^testing: .*failed/],
  ];
  for (const [name, loop, expected] of faults) {
    const problems = loopFileProblems(loop);
    assert.equal(problems.length, 1, `${name}: ${JSON.stringify(problems)}`);
    assert.match(problems[0], expected, name);
  }
});

test('a testing rule that says the opposite is reported, whatever else it says', () => {
  const good = 'Check only what you changed; run the full gate once, at Finish; after a red, re-run only what failed.';
  for (const bad of [
    'Test all units after every change.',
    'Run the full gate after every edit and once at Finish.',
    'After each commit, run the whole suite.',
    'Repeat passing tests.',
    'Re-run everything when one test fails.',
  ]) {
    const problems = loopFileProblems(testing(`${good} ${bad}`));
    assert.deepEqual(problems, [`testing: runs too much: "${bad.replace(/\.$/, '')}"`]);
  }
  assert.ok(loopFileProblems(testing('Test all units after every change. Run the full gate after every edit and once at Finish. Repeat passing tests.')).length >= 3);
});

test('a reworded testing line that keeps the meaning is accepted', () => {
  for (const line of [
    'Test changes via `t <filter>`, then the full check once at Finish. Retry failures only.',
    'Run only the tests your change touches; one full gate at the end; repeat only failed parts, not what already passed.',
  ]) assert.deepEqual(loopFileProblems(testing(line)), []);
});

test('a result names its build, and the gate comes before the last verdict', () => {
  assert.match(template, /each recorded result names its build/);
  assert.match(template, /An edit cancels every result it could change/);
  assert.match(template, /No critic round left[^\n]*unmet/);
  const finish = template.split('## Finish\n')[1];
  assert.ok(finish.indexOf('full gate') < finish.indexOf('recheck'), 'a gate fix after the last verdict would leave it on an old build');
});

test('SKILL.md gives each first-class harness a start line and a way to stop, and plain harnesses a prompt', () => {
  const skill = read('SKILL.md');
  for (const name of ['Claude Code', 'Codex', 'DeepSeek Harness', 'Antigravity', 'Pi', 'T3 Code', 'Cursor', 'OpenCode']) {
    const row = skill.split('\n').find((l) => l.startsWith(`| ${name}`) && /\/goal|plain/.test(l));
    assert.ok(row, `${name}: no start line`);
    const cells = row.split(/(?<!\\)\|/).slice(1, -1).map((c) => c.trim());
    assert.equal(cells.length, 4, `${name}: ${cells.length} cells`);
    assert.ok(cells.every(Boolean), `${name}: empty cell`);
  }
  const pi = skill.split('\n').find((l) => l.startsWith('| Pi'));
  assert.match(pi, /plain/);
  assert.doesNotMatch(pi, /\/goal/);
  assert.match(skill, /replace `\/goal` with `Work unattended and do not end your turn until this is true:`/);
});

test('the crew sections keep the owner\'s landing choice, stop at the cap and send findings back', () => {
  const crew = read('references/loop-crew.md');
  assert.match(crew, /except on Allowed and Landing/);
  assert.doesNotMatch(crew, /the PR merges after the full gate/);
  assert.match(crew, /no open PR of this run but the ready ones Landing leaves/);
  assert.match(crew, /At the cap[^\n]*no new job[^\n]*Running jobs finish/);
  assert.match(crew, /finding on the integrated build[^\n]*worker who made that part/);
  assert.match(crew, /Keep a worker until its part is landed and checked/);
  assert.match(crew, /batched compile and verify per wave/i);
  assert.match(crew, /optional secondary model family/i);
  assert.match(crew, /Skip-level proof[^\n]*raw diffs, logs, live bytes/i);
  assert.match(crew, /names a real person, not "the spec", "CI", or "the swarm"/);
});

test('sigmaloop, sigmamusk and sigmaship codify urgency, decidable regimes, agent idiot index and skip-level proof', () => {
  const loopSkill = read('SKILL.md');
  const briefs = read('references/briefs.md');
  const loopFile = read('references/loop-file.md');
  const muskSkill = readRoot('sigmamusk/SKILL.md');
  const muskVoice = readRoot('sigmamusk/references/voice.md');
  const shipSkill = readRoot('sigmaship/SKILL.md');
  const shipLand = readRoot('sigmaship/references/land.md');

  assert.match(loopSkill, /print remaining wall-clock, active limiter and the Done command's output last/);
  assert.match(loopSkill, /optional\*\* secondary model family/i);
  assert.match(loopSkill, /check-loop-file\.js --strict/);
  assert.match(loopSkill, /batched compile and verify per wave/);
  assert.match(loopSkill, /money\/billing\/ledger/);

  assert.match(briefs, /### Starship \(Reversible Learning \/ Unshipped Explore\)/);
  assert.match(briefs, /agent heuristic/i);
  assert.match(briefs, /Time cap:.*Tool-call cap:/);
  assert.match(briefs, /Breadth first/);
  assert.match(briefs, /Stop rule:/);
  assert.match(briefs, /money\/billing\/ledger/);

  assert.match(loopFile, /money\/billing\/ledger/);
  assert.doesNotMatch(template, /P50:[^\n]*same/i);
  assert.doesNotMatch(template, /Starship 80\/20/);

  assert.match(muskSkill, /agent idiot index/i);
  assert.match(muskSkill, /owner steers \+ failed compiles \+ idle waits \+ no-op review loops/);
  assert.match(muskSkill, /P50 deadline/);
  assert.match(muskSkill, /money\/billing\/ledger/);
  assert.match(muskSkill, /Starship \(reversible learning\)/);
  assert.doesNotMatch(muskSkill, /Pareto 80\/20/);
  assert.match(muskSkill, /Skip-level artifact proof/);
  assert.match(muskSkill, /opt-in check is a fix list/);

  assert.match(muskVoice, /50th percentile/);
  assert.match(muskVoice, /law of gas expansion/);
  assert.match(muskVoice, /skip-level meetings/);
  assert.match(muskVoice, /Humans are underrated\." \(X post, 13 Apr 2018\)$|Humans are underrated\." \(X post, 13 Apr 2018\)\n/m);

  assert.match(shipSkill, /Dragon regime/);
  assert.match(shipSkill, /money\/billing\/ledger/);
  assert.match(shipSkill, /served artifact hash, live bytes, or live behavior directly/);
  assert.match(shipLand, /served artifact hash, live bytes, or live behavior/);
  assert.match(shipLand, /cheap version strings/);
});

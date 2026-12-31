import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { loopFileProblems } from '../scripts/check-loop-file.js';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const readRoot = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8').replace(/\r\n/g, '\n');
const read = (file) => readRoot(path.join('sigmaloop', file));
const template = read('references/loop-file.md').match(/^## Template\n[\s\S]*?^```markdown\n([\s\S]*?)^```/m)?.[1] ?? '';
const filled = readRoot('test/fixtures/sigmaloop-s.md');
const testing = (line) => filled.replace(/^- \*\*Testing.*$/m, () => `- ${line}`).replace('Run the full gate and fix what fails. ', '');

test('the one-agent template and a filled file pass, and the template leaves room to fill', () => {
  assert.deepEqual(loopFileProblems(template, { maxWords: 370 }), []);
  assert.deepEqual(loopFileProblems(template, { maxWords: 370, requireUrgency: true }), []);
  assert.deepEqual(loopFileProblems(filled), []);
});

test('urgency fields (P50, Limiter, Regime, clock/limiter turn output) validate cleanly with backward compatibility', () => {
  const withUrgency = filled
    .replace(
      'Stop line: 2026-12-02, 07:00, Europe/Vienna.',
      'Stop line: 2026-12-02, 07:00, Europe/Vienna (P50: 05:30). Limiter: app.js LCP 4.1s on mobile. Regime: Dragon (100%).',
    )
    .replace(
      'Re-read this file and `out/state.md`.',
      'Re-read this file and `out/state.md`; print remaining wall-clock and limiter.',
    );
  assert.deepEqual(loopFileProblems(withUrgency), []);
  assert.deepEqual(loopFileProblems(withUrgency, { requireUrgency: true }), []);

  const starshipSameP50 = withUrgency
    .replace('(P50: 05:30)', '(P50: same)')
    .replace('Regime: Dragon (100%)', 'Regime: Starship 80/20');
  assert.deepEqual(loopFileProblems(starshipSameP50, { requireUrgency: true }), []);

  // Legacy fixtures stay valid by default, and requireUrgency catches missing urgency contract.
  const strictLegacy = loopFileProblems(filled, { requireUrgency: true });
  assert.equal(strictLegacy.length, 3);
  assert.match(strictLegacy[0], /^cap: missing P50 deadline/);
  assert.match(strictLegacy[1], /^cap: missing named Limiter/);
  assert.match(strictLegacy[2], /^each turn: must print remaining wall-clock and current limiter/);

  // Malformed urgency fields fail even in default mode.
  const badCases = [
    ['missing stop line', filled.replace('Stop line: 2026-12-02, 07:00, Europe/Vienna. ', ''), /^cap: missing Stop line/],
    ['vague P50', withUrgency.replace('P50: 05:30', 'P50: soon'), /^cap: P50 deadline needs/],
    ['empty P50', withUrgency.replace('P50: 05:30', 'P50: '), /^cap: P50 deadline needs/],
    ['unmeasured limiter', withUrgency.replace('Limiter: app.js LCP 4.1s on mobile.', 'Limiter: slow mobile render.'), /^cap: Limiter needs/],
    ['unnamed numeric limiter', withUrgency.replace('Limiter: app.js LCP 4.1s on mobile.', 'Limiter: 4100.'), /^cap: Limiter needs/],
    ['unknown regime', withUrgency.replace('Regime: Dragon (100%).', 'Regime: balanced.'), /^cap: Regime must name Starship or Dragon/],
  ];
  for (const [name, loop, expected] of badCases) {
    const problems = loopFileProblems(loop);
    assert.equal(problems.length, 1, `${name}: ${JSON.stringify(problems)}`);
    assert.match(problems[0], expected, name);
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
  assert.match(crew, /pre-declared secondary model family/i);
  assert.match(crew, /Skip-level proof[^\n]*raw diffs, logs, live bytes/i);
  assert.match(crew, /names a real person, not "the spec", "CI", or "the swarm"/);
});

test('sigmaloop, sigmamusk and sigmaship codify urgency, two regimes, agent idiot index and skip-level proof', () => {
  const loopSkill = read('SKILL.md');
  const briefs = read('references/briefs.md');
  const muskSkill = readRoot('sigmamusk/SKILL.md');
  const muskVoice = readRoot('sigmamusk/references/voice.md');
  const shipSkill = readRoot('sigmaship/SKILL.md');
  const shipLand = readRoot('sigmaship/references/land.md');

  assert.match(loopSkill, /print remaining wall-clock, active limiter and the Done command's output last/);
  assert.match(loopSkill, /pre-declared secondary model family/);
  assert.match(loopSkill, /batched compile and verify per wave/);

  assert.match(briefs, /### Starship \(Anti-Hyperfixation \/ Pareto 80\/20 Explore\)/);
  assert.match(briefs, /Time cap:.*Tool-call cap:/);
  assert.match(briefs, /Breadth first:/);
  assert.match(briefs, /Stop rule:/);

  assert.match(muskSkill, /agent idiot index/i);
  assert.match(muskSkill, /owner steers \+ failed compiles \+ idle waits \+ no-op review loops/);
  assert.match(muskSkill, /P50 deadline/);
  assert.match(muskSkill, /Starship \(reversible exploration/);
  assert.match(muskSkill, /Dragon \(irreversible ship/);
  assert.match(muskSkill, /Skip-level artifact proof/);
  assert.match(muskVoice, /50th percentile/);
  assert.match(muskVoice, /law of gas expansion/);
  assert.match(muskVoice, /skip-level meetings/);

  assert.match(shipSkill, /Dragon regime/);
  assert.match(shipSkill, /live endpoint, rendered artifact, or live bytes directly/);
  assert.match(shipLand, /live artifact or live bytes directly/);
  assert.match(shipLand, /Accept no worker summary, stale state file, or "PR merged" status as deploy proof/);
});

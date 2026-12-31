#!/usr/bin/env node
// Checks a one-agent (shape S) SigmaLoop file: node scripts/check-loop-file.js <file>...
// It reads words, not meaning: it knows the common wrong testing rules, and no list of those is complete.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const OPENING = ['Goal', 'Score', 'Must not break', 'Cap'];

const without = (loop, names) => loop.replace(new RegExp(`^## (?:${names})\\n[\\s\\S]*?(?=^## |(?![\\s\\S]))`, 'gm'), '');

// The owner's words and the work list are his, so neither counts. Goal and Score count only in the total.
export function rulesText(loop) {
  return without(loop.replace(/\r\n/g, '\n').replace(/(\(owner, [^)]*\):) "[^"\n]*"/g, '$1'), "Owner's words|Priority");
}
export const processText = (loop) => without(rulesText(loop), 'Goal|Score');

export const wordCount = (text) => text.split(/\s+/).filter(Boolean).length;

function scoreProblems(loop) {
  const score = rulesText(loop).match(/^## Score\n([\s\S]*?)(?=^## |(?![\s\S]))/m)?.[1] ?? '';
  const [done, lines] = [/^(?:- )?\**Done:/, score.split('\n').filter((l) => l.trim())];
  if (!lines.some((l) => !done.test(l))) return ['Score is empty: no number, command or look'];
  return lines.some((l) => done.test(l) && /`[^`]+`/.test(l)) ? [] : ['Score has no Done command'];
}

function testingProblems(process) {
  const problems = [];
  const finish = process.split(/^## Finish\n/m)[1] ?? '';
  const clauses = (text) => text.split(/[.;\n](?:\s|$)/).map((c) => c.replace(/^[-\s]*(?:\*\*Testing:?\*\*:?\s*)?/, ''));
  const some = (text, ...patterns) => clauses(text).some((c) => patterns.every((p) => p.test(c)));
  const wide = /\b(?:all|every|full|whole|entire|complete)\s+(?:the\s+)?(?:\w+\s+)?(?:tests?|units?|gate|suite|checks?)\b/i;
  const eachStep = /\b(?:every|each|any)\s+(?:\w+\s+)?(?:change|edit|commit|turn|step|fix|item)\b/i;
  const again = /\b(?:re-?run|repeat|retry|re-?test)/i;
  const tooMuch = (c) => (wide.test(c) && eachStep.test(c))
    || (again.test(c) && /\b(?:pass(?:ed|ing)|everything|all)\b/i.test(c) && !/\b(?:not|never|no|without|only)\b/i.test(c));

  if (!clauses(process).some((c) => /\b(?:test|check)/i.test(c) && /chang|filter|touch/i.test(c) && !tooMuch(c))) problems.push('testing: nothing limits tests to what changed');
  if (!some(process, /\b(?:gate|suite|full check)\b/i, /\bat (?:the )?(?:finish|end)\b/i) && !some(finish, /\brun\b/i, /\b(?:gate|suite|check)\b/i)) problems.push('testing: no full gate at the end');
  if (!some(process, again, /fail|\bred\b/i, /\bonly\b/i)) problems.push('testing: nothing limits re-runs to what failed');
  for (const c of clauses(process).filter(tooMuch)) problems.push(`testing: runs too much: "${c.trim()}"`);
  return problems;
}

function capProblems(loop, { requireUrgency = false } = {}) {
  const problems = [];
  const text = rulesText(loop);
  const cap = text.match(/^## Cap\n([\s\S]*?)(?=^## |(?![\s\S]))/m)?.[1] ?? '';
  if (!/Stop line:\s*\S+/i.test(cap)) problems.push('cap: missing Stop line');

  const p50 = cap.match(/\bP50\s*:\s*([\s\S]*?)(?:\.(?:\s|$)|[;)\n]|$)/i);
  if (p50) {
    if (!/(?:\d|\bsame\b|<[^>]+>)/i.test(p50[1].trim())) problems.push('cap: P50 deadline needs a concrete target or "same"');
  } else if (requireUrgency) {
    problems.push('cap: missing P50 deadline');
  }

  const limiter = cap.match(/\bLimiter\s*:\s*([\s\S]*?)(?:\.(?:\s|$)|[;\n]|$)/i);
  if (limiter) {
    const val = limiter[1].trim();
    if (!/[a-z]/i.test(val) || !/(?:\d|<[^>]+>)/.test(val)) problems.push('cap: Limiter needs a named constraint with a measured number');
  } else if (requireUrgency) {
    problems.push('cap: missing named Limiter');
  }

  const regime = cap.match(/\bRegime\s*:\s*([\s\S]*?)(?:\.(?:\s|$)|[;\n]|$)/i);
  if (regime && !/\b(?:Starship|Dragon)\b/i.test(regime[1])) {
    problems.push('cap: Regime must name Starship or Dragon');
  }

  if (requireUrgency) {
    const eachTurn = text.match(/^## Each turn\n([\s\S]*?)(?=^## |(?![\s\S]))/m)?.[1] ?? '';
    if (!/\b(?:wall-clock|remaining\s+time|clock)\b/i.test(eachTurn) || !/\blimiter\b/i.test(eachTurn)) {
      problems.push('each turn: must print remaining wall-clock and current limiter');
    }
  }
  return problems;
}

export function loopFileProblems(loop, { maxWords = 400, maxTotal = 600, requireUrgency = false } = {}) {
  const problems = [];
  const opening = [...loop.matchAll(/^## (.+)$/gm)].slice(0, 4).map((m) => m[1].trim());
  if (opening.join() !== OPENING.join()) problems.push(`opens with ${opening.join(', ')}; expected ${OPENING.join(', ')}`);
  const process = processText(loop);
  const [words, total] = [wordCount(process), wordCount(rulesText(loop))];
  if (words > maxWords) problems.push(`${words} words of process; at most ${maxWords}`);
  if (total > maxTotal) problems.push(`${total} words in all; at most ${maxTotal}`);
  const crew = process.match(/\b(?:watchdog|shard\w*|orchestrator|worker slots?|crew\.md)\b/i);
  if (crew) problems.push(`crew rule in a one-agent file: "${crew[0]}"`);
  return [...problems, ...scoreProblems(loop), ...capProblems(loop, { requireUrgency }), ...testingProblems(process)];
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const requireUrgency = args.includes('--strict');
  for (const file of args.filter((a) => a !== '--strict')) {
    const loop = fs.readFileSync(file, 'utf8');
    const problems = loopFileProblems(loop, { requireUrgency });
    console.log(`${problems.length ? 'FAIL' : 'PASS'} ${file}: ${wordCount(rulesText(loop))} words, ${wordCount(processText(loop))} of them process, ${Buffer.byteLength(loop)} bytes`);
    for (const p of problems) console.log(`  - ${p}`);
    if (problems.length) process.exitCode = 1;
  }
}

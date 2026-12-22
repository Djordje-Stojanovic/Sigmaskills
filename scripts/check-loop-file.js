#!/usr/bin/env node
// Checks a one-agent (shape S) SigmaLoop file: node scripts/check-loop-file.js <file>...
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const OPENING = ['Goal', 'Score', 'Must not break', 'Cap'];

// Goal and Score say what is wanted; the owner's words and the work list are his. The rest is process, and that is what grows.
export function processText(loop) {
  return loop.replace(/\r\n/g, '\n').replace(/(\(owner, [^)]*\):) "[^"\n]*"/g, '$1')
    .replace(/^## (?:Goal|Score|Owner's words|Priority)\n[\s\S]*?(?=^## |(?![\s\S]))/gm, '');
}

export const wordCount = (text) => text.split(/\s+/).filter(Boolean).length;

export function loopFileProblems(loop, { maxWords = 400 } = {}) {
  const problems = [];
  const opening = [...loop.matchAll(/^## (.+)$/gm)].slice(0, 4).map((m) => m[1].trim());
  if (opening.join() !== OPENING.join()) problems.push(`opens with ${opening.join(', ')}; expected ${OPENING.join(', ')}`);
  const process = processText(loop);
  const words = wordCount(process);
  if (words > maxWords) problems.push(`${words} words of process; at most ${maxWords}`);
  const crew = process.match(/\b(?:watchdog|shard\w*|orchestrator|worker slots?|crew\.md)\b/i);
  if (crew) problems.push(`crew rule in a one-agent file: "${crew[0]}"`);
  // Any wording counts: tests limited to the change, and the full gate once or at Finish.
  const clauses = process.split(/[.;\n]\s/);
  const limited = clauses.some((c) => /\b(?:test|check)/i.test(c) && /chang|filter|unit/i.test(c));
  const gateOnce = clauses.some((c) => /gate|check/i.test(c) && /\bonce\b|at finish/i.test(c));
  if (!limited || !gateOnce) problems.push('no testing amount (changed units, then the full gate once)');
  return problems;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  for (const file of process.argv.slice(2)) {
    const loop = fs.readFileSync(file, 'utf8');
    const problems = loopFileProblems(loop);
    console.log(`${problems.length ? 'FAIL' : 'PASS'} ${file}: ${wordCount(processText(loop))} words of process, ${Buffer.byteLength(loop)} bytes`);
    for (const p of problems) console.log(`  - ${p}`);
    if (problems.length) process.exitCode = 1;
  }
}

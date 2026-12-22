#!/usr/bin/env node
// Checks a one-agent (shape S) SigmaLoop file: node scripts/check-loop-file.js <file>...
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const OPENING = ['Goal', 'Score', 'Must not break', 'Cap'];

// The owner's quoted words and the work list are not rules, so they do not count.
export function ruleText(loop) {
  return loop.replace(/\r\n/g, '\n').replace(/(\(owner, [^)]*\):) "[^"\n]*"/g, '$1').replace(/^## (?:Owner's words|Priority)\n[\s\S]*?(?=^## |(?![\s\S]))/gm, '');
}

export const wordCount = (text) => text.split(/\s+/).filter(Boolean).length;

export function loopFileProblems(loop, { maxWords = 500 } = {}) {
  const problems = [];
  const rules = ruleText(loop);
  const opening = [...rules.matchAll(/^## (.+)$/gm)].slice(0, 4).map((m) => m[1].trim());
  if (opening.join() !== OPENING.join()) problems.push(`opens with ${opening.join(', ')}; expected ${OPENING.join(', ')}`);
  const words = wordCount(rules);
  if (words > maxWords) problems.push(`${words} words of rules; at most ${maxWords}`);
  const crew = rules.match(/\b(?:watchdog|shard\w*|orchestrator|worker slots?|crew\.md)\b/i);
  if (crew) problems.push(`crew rule in a one-agent file: "${crew[0]}"`);
  if (!/\*\*Testing:?\*\*[^\n]*chang[^\n]*once/i.test(rules)) problems.push('no testing line (changed units, then the full gate once)');
  return problems;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  for (const file of process.argv.slice(2)) {
    const loop = fs.readFileSync(file, 'utf8');
    const problems = loopFileProblems(loop);
    console.log(`${problems.length ? 'FAIL' : 'PASS'} ${file}: ${wordCount(ruleText(loop))} words of rules, ${Buffer.byteLength(loop)} bytes`);
    for (const p of problems) console.log(`  - ${p}`);
    if (problems.length) process.exitCode = 1;
  }
}

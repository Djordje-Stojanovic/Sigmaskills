#!/usr/bin/env node
// Copy registry/harnesses.md into every skill that starts agents. Each skill installs alone, so each ships its own copy.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const SOURCE = 'registry/harnesses.md';
export const TARGETS = ['sigmaloop', 'sigmaship', 'sigmaclimb', 'sigmacourse', 'sigmacreatetext', 'sigmareview', 'sigmadebug', 'sigmacreate'];
export const copyPath = (skill) => `${skill}/references/harnesses.md`;

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const text = fs.readFileSync(path.join(ROOT, SOURCE));
  for (const skill of TARGETS) {
    const to = path.join(ROOT, copyPath(skill));
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.writeFileSync(to, text);
  }
  console.log(`harnesses.md -> ${TARGETS.length} skills`);
}

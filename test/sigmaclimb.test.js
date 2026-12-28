import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const python = ['python3', 'python'].find((cmd) => spawnSync(cmd, ['--version']).status === 0);

for (const [script, title] of [
  ['sigmaclimb_dry.py', 'sigmaclimb template: bounded passes, verdicts, promotion, held-out checks, status and chart'],
  ['sigmadeeplook_dry.py', 'sigmadeeplook: DeepSeek OCR, Files API default for long docs, and offline guards work offline'],
  ['sigmaresearch_dry.py', 'sigmaresearch: the X, arXiv and SEC parsers read fixed answers offline'],
]) {
  test(title, { skip: !python && 'python not found' }, () => {
    const r = spawnSync(python, [path.join(dir, script)], { encoding: 'utf8' });
    assert.equal(r.status, 0, r.stderr);
  });
}

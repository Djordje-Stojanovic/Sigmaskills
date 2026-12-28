import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

// Its own file, so the browser it waits for does not hold up the other sigmacreatetext tests.
const SCRIPTS_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'sigmacreatetext', 'scripts');

function findPython() {
  for (const bin of process.platform === 'win32' ? ['python', 'py', 'python3'] : ['python3', 'python']) {
    const res = spawnSync(bin, ['--version'], { encoding: 'utf8' });
    if (res.status === 0) return bin;
  }
  return null;
}

test('sigmacreatetext: store_book.py sizes a print book from the store data, and its self-test passes', async (t) => {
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
  const out = await new Promise((done) => {
    const child = spawn(py, [script, '--selftest'], { stdio: ['ignore', 'pipe', 'pipe'] });
    let text = '';
    const read = (data) => {
      text += data;
      if (!/^selftest (PASS|FAIL)/m.test(text)) return;
      // The result is final. The script now only waits for Chrome to close (up to 30 s on a busy PC), so let it finish alone.
      child.stdout.destroy();
      child.stderr.destroy();
      child.unref();
      done(text);
    };
    child.stdout.on('data', read);
    child.stderr.on('data', read);
    child.on('close', () => done(text));
  });
  assert.match(out, /^selftest PASS/m, out);
});

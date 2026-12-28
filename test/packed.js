// One shared `npm pack` for the whole run. scripts/run-tests.js packs once, beside the tests, and sets
// SIGMA_TEST_PACK_DIR; run alone, a test file falls back to packing and installing for itself.
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');

/** The shared tarball's path once run-tests.js has packed it, or '' when this file must pack for itself. */
function sharedTarball() {
  const dir = process.env.SIGMA_TEST_PACK_DIR;
  if (!dir) return '';
  const ready = path.join(dir, 'packed');
  while (!fs.existsSync(ready)) Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 100); // ends at the run's budget
  const name = fs.readFileSync(ready, 'utf8');
  return name && path.join(dir, name);
}

export function packInto(tmpDir) {
  const shared = sharedTarball();
  if (shared) {
    fs.copyFileSync(shared, path.join(tmpDir, path.basename(shared)));
    return path.basename(shared);
  }
  const out = execSync(`npm pack --pack-destination "${tmpDir}"`, { cwd: ROOT, encoding: 'utf8' }).trim();
  return out.split(/\r?\n/).pop().trim();
}

// The same package `npm install <tarball>` leaves in node_modules, without starting npm.
export function installTarball(appDir, tarballPath) {
  const shared = sharedTarball();
  if (!shared) {
    execSync('npm init -y', { cwd: appDir, encoding: 'utf8', stdio: 'pipe' });
    execSync(`npm install "${tarballPath}"`, { cwd: appDir, encoding: 'utf8', stdio: 'pipe' });
    return;
  }
  fs.writeFileSync(path.join(appDir, 'package.json'), '{"name":"test-app","version":"1.0.0"}\n');
  // A link, not a copy: 11 files use the package and none may change it; on Windows the virus scan of each fresh copy took longer than the test.
  const scope = path.join(appDir, 'node_modules', '@djordje-stojanovic');
  fs.mkdirSync(scope, { recursive: true });
  fs.symlinkSync(path.join(path.dirname(shared), 'package'), path.join(scope, 'sigmaskills'), 'junction');
}

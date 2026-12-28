import { existsSync, mkdtempSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { spawn, spawnSync } from 'node:child_process';
import { availableParallelism, constants, setPriority, tmpdir } from 'node:os';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const testDir = join(root, 'test');
const files = readdirSync(testDir)
  .filter((name) => name.endsWith('.test.js'))
  .sort()
  .map((name) => join(testDir, name));

if (files.length === 0) {
  console.error('no test/*.test.js files found');
  process.exit(1);
}

// Pack once for every test file that needs the tarball (see test/packed.js).
const packDir = mkdtempSync(join(tmpdir(), 'sigma-test-pack-'));
// Slow real-tool checks (LibreOffice, media tools) run only with SIGMA_SLOW_TESTS=1.
const started = Date.now();
const BUDGET = 180; // owner limit for the default run, packing included; slow sets go behind SIGMA_SLOW_TESTS=1
const fast = !process.env.SIGMA_SLOW_TESTS;
const run = (command, args, options, priority) => new Promise((done) => {
  const child = spawn(command, args, { cwd: root, stdio: ['ignore', 'pipe', 'inherit'], ...options });
  try { if (priority && child.pid) setPriority(child.pid, priority); } catch { /* not allowed on this system: only slower */ }
  let stdout = '';
  child.stdout?.on('data', (data) => { stdout += data; });
  child.on('error', () => done({ status: 1, stdout }));
  child.on('close', (status) => done({ status, stdout }));
});
const left = () => (fast ? { timeout: Math.max(1000, BUDGET * 1000 - (Date.now() - started)) } : {});
// No __pycache__: a Python test writing one races the tests that hash the same skill tree.
const env = { ...process.env, PYTHONDONTWRITEBYTECODE: '1', ...(process.env.SIGMA_SLOW_TESTS ? {} : { FINMAN_NO_SOFFICE: '1' }) };
// Git for Windows puts a wrapper on PATH that starts the real git: two slow process starts for each git call.
if (process.platform === 'win32') {
  const core = spawnSync('git', ['--exec-path'], { encoding: 'utf8' }).stdout?.trim();
  const key = Object.keys(env).find((name) => name.toLowerCase() === 'path');
  if (core && key) env[key] = `${join(core, '..', '..', 'bin')};${env[key]}`;
}
// Packing takes several seconds and few files need it, so it runs beside the tests; test/packed.js waits for `packed`.
env.SIGMA_TEST_PACK_DIR = packDir;
const packArgs = ['pack', '--silent', '--pack-destination', packDir];
const npm = process.env.npm_execpath; // set by `npm test`; started without a shell, so its priority can be set
const pack = npm?.endsWith('.js') ? [process.execPath, [npm, ...packArgs], {}] : [`npm pack --silent --pack-destination "${packDir}"`, [], { shell: true }];
// npm hands each file from thread to thread. On a busy PC every handoff queues, so 4 s of work took 60 s: let it go first.
const packing = run(pack[0], pack[1], { ...pack[2], ...left() }, constants.priority.PRIORITY_ABOVE_NORMAL).then(async ({ status, stdout }) => {
  const tarball = status === 0 ? stdout.trim().split(/\r?\n/).pop().trim() : '';
  const unpacked = tarball && (await run('tar', ['-xzf', tarball], { cwd: packDir })).status === 0;
  writeFileSync(join(packDir, 'packed.tmp'), unpacked ? tarball : ''); // empty: each test file packs for itself
  renameSync(join(packDir, 'packed.tmp'), join(packDir, 'packed'));
});

env.SIGMA_TEST_TIMING = join(packDir, 'timing.json');
// A long file (it imports `test` from ./sharded.js) starts as three files that each run a third of its tests, first in
// line. The files that wait for the package go last.
const text = (file) => readFileSync(file, 'utf8');
const parts = files.filter((file) => text(file).includes("from './sharded.js'")).flatMap((file) => [1, 2, 3].map((part) => {
  const partFile = join(packDir, basename(file).replace('.test.js', `.part${part}.test.mjs`));
  writeFileSync(partFile, `process.env.SIGMA_TEST_PART = '${part}/3';\nawait import(${JSON.stringify(pathToFileURL(file).href)});\n`);
  return partFile;
}));
const whole = files.filter((file) => !text(file).includes("from './sharded.js'"));
const usesPackage = (file) => text(file).includes("from './packed.js'");
const ordered = [...parts, ...whole.filter((file) => !usesPackage(file)), ...whole.filter(usesPackage)];
// Most tests wait on child processes, so run more files at once than there are cores.
const concurrency = String(Math.max(8, availableParallelism() * 2));
// Hard limits in the default run: a test that awaits past 60 s fails; a blocking one, like a hang, ends at the run's kill.
// shortcut: on Windows the kill reaches only the runner, not test files it started; add a tree kill if one ever lingers.
const result = await run(process.execPath, ['--test', '--test-concurrency', concurrency, ...(fast ? ['--test-timeout', '60000'] : []),
  '--test-reporter', 'spec', '--test-reporter-destination', 'stdout',
  '--test-reporter', pathToFileURL(join(root, 'scripts', 'test-timing.js')).href, '--test-reporter-destination', join(packDir, 'timing.log'),
  ...ordered], { stdio: 'inherit', env, ...left() });
await packing;
const timing = existsSync(env.SIGMA_TEST_TIMING) ? JSON.parse(readFileSync(env.SIGMA_TEST_TIMING, 'utf8')) : {};
const seconds = (Date.now() - started) / 1000;
console.log(`npm test took ${seconds.toFixed(0)} s (budget ${BUDGET} s)`);
if (fast && seconds > BUDGET) {
  const slowest = Object.entries(timing).sort((a, b) => b[1] - a[1]).slice(0, 5);
  for (const [file, secs] of slowest) console.error(`  ${secs.toFixed(0).padStart(4)} s  ${basename(file)}`);
  if (!slowest.length) console.error('  the run was killed before the timing report was written; time one file with node --test <file>');
  console.error(`FAIL: npm test took ${seconds.toFixed(0)} s, over the ${BUDGET} s budget; move the slow test behind SIGMA_SLOW_TESTS=1 with a fast fixture test in its place`);
  rmSync(packDir, { recursive: true, force: true });
  process.exit(124);
}
rmSync(packDir, { recursive: true, force: true });
process.exit(result.status === null ? 1 : result.status);

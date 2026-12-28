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
const TARGET = 60; // owner goal for the default run, packing included (2026-12-28); over it the run names its slowest files
const BUDGET = 150; // the run fails here: other work on a busy PC can double the time; slow sets go behind SIGMA_SLOW_TESTS=1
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
const packing = run(pack[0], pack[1], { ...pack[2], ...left(), env: { ...process.env, UV_THREADPOOL_SIZE: '16' } }, constants.priority.PRIORITY_ABOVE_NORMAL).then(async ({ status, stdout }) => {
  const tarball = status === 0 ? stdout.trim().split(/\r?\n/).pop().trim() : '';
  const unpacked = tarball && (await run('tar', ['-xzf', tarball], { cwd: packDir })).status === 0;
  writeFileSync(join(packDir, 'packed.tmp'), unpacked ? tarball : ''); // empty: each test file packs for itself
  renameSync(join(packDir, 'packed.tmp'), join(packDir, 'packed'));
});

env.SIGMA_TEST_TIMING = join(packDir, 'timing.json');
// Longest first: a file that imports `test` from ./sharded.js starts three times, each time with a third of its tests;
// the files that wait for the package go last. `node --test` sorts by path, so numbered starters in one folder keep the order.
const text = (file) => readFileSync(file, 'utf8');
const sharded = files.filter((file) => text(file).includes("from './sharded.js'"));
const packaged = files.filter((file) => !sharded.includes(file) && text(file).includes("from './packed.js'"));
const starts = [
  ...sharded.flatMap((file) => ['1/3', '2/3', '3/3'].map((part) => [file, part])),
  ...files.filter((file) => !sharded.includes(file) && !packaged.includes(file)).map((file) => [file, '1/1']),
  ...packaged.map((file) => [file, '1/1']),
].map(([file, part], index) => {
  const starter = join(packDir, `${String(index).padStart(3, '0')}-${basename(file, '.test.js')}.test.mjs`);
  writeFileSync(starter, `process.env.SIGMA_TEST_PART = '${part}';\nawait import(${JSON.stringify(pathToFileURL(file).href)});\n`);
  return starter;
});
// Most tests wait on child processes, so run more files at once than there are cores.
const concurrency = String(Math.max(8, availableParallelism() * 2));
// Hard limits in the default run: a test that awaits past 120 s fails; a blocking one, like a hang, ends at the run's kill.
// shortcut: on Windows the kill reaches only the runner, not test files it started; add a tree kill if one ever lingers.
const result = await run(process.execPath, ['--test', '--test-concurrency', concurrency, ...(fast ? ['--test-timeout', '120000'] : []),
  '--test-reporter', 'spec', '--test-reporter-destination', 'stdout',
  '--test-reporter', pathToFileURL(join(root, 'scripts', 'test-timing.js')).href, '--test-reporter-destination', join(packDir, 'timing.log'),
  ...starts], { stdio: 'inherit', env, ...left() });
await packing;
const timing = existsSync(env.SIGMA_TEST_TIMING) ? JSON.parse(readFileSync(env.SIGMA_TEST_TIMING, 'utf8')) : {};
const seconds = (Date.now() - started) / 1000;
console.log(`npm test took ${seconds.toFixed(0)} s (goal ${TARGET} s, limit ${BUDGET} s)`);
if (fast && seconds > TARGET) {
  const slowest = Object.entries(timing).sort((a, b) => b[1] - a[1]).slice(0, 5);
  for (const [file, secs] of slowest) console.error(`  ${secs.toFixed(0).padStart(4)} s  ${basename(file)}`);
  if (!slowest.length) console.error('  the run was killed before the timing report was written; time one file with node --test <file>');
}
if (fast && seconds > BUDGET) {
  console.error(`FAIL: npm test took ${seconds.toFixed(0)} s, over the ${BUDGET} s limit; move the slow test behind SIGMA_SLOW_TESTS=1 with a fast fixture test in its place`);
  rmSync(packDir, { recursive: true, force: true });
  process.exit(124);
}
rmSync(packDir, { recursive: true, force: true });
process.exit(result.status === null ? 1 : result.status);

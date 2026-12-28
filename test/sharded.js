// `test` for a long file whose tests run one after another. scripts/run-tests.js starts such a file several times and
// gives each start its own part (SIGMA_TEST_PART=2/3); run alone, the file runs every test.
import nodeTest from 'node:test';

const [part, parts] = (process.env.SIGMA_TEST_PART || '1/1').split('/').map(Number);
let count = 0;

export default function test(...args) {
  if (count++ % parts === part - 1) nodeTest(...args);
}

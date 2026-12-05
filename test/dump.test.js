import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { expected, skillIds } from '../scripts/build-dump.js';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
// Owner, 2026-12-05: SKILL.md stays lean; the rest lives in references/.
const MAX_BYTES = 15 * 1024;
const MAX_LINES = 350;

test('every SKILL.md stays lean: at most 15 KB and 350 lines', () => {
  const fat = skillIds().flatMap((id) => {
    const text = fs.readFileSync(path.join(ROOT, id, 'SKILL.md'), 'utf8');
    const bytes = Buffer.byteLength(text);
    const lines = text.split('\n').length;
    return bytes > MAX_BYTES || lines > MAX_LINES ? [`${id}: ${bytes} bytes, ${lines} lines`] : [];
  });
  assert.deepEqual(fat, [], 'move topic knowledge into references/ and link it from SKILL.md');
});

test('dump/ holds one current file per skill plus README.md (npm run dump:build)', () => {
  const want = expected();
  const dir = path.join(ROOT, 'dump');
  assert.deepEqual(fs.readdirSync(dir).sort(), [...want.keys()].sort());
  for (const [name, text] of want) {
    assert.equal(fs.readFileSync(path.join(dir, name), 'utf8').replace(/\r\n/g, '\n'), text, `dump/${name} is stale: run npm run dump:build`);
  }
});

test('a dump file carries every reference and text asset of its skill, without frontmatter or the install block', () => {
  for (const [name, text] of expected()) {
    if (name === 'README.md') continue;
    const id = name.slice(0, -3);
    assert.doesNotMatch(text, /^---\nname:/, `${name}: frontmatter must be stripped`);
    assert.doesNotMatch(text, /## Personal instructions\n\n<sigmaskills-custom>/, `${name}: the install block must be stripped`);
    const walk = (rel) => fs.readdirSync(path.join(ROOT, id, rel), { withFileTypes: true })
      .flatMap((e) => (e.isDirectory() ? walk(`${rel}/${e.name}`) : e.name.endsWith('.md') ? [`${rel}/${e.name}`] : []));
    const files = ['references', 'assets'].filter((d) => fs.existsSync(path.join(ROOT, id, d))).flatMap(walk)
      .filter((f) => f.startsWith('references/') || f.split('/').length === 2);
    for (const f of files) {
      assert.ok(text.includes(`# File: ${f}\n`), `${name}: missing ${f}`);
      assert.ok(text.includes(fs.readFileSync(path.join(ROOT, id, f), 'utf8').replace(/\r\n/g, '\n').trim()), `${name}: ${f} content differs`);
    }
  }
});

test('the npm package does not ship dump/', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  assert.ok(!pkg.files.some((f) => f === 'dump' || f.startsWith('dump/')));
  assert.equal(pkg.scripts['dump:build'], 'node ./scripts/build-dump.js');
});

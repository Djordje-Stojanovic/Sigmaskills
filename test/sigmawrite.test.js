import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { parseSkillFrontmatter } from '../src/catalog.js';
import { buildSkill } from '../scripts/build-dump.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, 'sigmawrite');
const read = (rel) => fs.readFileSync(path.join(DIR, rel), 'utf8').replace(/\r\n/g, '\n');

test('sigmawrite SKILL.md routes Amazon Memo, questioning, and all existing modes', () => {
  const md = read('SKILL.md');
  const { name, description, body } = parseSkillFrontmatter(md);
  assert.equal(name, 'sigmawrite');
  for (const trigger of ['amazon memo', 'amazonmemo', 'amazon style memo', 'amazon decision', 'bezos memo', '6-pager', '4-pager']) {
    assert.ok(description.toLowerCase().includes(trigger), `SKILL.md description missing trigger: ${trigger}`);
  }
  assert.match(description, /BLUF/i);
  assert.match(description, /SCQA/i);
  assert.match(description, /1-3-1/);
  for (const ref of ['references/amazon-memo.md', 'references/questioning.md', 'references/human.md', 'references/gui.md', 'references/picktree.md']) {
    assert.ok(body.includes(ref), `SKILL.md body missing link to ${ref}`);
    assert.ok(fs.existsSync(path.join(DIR, ref)), `missing file ${ref}`);
  }
});

test('sigmawrite references/amazon-memo.md defines Bezos+Musk+Jensen rules, split rule, 4 sections, and ephemeral output', () => {
  const memo = read('references/amazon-memo.md');
  for (const pattern of [
    /Bezos/i,
    /Musk/i,
    /Jensen/i,
    /1[–-]4 pages/i,
    /more than 10 independent decisions/i,
    /Executive BLUF/i,
    /Current State/i,
    /Visual Option Comparison/i,
    /4 Proposed Best Ways/i,
    /5th Custom Input/i,
    /Copy Formatted Decision/i,
    /MEMO DECISION:/,
    /\$TMPDIR\/sigma-memos\//,
    /%TEMP%\\sigma-memos\\/,
    /\.scratch\/memos\//,
    /\.\.\/memo-template\.html/,
  ]) {
    assert.match(memo, pattern, `amazon-memo.md missing expected rule: ${pattern}`);
  }
});

test('sigmawrite references/questioning.md covers BLUF, Minto SCQA, 1-3-1, GROW, TED, and Mom Test', () => {
  const q = read('references/questioning.md');
  for (const pattern of [/BLUF/i, /Minto SCQA/i, /1-3-1/, /\bGROW\b/, /\bTED\b/, /Mom Test/i, /swapped pronouns/i]) {
    assert.match(q, pattern, `questioning.md missing expected framework: ${pattern}`);
  }
});

test('sigmawrite memo-template.html is self-contained, parses cleanly, and includes all interactive controls', () => {
  const html = read('memo-template.html');
  assert.doesNotMatch(
    html,
    /(?:src|href)=["']https?:|url\(["']?https?:/i,
    'memo-template.html must stay 100% offline with zero external asset URLs',
  );
  assert.match(html, /prefers-color-scheme:\s*dark/);
  assert.match(html, /@media print/);
  assert.match(html, /Executive BLUF/);
  assert.match(html, /Current State/);
  assert.match(html, /Visual Option Comparison/);
  assert.match(html, /4 Proposed Best Ways/);
  assert.match(html, /id="choice-5"/);
  assert.match(html, /id="custom-notes"/);
  assert.match(html, /id="copy-btn"/);
  assert.match(html, /MEMO DECISION:/);

  // Verify every inline <script> block has valid JavaScript syntax and MEMO has 4 ranked options.
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  assert.equal(scripts.length, 2);
  for (const src of scripts) new vm.Script(src);
  const ctx = {};
  vm.runInNewContext(`${scripts[0]}\nthis.MEMO = MEMO;`, ctx);
  assert.equal(ctx.MEMO.options.length, 4);
  assert.equal(ctx.MEMO.options[0].rank, 1);
  assert.equal(ctx.MEMO.options[0].recommended, true);
  assert.ok(ctx.MEMO.options.every((o) => o.pros.length >= 1 && o.cons.length >= 1 && o.effort && o.reversibility));
});

test('sigmawrite contains zero personal paths and stays in parity with dump/sigmawrite.md', () => {
  const forbidden = /[A-Z]:\\Downloads|C:\\Users\\|\/Users\/|Thinkcenter_Setup|Design_Experiments|geldtools|\bCT100\b/i;
  const walk = (rel) => fs.readdirSync(path.join(DIR, rel), { withFileTypes: true }).flatMap((e) => {
    const child = rel ? `${rel}/${e.name}` : e.name;
    return e.isDirectory() ? walk(child) : [child];
  });
  for (const file of walk('')) {
    const text = read(file);
    assert.doesNotMatch(text, forbidden, `sigmawrite/${file} contains a personal or private path`);
  }

  const dump = fs.readFileSync(path.join(ROOT, 'dump', 'sigmawrite.md'), 'utf8').replace(/\r\n/g, '\n');
  assert.equal(dump, buildSkill('sigmawrite'));
  assert.ok(dump.includes('# File: references/amazon-memo.md\n'));
  assert.ok(dump.includes('# File: references/questioning.md\n'));
});

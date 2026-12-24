import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { parseSkillFrontmatter } from '../src/catalog.js';
import { checkContract } from '../scripts/eval-contracts.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, 'sigmawrite');
const read = (rel) => fs.readFileSync(path.join(DIR, rel), 'utf8').replace(/\r\n/g, '\n');

test('sigmawrite SKILL.md routes Amazon Memo, questioning, and all existing modes without fixed HTML templates', () => {
  const md = read('SKILL.md');
  const { name, description, body } = parseSkillFrontmatter(md);
  assert.equal(name, 'sigmawrite');
  for (const trigger of ['amazon memo', 'amazonmemo', 'amazon style memo', 'amazon decision', 'bezos memo', '6-pager', '4-pager']) {
    assert.ok(description.toLowerCase().includes(trigger), `SKILL.md description missing trigger: ${trigger}`);
  }
  for (const ref of ['references/amazon-memo.md', 'references/questioning.md', 'references/human.md', 'references/gui.md', 'references/picktree.md']) {
    assert.ok(body.includes(ref), `SKILL.md body missing link to ${ref}`);
    assert.ok(fs.existsSync(path.join(DIR, ref)), `missing file ${ref}`);
  }
  assert.equal(fs.existsSync(path.join(DIR, 'template.html')), false, 'sigmawrite/template.html should be removed (design on demand)');
  assert.equal(fs.existsSync(path.join(DIR, 'memo-template.html')), false, 'sigmawrite/memo-template.html should be removed (design on demand)');
});

test('sigmawrite references/gui.md defines on-demand design, full board contract, and real-browser verification', () => {
  const gui = read('references/gui.md');
  for (const pattern of [
    /DESIGN\.md/,
    /prefers-color-scheme/,
    /1440 px/,
    /390 px/,
    /focus-within/,
    /localStorage/,
    /NOT SAVED on this page/,
    /EASYTALK REPLY:/,
    /Not read \(bring back next board\):/,
    /Copy my answers/,
    /General answers/,
    /hide read/i,
    /Ctrl\+Enter/,
  ]) {
    assert.match(gui, pattern);
  }
  assert.doesNotMatch(gui, /template\.html/);
});

test('sigmawrite references/amazon-memo.md and questioning.md carry required frameworks, on-demand design, and ephemeral paths', () => {
  const memo = read('references/amazon-memo.md');
  for (const pattern of [
    /Bezos/i,
    /Musk/i,
    /Jensen/i,
    /more than 10 independent decisions/i,
    /\$TMPDIR\/sigma-memos\//,
    /%TEMP%\\sigma-memos\\/,
    /\.scratch\/memos\//,
    /DESIGN\.md/,
    /MEMO DECISION:/,
    /#5 — Custom Decision/,
    /prefers-color-scheme/,
  ]) {
    assert.match(memo, pattern);
  }
  assert.doesNotMatch(memo, /memo-template\.html/);

  const q = read('references/questioning.md');
  for (const pattern of [/BLUF/i, /Minto SCQA/i, /1-3-1/, /\bGROW\b/, /\bTED\b/, /Mom Test/i]) {
    assert.match(q, pattern);
  }
});

test('eval-contracts writeBoard validates custom on-demand boards by behavioral contract', () => {
  const goodBoard = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Custom Board</title>
<style>@media (prefers-color-scheme:dark){:root{color-scheme:dark}}</style></head>
<body>
<label><input type="checkbox" id="hide"> hide read</label>
<textarea id="any" aria-label="General answers"></textarea>
<button id="copy">Copy my answers</button>
<script>
const KEY = "sigmawritegui:Custom";
function save(){ try{ localStorage.setItem(KEY,"1"); return localStorage.getItem(KEY)==="1"; }catch(e){ return false; } }
const warn = "NOT SAVED on this page";
document.addEventListener("keydown", e => { if((e.ctrlKey||e.metaKey)&&e.key==="Enter"){} if(e.key==="Escape"){} });
const reply = "EASYTALK REPLY: Custom\\nNot read (bring back next board): none";
</script></body></html>`;

  assert.deepEqual(checkContract('sigmawrite', {
    files: { 'status-board.html': goodBoard },
    result: 'Opened status-board.html with 3 items.',
  }), []);

  const badProblems = checkContract('sigmawrite', {
    files: { 'status-board.html': '<!doctype html><link href="https://cdn.example/a.css"><script>const x = ;</script>' },
    result: 'done',
  });
  assert.ok(badProblems.some((p) => p.includes('offline')));
  assert.ok(badProblems.some((p) => p.includes('invalid inline JavaScript')));
  assert.ok(badProblems.some((p) => p.includes('EASYTALK REPLY')));
  assert.ok(badProblems.some((p) => p.includes('missing board link')));
});

test('sigmawrite has zero personal user paths and dump/ embeds both references', () => {
  const userPath = /[A-Z]:\\Downloads|\\Users\\|\/Users\//i;
  const walk = (rel) => fs.readdirSync(path.join(DIR, rel), { withFileTypes: true }).flatMap((e) => {
    const child = rel ? `${rel}/${e.name}` : e.name;
    return e.isDirectory() ? walk(child) : [child];
  });
  for (const file of walk('')) {
    assert.doesNotMatch(read(file), userPath, `sigmawrite/${file} must stay free of personal paths`);
  }

  const dump = fs.readFileSync(path.join(ROOT, 'dump', 'sigmawrite.md'), 'utf8').replace(/\r\n/g, '\n');
  assert.ok(dump.includes('# File: references/amazon-memo.md\n'));
  assert.ok(dump.includes('# File: references/questioning.md\n'));
  assert.ok(dump.includes('# File: references/gui.md\n'));
});

test('questioning.md defines Decision Card shape and writing/decision skills wire into sigmawrite references', () => {
  const q = read('references/questioning.md');
  for (const heading of ['Decision Card', '**Question:**', '**My recommendation:**', '**Context:**', '**History**', '**Media**', '**Choices:**', '~120 words']) {
    assert.ok(q.includes(heading), `questioning.md missing ${heading}`);
  }

  const dbg = fs.readFileSync(path.join(ROOT, 'sigmadebug', 'SKILL.md'), 'utf8');
  assert.ok(dbg.includes('references/questioning.md'));
  assert.ok(dbg.includes('references/amazon-memo.md'));
  assert.ok(dbg.includes('BLUF + Minto SCQA + 1-3-1 Decision Card'));
  assert.doesNotMatch(dbg, /\*\*Why:\*\*|\*\*Done:\*\*|\*\*Left:\*\*|\*\*Pick:\*\*/);

  const proxy = fs.readFileSync(path.join(ROOT, 'sigmadebug', 'references', 'proxy.md'), 'utf8');
  assert.doesNotMatch(proxy, /Why, Done, Left, Pick/);
  assert.ok(proxy.includes('Question, My recommendation, Context, History, Media, Choices'));

  for (const skill of ['sigmareview', 'sigmaimprove', 'sigmataste', 'sigmaloop', 'sigmacourse', 'sigmaresearch', 'sigmafinanceman', 'sigmacreate', 'sigmamusk']) {
    const body = fs.readFileSync(path.join(ROOT, skill, 'SKILL.md'), 'utf8');
    assert.ok(body.includes('references/questioning.md'), `${skill}/SKILL.md should cross-reference references/questioning.md`);
  }
});

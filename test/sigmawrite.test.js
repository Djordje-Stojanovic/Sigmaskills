import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { parseSkillFrontmatter } from '../src/catalog.js';
import { checkContract, runHtmlPage } from '../scripts/eval-contracts.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, 'sigmawrite');
const read = (rel) => fs.readFileSync(path.join(DIR, rel), 'utf8').replace(/\r\n/g, '\n');
const RUNTIME = read('scripts/page-runtime.js');

function sampleBoardHtml() {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Project status</title>
<style>@media (prefers-color-scheme:dark){:root{color-scheme:dark}}</style></head>
<body>
<article data-sw-card="Q1">
  <input type="checkbox" data-sw-read>
  <input type="radio" name="Q1:a" value="proceed" data-sw-rec>
  <input type="radio" name="Q1:a" value="revise">
  <textarea data-sw-note></textarea>
</article>
<article data-sw-card="D1">
  <input type="checkbox" data-sw-read>
  <code data-sw-prompt>npm test</code><button type="button" data-sw-copy-prompt>copy</button>
  <input type="radio" name="D1:s" value="done">
  <input type="radio" name="D1:s" value="doing">
  <input type="radio" name="D1:s" value="not now">
  <textarea data-sw-note></textarea>
</article>
<textarea data-sw-general></textarea>
<input type="checkbox" data-sw-hide>
<span data-sw-count></span>
<span data-sw-status></span>
<button type="button" data-sw-copy>Copy my answers</button>
<textarea data-sw-fallback readonly></textarea>
<script>${RUNTIME}</script>
<script>SigmaPage.board({ title: "Project status", suffix: " --ci" });</script>
</body></html>`;
}

function sampleMemoHtml() {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Storage backend — Decision Memo</title>
<style>@media (prefers-color-scheme:dark){:root{color-scheme:dark}} @media print{.no-print{display:none}}</style></head>
<body>
<button type="button" data-sw-theme data-sw-theme-label>Dark mode</button>
<button type="button" data-sw-print>Print / PDF</button>
<div data-sw-option="1" data-sw-title="Local SQLite Queue" data-sw-rec><input type="radio" name="memo-choice" value="1"></div>
<div data-sw-option="2" data-sw-title="Managed Sync SDK"><input type="radio" name="memo-choice" value="2"></div>
<div data-sw-option="3" data-sw-title="Patch Draft Cache"><input type="radio" name="memo-choice" value="3"></div>
<div data-sw-option="4" data-sw-title="Custom Live-Merge"><input type="radio" name="memo-choice" value="4"></div>
<div data-sw-option="5" data-sw-title="Custom Decision"><input type="radio" name="memo-choice" value="5"></div>
<textarea data-sw-notes></textarea>
<span data-sw-readout></span>
<span data-sw-status></span>
<button type="button" data-sw-copy>Copy Formatted Decision</button>
<textarea data-sw-fallback readonly></textarea>
<script>${RUNTIME}</script>
<script>window.__memo = SigmaPage.memo({ title: "Storage backend" });</script>
</body></html>`;
}

test('sigmawrite SKILL.md routes all modes and ships page-runtime.js with no fixed HTML templates', () => {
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
  assert.equal(fs.existsSync(path.join(DIR, 'template.html')), false, 'sigmawrite/template.html should stay deleted');
  assert.equal(fs.existsSync(path.join(DIR, 'memo-template.html')), false, 'sigmawrite/memo-template.html should stay deleted');
  assert.equal(fs.existsSync(path.join(DIR, 'scripts', 'page-runtime.js')), true, 'sigmawrite/scripts/page-runtime.js must exist');
});

test('sigmawrite references/gui.md and amazon-memo.md wire page-runtime.js and keep every 0.38.0 feature', () => {
  const gui = read('references/gui.md');
  for (const pattern of [
    /scripts\/page-runtime\.js/,
    /SigmaPage\.board/,
    /DESIGN\.md/,
    /prefers-color-scheme/,
    /1440 px/,
    /390 px/,
    /44 px/,
    /sigmawritegui:<title>/,
    /NOT SAVED on this page/,
    /EASYTALK REPLY:/,
    /Not read \(bring back next board\):/,
  ]) assert.match(gui, pattern);
  assert.doesNotMatch(gui, /template\.html/);

  const memo = read('references/amazon-memo.md');
  for (const pattern of [
    /Bezos/i, /Musk/i, /Jensen/i, /more than 10 independent decisions/i,
    /\$TMPDIR\/sigma-memos\//, /%TEMP%\\sigma-memos\\/, /\.scratch\/memos\//,
    /scripts\/page-runtime\.js/, /SigmaPage\.memo/, /sigmamemo:<title>/, /sigmamemo:theme/,
    /Print\/PDF/, /Draft not saved in this frame/, /\*\*Effort\*\*, \*\*Cost\*\*/,
    /MEMO DECISION:/, /#5 — Custom Decision/, /DESIGN\.md/,
  ]) assert.match(memo, pattern);
  assert.doesNotMatch(memo, /memo-template\.html/);

  const q = read('references/questioning.md');
  for (const pattern of [/BLUF/i, /Minto SCQA/i, /1-3-1/, /\bGROW\b/, /\bTED\b/, /Mom Test/i]) {
    assert.match(q, pattern);
  }
});

test('eval-contracts writeBoard executes real board behavior and rejects broken or spoofed pages', () => {
  assert.deepEqual(checkContract('sigmawrite', {
    files: { 'status-board.html': sampleBoardHtml() },
    result: 'Opened status-board.html.',
  }), []);

  // 1. Empty page with every keyword hidden inside an HTML comment MUST fail
  const commentOnly = `<!doctype html><html><head><meta name="viewport" content="width=device-width"><style>@media (prefers-color-scheme:dark){}</style></head><body>
  <!-- EASYTALK REPLY: Not read localStorage getItem NOT SAVED hide read General Copy my answers Escape ctrlKey -->
  <script>/* noop */</script></body></html>`;
  const commentProblems = checkContract('sigmawrite', { files: { 'status-board.html': commentOnly }, result: 'status-board.html' });
  assert.ok(commentProblems.length >= 4, `comment-only page should fail multiple checks, got: ${commentProblems}`);

  // 2. Script that throws at runtime MUST fail
  const throwingBoard = sampleBoardHtml().replace('<script>SigmaPage.board', '<script>throw new Error("boom"); SigmaPage.board');
  const throwProblems = checkContract('sigmawrite', { files: { 'status-board.html': throwingBoard }, result: 'status-board.html' });
  assert.ok(throwProblems.some((p) => p.includes('runtime script error')), `throwing script must fail: ${throwProblems}`);

  // 3. External image with spaces around "=" MUST fail (while normal <a href="https://..."> stays allowed)
  const spacedImg = sampleBoardHtml().replace('<body>', '<body><img src = "https://cdn.example/pic.png">');
  const imgProblems = checkContract('sigmawrite', { files: { 'status-board.html': spacedImg }, result: 'status-board.html' });
  assert.ok(imgProblems.some((p) => p.includes('external asset')), `spaced external img must fail: ${imgProblems}`);

  const withLink = sampleBoardHtml().replace('<body>', '<body><a href="https://github.com/example/repo/issues/1">Issue #1</a>');
  assert.deepEqual(checkContract('sigmawrite', { files: { 'status-board.html': withLink }, result: 'status-board.html' }), []);
});

test('page-runtime.js board restores v0.38.0 drafts, handles shortcuts without leaking keys, and formats EASYTALK REPLY', () => {
  const v038Draft = JSON.stringify({
    any: 'Check docs too.',
    c: {
      Q1: { r: true, t: 'Use the smaller change', v: ['Q1:a=proceed ★'] },
      D1: { r: false, t: '', v: [] },
    },
  });
  const run = runHtmlPage(sampleBoardHtml(), { storageInit: { 'sigmawritegui:Project status': v038Draft } });
  const q1 = run.doc.querySelector('[data-sw-card="Q1"]');
  const d1 = run.doc.querySelector('[data-sw-card="D1"]');
  assert.equal(q1.hasAttribute('data-sw-is-read'), true);
  assert.equal(q1.querySelector('textarea').value, 'Use the smaller change');
  assert.equal(q1.querySelector('input[type="radio"]:checked').value, 'proceed ★');
  assert.equal(run.doc.querySelector('[data-sw-general]').value, 'Check docs too.');

  // Shortcut 'c' on D1 copies prompt with suffix
  d1.focus();
  let cPrev = false;
  d1.dispatchEvent({ type: 'keydown', key: 'c', bubbles: true, target: d1, preventDefault() { cPrev = true; } });
  assert.equal(cPrev, true);
  assert.equal(run.lastCopied, 'npm test --ci');

  // Shortcut 'e' and 'g' call preventDefault() so characters never type into textareas
  let ePrev = false;
  q1.dispatchEvent({ type: 'keydown', key: 'e', bubbles: true, target: q1, preventDefault() { ePrev = true; } });
  assert.equal(ePrev, true);
  assert.equal(run.doc.activeElement, q1.querySelector('textarea'));

  run.doc.querySelector('[data-sw-copy]').click();
  assert.equal(
    run.lastCopied,
    'EASYTALK REPLY: Project status\nNot read (bring back next board): D1\nRead: Q1\nQ1: proceed ★ | “Use the smaller change”\nGeneral: Check docs too.',
  );
});

test('page-runtime.js memo restores v0.38.0 drafts, remembers theme, prints, warns on save fail, and formats MEMO DECISION', () => {
  const v038MemoDraft = JSON.stringify({ choice: '3', notes: 'Carry over from 0.38.0' });
  const run = runHtmlPage(sampleMemoHtml(), {
    storageInit: {
      'sigmamemo:Storage backend': v038MemoDraft,
      'sigmamemo:theme': 'dark',
    },
  });
  const memo = run.ctx.window.__memo;

  // Restored 0.38.0 draft (#3 + notes) and remembered dark theme
  assert.equal(run.doc.documentElement.getAttribute('data-theme'), 'dark');
  assert.equal(run.doc.querySelector('[data-sw-theme]').textContent, 'Light mode');
  assert.equal(run.doc.querySelector('[data-sw-readout]').textContent, 'Selected: #3 — Patch Draft Cache');
  assert.equal(
    memo.formatDecision(),
    'MEMO DECISION: Storage backend\nChoice: #3 — Patch Draft Cache\nNotes / Tweaks: Carry over from 0.38.0',
  );

  // Key '1' switches to #1 Recommended; clearing notes omits Notes line
  let k1Prev = false;
  run.doc.dispatchEvent({ type: 'keydown', key: '1', bubbles: true, target: run.doc.body, preventDefault() { k1Prev = true; } });
  assert.equal(k1Prev, true);
  run.doc.querySelector('[data-sw-notes]').value = '';
  assert.equal(run.doc.querySelector('[data-sw-readout]').textContent, 'Selected: #1 — Local SQLite Queue ★');
  assert.equal(memo.formatDecision(), 'MEMO DECISION: Storage backend\nChoice: #1 — Local SQLite Queue (Recommended)');

  // Key '5' selects custom, focuses notes with preventDefault, blocks empty copy, succeeds when filled
  let k5Prev = false;
  run.doc.dispatchEvent({ type: 'keydown', key: '5', bubbles: true, target: run.doc.body, preventDefault() { k5Prev = true; } });
  assert.equal(k5Prev, true);
  assert.equal(run.doc.activeElement, run.doc.querySelector('[data-sw-notes]'));
  assert.equal(memo.formatDecision(), null);
  run.doc.querySelector('[data-sw-copy]').click();
  assert.match(run.doc.querySelector('[data-sw-status]').textContent, /Enter your custom decision in #5/);

  run.doc.querySelector('[data-sw-notes]').value = 'Ship #3 this week, then #1 next month.';
  assert.equal(
    memo.formatDecision(),
    'MEMO DECISION: Storage backend\nChoice: #5 — Custom Decision\nNotes / Tweaks: Ship #3 this week, then #1 next month.',
  );

  // Print button triggers window.print()
  run.doc.querySelector('[data-sw-print]').click();
  assert.equal(run.printed, true);

  // Storage failure shows explicit warning
  run.setStorageBroken(true);
  run.doc.querySelector('[data-sw-notes]').dispatchEvent({ type: 'input', bubbles: true });
  assert.match(run.doc.querySelector('[data-sw-status]').textContent, /Draft not saved in this frame/);
});

test('sigmawrite has zero personal user paths and dump/ embeds references', () => {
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

test('page-runtime.js check names cut-off and overlapping chart labels', () => {
  const label = (textContent, left, right) => ({ textContent, getBoundingClientRect: () => ({ left, right, top: 0, bottom: 10, width: right - left }) });
  const run = (...labels) => {
    const svg = { getBoundingClientRect: () => ({ left: 0, right: 100, top: 0, bottom: 50 }), querySelectorAll: () => labels };
    const context = { window: { innerWidth: 100 }, document: { documentElement: { scrollWidth: 100 }, querySelectorAll: () => [svg] } };
    vm.runInNewContext(RUNTIME, context);
    return [...context.SigmaPage.check()];
  };
  assert.deepEqual(run(label('a', 0, 40), label('b', 50, 90)), []);
  assert.deepEqual(run(label('a', 0, 60), label('b', 50, 120)), ['overlap: a / b', 'cut off: b']);
});

test('SigmaWrite offers a reference voice and checks its own drafts', () => {
  const { description, body } = parseSkillFrontmatter(read('SKILL.md'));
  assert.match(description, /humanizer.*reference.voice/i);
  assert.match(body, /Reference-Voice Matching/);
  const guide = read('references/human.md');
  assert.match(guide, /Voice Card/);
  assert.match(guide, /^5\. .*factcheck\.py.*aisigns\.py/m);
});

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { parseSkillFrontmatter } from '../src/catalog.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, 'sigmawrite');
const read = (rel) => fs.readFileSync(path.join(DIR, rel), 'utf8').replace(/\r\n/g, '\n');

function loadMemoHarness() {
  const html = read('memo-template.html');
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  assert.equal(scripts.length, 2);
  for (const src of scripts) new vm.Script(src);

  const elements = new Map();
  const makeEl = () => ({
    textContent: '',
    innerHTML: '',
    value: '',
    className: '',
    checked: false,
    style: {},
    focused: false,
    selected: false,
    addEventListener() {},
    focus() { this.focused = true; },
    select() { this.selected = true; },
    setAttribute() {},
    removeAttribute() {},
    getAttribute() { return null; },
    querySelector() { return null; },
  });
  const el = (sel) => {
    if (!elements.has(sel)) elements.set(sel, makeEl());
    return elements.get(sel);
  };
  let checkedRadio = { value: '1' };
  const ctx = {
    window: { print() {}, matchMedia: () => ({ matches: false }) },
    navigator: {},
    CSS: { escape: (s) => s },
    localStorage: {
      _m: new Map(),
      getItem(k) { return this._m.has(k) ? this._m.get(k) : null; },
      setItem(k, v) { this._m.set(k, String(v)); },
    },
    setTimeout,
    document: {
      title: '',
      documentElement: makeEl(),
      querySelector(sel) {
        if (sel === 'input[name="memo-choice"]:checked') return checkedRadio;
        return el(sel);
      },
      querySelectorAll() { return []; },
      addEventListener() {},
    },
  };
  vm.runInNewContext(
    `${scripts[0]}\n${scripts[1]}\nthis.__exports = { MEMO, formatDecision, renderTradeoffSvg, reversibilityTone, truncateLabel };`,
    ctx,
  );
  return {
    ...ctx.__exports,
    el,
    setChoice(v) { checkedRadio = { value: String(v) }; },
  };
}

test('sigmawrite SKILL.md routes Amazon Memo, questioning, and all existing modes', () => {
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
});

test('sigmawrite references/amazon-memo.md and questioning.md carry required frameworks and ephemeral paths', () => {
  const memo = read('references/amazon-memo.md');
  for (const pattern of [
    /Bezos/i,
    /Musk/i,
    /Jensen/i,
    /more than 10 independent decisions/i,
    /\$TMPDIR\/sigma-memos\//,
    /%TEMP%\\sigma-memos\\/,
    /\.scratch\/memos\//,
    /\.\.\/memo-template\.html/,
  ]) {
    assert.match(memo, pattern);
  }
  const q = read('references/questioning.md');
  for (const pattern of [/BLUF/i, /Minto SCQA/i, /1-3-1/, /\bGROW\b/, /\bTED\b/, /Mom Test/i]) {
    assert.match(q, pattern);
  }
});

test('sigmawrite memo-template.html stays offline, responsive, print-safe, and formats decisions cleanly', () => {
  const html = read('memo-template.html');
  assert.doesNotMatch(html, /(?:src|href)=["']https?:|url\(["']?https?:/i, 'must have zero external asset URLs');
  assert.match(html, /min-width:\s*620px/);
  assert.match(html, /:root,\s*:root:not\(\[data-theme="light"\]\),\s*:root\[data-theme="dark"\]/);
  assert.match(html, /@media \(max-width: 640px\), \(pointer: coarse\)/);

  const h = loadMemoHarness();
  assert.equal(h.MEMO.options.length, 4);
  assert.equal(h.MEMO.options[0].recommended, true);
  assert.ok(h.MEMO.options.every((o) => o.pros.length >= 1 && o.cons.length >= 1 && o.effort && o.cost && o.reversibility));

  // #1 Recommended without notes
  h.setChoice('1');
  h.el('#custom-notes').value = '';
  assert.equal(
    h.formatDecision(),
    `MEMO DECISION: ${h.MEMO.title}\nChoice: #1 — ${h.MEMO.options[0].title} (Recommended)`,
  );

  // #2 with tweaks appended
  h.setChoice('2');
  h.el('#custom-notes').value = '  Cap monthly vendor spend at $500.  ';
  assert.equal(
    h.formatDecision(),
    `MEMO DECISION: ${h.MEMO.title}\nChoice: #2 — ${h.MEMO.options[1].title}\nNotes / Tweaks: Cap monthly vendor spend at $500.`,
  );

  // #5 Custom blocks empty copy, succeeds when filled
  h.setChoice('5');
  h.el('#custom-notes').value = '   ';
  assert.equal(h.formatDecision(), null);
  h.el('#custom-notes').value = 'Ship #3 this week, then #1 next month.';
  assert.equal(
    h.formatDecision(),
    `MEMO DECISION: ${h.MEMO.title}\nChoice: #5 — Custom Decision\nNotes / Tweaks: Ship #3 this week, then #1 next month.`,
  );

  // SVG chart edge cases: long label truncation + tooltip, NaN -> 0, zero score draws no bar stub, >6 metrics stay positive
  const svg = h.renderTradeoffSvg({
    metrics: ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8'],
    bars: [{ rank: 1, name: '#1 Very long option name exceeding twenty-four characters', scores: [0, 'bad', 120, 50, 10, 20, 30, 40] }],
  });
  assert.ok(svg.includes('<title>#1 Very long option name exceeding twenty-four characters</title>'));
  assert.ok(svg.includes('…<title>'));
  assert.doesNotMatch(svg, /NaN|width="-/);
  assert.equal(h.reversibilityTone('One-way door'), 'risk');
  assert.equal(h.reversibilityTone('Partial'), 'warn');
  assert.equal(h.reversibilityTone('Two-way door'), 'ok');
});

test('sigmawrite has zero personal user paths and dump/ embeds both new references', () => {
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
});

test('questioning.md defines Decision Card shape and writing/decision skills wire into sigmawrite references', () => {
  const q = read('references/questioning.md');
  for (const heading of ['Decision Card', '**Question:**', '**My recommendation:**', '**Context:**', '**History**', '**Media**', '**Choices:**', '~120 words']) {
    assert.ok(q.includes(heading), `questioning.md missing ${heading}`);
  }

  const dbg = fs.readFileSync(path.join(ROOT, 'sigmadebug', 'SKILL.md'), 'utf8');
  assert.ok(dbg.includes('references/questioning.md'));
  assert.ok(dbg.includes('references/amazon-memo.md'));
  assert.ok(dbg.includes('Question →') || dbg.includes('BLUF + Minto SCQA + 1-3-1 Decision Card'));
  assert.doesNotMatch(dbg, /\*\*Why:\*\*|\*\*Done:\*\*|\*\*Left:\*\*|\*\*Pick:\*\*/);

  const proxy = fs.readFileSync(path.join(ROOT, 'sigmadebug', 'references', 'proxy.md'), 'utf8');
  assert.doesNotMatch(proxy, /Why, Done, Left, Pick/);
  assert.ok(proxy.includes('Question, My recommendation, Context, History, Media, Choices'));

  for (const skill of ['sigmareview', 'sigmaimprove', 'sigmataste', 'sigmaloop', 'sigmacourse', 'sigmaresearch', 'sigmafinanceman', 'sigmacreate', 'sigmamusk']) {
    const body = fs.readFileSync(path.join(ROOT, skill, 'SKILL.md'), 'utf8');
    assert.ok(body.includes('references/questioning.md'), `${skill}/SKILL.md should cross-reference references/questioning.md`);
  }
});

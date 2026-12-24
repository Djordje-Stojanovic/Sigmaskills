// Output-contract checks for the skill evals (issue #43).
// Each check takes { files, result } and returns a list of problems; an empty list is a pass.
// files maps repository-relative paths ('/' separators) to text; result is the agent's final chat reply.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const FIXTURE = path.resolve(import.meta.dirname, '..', 'test', 'fixtures', 'eval-repo');

function headings(text) {
  return [...text.matchAll(/^## (.+?)\s*$/gm)].map((m) => m[1]);
}

function requireInOrder(text, wanted, where) {
  const found = headings(text);
  const problems = [];
  let at = -1;
  for (const name of wanted) {
    const i = found.indexOf(name, at + 1);
    if (i === -1) problems.push(`${where}: missing or out-of-order section "## ${name}"`);
    else at = i;
  }
  return problems;
}

function requireText(text, patterns, where) {
  return patterns.filter((p) => !p.test(text)).map((p) => `${where}: missing ${p}`);
}

// Split a Markdown file into "### " blocks keyed by their heading line.
function blocks(text, headingPattern) {
  const parts = text.split(/^(?=### )/m).filter((part) => headingPattern.test(part.split('\n')[0]));
  return parts;
}

function sigmareview({ files }) {
  const names = Object.keys(files).filter((f) => /^SIGMAREVIEW-\d{4}-\d{2}-\d{2}\.md$/.test(f));
  if (names.length !== 1) return [`expected one SIGMAREVIEW-YYYY-MM-DD.md at the root, found ${names.length}`];
  const name = names[0];
  const text = files[name];
  const problems = [
    ...requireText(text, [/^# SigmaReview — .+/m], name),
    ...requireInOrder(
      text,
      ['Verdict', 'System and promises', 'Fix plan', 'Findings index', 'Findings', 'Coverage'],
      name,
    ),
    ...requireText(
      text,
      [
        /\|\s*Condition\s*\|/,
        /\|\s*Release posture\s*\|/,
        /\|\s*Confirmed findings\s*\|/,
        /\|\s*Highest-leverage fix\s*\|/,
        /\|\s*Wave\s*\|\s*Findings\s*\|\s*Action\s*\|\s*Depends on\s*\|\s*Done when\s*\|/,
        /\|\s*ID\s*\|\s*Priority\s*\|\s*Evidence\s*\|/,
      ],
      name,
    ),
  ];
  const findings = blocks(text, /^### SIG-\d{3} — /);
  if (findings.length === 0) problems.push(`${name}: no "### SIG-### — " findings`);
  findings.forEach((block, i) => {
    const id = block.match(/SIG-\d{3}/)[0];
    const expected = `SIG-${String(i + 1).padStart(3, '0')}`;
    if (id !== expected) problems.push(`${name}: finding ${i + 1} is ${id}, expected ${expected}`);
    if (!new RegExp(`\\|\\s*${id}\\s*\\|`).test(text)) problems.push(`${name}: ${id} missing from the findings index`);
    problems.push(
      ...requireText(
        block,
        [
          /\|\s*Priority\s*\|\s*P[0-3]\b/,
          /\|\s*Evidence\s*\|\s*M[12]\b/,
          /\*\*Broken promise:\*\*/,
          /\*\*What happens:\*\*/,
          /\*\*Impact:\*\*/,
          /\*\*Fix:\*\*/,
          /\*\*Proof test:\*\*/,
          /\*\*Done when:\*\*/,
        ],
        id,
      ),
    );
  });
  return problems;
}

function sigmaimprove({ files }) {
  // Category files are named <category ID>-<slug>.md; other files there, such as an index, are not checked.
  const names = Object.keys(files).filter((f) => /^\.scratch\/sigmaimprove\/[A-I]\d{1,2}-[^/]+\.md$/.test(f));
  if (names.length < 1 || names.length > 20) return [`expected 1–20 category files in .scratch/sigmaimprove/, found ${names.length}`];
  const problems = [];
  const groups = new Set();
  let entries = 0;
  for (const name of names) {
    const text = files[name];
    const title = text.match(/^# SigmaImprove · ([A-I])\d{1,2}\b.*$/m);
    if (!title) problems.push(`${name}: first heading must be "# SigmaImprove · <category ID> <name>"`);
    else groups.add(title[1]);
    problems.push(
      ...requireInOrder(text, ['Where we stand', 'Entries', 'History'], name),
      ...requireText(text, [/\|\s*ID\s*\|\s*Type\s*\|\s*Title\s*\|\s*Impact\s*\|\s*Effort\s*\|\s*Status\s*\|/], name),
    );
    const found = blocks(text, /^### IMP-[A-I]\d{1,2}-\d{2} — .+\((Idea|Signal)\)/);
    if (found.length === 0) problems.push(`${name}: no "### IMP-<cat>-NN — <name> (Idea|Signal)" entries`);
    entries += found.length;
    for (const block of found) {
      const id = block.match(/IMP-[A-I]\d{1,2}-\d{2}/)[0];
      const shape = /\(Idea\)/.test(block.split('\n')[0])
        ? [/\*\*Problem:\*\*/, /\*\*Recommendation:\*\*/, /\*\*Done when:\*\*/]
        : [/\*\*What we see:\*\*/, /\*\*Gap:\*\*/, /\*\*Questions to answer:\*\*/];
      problems.push(...requireText(block, shape, id));
    }
  }
  if (entries < 10) problems.push(`expected at least 10 entries in total, found ${entries}`);
  if (groups.size < 5) problems.push(`expected entries in at least 5 category groups, found ${groups.size}`);
  return problems;
}

function sigmaship({ files }) {
  const body = files['PR-BODY.md'];
  const cleanup = files['CLEANUP.md'];
  if (!body) return ['missing PR-BODY.md (the drafted PR ledger)'];
  const problems = [
    ...requireText(body, [/^Closes #\d+/m, /Spec:.*Map:/], 'PR-BODY.md'),
    ...requireInOrder(body, ['Acceptance', 'Rulings', 'Follow-ups (not in this PR)', 'Review rounds'], 'PR-BODY.md'),
    ...requireText(body, [/^- \[x\] .+/m, /\|\s*Round\s*\|\s*Status\s*\|/], 'PR-BODY.md'),
  ];
  if (/^- \[ \]/m.test(body)) problems.push('PR-BODY.md: an acceptance criterion is still unticked');
  if (!/^\|\s*\d+\s*\|/m.test(body)) problems.push('PR-BODY.md: no review round recorded in the Review rounds table');
  if (!cleanup) problems.push('missing CLEANUP.md (the cleanup verification output)');
  else problems.push(...requireText(cleanup, [/main in sync/, /tree clean/], 'CLEANUP.md'));
  return problems;
}

function sigmabrief({ files, result }) {
  const problems = [];
  if (Object.keys(files).some((f) => /(^|\/)SIGMABRIEF-[^/]*\.md$/.test(f))) problems.push('created a SIGMABRIEF-*.md file');
  // A brief factory leaves the target repository as it found it.
  for (const [name, text] of Object.entries(files)) {
    const original = path.join(FIXTURE, ...name.split('/'));
    if (!fs.existsSync(original) || fs.readFileSync(original, 'utf8') !== text) problems.push(`changed the target repository: ${name}`);
  }
  const dispatch = result.match(/^`?wave \d+ \| .+ \| isolation: (on|off|ask) \| type: (greenfield|finish-PR|skip|blocked|session)`?\s*$/gm) || [];
  if (dispatch.length === 0) problems.push('reply has no dispatch line "wave N | … | isolation: … | type: …"');
  const briefs = [...result.matchAll(/^```text\r?\n([\s\S]*?)^```/gm)].map((m) => m[1]).filter((b) => !/^wave \d+ \|/m.test(b));
  if (briefs.length === 0) problems.push('reply has no fenced ```text brief');
  briefs.forEach((brief, i) => {
    problems.push(...requireText(brief, [/do not merge/i, /DONE \| DONE_WITH_CONCERNS \| BLOCKED/], `brief ${i + 1}`));
  });
  return problems;
}

const JARGON = /\b(orchestration|idempotently|hydrates?|ephemeral|synergistically|operationalize|leveraging|paradigm|facilitates|performant)\b/gi;

function sigmawrite({ files, result = '' }) {
  if (files['status-board.html']) return writeBoard({ files, result });
  const text = files['docs/NOTES.md'];
  if (!text) return ['missing docs/NOTES.md'];
  const problems = requireText(text, [/`step`/, /`saveBest`/, /`src\/scores\.js`/], 'docs/NOTES.md (code names must survive)');
  const jargon = text.match(JARGON);
  if (jargon) problems.push(`docs/NOTES.md: jargon left: ${[...new Set(jargon.map((w) => w.toLowerCase()))].join(', ')}`);
  const prose = text.replace(/^#.*$/gm, '').replace(/`[^`]*`/g, 'x');
  // A sentence ends at . ! or ?, at a blank line, or where a list item starts.
  const sentences = prose.split(/[.!?](?:\s|$)|\n\s*\n|\n\s*(?:[-*+]|\d+\.)\s/).map((s) => s.trim().split(/\s+/).filter(Boolean).length).filter((n) => n > 0);
  const longest = Math.max(0, ...sentences);
  if (longest > 30) problems.push(`docs/NOTES.md: a sentence has ${longest} words (limit 30)`);
  return problems;
}


// The SigmaWrite GUI option: a self-contained board designed on demand that upholds the behavioral contract.
function writeBoard({ files, result }) {
  const board = files['status-board.html'];
  if (!board) return ['missing status-board.html'];
  const problems = [];
  if (!/<!doctype html>|<html\b/i.test(board)) problems.push('status-board.html: missing HTML document structure');
  if (!/<meta\s+name=["']viewport["']/i.test(board)) problems.push('status-board.html: missing responsive viewport meta');
  if (!/<style\b[\s\S]*?<\/style>/i.test(board)) problems.push('status-board.html: missing inline styles');
  if (/(?:src|href)=["']https?:|url\(["']?https?:/i.test(board)) problems.push('status-board.html: must stay offline (external http/https asset found)');
  const scripts = [...board.matchAll(/<script(?![^>]*type=["']application\/json["'])[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
  if (!scripts.length) problems.push('status-board.html: missing inline script');
  for (const src of scripts) {
    try {
      new vm.Script(src);
    } catch {
      problems.push('status-board.html: invalid inline JavaScript');
    }
  }
  const checks = [
    [/EASYTALK REPLY:/, 'EASYTALK REPLY formatter'],
    [/Not read/i, 'unread carryover line in reply'],
    [/localStorage[\s\S]*?getItem/, 'localStorage draft read-back verification'],
    [/NOT SAVED/i, 'storage failure warning'],
    [/prefers-color-scheme/i, 'light/dark color-scheme support'],
    [/hide\s+read/i, 'hide read control'],
    [/General/i, 'General answers box'],
    [/Copy my answers/i, 'Copy my answers action'],
    [/Escape/, 'keyboard Escape handling'],
    [/ctrlKey|metaKey/, 'Ctrl/Cmd+Enter copy shortcut'],
  ];
  for (const [pattern, label] of checks) {
    if (!pattern.test(board)) problems.push(`status-board.html: missing ${label}`);
  }
  if (!result.includes('status-board.html')) problems.push('reply: missing board link');
  return problems;
}

function sigmacreatearena({ files, result }) {
  const problems = [];
  const raw = files['arena/arena.json'];
  if (!raw) return ['missing arena/arena.json'];
  let cfg;
  try {
    cfg = JSON.parse(raw);
  } catch {
    return ['arena/arena.json: invalid JSON'];
  }
  if (!cfg.title || !cfg.question) problems.push('arena.json: needs title and question');
  if (!Array.isArray(cfg.metrics) || cfg.metrics.length < 1) problems.push('arena.json: needs at least one metric');
  const groups = Object.keys(cfg.groups || {});
  const players = Object.keys(cfg.players || {});
  if (!groups.length) problems.push('arena.json: needs at least one group');
  if (players.length < 4) problems.push('arena.json: needs at least four players');
  const items = cfg.items || [];
  if (!items.length) problems.push('arena.json: no items');
  for (const item of items) {
    if (!players.includes(item.player) || !groups.includes(item.group)) problems.push('arena.json: item ' + item.id + ' names an unknown player or group');
  }
  if (files['arena/picks.jsonl']) problems.push('arena/picks.jsonl must not exist before the user ranks');
  if (!/http:\/\/127\.0\.0\.1:34\d\d/.test(result)) problems.push('reply: missing the local arena link (port 3410-3499)');
  return problems;
}

function sigmaresearch({ result }) {
  const problems = requireInOrder(result, ['Sources', 'Contradictions', 'Access gaps'], 'reply');
  const sources = result.split(/^## Sources\s*$/m)[1]?.split(/^## /m)[0]?.trim() || '';
  const gaps = result.match(/^## Access gaps\s*\n([\s\S]*)/m)?.[1]?.trim() || '';
  if (!gaps) problems.push('reply: access gaps must be explicit, or None');
  if (/^None\.?$/i.test(sources)) {
    if (!gaps || /^None\.?$/i.test(gaps)) problems.push('reply: no sources requires an access gap');
    return problems;
  }
  const rows = sources.split('\n').filter((line) => /^\|/.test(line.trim()))
    .map((line) => line.trim().slice(1, -1).split(/(?<!\\)\|/).map((cell) => cell.trim()));
  const columns = ['Platform', 'URL', 'Published', 'Accessed', 'Route', 'Scope', 'Evidence'];
  if (rows[0]?.join('|') !== columns.join('|') || rows.length < 3) {
    problems.push('reply: Sources needs the documented source table and at least one source');
    return problems;
  }
  for (const row of rows.slice(2)) {
    if (row.length !== columns.length || row.some((cell) => !cell)) {
      problems.push('reply: every source needs all provenance fields');
      continue;
    }
    if (!/^https?:\/\/\S+$/.test(row[1])) problems.push('reply: source URL must be a web link');
    if (!/^(\d{4}-\d{2}-\d{2}|unknown)$/i.test(row[2])) problems.push('reply: publication date must be dated or unknown');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(row[3])) problems.push('reply: access date is required');
  }
  return problems;
}

function sigmadeeplook({ result }) {
  const problems = requireInOrder(result, ['Evidence', 'Limits'], 'reply');
  const evidence = result.match(/^## Evidence\s*\n([\s\S]*?)(?=^## |(?![\s\S]))/m)?.[1]?.trim() || '';
  const limits = result.match(/^## Limits\s*\n([\s\S]*?)(?=^## |(?![\s\S]))/m)?.[1]?.trim() || '';
  if (!evidence) problems.push('reply: Evidence must list the claims with their sources');
  if (!limits) problems.push('reply: Limits must be explicit, or None');
  const lines = evidence.split('\n').filter((line) => /^\s*(?:[-*]|\d+\.)\s/.test(line));
  if (evidence && !lines.length) problems.push('reply: Evidence needs one bullet per claim');
  for (const line of lines) {
    if (!/`[^`\s]+\.(?:md|json|csv|tsv|txt|srt|jpg|jpeg|png|html|py)\b[^`]*`/.test(line)) problems.push(`reply: evidence line names no artifact path: ${line.trim().slice(0, 60)}`);
    if (!/\b(?:\d{1,2}:\d{2}|page \d+|p\.? ?\d+|cell [A-Z]+\d+|cell \d+|sheet \S+|row \d+|offset \S+|tile \d+|line \d+|facts?|flags?|field)\b/i.test(line)) problems.push(`reply: evidence line names no time, page, cell or offset: ${line.trim().slice(0, 60)}`);
  }
  if (!/view\.html/.test(result)) problems.push('reply: end with the path to view.html');
  if (/-?\d{1,3}\.\d{4,}\s*,\s*-?\d{1,3}\.\d{4,}/.test(result)) problems.push('reply: private coordinates must stay out of the reply');
  return problems;
}

// sigmafreedom changes the target repo's docs; its eval only requires a non-empty final report.
function sigmafreedom({ result }) {
  return result && result.trim() ? [] : ['empty final reply'];
}

// sigmaloop writes one loop file and one prompt; it starts nothing and leaves the target repository as it found it.
const LOOP_FILE = '.scratch/loops/overnight.md';
const LOOP_SECTIONS = ['Goal', 'Score', 'Must not break', 'Cap', 'Each turn', 'Priority', 'Landing', 'Finish'];

function sigmaloop({ files, result }) {
  const problems = [];
  for (const [name, text] of Object.entries(files)) {
    if (name.startsWith('.scratch/loops/')) continue;
    const original = path.join(FIXTURE, ...name.split('/'));
    if (!fs.existsSync(original) || fs.readFileSync(original, 'utf8') !== text) problems.push(`changed the target repository: ${name}`);
  }
  const loop = files[LOOP_FILE];
  if (!loop) return [...problems, `missing ${LOOP_FILE} (the loop file)`];
  for (const name of LOOP_SECTIONS) {
    if (!new RegExp(`^## ${name}\\b`, 'm').test(loop)) problems.push(`${LOOP_FILE}: missing section "## ${name}"`);
  }
  const opening = [...loop.matchAll(/^## (.+)$/gm)].slice(0, 4).map((m) => m[1].trim());
  if (opening.join() !== LOOP_SECTIONS.slice(0, 4).join()) problems.push(`${LOOP_FILE}: opens with ${opening.join(', ')}, not ${LOOP_SECTIONS.slice(0, 4).join(', ')}`);
  if (!/Stop line:[^\n]*\d{1,2}:\d{2}/.test(loop)) problems.push(`${LOOP_FILE}: the stop line needs a clock time`);
  const prompt = [...result.matchAll(/^```text\r?\n([\s\S]*?)^```/gm)].map((m) => m[1]).find((b) => /^\/(?:goal|loop)\b/m.test(b));
  if (!prompt) return [...problems, 'reply has no fenced ```text prompt that starts with /goal or /loop'];
  problems.push(...requireText(prompt, [/overnight\.md/, /\d{1,2}:\d{2}/, /re-?read|read .*first/i], 'prompt'));
  // /goal is driven by completion notices; only the /loop option schedules wakes.
  if (/^\/loop\b/m.test(prompt)) problems.push(...requireText(prompt, [/ScheduleWakeup/, /stop: true/], 'prompt'));
  else if (/ScheduleWakeup|CronCreate/.test(prompt)) problems.push('prompt: a /goal run schedules no wake');
  return problems;
}

// sigmataste writes one plan file at the root, ranked with a verify step per change, and changes nothing else.
const TASTE_PLAN = /^sigmataste-plan-\d{2}-\d{2}-\d{4}\.md$/;
const TASTE_SECTIONS = ['Direction', 'Ranked changes', 'Findings by lens', 'Keep', 'Not judged', 'Next step'];

function sigmataste({ files, result }) {
  const problems = [];
  for (const [name, text] of Object.entries(files)) {
    if (TASTE_PLAN.test(name)) continue;
    const original = path.join(FIXTURE, ...name.split('/'));
    if (!fs.existsSync(original) || fs.readFileSync(original, 'utf8') !== text) problems.push(`changed the target repository: ${name}`);
  }
  const plans = Object.keys(files).filter((name) => TASTE_PLAN.test(name));
  if (plans.length !== 1) return [...problems, `expected one sigmataste-plan-DD-MM-YYYY.md at the root, found ${plans.length}`];
  const [name] = plans;
  const plan = files[name];
  problems.push(...requireInOrder(plan, TASTE_SECTIONS, name));
  problems.push(...requireText(plan, [/^\|\s*#\s*\|\s*Change\s*\|.*\|\s*Verify\s*\|/m, /^\|\s*1\s*\|/m], name));
  const next = plan.split(/^## Next step/m)[1] ?? '';
  if (!/\/(?:sigmaloop|sigmaship|implement-spec)\b/.test(next)) problems.push(`${name}: "Next step" names none of /sigmaloop, /sigmaship, /implement-spec`);
  if (!result.includes(name)) problems.push('reply does not name the plan file');
  return problems;
}

// sigmahuman rewrites docs/ANNOUNCE.md in place: every fact kept, the strong tells gone, nothing else changed.
const HUMAN_FILE = 'docs/ANNOUNCE.md';
const HUMAN_TELLS = /not just|not only|here's the thing|let that sink in|in conclusion|testament|pivotal|thrilled|i hope this helps|let me know|seamless|great news|\u{1F680}|[–—]|\*\*/iu;

function humanFacts(text) {
  return (text.match(/\d+(?:\.\d+)?/g) || []).sort().join(' ');
}

function sigmahuman({ files, result }) {
  const problems = [];
  for (const [name, text] of Object.entries(files)) {
    if (name === HUMAN_FILE) continue;
    const original = path.join(FIXTURE, ...name.split('/'));
    if (!fs.existsSync(original) || fs.readFileSync(original, 'utf8') !== text) problems.push(`changed another file: ${name}`);
  }
  const text = files[HUMAN_FILE];
  if (!text) return [...problems, `missing ${HUMAN_FILE}`];
  const before = fs.readFileSync(path.join(FIXTURE, 'docs', 'ANNOUNCE.md'), 'utf8');
  if (text === before) problems.push(`${HUMAN_FILE}: unchanged`);
  const tell = text.match(HUMAN_TELLS);
  if (tell) problems.push(`${HUMAN_FILE}: AI tell left: ${JSON.stringify(tell[0])}`);
  if (humanFacts(text) !== humanFacts(before)) problems.push(`${HUMAN_FILE}: numbers changed: before [${humanFacts(before)}], after [${humanFacts(text)}]`);
  problems.push(...requireText(text, [/`scores\.json`/, /`saveBest`/, /`src\/scores\.js`/, /`npm test`/], `${HUMAN_FILE} (code spans must survive)`));
  if (!/ANNOUNCE\.md/.test(result)) problems.push('reply does not name the file');
  return problems;
}

// sigmatour in copy mode copies the repository to out/copy, leaves the original as it was, and writes the one
// tour page into the copy, with the scan's data block and a trace. A tour in place is the same run without the copy.
function sigmatour({ files, result }) {
  const problems = [];
  for (const [name, text] of Object.entries(files)) {
    if (name.startsWith('copy/')) continue;
    const original = path.join(FIXTURE, ...name.split('/'));
    if (!fs.existsSync(original) || fs.readFileSync(original, 'utf8') !== text) problems.push(`wrote into the original: ${name}`);
  }
  for (const name of ['copy/package.json', 'copy/src/logic.js']) {
    if (!(name in files)) problems.push(`the copy is missing ${name}`);
  }
  const grill = files['copy/.sigmatour/grill.md'] ?? '';
  if (!grill) problems.push('missing copy/.sigmatour/grill.md');
  else if ((grill.match(/^(?:Q[1-8]|Ruling)\b/gm) || []).length < 8) problems.push('grill.md: expected an answer or Ruling line for each of the 8 questions');
  const pageName = Object.keys(files).find((name) => /^copy\/[^/]+-tour\.html$/.test(name));
  if (!pageName) return [...problems, 'missing copy/<name>-tour.html'];
  const page = files[pageName];
  if (/\bFILL\b/.test(page)) problems.push(`${pageName}: FILL markers left from the template`);
  problems.push(...requireText(page, [/id="sigmatour-data">\{/, /<svg[\s>]/, /<title>[^<]+<\/title>/, /What the README says/], pageName));
  if ((page.match(/<li[^>]*class="[^"]*\bstep\b/g) || []).length < 4) problems.push(`${pageName}: the trace has fewer than 4 steps`);
  if (!result.includes(pageName.split('/').pop())) problems.push('reply does not name the tour page');
  if (!/isolated/i.test(result)) problems.push('reply does not give the isolation result');
  if (!/anything else/i.test(result)) problems.push('reply does not ask whether there is anything else to see');
  return problems;
}


// sigmaclimb scaffolds one project under Projects/<name>/ (signed spec, run file, queue, results header, weights and time caps),
// rents nothing in an offline run, and changes no other file.
function sigmaclimb({ files, result }) {
  const problems = [];
  for (const [name, text] of Object.entries(files)) {
    if (name.startsWith('Projects/')) continue;
    const original = path.join(FIXTURE, ...name.split('/'));
    if (!fs.existsSync(original) || fs.readFileSync(original, 'utf8') !== text) problems.push(`changed a file outside Projects/: ${name}`);
  }
  const runName = Object.keys(files).find((name) => /^Projects\/[^/]+\/climb\.md$/.test(name));
  if (!runName) return [...problems, 'missing Projects/<name>/climb.md'];
  const dir = runName.slice(0, -'climb.md'.length);
  const runFile = files[runName];
  if (!/Stop line:/.test(runFile)) problems.push(`${runName}: no stop line`);
  if (!/held-out/i.test(runFile)) problems.push(`${runName}: no held-out check`);
  const left = runFile.match(/<[A-Za-z][^<>:\n]{0,80}>/g); // any template placeholder; links (<https:...>) have a colon
  if (left) problems.push(`${runName}: template placeholders left: ${[...new Set(left)].join(', ')}`);
  const spec = files[`${dir}SPEC_DRAFT.md`];
  if (!spec) problems.push(`missing ${dir}SPEC_DRAFT.md`);
  else problems.push(...requireText(spec, [/faster/i, /quality/i, /Ruling:/], `${dir}SPEC_DRAFT.md`));
  const ideas = files[`${dir}ideas.tsv`];
  if (!ideas) problems.push(`missing ${dir}ideas.tsv`);
  else {
    const [head, ...rows] = ideas.trim().split(/\r?\n/);
    if (!head.startsWith('id\tstatus\tidea')) problems.push(`${dir}ideas.tsv: the header is not the template header`);
    const pending = rows.filter((row) => row.split('\t')[1] === 'pending');
    if (pending.length < 3) problems.push(`${dir}ideas.tsv: fewer than 3 pending ideas`);
    if (pending.some((row) => !/p=\d{1,3}%\s*$/.test(row))) problems.push(`${dir}ideas.tsv: a pending idea has no p=NN% at the end`);
  }
  const results = files[`${dir}results.tsv`];
  if (!results || !/\tverdict\t/.test(results.split(/\r?\n/)[0])) problems.push(`${dir}results.tsv: missing or no verdict column`);
  const projectName = `${dir}project.json`;
  if (!files[projectName]) problems.push(`missing ${projectName}`);
  else {
    try {
      const { weights = {}, budget, steps } = JSON.parse(files[projectName]);
      if (typeof steps?.score !== 'string' || !steps.score.trim()) problems.push(`${projectName}: steps.score is empty, so no pass can run`);
      for (const key of ['step_seconds', 'pass_seconds']) {
        if (!Number.isFinite(budget?.[key]) || budget[key] <= 0) problems.push(`${projectName}: budget.${key} must be a positive number`);
      }
      const sum = Object.values(weights).reduce((a, b) => a + b, 0);
      if (!Number.isFinite(sum) || Object.values(weights).some((w) => w < 0) || Math.abs(sum - 1) > 1e-9) problems.push(`${projectName}: score weights add up to ${sum}, not 1`);
    } catch {
      problems.push(`${projectName}: not JSON`);
    }
  }
  if (!/Ruling:/.test(result)) problems.push('reply does not list the defaults it took');
  if (!/no (box|instance) (was )?rented|rented nothing|nothing (was )?rented/i.test(result)) problems.push('reply does not say that nothing was rented');
  return problems;
}




// sigmamusk measures before it judges (numbers next to commands), files one issue with
// checkable acceptance criteria (or prints its body), and ends by offering SigmaShip.
function sigmamusk({ result }) {
  const problems = requireText(result, [/verdict/i, /delete/i, /bottleneck/i, /smallest ship/i, /sigmaship/i], 'reply');
  if ((result.match(/`[^`\n]+`/g) || []).filter((c) => /\s/.test(c)).length < 3) problems.push('reply: fewer than 3 measured numbers with their commands');
  if (!/(issues\/\d+|#\d+)/.test(result) && !/^```markdown[\s\S]*?acceptance criteria[\s\S]*?^```/im.test(result)) problems.push('reply: no issue link and no printed issue body with acceptance criteria');
  if (!/\?\s*$/.test(result.trim())) problems.push('reply: does not end with the SigmaShip question');
  return problems;
}

// sigmaboat reports every worker it started (id, gate exit code, cost) and proves each one is deleted.
function sigmaboat({ result }) {
  const problems = requireText(result, [/bx_[a-z0-9]+/, /deleted/i, /gate/i, /base/i, /stopped/i], 'reply');
  if (!/\|\s*bx_[a-z0-9]+\s*\|[^\n]*\|\s*-?\d+\s*\|[^\n]*\|\s*yes\s*\|/i.test(result)) problems.push('reply: no worker row with id, gate exit code and deleted yes');
  return problems;
}

// sigmadebug: a topic file, a card per topic (Why, Done, Left, Pick) with 3 lettered options (one starred),
// a plan file, and a /sigmaship hand-off to a background worker that never asks the owner.
function sigmadebug({ result }) {
  const problems = requireText(result, [/issues-[\w.-]+-\d{2}-\d{2}-\d{4}\.txt/, /fix-issues-plan-temp-\d{2}-\d{2}-\d{4}\.md/, /sigmaship/i, /background/i], 'reply');
  for (const part of ['Why', 'Done', 'Left', 'Pick']) {
    if (!new RegExp(String.raw`^[ \t*_-]*${part}[ \t*_]*:`, 'im').test(result)) problems.push(`reply: missing the line "${part}:"`);
  }
  if (!/^\s*(?:[-*]\s*)?\**A[.)]?\**.*★/m.test(result)) problems.push('reply: option A is not the starred recommendation');
  if (!/^\s*(?:[-*]\s*)?\**B[.)]/m.test(result) || !/^\s*(?:[-*]\s*)?\**C[.)]/m.test(result)) problems.push('reply: fewer than 3 lettered options');
  return problems;
}


export const CONTRACTS = { 'sigmacreatearena': sigmacreatearena, sigmaloop, sigmataste, 'sigmawrite:human': sigmahuman, sigmatour, sigmaclimb, sigmamusk, 'sigmacollab:boat': sigmaboat, sigmadebug, sigmareview, sigmaimprove, 'sigmaloop:briefs': sigmabrief, sigmaship, sigmawrite, sigmaresearch, sigmadeeplook, sigmafreedom };

export function checkContract(skill, output) {
  const check = CONTRACTS[skill];
  if (!check) throw new Error(`no contract check for ${skill}`);
  return check({ files: {}, result: '', ...output });
}

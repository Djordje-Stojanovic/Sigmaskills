#!/usr/bin/env node
/**
 * Maintainer script: move every pack pin to the newest commit of its repository, and check it.
 *
 *   node scripts/packs-update.js [--dry-run] [--file <packs.json>]
 *
 * For each pack with a pinned git source it fetches the repository head into a temporary folder
 * (nothing is installed or cached) and checks every SKILL.md the way the installer reads one: valid
 * frontmatter with a name and a description (src/catalog.js parseSkillFrontmatter). It prints one line per pack:
 *   <pack>  <old> -> <new>  PASS (<n> skills, +<added> -<removed>)
 * A pack that fails keeps its old pin. A pack without a `ref` follows the head and is skipped; so is a pack pinned to a tag.
 * A pass writes the new `ref` and the new skill list to registry/packs.json (new skills get their
 * first sentence as description), and the new ref into scripts/packs-snapshot.js, so a later
 * snapshot run does not move it back. Exit code 1 when a pack fails.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseSkillFrontmatter } from '../src/catalog.js';
import { createSourceFetcher, findSkillDirs } from '../src/pack-source.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const fileFlag = args.indexOf('--file');
const file = fileFlag === -1 ? path.join(ROOT, 'registry', 'packs.json') : path.resolve(args[fileFlag + 1]);

const short = (ref) => (/^[0-9a-f]{40}$/.test(ref) ? ref.slice(0, 7) : ref);

function describe(dir) {
  const md = fs.readFileSync(path.join(dir, 'SKILL.md'), 'utf8');
  const block = md.match(/^description:\s*[>|][-+]?\s*\r?\n((?:[ \t]+.*\r?\n?)+)/m);
  const flat = (block ? block[1] : parseSkillFrontmatter(md).description).replace(/\s+/g, ' ').trim();
  const first = flat.split(/(?<=[.!?])\s/)[0];
  return first.length > 150 ? `${first.slice(0, 147).trimEnd()}...` : first;
}

function markdownOf(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).map((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return markdownOf(full);
    return entry.name.endsWith('.md') ? fs.readFileSync(full, 'utf8') : '';
  }).join('\n');
}

/** Check one fetched source. Returns the new skill list, or the reasons it fails. */
function checkSource(source, root, siblings = [], repoRoot = root) {
  const found = findSkillDirs(root);
  // A skill inside a sibling source's narrower path (claude-plugins: `plugins/claude-security/skills`) belongs to that sibling.
  // Matched by id under the checkout, since a source with `licenses` is staged flat and loses its folder layout.
  const norm = (p) => (p || '').replace(/\\/g, '/').replace(/^\/+|\/+$/g, '');
  const base = norm(source.path);
  for (const other of siblings) {
    const sub = norm(other.path);
    if (other === source || other.repo !== source.repo || sub === base || (base !== '' && !sub.startsWith(`${base}/`))) continue;
    for (const id of findSkillDirs(path.join(repoRoot, sub)).keys()) found.delete(id);
  }
  if (found.size === 0) return { problems: ['no SKILL.md found'] };
  const problems = [];
  for (const [id, dir] of found) {
    try {
      parseSkillFrontmatter(fs.readFileSync(path.join(dir, 'SKILL.md'), 'utf8'));
    } catch (err) {
      problems.push(`${id}: ${err.message}`);
    }
  }
  if (problems.length > 0) return { problems };
  const old = new Map((source.skills || []).map((skill) => [skill.id, skill]));
  const only = onlyOf(source.repo);
  const skills = [...found.entries()]
    .filter(([id]) => (!only || only.includes(id)) && !ownedElsewhere(source, id))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([id, dir]) => old.get(id) || { id, description: describe(dir) });
  // A router sends work to other skills of its pack by name: each one it names must be one the pack installs.
  const listed = new Set(skills.map((skill) => skill.id));
  for (const [id, dir] of found) {
    if (!listed.has(id) || !/(^|-)router$/.test(id)) continue;
    const text = markdownOf(dir);
    // Upstream skills and the ones the registry listed before, so a target deleted upstream is caught too.
    for (const other of new Set([...found.keys(), ...old.keys()])) {
      if (!listed.has(other) && new RegExp(`(?<![\\w-])${other}(?![\\w-])`).test(text)) problems.push(`${id} routes to ${other}, which this pack does not install`);
    }
  }
  if (problems.length > 0) return { problems };
  return { skills, added: skills.filter((skill) => !old.has(skill.id)).length, removed: [...old.keys()].filter((id) => !found.has(id)).length };
}

const registry = JSON.parse(fs.readFileSync(file, 'utf8'));
// A source curated by an `only` list in packs-snapshot.js (caveman leaves out skills that need its plugin) keeps it.
const snapshotSource = fs.readFileSync(path.join(ROOT, 'scripts', 'packs-snapshot.js'), 'utf8');
function onlyOf(repo) {
  const list = snapshotSource.match(new RegExp(`repo: '${repo}'[^}]*?only: \\[([^\\]]*)\\]`));
  return list ? [...list[1].matchAll(/'([^']+)'/g)].map((m) => m[1]) : null;
}
// One owner per skill name, as src/packs.js installs them: the Sigma skills, then the first pack that lists a name.
const claimed = new Map();
const sigmaIds = new Set(JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.json'), 'utf8')).skills.map((skill) => skill.id));
function ownedElsewhere(source, id) {
  if (sigmaIds.has(id)) return true;
  for (const pack of registry.packs) {
    for (const other of pack.sources || []) {
      if (other === source) return false;
      // A source checked earlier in this run owns its new list, so two sources cannot both claim a new skill.
      if ((claimed.get(other) || other.skills || []).some((skill) => skill.id === id)) return true;
    }
  }
  return false;
}
const fetcher = createSourceFetcher();
const moves = [];
let failed = false;
try {
  // shortcut: a transform source (design-md) writes only the skills in its list, so new brands there still need a description by hand (scripts/pack-list.js).
  const heads = (pack) => pack.sources.map(({ ref, ...rest }) => rest);
  const packs = registry.packs.filter((pack) => (pack.sources || []).some((source) => source.type === 'git'));
  await fetcher.warm(packs.filter((pack) => pack.sources.every((source) => source.ref)).flatMap(heads));
  for (const pack of packs) {
    const label = pack.id.padEnd(20);
    if (!pack.sources.every((source) => source.ref)) {
      console.log(`${label}unpinned (follows head)  skipped`);
      continue;
    }
    // A tag pin is named in a test, in src/ponytail.js and in the snapshot's --branch clone: it moves by hand.
    const tags = pack.sources.map((source) => source.ref).filter((ref) => !/^[0-9a-f]{40}$/.test(ref));
    if (tags.length > 0) {
      console.log(`${label}tag pin ${tags.join(', ')} (moves by hand)  skipped`);
      continue;
    }
    const checked = [];
    const problems = [];
    for (const [index, head] of heads(pack).entries()) {
      try {
        const { root, repoRoot, revision } = fetcher.fetch(head);
        const result = checkSource(pack.sources[index], root, pack.sources, repoRoot);
        // An unmoved pin keeps its written list, so it claims that list, never the proposed one.
        if (result.skills) claimed.set(pack.sources[index], revision === pack.sources[index].ref ? pack.sources[index].skills || [] : result.skills);
        checked.push({ source: pack.sources[index], revision, ...result });
        problems.push(...(result.problems || []).map((text) => `${head.repo}: ${text}`));
      } catch (err) {
        problems.push(err.message);
      }
    }
    const olds = pack.sources.map((source) => short(source.ref)).join(', ');
    if (problems.length > 0) {
      failed = true;
      const more = problems.length > 3 ? ` (+${problems.length - 3} more)` : '';
      console.log(`${label}${olds} kept  FAIL: ${problems.slice(0, 3).join('; ')}${more}`);
      for (const source of pack.sources) claimed.delete(source); // nothing of this pack is written
      continue;
    }
    const total = checked.reduce((sum, item) => sum + item.skills.length, 0);
    const added = checked.reduce((sum, item) => sum + item.added, 0);
    const removed = checked.reduce((sum, item) => sum + item.removed, 0);
    const moved = checked.filter((item) => item.revision !== item.source.ref);
    if (moved.length === 0) {
      console.log(`${label}${olds} unchanged  PASS (${total} skills)`);
      continue;
    }
    console.log(`${label}${olds} -> ${checked.map((item) => short(item.revision)).join(', ')}  PASS (${total} skills, +${added} -${removed})`);
    moves.push(...moved);
  }
} finally {
  fetcher.close();
}

if (moves.length > 0 && !dryRun) {
  const ascii = (text) => text.replace(/[\u0080-￿]/g, (ch) => `\\u${ch.charCodeAt(0).toString(16).padStart(4, '0')}`);
  const snapshot = path.join(ROOT, 'scripts', 'packs-snapshot.js');
  let snapshotText = fileFlag === -1 ? fs.readFileSync(snapshot, 'utf8') : '';
  for (const { source, revision, skills } of moves) {
    // The same source object sits in registry.packs, so this edits the file's data in place.
    snapshotText = snapshotText.replaceAll(source.ref, revision);
    source.ref = revision;
    source.skills = skills;
  }
  fs.writeFileSync(file, `${ascii(JSON.stringify(registry, null, 2))}\n`);
  if (fileFlag === -1) fs.writeFileSync(snapshot, snapshotText);
}
process.exit(failed ? 1 : 0);

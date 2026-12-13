import fs from 'node:fs';
import path from 'node:path';
import { parseSkillFrontmatter } from './catalog.js';
import { findSkillDirs } from './pack-source.js';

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
export function checkSource(source, root, siblings, repoRoot, ownedElsewhere) {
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
  const { only, skip } = source;
  const selected = [...found.entries()]
    .filter(([id]) => (!only || only.includes(id)) && !skip?.includes(id) && !ownedElsewhere(source, id));
  const problems = [];
  for (const [id, dir] of selected) {
    try {
      parseSkillFrontmatter(fs.readFileSync(path.join(dir, 'SKILL.md'), 'utf8'));
    } catch (err) {
      problems.push(`${id}: ${err.message}`);
    }
  }
  if (problems.length > 0) return { problems };
  const old = new Map((source.skills || []).map((skill) => [skill.id, skill]));
  const skills = selected
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([id, dir]) => old.get(id) || {
      id, description: describe(dir), ...(source.transform === 'design-md' ? { group: 'Other' } : {}),
    });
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

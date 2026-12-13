import fs from 'node:fs';
import path from 'node:path';
import { parseSkillFrontmatter } from './catalog.js';
import { findSkillDirs } from './pack-source.js';
import { checkSource } from './pack-discovery.js';

const USER_CONFIG_DIR = '.sigmaskills';
const USER_CONFIG_FILE = 'packs.json';

/** The packs a Global Installation holds; every other pack is per project. The one place: edit this line, then run the land step. */
export const CORE_PACKS = ['sigma', 'mattpocock', 'tstack', 'anatomy', 'design-kit', 'motion-kit', 'engineering-kit', 'frontend'];

/** The fixed category list. Every pack has one; the wizard groups one-skill sources by it and `/` matches it. */
export const CATEGORIES = ['Engineering', 'Design', 'Media', 'Research', 'Marketing', 'Finance', 'Productivity'];

/** Presets that name several packs at once. `core` is the global default; `design-pack` is the per-project design trio. */
export const BUNDLES = { core: CORE_PACKS, 'design-pack': ['impeccable', 'taste-skill', 'frontend'] };

/**
 * The owner's own config: `~/.sigmaskills/packs.json`.
 *   { "dirs": { "<pack id>": "<folder>" }, "packs": [ <full pack definitions> ] }
 * `dirs` points a folder source (such as the Local pack) at a folder on this machine.
 * `packs` adds whole packs. Both are optional, and a missing file is fine.
 */
export function userConfigPath(homeDir) {
  return path.join(homeDir, USER_CONFIG_DIR, USER_CONFIG_FILE);
}

function readJson(file) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (err) {
    if (err.code === 'ENOENT') return null;
    throw new Error(`could not read ${file}: ${err.message}`);
  }
}

function firstSentence(text) {
  const flat = String(text || '').replace(/\s+/g, ' ').trim();
  const first = flat.split(/(?<=[.!?])\s/)[0];
  return first.length > 150 ? `${first.slice(0, 147).trimEnd()}...` : first;
}

function discoverFolderSkills(source, env, dirs, packId) {
  const dir = dirs[packId] || source.path || (source.env ? env[source.env] : '');
  if (!dir) return { skills: [], note: source.env ? `set ${source.env} or add "dirs" to ~/.sigmaskills/packs.json` : 'no folder set' };
  if (!fs.existsSync(dir)) return { skills: [], note: `folder not found: ${dir}` };
  const skills = [];
  for (const [id, skillDir] of findSkillDirs(dir)) {
    if (source.prefix && !id.startsWith(source.prefix)) continue;
    let description = '';
    try {
      description = parseSkillFrontmatter(fs.readFileSync(path.join(skillDir, 'SKILL.md'), 'utf8')).description;
    } catch { /* A skill with odd frontmatter still installs; it just has no blurb. */ }
    skills.push({ id, description: firstSentence(description) });
  }
  skills.sort((a, b) => a.id.localeCompare(b.id));
  return { skills, dir };
}

/**
 * Every pack the installer knows: the bundled Sigma skills, the snapshot packs from
 * registry/packs.json, and the owner's own packs from the user config.
 *
 * A pack is `{ id, title, blurb, category, aliases, bundled, available, note, sources, skills }`.
 * Each skill is `{ id, title, description, pack, kind, source }`. `kind` is `bundled` or
 * `external`; `source` is the source object an external skill is fetched from.
 *
 * @param {object} params
 * @param {object} params.catalog bundled catalog from getCatalog()
 * @param {string} params.packageRoot
 * @param {string} params.homeDir
 * @param {NodeJS.ProcessEnv} [params.env]
 * @returns {{ packs: object[], skills: Map<string, object> }}
 */
export function loadPackCatalog({ catalog, packageRoot, homeDir, env = process.env }) {
  const registry = readJson(path.join(packageRoot, 'registry', 'packs.json')) || { packs: [] };
  const user = (homeDir && readJson(userConfigPath(homeDir))) || {};
  const dirs = user.dirs || {};
  const definitions = [...registry.packs, ...(Array.isArray(user.packs) ? user.packs : [])];

  const packs = [];
  const bySkill = new Map();
  // One owner per skill name: the first pack that lists a name keeps it (the Sigma pack comes
  // first), so a later pack never installs the same name again.
  const own = (pack, skill) => {
    if (bySkill.has(skill.id)) return;
    bySkill.set(skill.id, skill);
    pack.skills.push(skill);
  };
  for (const def of definitions) {
    const pack = {
      id: def.id,
      title: def.title || def.id,
      blurb: def.blurb || '',
      // A user pack without a known category still shows, under Other.
      category: CATEGORIES.includes(def.category) ? def.category : 'Other',
      aliases: def.aliases || [],
      bundled: Boolean(def.bundled),
      available: true,
      note: '',
      limit: def.limit || null,
      sources: def.sources || [],
      skills: [],
    };
    if (def.bundled) {
      for (const skill of catalog.skills) {
        own(pack, {
          id: skill.id,
          title: skill.title,
          description: skill.shortDescription || skill.description,
          pack: pack.id,
          kind: 'bundled',
          source: null,
        });
      }
    } else {
      for (const source of pack.sources) {
        if (source.type === 'dir') {
          const found = discoverFolderSkills(source, env, dirs, pack.id);
          if (found.dir) source.path = found.dir;
          if (found.skills.length === 0) {
            pack.available = false;
            pack.note = found.note || 'no skills found';
          }
          for (const skill of found.skills) {
            own(pack, { id: skill.id, title: skill.id, description: skill.description, pack: pack.id, kind: 'external', source });
          }
        } else {
          for (const skill of source.skills || []) {
            own(pack, { id: skill.id, title: skill.id, description: skill.description || '', group: skill.group || '', pack: pack.id, kind: 'external', source });
          }
        }
      }
    }
    packs.push(pack);
  }
  return { packs, skills: bySkill };
}

/** Find a pack by id or alias, case-insensitive. */
export function findPack(packCatalog, name) {
  const needle = String(name).trim().toLowerCase();
  return packCatalog.packs.find((pack) => pack.id === needle || pack.aliases.includes(needle)) || null;
}

/** Rebuild only the requested Git sources, using the same checkout for discovery and install. */
export async function refreshPacks(catalog, packs, fetcher) {
  const sources = [...new Set(packs)].flatMap((pack) => pack.sources
    .filter((source) => source.type === 'git').map((source) => ({ pack, source })));
  for (const { source } of sources) delete source.ref;
  await fetcher.warm(sources.map(({ source }) => source));
  for (const { pack, source } of sources) {
    const { root, repoRoot, label } = fetcher.fetch(source);
    const owned = (_, id) => catalog.skills.has(id) && catalog.skills.get(id).source !== source;
    const result = checkSource(source, root, pack.sources, repoRoot, owned);
    if (result.problems) throw new Error(`${label}: ${result.problems.join('; ')}`);
    for (const skill of pack.skills) {
      if (skill.source === source) catalog.skills.delete(skill.id);
    }
    pack.skills = pack.skills.filter((skill) => skill.source !== source);
    for (const item of result.skills) {
      const skill = { ...item, title: item.id, pack: pack.id, kind: 'external', source };
      catalog.skills.set(item.id, skill);
      pack.skills.push(skill);
    }
  }
}

/**
 * Turn `--preset` names and skill ids into one install list.
 *
 * `all` means every available pack; `core` means the packs in CORE_PACKS; `design-pack` means impeccable, taste-skill and frontend. A preset that names no pack, or a pack with nothing
 * available on this machine, is reported instead of skipped silently.
 *
 * @param {{ packs: object[], skills: Map<string, object> }} packCatalog
 * @param {{ presets?: string[], skillIds?: string[] }} request
 * A pack with a `limit` (such as Design.md, 3 at a time) is never taken whole: `all` skips it, and
 * a preset that names it is returned in `wholeLimited` for the caller to refuse. Pick its skills by id.
 *
 * @returns {{ skills: object[], unknownPresets: string[], unavailable: object[], unknownSkills: string[], wholeLimited: object[] }}
 */
export function resolveSelection(packCatalog, { presets = [], skillIds = [] }) {
  const chosen = new Map();
  const selectedPacks = new Set();
  const unknownPresets = [];
  const unavailable = [];
  const unknownSkills = [];
  const wholeLimited = [];
  const add = (skill) => {
    if (!chosen.has(skill.id)) chosen.set(skill.id, skill);
  };
  const addPack = (pack) => {
    selectedPacks.add(pack);
    pack.skills.forEach(add);
  };
  for (const raw of presets.flatMap((value) => String(value).split(','))) {
    const name = raw.trim().toLowerCase();
    if (!name) continue;
    if (name === 'all') {
      for (const pack of packCatalog.packs) {
        if (pack.available && !pack.limit) addPack(pack);
      }
      continue;
    }
    if (BUNDLES[name]) {
      // `core` is the default install: every Sigma skill, the whole Matt Pocock pack and Theo Browne's tstack pack. Every other pack is per project.
      packCatalog.packs.filter((pack) => BUNDLES[name].includes(pack.id)).forEach(addPack);
      continue;
    }
    const pack = findPack(packCatalog, name);
    if (!pack) unknownPresets.push(raw.trim());
    else if (!pack.available) unavailable.push(pack);
    else if (pack.limit) wholeLimited.push(pack);
    else addPack(pack);
  }
  for (const id of skillIds) {
    const skill = packCatalog.skills.get(id);
    if (skill) add(skill);
    else unknownSkills.push(id);
  }
  return { skills: [...chosen.values()], selectedPacks, unknownPresets, unavailable, unknownSkills, wholeLimited };
}

/**
 * Check the slot limit of every pack that has one. The limit counts what is installed after
 * the run: the skills already installed, minus the dropped ones, plus the picks.
 *
 * @param {{ packs: object[] }} packCatalog
 * @param {object[]} picks chosen skills
 * @param {Iterable<string>} installedIds skill ids installed now (any pack)
 * @param {Iterable<string>} [dropIds] installed skills to remove in the same run
 * @returns {object[]} one `{ pack, max, kept, picked }` per pack that would go over its limit
 */
export function checkLimits(packCatalog, picks, installedIds, dropIds = []) {
  const installed = new Set(installedIds);
  const dropped = new Set(dropIds);
  const over = [];
  for (const pack of packCatalog.packs) {
    if (!pack.limit) continue;
    const own = new Set(pack.skills.map((skill) => skill.id));
    const picked = picks.filter((skill) => own.has(skill.id)).map((skill) => skill.id);
    if (picked.length === 0) continue;
    const kept = [...installed].filter((id) => own.has(id) && !dropped.has(id) && !picked.includes(id));
    if (kept.length + picked.length > pack.limit.max) over.push({ pack, max: pack.limit.max, kept, picked });
  }
  return over;
}

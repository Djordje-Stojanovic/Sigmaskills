// In-process install helpers shared by the installer tests. Not a test file.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { getCatalog, findPackageRoot } from '../src/catalog.js';
import {
  UNIVERSAL_PROJECT_DESTINATION,
  listProjectDestinationGroups,
  loadHostRegistry,
} from '../src/destinations.js';
import { pathExists } from '../src/links.js';
import { computeSkillRevisionAndHashes } from '../src/revision.js';
import { executeProjectInstall } from '../src/transaction.js';

const ROOT = findPackageRoot();

export function hostGroups(projectRoot) {
  return listProjectDestinationGroups({
    registry: loadHostRegistry(ROOT),
    projectRoot,
    env: {},
  });
}

export function installWrite(projectRoot, skillId, options = {}) {
  return executeProjectInstall({
    catalog: getCatalog(ROOT),
    skillId,
    projectRoot,
    packageRoot: ROOT,
    destinationGroups: hostGroups(projectRoot),
    selectedRoots: options.selectedRoots || [UNIVERSAL_PROJECT_DESTINATION],
    method: options.method,
  });
}

export function skillDir(root, skillId, relativeRoot = UNIVERSAL_PROJECT_DESTINATION) {
  return path.join(root, ...relativeRoot.split('/'), skillId);
}

export function readState(root) {
  return JSON.parse(fs.readFileSync(path.join(root, '.agents', '.sigmaskills', 'state.json'), 'utf8'));
}

/** Every file (sha256) and link (target) under root, to compare before and after. */
export function snapshotTree(root) {
  const files = {};
  if (!pathExists(root)) return files;
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      const rel = path.relative(root, full).replace(/\\/g, '/');
      const stat = fs.lstatSync(full);
      if (stat.isDirectory() && !stat.isSymbolicLink()) walk(full);
      else if (stat.isSymbolicLink()) files[rel] = `link:${fs.readlinkSync(full)}`;
      else files[rel] = crypto.createHash('sha256').update(fs.readFileSync(full)).digest('hex');
    }
  };
  walk(root);
  return files;
}

/** Record the live tree as the official one. `release` also sets the recorded Release. */
export function refreshRecordedHashes(root, skillId, options = {}) {
  const hashes = computeSkillRevisionAndHashes(skillDir(root, skillId));
  const statePath = path.join(root, '.agents', '.sigmaskills', 'state.json');
  const state = readState(root);
  const entry = state.skills[skillId];
  entry.baseHashes = hashes.files;
  entry.revision = hashes.revision;
  if (options.release) entry.release = options.release;
  if (Array.isArray(entry.copies)) {
    for (const copy of entry.copies) {
      if (copy.baseHashes) copy.baseHashes = hashes.files;
    }
  }
  fs.writeFileSync(statePath, `${JSON.stringify(state, null, 2)}\n`);
  const lockPath = path.join(root, 'skills-lock.json');
  if (fs.existsSync(lockPath)) {
    const lock = JSON.parse(fs.readFileSync(lockPath, 'utf8'));
    if (lock.skills?.[skillId]) lock.skills[skillId].revision = hashes.revision;
    if (options.release && options.lockRelease !== false) lock.release = options.release;
    fs.writeFileSync(lockPath, `${JSON.stringify(lock, null, 2)}\n`);
  }
  return hashes;
}

/** Make an install look like an older official one. Pass release null to leave the Release alone. */
export function ageOfficial(root, skillId, release = '0.0.9', options = {}) {
  const skillMd = path.join(skillDir(root, skillId), 'SKILL.md');
  const original = fs.readFileSync(skillMd, 'utf8');
  fs.writeFileSync(
    skillMd,
    original.replace('## Personal instructions', '<!-- sigma-older -->\n\n## Personal instructions'),
    'utf8',
  );
  return refreshRecordedHashes(root, skillId, { ...options, release });
}

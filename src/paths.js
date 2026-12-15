import fs from 'node:fs';
import path from 'node:path';

/** Resolve symlinks on the deepest existing ancestor of `target`, re-attaching missing tail segments. */
export function resolveExistingRealPath(target) {
  let current = path.resolve(target);
  const tail = [];
  while (true) {
    try {
      const real = fs.realpathSync(current);
      return tail.length ? path.join(real, ...tail.reverse()) : real;
    } catch {
      const parent = path.dirname(current);
      if (parent === current) return path.resolve(target);
      tail.push(path.basename(current));
      current = parent;
    }
  }
}

export function samePath(left, right) {
  const a = resolveExistingRealPath(left);
  const b = resolveExistingRealPath(right);
  return process.platform === 'win32' ? a.toLowerCase() === b.toLowerCase() : a === b;
}

/** Whether a Project Installation rooted at `projectRoot` would write into global `~/.agents/skills`. */
export function targetsGlobalSkillsDir(projectRoot, homeDir) {
  const globalSkills = resolveExistingRealPath(path.join(homeDir, '.agents', 'skills'));
  const projectSkills = resolveExistingRealPath(path.join(projectRoot, '.agents', 'skills'));
  return samePath(projectRoot, homeDir) || samePath(projectSkills, globalSkills) || isPathInside(globalSkills, projectSkills);
}

/**
 * Whether a path is the base folder or lives under it. Names that only start with two dots
 * (such as `..cache`) count as inside.
 *
 * @param {string} base
 * @param {string} target
 * @returns {boolean}
 */
export function isPathInside(base, target) {
  const relative = path.relative(path.resolve(base), path.resolve(target));
  return !(relative === '..' || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative));
}

/**
 * Reject a recorded path that leaves its base folder. State, journals, and backup metadata sit on
 * disk where anyone can edit them, so no recorded path may reach outside the project, home, or state dir.
 *
 * @param {string} base
 * @param {string} recorded
 * @param {string} what
 */
export function assertPathInside(base, recorded, what) {
  if (!isPathInside(base, path.resolve(base, recorded))) {
    throw new Error(`${what} '${recorded}' escapes ${base}`);
  }
}

/**
 * Reject a skill id that could act as a path. Ids become folder names, so `../x` must never pass.
 *
 * @param {string} skillId
 * @param {string} what
 */
export function assertSafeSkillId(skillId, what) {
  if (!/^[a-z0-9][a-z0-9._-]*$/.test(skillId) || skillId === '.' || skillId === '..') {
    throw new Error(`${what}: unsafe skill id '${skillId}'`);
  }
}

#!/usr/bin/env node
/**
 * check-harnesses.mjs — mechanical freshness & sync checker for the 8 first-class harnesses.
 *
 * Usage:
 *   node scripts/check-harnesses.mjs [--max-age-days 60] [--live] [--json]
 *
 * Checks (zero cron jobs, zero timers):
 *   1. registry/harnesses.json exists, is valid JSON, and defines all 8 first-class harnesses
 *      with official changelogUrl, docsUrl, versionCmd, verifiedVersion, and lastChecked.
 *   2. No harness's lastChecked date exceeds maxAgeDays (default 60 days ~ 8 weeks).
 *   3. Every skill in scripts/sync-harnesses.js TARGETS has a byte-exact copy of registry/harnesses.md.
 *   4. Every harness in registry/harnesses.json is documented in registry/harnesses.md,
 *      sigmaloop/references/hosts.md, and sigmaclimb/references/run.md.
 *   5. Public-safety scan: zero private local paths, private hostnames, or email addresses in
 *      the harness registry and host/run reference files.
 *   6. Optional (--live): runs each harness's versionCmd on the local machine and reports
 *      installed vs verifiedVersion (informational; missing binaries are reported as "not installed").
 */

import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT as DEFAULT_ROOT, SOURCE, TARGETS, copyPath } from './sync-harnesses.js';

export const HARNESS_REGISTRY_PATH = 'registry/harnesses.json';
export const REQUIRED_HARNESS_IDS = Object.freeze([
  'codex',
  'deepseek-harness',
  'pi',
  'claude-code',
  't3-code',
  'antigravity',
  'cursor',
  'opencode',
]);

const PRIVATE_LEAK_PATTERNS = [
  { label: 'Windows user path', re: /[A-Za-z]:[\\/]Users[\\/][^\s`'")]+/i },
  { label: 'Unix/macOS home user path', re: /\/(?:home|Users)\/[a-z0-9._-]+\//i },
  { label: 'Private local Windows repo path', re: /[A-Za-z]:[\\/]AI[\\/][^\s`'")]+/i },
  { label: 'Email address', re: /\b[A-Za-z0-9._%+-]+@(?:gmail|outlook|hotmail|yahoo|icloud|proton)\.[a-z]{2,}\b/i },
  { label: 'Private RFC1918 IP', re: /\b(?:10\.\d{1,3}|192\.168|172\.(?:1[6-9]|2\d|3[01]))\.\d{1,3}\.\d{1,3}\b/ },
];

const DOC_MATCHERS = Object.freeze({
  codex: /\bCodex\b/,
  'deepseek-harness': /\bDeepSeek Harness\b/,
  pi: /\b[Pp]i\b/,
  'claude-code': /\bClaude Code\b/,
  't3-code': /\bT3 Code\b/,
  antigravity: /\bAntigravity\b/,
  cursor: /\bCursor\b/,
  opencode: /\bOpenCode\b/,
});

function parseIsoDate(str) {
  if (typeof str !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(str)) return null;
  const ms = Date.parse(`${str}T00:00:00Z`);
  return Number.isNaN(ms) ? null : ms;
}

function runVersionCommand(cmd) {
  const trimmed = String(cmd || '').trim();
  if (!trimmed) return { installed: false, output: '' };
  const res = process.platform === 'win32'
    ? spawnSync(trimmed, {
      encoding: 'utf8',
      timeout: 5000,
      shell: true,
      stdio: ['ignore', 'pipe', 'pipe'],
    })
    : (() => {
      const [bin, ...args] = trimmed.split(/\s+/);
      return spawnSync(bin, args, {
        encoding: 'utf8',
        timeout: 5000,
        stdio: ['ignore', 'pipe', 'pipe'],
      });
    })();
  if (res.error || res.status !== 0) {
    return { installed: false, output: (res.stderr || res.stdout || '').trim().split(/\r?\n/)[0] || '' };
  }
  const firstLine = (res.stdout || res.stderr || '').trim().split(/\r?\n/)[0] || '';
  return { installed: true, output: firstLine };
}

export function checkHarnesses({
  rootDir = DEFAULT_ROOT,
  now = new Date(),
  maxAgeDays,
  live = false,
} = {}) {
  const errors = [];
  const warnings = [];
  const harnessesReport = [];

  const regFile = path.join(rootDir, HARNESS_REGISTRY_PATH);
  if (!fs.existsSync(regFile)) {
    return { ok: false, errors: [`missing ${HARNESS_REGISTRY_PATH}`], warnings, harnesses: [] };
  }

  let registry;
  try {
    registry = JSON.parse(fs.readFileSync(regFile, 'utf8'));
  } catch (err) {
    return { ok: false, errors: [`invalid JSON in ${HARNESS_REGISTRY_PATH}: ${err.message}`], warnings, harnesses: [] };
  }

  const effectiveMaxAge = Number.isFinite(maxAgeDays)
    ? maxAgeDays
    : Number.isFinite(registry.maxAgeDays)
      ? registry.maxAgeDays
      : 60;

  if (!Array.isArray(registry.harnesses)) {
    errors.push(`${HARNESS_REGISTRY_PATH}: harnesses must be an array`);
    return { ok: false, errors, warnings, harnesses: [] };
  }

  const byId = new Map();
  const nowMs = now instanceof Date ? now.getTime() : Date.parse(String(now));

  for (const entry of registry.harnesses) {
    if (!entry || typeof entry.id !== 'string' || !entry.id) {
      errors.push(`${HARNESS_REGISTRY_PATH}: harness entry missing string id`);
      continue;
    }
    if (byId.has(entry.id)) {
      errors.push(`${HARNESS_REGISTRY_PATH}: duplicate harness id '${entry.id}'`);
      continue;
    }
    byId.set(entry.id, entry);

    for (const field of ['displayName', 'changelogUrl', 'docsUrl', 'versionCmd', 'verifiedVersion', 'lastChecked', 'invokeSyntax', 'headlessCmd']) {
      if (typeof entry[field] !== 'string' || !entry[field].trim()) {
        errors.push(`${HARNESS_REGISTRY_PATH} (${entry.id}): missing or empty '${field}'`);
      }
    }
    if (typeof entry.changelogUrl === 'string' && !/^https:\/\//.test(entry.changelogUrl)) {
      errors.push(`${HARNESS_REGISTRY_PATH} (${entry.id}): changelogUrl must be https://`);
    }
    if (typeof entry.docsUrl === 'string' && !/^https:\/\//.test(entry.docsUrl)) {
      errors.push(`${HARNESS_REGISTRY_PATH} (${entry.id}): docsUrl must be https://`);
    }

    const checkedMs = parseIsoDate(entry.lastChecked);
    let ageDays = null;
    if (checkedMs === null) {
      errors.push(`${HARNESS_REGISTRY_PATH} (${entry.id}): lastChecked must be YYYY-MM-DD (got '${entry.lastChecked}')`);
    } else {
      ageDays = Math.floor((nowMs - checkedMs) / (24 * 60 * 60 * 1000));
      if (ageDays > effectiveMaxAge) {
        errors.push(
          `${HARNESS_REGISTRY_PATH} (${entry.id}): stale metadata — lastChecked ${entry.lastChecked} is ${ageDays} days old (max ${effectiveMaxAge} days); refresh from ${entry.changelogUrl}`,
        );
      }
    }

    const item = {
      id: entry.id,
      displayName: entry.displayName,
      verifiedVersion: entry.verifiedVersion,
      lastChecked: entry.lastChecked,
      ageDays,
      changelogUrl: entry.changelogUrl,
    };

    if (live && entry.versionCmd) {
      item.live = runVersionCommand(entry.versionCmd);
      const expectedToken = (entry.verifiedVersion.match(/\d+\.\d+(?:\.\d+)?(?:-[\w.]+)?/) || [entry.verifiedVersion])[0];
      if (item.live.installed && !item.live.output.includes(expectedToken)) {
        warnings.push(`${entry.id}: local '${entry.versionCmd}' printed '${item.live.output}' (verified: '${entry.verifiedVersion}')`);
      }
    }

    harnessesReport.push(item);
  }

  for (const requiredId of REQUIRED_HARNESS_IDS) {
    if (!byId.has(requiredId)) {
      errors.push(`${HARNESS_REGISTRY_PATH}: missing required first-class harness '${requiredId}'`);
    }
  }

  // Sync drift check: every target skill must hold a byte-exact copy of registry/harnesses.md.
  const sourcePath = path.join(rootDir, SOURCE);
  if (!fs.existsSync(sourcePath)) {
    errors.push(`missing ${SOURCE}`);
  } else {
    const sourceText = fs.readFileSync(sourcePath, 'utf8');
    for (const skill of TARGETS) {
      const targetRel = copyPath(skill);
      const targetPath = path.join(rootDir, targetRel);
      if (!fs.existsSync(targetPath)) {
        errors.push(`${targetRel}: missing synced copy (run npm run harnesses:sync)`);
      } else if (fs.readFileSync(targetPath, 'utf8') !== sourceText) {
        errors.push(`${targetRel}: drifted from ${SOURCE} (run npm run harnesses:sync)`);
      }
    }
  }

  // Cross-doc coverage check: all 8 harnesses must appear in harnesses.md, hosts.md, and run.md.
  const docFiles = [
    SOURCE,
    'sigmaloop/references/hosts.md',
    'sigmaclimb/references/run.md',
  ];
  for (const rel of docFiles) {
    const abs = path.join(rootDir, rel);
    if (!fs.existsSync(abs)) {
      errors.push(`missing ${rel}`);
      continue;
    }
    const text = fs.readFileSync(abs, 'utf8');
    for (const requiredId of REQUIRED_HARNESS_IDS) {
      const re = DOC_MATCHERS[requiredId];
      if (re && !re.test(text)) {
        errors.push(`${rel}: missing coverage for harness '${requiredId}'`);
      }
    }
  }

  // Public-safety scan on all harness docs and registry metadata.
  const publicFiles = [
    HARNESS_REGISTRY_PATH,
    ...docFiles,
    'sigmaloop/SKILL.md',
    'sigmasetup/references/packs/sigma.md',
  ];
  for (const rel of publicFiles) {
    const abs = path.join(rootDir, rel);
    if (!fs.existsSync(abs)) continue;
    const text = fs.readFileSync(abs, 'utf8');
    for (const { label, re } of PRIVATE_LEAK_PATTERNS) {
      const match = text.match(re);
      if (match) {
        errors.push(`${rel}: public-safety violation (${label}: ${match[0]})`);
      }
    }
  }

  return {
    ok: errors.length === 0,
    maxAgeDays: effectiveMaxAge,
    checkedAt: new Date(nowMs).toISOString().slice(0, 10),
    harnesses: harnessesReport,
    warnings,
    errors,
  };
}

function parseCliArgs(argv) {
  const opts = { live: false, json: false, maxAgeDays: undefined };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--live') opts.live = true;
    else if (arg === '--json') opts.json = true;
    else if (arg === '--max-age-days' && i + 1 < argv.length) {
      opts.maxAgeDays = Number(argv[++i]);
    } else if (arg.startsWith('--max-age-days=')) {
      opts.maxAgeDays = Number(arg.slice('--max-age-days='.length));
    }
  }
  if (opts.maxAgeDays === undefined && process.env.HARNESS_MAX_AGE_DAYS) {
    opts.maxAgeDays = Number(process.env.HARNESS_MAX_AGE_DAYS);
  }
  return opts;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const opts = parseCliArgs(process.argv.slice(2));
  const result = checkHarnesses(opts);
  if (opts.json) {
    console.log(JSON.stringify(result, null, 2));
  } else {
    console.log(`Harnesses check (${result.checkedAt}, max age ${result.maxAgeDays}d): ${result.ok ? 'PASS' : 'FAIL'}`);
    for (const h of result.harnesses) {
      const liveInfo = h.live
        ? ` | live: ${h.live.installed ? h.live.output : 'not installed'}`
        : '';
      console.log(`  - ${h.id.padEnd(17)} ${h.verifiedVersion} (checked ${h.lastChecked}, ${h.ageDays}d ago)${liveInfo}`);
    }
    for (const w of result.warnings) console.warn(`  WARN: ${w}`);
    for (const e of result.errors) console.error(`  FAIL: ${e}`);
  }
  process.exitCode = result.ok ? 0 : 1;
}

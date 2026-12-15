import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { readFrontmatter } from './pack-transform.js';
import { assertSafeSkillId, isPathInside } from './paths.js';
import { sanitizeTerminalText } from './terminal.js';

const DEFAULT_API_BASE = 'https://api.github.com';
const DEFAULT_RAW_BASE = 'https://raw.githubusercontent.com';
const TRUSTED_RAW_ORIGINS = ['https://raw.githubusercontent.com', 'https://objects.githubusercontent.com'];
const FETCH_TIMEOUT_MS = 30_000;
const MAX_REDIRECTS = 5;
const MAX_DEPTH = 8;
const MAX_FILES = 200;
const MAX_TOTAL_BYTES = 20 * 1024 * 1024;
const REDIRECT_STATUSES = new Set([301, 302, 303, 307, 308]);
const SAFE_OWNER_REPO = /^[A-Za-z0-9._-]+$/;
const DRIVE_OR_CTRL = /(?:^[A-Za-z]:|[\x00-\x1f\x7f\\:])/;
const WINDOWS_RESERVED = /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\.|$)/i;
const UTF8_DECODER = new TextDecoder('utf-8', { fatal: true });

const safeDiag = (value) => sanitizeTerminalText(String(value ?? ''));
const encodeRepoPath = (p) => p.split('/').filter(Boolean).map(encodeURIComponent).join('/');
const baseUrl = (raw, fallback) => String(raw || fallback).replace(/\/+$/, '');
const buildRawUrl = (rawBase, owner, repo, rawRef, entryPath) =>
  `${rawBase}/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/${encodeRepoPath(rawRef)}/${encodeRepoPath(entryPath)}`;

export function isSkillUrl(value) {
  return typeof value === 'string' && /^https?:\/\//i.test(value.trim());
}

function assertSafeSegment(segment, label) {
  const check = (value) => {
    if (
      !value || value === '.' || value === '..' || value.includes('/')
      || DRIVE_OR_CTRL.test(value) || /[. ]$/.test(value) || WINDOWS_RESERVED.test(value)
    ) {
      throw new Error(`unsafe ${label}: '${safeDiag(segment)}'`);
    }
  };
  check(segment);
  if (segment.includes('%')) {
    let decoded;
    try { decoded = decodeURIComponent(segment); } catch { throw new Error(`unsafe ${label}: '${safeDiag(segment)}'`); }
    if (decoded !== segment) check(decoded);
  }
}

export function assertSafeRelativePath(relPath, label = 'skill file path') {
  if (typeof relPath !== 'string' || !relPath || relPath.startsWith('/') || path.isAbsolute(relPath) || DRIVE_OR_CTRL.test(relPath)) {
    throw new Error(`unsafe ${label}: '${safeDiag(relPath)}'`);
  }
  const parts = relPath.split('/');
  for (const part of parts) assertSafeSegment(part, label);
  return parts.join('/');
}

function parseRawSegments(rawUrl, safeUrlLabel) {
  const rawPath = (rawUrl.replace(/^https?:\/\/[^/?#]*/i, '').split(/[?#]/)[0] || '');
  if (rawPath.includes('\\') || /%5c|%00/i.test(rawPath)) {
    throw new Error(`unsafe path in URL: '${safeUrlLabel}'`);
  }
  return rawPath.split('/').filter(Boolean).map((part) => {
    let decoded;
    try { decoded = decodeURIComponent(part); } catch { throw new Error(`invalid percent-encoding in URL: '${safeUrlLabel}'`); }
    if (decoded === '.' || decoded === '..' || DRIVE_OR_CTRL.test(decoded)) {
      throw new Error(`unsafe path segment '${safeDiag(decoded)}' in URL`);
    }
    return decoded;
  });
}

function isSafeRef(ref) {
  if (!ref || ref.startsWith('/') || ref.endsWith('/') || ref.includes('//') || DRIVE_OR_CTRL.test(ref)) return false;
  return ref.split('/').every((part) => part && part !== '.' && part !== '..' && !part.includes('..'));
}

function buildCandidates(tail, refPrefix = '') {
  const candidates = [];
  for (let i = 1; i <= tail.length; i += 1) {
    const refParts = tail.slice(0, i);
    const pathParts = tail.slice(i);
    const ref = `${refPrefix}${refParts.join('/')}`;
    if (!isSafeRef(ref) || pathParts.some((p) => p.includes('/'))) continue;
    try {
      for (const part of pathParts) assertSafeSegment(part, 'skill path segment');
    } catch {
      continue;
    }
    candidates.push({ ref, rawRef: ref, skillPath: pathParts.join('/') });
  }
  return candidates;
}

/** Parse a GitHub blob, tree, or raw skill URL into owner/repo/ref/path coordinates. */
export function parseGitHubSkillUrl(rawUrl) {
  const trimmed = String(rawUrl || '').trim();
  if (!trimmed) throw new Error('skill URL is empty');
  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new Error('invalid skill URL; expected an https://github.com/... or https://raw.githubusercontent.com/... URL');
  }
  if (parsed.protocol !== 'https:') throw new Error(`skill URL must use https:// (got '${safeDiag(parsed.protocol)}')`);
  if (parsed.username || parsed.password) throw new Error('skill URL must not include credentials');

  const safeUrl = safeDiag(`${parsed.origin}${parsed.pathname}`);
  const segments = parseRawSegments(trimmed, safeUrl);
  const host = parsed.hostname.toLowerCase();

  let kind;
  let owner;
  let repo;
  let rest;
  if (host === 'github.com' || host === 'www.github.com') {
    if (segments.length < 4 || (segments[2] !== 'blob' && segments[2] !== 'tree')) {
      throw new Error(`unsupported GitHub URL '${safeUrl}'; expected .../blob/<ref>/<dir>/SKILL.md or .../tree/<ref>/<dir>`);
    }
    [owner, repo, kind] = segments;
    rest = segments.slice(3);
  } else if (host === 'raw.githubusercontent.com') {
    if (segments.length < 4) {
      throw new Error(`unsupported raw GitHub URL '${safeUrl}'; expected https://raw.githubusercontent.com/<owner>/<repo>/<ref>/<dir>/SKILL.md`);
    }
    kind = 'raw';
    [owner, repo] = segments;
    rest = segments.slice(2);
  } else {
    throw new Error(`unsupported skill URL host '${safeDiag(parsed.hostname)}'; expected github.com or raw.githubusercontent.com`);
  }

  let refPrefix = '';
  if (rest[0] === 'refs' && (rest[1] === 'heads' || rest[1] === 'tags') && rest.length >= 3) {
    refPrefix = `${rest[0]}/${rest[1]}/`;
    rest = rest.slice(2);
  }
  let tail = rest;
  if (kind === 'blob' || kind === 'raw') {
    if (rest.length < 2 || rest.at(-1) !== 'SKILL.md') {
      throw new Error(`${kind === 'raw' ? 'raw' : 'GitHub blob'} URL must point to a SKILL.md file (got '${safeDiag(rest.at(-1) || '')}')`);
    }
    tail = rest.slice(0, -1);
  }

  if (!SAFE_OWNER_REPO.test(owner) || owner === '.' || owner === '..') throw new Error(`invalid GitHub owner '${safeDiag(owner)}'`);
  if (!SAFE_OWNER_REPO.test(repo) || repo === '.' || repo === '..') throw new Error(`invalid GitHub repository '${safeDiag(repo)}'`);

  const candidates = buildCandidates(tail, refPrefix);
  if (candidates.length === 0) throw new Error(`unsafe path segment in URL '${safeUrl}'`);
  const primary = candidates[0];
  return {
    kind,
    owner,
    repo,
    ref: primary.ref,
    rawRef: primary.rawRef,
    skillPath: primary.skillPath,
    folderName: primary.skillPath ? primary.skillPath.split('/').at(-1) : repo,
    url: `${parsed.origin}${parsed.pathname}`,
    candidates,
  };
}

function cleanScalar(raw) {
  const val = String(raw || '').replace(/\s+#.*$/, '').trim();
  if (!val || /^(null|~|true|false|yes|no|on|off)$/i.test(val) || val.startsWith('[') || val.startsWith('{')) return '';
  return val;
}

function firstSentence(text) {
  const flat = String(text || '').replace(/\s+/g, ' ').trim();
  if (!flat) return '';
  const first = flat.split(/(?<=[.!?])\s/)[0];
  return first.length > 150 ? `${first.slice(0, 147).trimEnd()}...` : first;
}

export function parseRemoteSkillMetadata(markdown) {
  const clean = String(markdown || '').replace(/^\uFEFF/, '');
  const hasFrontmatter = /^---\r?\n[\s\S]*?\r?\n---[ \t]*(?:\r?\n|$)/.test(clean);
  const { fields, body } = readFrontmatter(clean);
  const name = cleanScalar(fields.name);
  const description = cleanScalar(fields.description);
  const heading = body.match(/^#\s+(.+?)\s*$/m)?.[1]?.trim() || '';
  const bodyParagraph = body
    .split(/\r?\n/)
    .map((line) => line.trim())
    .find((line) => line && !line.startsWith('#') && !line.startsWith('```') && !line.startsWith('---')) || '';
  return { name, description, heading, bodyParagraph, hasFrontmatter };
}

export function sanitizeSkillName(frontmatterName, fallbackFolder) {
  const candidate = String(frontmatterName || '').trim() || String(fallbackFolder || '').trim();
  if (
    !candidate || candidate.includes('..') || candidate.includes('/')
    || candidate.startsWith('.') || /[. ]$/.test(candidate) || DRIVE_OR_CTRL.test(candidate)
  ) {
    throw new Error(`unsafe skill name '${safeDiag(candidate)}'`);
  }
  const sanitized = candidate
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-');
  if (!sanitized || sanitized.length > 64 || WINDOWS_RESERVED.test(sanitized) || sanitized.endsWith('.')) {
    throw new Error(`unsafe skill name '${safeDiag(candidate)}'`);
  }
  assertSafeSkillId(sanitized, 'GitHub skill');
  return sanitized;
}

function allowedOriginsFor(base) {
  const origins = new Set([new URL(base).origin]);
  if (base === DEFAULT_RAW_BASE) TRUSTED_RAW_ORIGINS.forEach((o) => origins.add(o));
  return origins;
}

async function fetchChecked(fetchImpl, url, { allowedOrigins, headers = {}, token = '', signal } = {}) {
  let currentUrl = url;
  for (let hop = 0; hop <= MAX_REDIRECTS; hop += 1) {
    if (signal?.aborted) throw new Error('interrupted');
    const parsed = new URL(currentUrl);
    if (!allowedOrigins.has(parsed.origin)) {
      throw new Error(`blocked request to untrusted origin '${safeDiag(parsed.origin)}'`);
    }
    const reqHeaders = { ...headers };
    if (token && parsed.origin === DEFAULT_API_BASE) reqHeaders.Authorization = `Bearer ${token}`;
    else delete reqHeaders.Authorization;

    const timeout = AbortSignal.timeout(FETCH_TIMEOUT_MS);
    const res = await fetchImpl(currentUrl, {
      headers: reqHeaders,
      redirect: 'manual',
      signal: signal ? AbortSignal.any([timeout, signal]) : timeout,
    });
    if (REDIRECT_STATUSES.has(res.status)) {
      const location = res.headers?.get?.('location');
      if (!location) throw new Error(`redirect response missing Location header (HTTP ${res.status})`);
      if (hop === MAX_REDIRECTS) throw new Error(`too many redirects fetching '${safeDiag(url)}'`);
      currentUrl = new URL(location, currentUrl).href;
      continue;
    }
    return res;
  }
}

async function readBoundedBytes(res, maxBytes, label) {
  const declared = Number(res.headers?.get?.('content-length'));
  if (Number.isFinite(declared) && declared > maxBytes) {
    await res.body?.cancel?.();
    throw new Error(`${safeDiag(label)} exceeds size limit (${MAX_TOTAL_BYTES} bytes)`);
  }
  if (!res.body || typeof res.body.getReader !== 'function') {
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length > maxBytes) throw new Error(`${safeDiag(label)} exceeds size limit (${MAX_TOTAL_BYTES} bytes)`);
    return buf;
  }
  const reader = res.body.getReader();
  const chunks = [];
  let received = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      const chunk = Buffer.from(value);
      received += chunk.length;
      if (received > maxBytes) {
        await reader.cancel();
        throw new Error(`${safeDiag(label)} exceeds size limit (${MAX_TOTAL_BYTES} bytes)`);
      }
      chunks.push(chunk);
    }
  } finally {
    reader.releaseLock();
  }
  return Buffer.concat(chunks, received);
}

function decodeSkillMd(bytes, url, requireFrontmatter = false) {
  if (bytes.includes(0)) throw new Error(`SKILL.md contains binary NUL bytes at ${safeDiag(url)}`);
  let text;
  try { text = UTF8_DECODER.decode(bytes); } catch { throw new Error(`SKILL.md is not valid UTF-8 text at ${safeDiag(url)}`); }
  if (!text.trim()) throw new Error(`SKILL.md is empty at ${safeDiag(url)}`);
  const clean = text.replace(/^\uFEFF/, '');
  if (requireFrontmatter && !/^---\r?\n[\s\S]*?\r?\n---[ \t]*(?:\r?\n|$)/.test(clean)) {
    throw new Error(`cannot verify raw fallback SKILL.md is a regular skill file (missing YAML frontmatter) at ${safeDiag(url)}`);
  }
  return text;
}

async function fetchRawSkillMd(parsed, { rawBase, allowedRawOrigins, fetchImpl, signal }) {
  let lastStatus = 404;
  let lastUrl = parsed.url;
  for (const candidate of parsed.candidates) {
    const mdPath = candidate.skillPath ? `${candidate.skillPath}/SKILL.md` : 'SKILL.md';
    const url = buildRawUrl(rawBase, parsed.owner, parsed.repo, candidate.rawRef, mdPath);
    lastUrl = url;
    const res = await fetchChecked(fetchImpl, url, { allowedOrigins: allowedRawOrigins, headers: { 'User-Agent': 'sigmaskills' }, signal });
    if (res.status === 404 && parsed.candidates.length > 1) { lastStatus = 404; continue; }
    if (!res.ok) throw new Error(`failed to fetch SKILL.md (HTTP ${res.status}): ${safeDiag(url)}`);
    const bytes = await readBoundedBytes(res, MAX_TOTAL_BYTES, 'SKILL.md');
    decodeSkillMd(bytes, url, true);
    return { files: new Map([['SKILL.md', bytes]]), fetchedVia: 'raw', resolved: candidate };
  }
  throw new Error(`failed to fetch SKILL.md (HTTP ${lastStatus}): ${safeDiag(lastUrl)}`);
}

async function fetchViaContentsApi(parsed, { apiBase, rawBase, allowedApiOrigins, allowedRawOrigins, token, fetchImpl, signal }) {
  const apiHeaders = { Accept: 'application/vnd.github+json', 'User-Agent': 'sigmaskills' };
  const rawFallback = (message) => Object.assign(new Error(message), { fallbackToRaw: true });

  let resolved = null;
  let rootEntries = null;
  let dirWithoutSkillMd = null;
  let nonDirCandidate = null;

  for (const candidate of parsed.candidates) {
    const encodedDir = candidate.skillPath ? `/${encodeRepoPath(candidate.skillPath)}` : '';
    const apiUrl = `${apiBase}/repos/${encodeURIComponent(parsed.owner)}/${encodeURIComponent(parsed.repo)}/contents${encodedDir}?ref=${encodeURIComponent(candidate.ref)}`;
    let res;
    try {
      res = await fetchChecked(fetchImpl, apiUrl, { allowedOrigins: allowedApiOrigins, headers: apiHeaders, token, signal });
    } catch (err) {
      if (signal?.aborted || err.message.startsWith('blocked request') || err.message.startsWith('too many redirects')) throw err;
      throw rawFallback(err.message);
    }
    if (res.status === 403 || res.status === 429 || res.status >= 500) throw rawFallback(`GitHub API returned HTTP ${res.status}`);
    if (res.status === 404 || res.status === 422) continue;
    if (!res.ok) throw new Error(`GitHub API error (HTTP ${res.status}): ${safeDiag(parsed.url)}`);
    let body;
    try { body = await res.json(); } catch { throw rawFallback('GitHub API returned invalid JSON'); }
    if (!Array.isArray(body)) { nonDirCandidate ||= candidate; continue; }
    if (!body.some((e) => e && e.name === 'SKILL.md' && (e.type === 'file' || e.type === 'symlink'))) {
      dirWithoutSkillMd ||= candidate;
      continue;
    }
    resolved = candidate;
    rootEntries = body;
    break;
  }

  if (!resolved || !rootEntries) {
    if (dirWithoutSkillMd) throw new Error(`no SKILL.md found in ${parsed.owner}/${parsed.repo}${dirWithoutSkillMd.skillPath ? `/${dirWithoutSkillMd.skillPath}` : ''}`);
    if (nonDirCandidate) throw new Error(`GitHub path is not a skill directory: ${safeDiag(parsed.url)}`);
    throw new Error(`GitHub skill not found (HTTP 404): ${safeDiag(parsed.url)}`);
  }

  const files = new Map();
  const seenLower = new Set();
  let totalBytes = 0;

  async function walk(entries, repoDirPath, relPrefix, depth) {
    if (depth > MAX_DEPTH) throw new Error(`skill folder nesting exceeds limit (${MAX_DEPTH} levels)`);
    for (const entry of entries) {
      if (!entry || typeof entry.name !== 'string') continue;
      if (entry.type === 'symlink') {
        throw new Error(`unsafe symlink in skill folder: '${safeDiag(relPrefix ? `${relPrefix}/${entry.name}` : entry.name)}'`);
      }
      assertSafeSegment(entry.name, 'entry name in skill folder');
      if (entry.name.startsWith('.')) continue;
      const relPath = assertSafeRelativePath(relPrefix ? `${relPrefix}/${entry.name}` : entry.name);
      const lower = relPath.toLowerCase();
      if (seenLower.has(lower)) throw new Error(`colliding skill file path '${safeDiag(relPath)}'`);
      seenLower.add(lower);
    }
    for (const entry of entries) {
      if (!entry || typeof entry.name !== 'string' || entry.name.startsWith('.')) continue;
      const relPath = relPrefix ? `${relPrefix}/${entry.name}` : entry.name;
      const entryRepoPath = repoDirPath ? `${repoDirPath}/${entry.name}` : entry.name;
      if (entry.type === 'dir') {
        const childUrl = `${apiBase}/repos/${encodeURIComponent(parsed.owner)}/${encodeURIComponent(parsed.repo)}/contents/${encodeRepoPath(entryRepoPath)}?ref=${encodeURIComponent(resolved.ref)}`;
        const childRes = await fetchChecked(fetchImpl, childUrl, { allowedOrigins: allowedApiOrigins, headers: apiHeaders, token, signal });
        if (!childRes.ok) throw new Error(`failed to fetch skill subdirectory '${safeDiag(relPath)}' (HTTP ${childRes.status}); set GITHUB_TOKEN if rate-limited`);
        const childEntries = await childRes.json();
        if (!Array.isArray(childEntries)) throw new Error(`expected directory listing for '${safeDiag(relPath)}'`);
        await walk(childEntries, entryRepoPath, relPath, depth + 1);
      } else if (entry.type === 'file') {
        if (files.size >= MAX_FILES) throw new Error(`skill folder exceeds maximum file count (${MAX_FILES})`);
        const remaining = MAX_TOTAL_BYTES - totalBytes;
        let bytes;
        if (typeof entry.content === 'string' && entry.encoding === 'base64') {
          bytes = Buffer.from(entry.content, 'base64');
          if (bytes.length > remaining) throw new Error(`skill folder exceeds size limit (${MAX_TOTAL_BYTES} bytes)`);
        } else {
          const dlUrl = buildRawUrl(rawBase, parsed.owner, parsed.repo, resolved.rawRef, entryRepoPath);
          let fileRes = await fetchChecked(fetchImpl, dlUrl, { allowedOrigins: allowedRawOrigins, headers: { 'User-Agent': 'sigmaskills' }, signal });
          if (fileRes.status === 404 && token && apiBase === DEFAULT_API_BASE) {
            const authUrl = `${apiBase}/repos/${encodeURIComponent(parsed.owner)}/${encodeURIComponent(parsed.repo)}/contents/${encodeRepoPath(entryRepoPath)}?ref=${encodeURIComponent(resolved.ref)}`;
            fileRes = await fetchChecked(fetchImpl, authUrl, {
              allowedOrigins: allowedApiOrigins,
              headers: { Accept: 'application/vnd.github.raw+json', 'User-Agent': 'sigmaskills' },
              token,
              signal,
            });
          }
          if (!fileRes.ok) throw new Error(`failed to download '${safeDiag(relPath)}' (HTTP ${fileRes.status})`);
          bytes = await readBoundedBytes(fileRes, remaining, relPath);
        }
        totalBytes += bytes.length;
        files.set(relPath, bytes);
      }
    }
  }

  await walk(rootEntries, resolved.skillPath, '', 0);
  if (!files.has('SKILL.md')) {
    throw new Error(`no SKILL.md found in ${parsed.owner}/${parsed.repo}${resolved.skillPath ? `/${resolved.skillPath}` : ''}`);
  }
  return { files, fetchedVia: 'api', resolved };
}

/** Download a GitHub skill into a temp directory. Caller MUST call `result.cleanup()` in `finally`. */
export async function fetchGitHubSkill(rawUrl, options = {}) {
  const env = options.env || process.env;
  const fetchImpl = options.fetch || globalThis.fetch;
  const parsed = parseGitHubSkillUrl(rawUrl);
  const apiBase = baseUrl(env.SIGMA_GITHUB_API_BASE, DEFAULT_API_BASE);
  const rawBase = baseUrl(env.SIGMA_GITHUB_RAW_BASE, DEFAULT_RAW_BASE);
  const allowedApiOrigins = allowedOriginsFor(apiBase);
  const allowedRawOrigins = allowedOriginsFor(rawBase);
  const token = env.GITHUB_TOKEN || env.GH_TOKEN || '';
  const { signal } = options;

  let fetched;
  let fallbackNotice = '';
  try {
    fetched = await fetchViaContentsApi(parsed, { apiBase, rawBase, allowedApiOrigins, allowedRawOrigins, token, fetchImpl, signal });
  } catch (err) {
    if (signal?.aborted || !err?.fallbackToRaw) throw err;
    fetched = await fetchRawSkillMd(parsed, { rawBase, allowedRawOrigins, fetchImpl, signal });
    fallbackNotice = 'GitHub API was rate-limited or unavailable; fetched SKILL.md only (sibling files were not checked).';
  }

  const skillMdBytes = fetched.files.get('SKILL.md');
  if (!skillMdBytes) throw new Error(`no SKILL.md found at ${safeDiag(parsed.url)}`);
  const skillMdText = decodeSkillMd(skillMdBytes, parsed.url, fetched.fetchedVia === 'raw');

  const resolved = fetched.resolved || parsed;
  const folderName = resolved.skillPath ? resolved.skillPath.split('/').at(-1) : parsed.repo;
  const meta = parseRemoteSkillMetadata(skillMdText);
  const id = sanitizeSkillName(meta.name, folderName);
  const description = sanitizeTerminalText(meta.description || meta.bodyParagraph || `Skill from ${parsed.owner}/${parsed.repo}`);
  const shortDescription = firstSentence(description) || `Skill from ${parsed.owner}/${parsed.repo}`;
  const title = sanitizeTerminalText(meta.heading || id) || id;

  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sigmaskills-url-'));
  const cleanup = () => fs.rmSync(tempDir, { recursive: true, force: true });
  options.onTempDir?.(cleanup);

  try {
    const skillDir = path.resolve(tempDir, id);
    if (!isPathInside(tempDir, skillDir) || skillDir === path.resolve(tempDir)) {
      throw new Error(`unsafe staged skill path for '${safeDiag(id)}'`);
    }
    fs.mkdirSync(skillDir, { recursive: true });
    for (const [relPath, bytes] of fetched.files.entries()) {
      const safeRel = assertSafeRelativePath(relPath);
      const target = path.resolve(skillDir, ...safeRel.split('/'));
      if (!isPathInside(skillDir, target) || target === skillDir) {
        throw new Error(`unsafe skill file path '${safeDiag(relPath)}'`);
      }
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, bytes, { flag: 'wx' });
    }
  } catch (err) {
    cleanup();
    throw err;
  }

  const sourceLabel = `${parsed.owner}/${parsed.repo}@${resolved.ref}${resolved.skillPath ? `:${resolved.skillPath}` : ''}`;
  return {
    id,
    title,
    description,
    shortDescription,
    parsed: { ...parsed, ref: resolved.ref, rawRef: resolved.rawRef, skillPath: resolved.skillPath, folderName },
    sourceLabel,
    sourceUrl: parsed.url,
    revision: resolved.ref,
    partial: fetched.fetchedVia === 'raw',
    tempDir,
    skillDir: path.join(tempDir, id),
    files: [...fetched.files.keys()].sort(),
    fetchedVia: fetched.fetchedVia,
    fallbackNotice,
    cleanup,
  };
}

/** Build the temporary in-memory single-skill pack & catalog for a fetched GitHub URL skill. */
export function createGitHubUrlPack(fetched) {
  const source = {
    type: 'dir',
    path: fetched.tempDir,
    label: fetched.sourceLabel,
    sourceUrl: fetched.sourceUrl,
    revision: fetched.revision,
    partial: fetched.partial,
  };
  const skill = { id: fetched.id, title: fetched.title, description: fetched.shortDescription, pack: 'github-url', kind: 'external', source };
  const pack = {
    id: 'github-url',
    title: `${fetched.parsed.owner}/${fetched.parsed.repo}`,
    blurb: fetched.shortDescription,
    category: 'GitHub',
    aliases: [],
    bundled: false,
    available: true,
    note: '',
    limit: null,
    sources: [source],
    skills: [skill],
  };
  return {
    source,
    skill,
    pack,
    packCatalog: { packs: [pack], skills: new Map([[skill.id, skill]]) },
    packTitles: new Map([[pack.id, pack.title]]),
  };
}

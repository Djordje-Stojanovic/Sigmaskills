// #488: AGENTS.md is the single project instruction file (Claude Code 2.1.277+ reads AGENTS.md natively when no CLAUDE.md exists).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

test('AGENTS.md is the single source of truth with no duplicate CLAUDE.md', () => {
  assert.equal(existsSync(join(root, 'CLAUDE.md')), false, 'remove duplicate CLAUDE.md so Claude Code reads AGENTS.md natively');
  const text = readFileSync(join(root, 'AGENTS.md'), 'utf8');
  assert.match(text, /^# AGENTS\.md/);
  assert.doesNotMatch(text, /^@AGENTS\.md/m);
});

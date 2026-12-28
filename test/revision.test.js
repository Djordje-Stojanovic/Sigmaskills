import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { computeSkillRevision, computeFileHashes, computeSkillRevisionAndHashes } from '../src/revision.js';

test('revision: computes deterministic SHA-256 for a fixed test vector matching hardcoded literal', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sigma-rev-test-'));
  try {
    // File 1: SKILL.md
    fs.writeFileSync(
      path.join(tmpDir, 'SKILL.md'),
      '---\nname: demo\ndescription: Demo skill\n---\n# Demo\n',
      'utf8',
    );
    // File 2: agents/openai.yaml
    fs.mkdirSync(path.join(tmpDir, 'agents'), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, 'agents', 'openai.yaml'),
      'display_name: Demo\n',
      'utf8',
    );

    // Exact hardcoded SHA-256 literal for this vector:
    const expectedLiteral = '3c3605a5886b05c72ada9f7b5bd3fba7d543324dd978a5f24caf29fe0756ad1e';

    const actualRevision = computeSkillRevision(tmpDir);
    assert.equal(actualRevision, expectedLiteral);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('revision: files hash in full path order, not in folder walk order', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sigma-rev-order-'));
  try {
    // A folder walk gives a/b.txt first; by full path a.txt comes first ('.' sorts before '/').
    fs.mkdirSync(path.join(tmpDir, 'a'));
    fs.writeFileSync(path.join(tmpDir, 'a', 'b.txt'), 'inner', 'utf8');
    fs.writeFileSync(path.join(tmpDir, 'a.txt'), 'outer', 'utf8');
    const expected = crypto.createHash('sha256').update('a.txt\0outer\0a/b.txt\0inner\0').digest('hex');
    assert.equal(computeSkillRevision(tmpDir), expected);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('revision: byte modification changes the revision', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sigma-rev-mod-'));
  try {
    fs.writeFileSync(path.join(tmpDir, 'a.txt'), 'hello', 'utf8');
    const rev1 = computeSkillRevision(tmpDir);
    fs.writeFileSync(path.join(tmpDir, 'a.txt'), 'hello!', 'utf8');
    const rev2 = computeSkillRevision(tmpDir);
    assert.notEqual(rev1, rev2);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('revision: computeSkillRevisionAndHashes returns both revision and file map in single pass', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sigma-rev-combined-'));
  try {
    fs.writeFileSync(path.join(tmpDir, 'a.txt'), 'hello', 'utf8');
    fs.mkdirSync(path.join(tmpDir, 'nested'), { recursive: true });
    fs.writeFileSync(path.join(tmpDir, 'nested', 'b.txt'), 'world', 'utf8');

    const result = computeSkillRevisionAndHashes(tmpDir);
    const expectedA = crypto.createHash('sha256').update('hello').digest('hex');
    const expectedB = crypto.createHash('sha256').update('world').digest('hex');

    assert.equal(result.revision, '8b1619c01f5fdd8a650671a9ab455e0f11f74ef3c061d8fbae442b32c3b847b1');
    assert.deepEqual(result.files, {
      'a.txt': expectedA,
      'nested/b.txt': expectedB,
    });
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

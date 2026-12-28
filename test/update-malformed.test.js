import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { getCatalog, findPackageRoot } from '../src/catalog.js';
import { runCli } from '../src/cli.js';
import {
  CUSTOM_BLOCK_END,
  CUSTOM_BLOCK_START,
  applyProposedRepair,
  diagnoseCustomizationMarkers,
} from '../src/customization.js';
import { pathExists } from '../src/links.js';
import { getProjectStateDir } from '../src/state.js';
import { createUpdatePlan, executeUpdate } from '../src/update.js';
import { ageOfficial, installWrite, readState, skillDir, snapshotTree } from './install-fixtures.js';
import { createMockIo } from './pack-fixtures.js';

const ROOT = findPackageRoot();

function breakMarkers(skillMd, kind) {
  const original = fs.readFileSync(skillMd, 'utf8');
  if (kind === 'missing') {
    fs.writeFileSync(skillMd, original.replace(CUSTOM_BLOCK_START, '').replace(CUSTOM_BLOCK_END, ''), 'utf8');
    return;
  }
  if (kind === 'duplicate') {
    fs.writeFileSync(skillMd, original.replace(CUSTOM_BLOCK_START, `${CUSTOM_BLOCK_START}\n${CUSTOM_BLOCK_START}`), 'utf8');
    return;
  }
  if (kind === 'reversed') {
    fs.writeFileSync(
      skillMd,
      original.replace(`${CUSTOM_BLOCK_START}\n${CUSTOM_BLOCK_END}`, `${CUSTOM_BLOCK_END}\n${CUSTOM_BLOCK_START}`),
      'utf8',
    );
  }
}

test('update: malformed markers block automatic update and dry-run shows exact repair bytes', async () => {
  const projectRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'sigma-malformed-block-'));
  try {
    installWrite(projectRoot, 'sigmawrite');
    const skillMd = path.join(skillDir(projectRoot, 'sigmawrite'), 'SKILL.md');
    breakMarkers(skillMd, 'missing');
    const before = snapshotTree(projectRoot);
    const diagnosis = diagnoseCustomizationMarkers(fs.readFileSync(skillMd, 'utf8'), 'sigmawrite');

    const plan = createUpdatePlan({ catalog: getCatalog(ROOT), projectRoot, packageRoot: ROOT });
    const skill = plan.skills.find((item) => item.id === 'sigmawrite');
    assert.equal(skill.comparison, 'malformed-markers');
    assert.equal(skill.needsMarkerResolution, true);
    assert.equal(skill.repairable, true);
    assert.equal(skill.proposedRepair, diagnosis.proposedRepair);
    assert.deepEqual(skill.repairEffects, { added: [], replaced: ['SKILL.md'], deleted: [] });
    assert.match(plan.prompt, /malformed/);

    const io = createMockIo();
    const dryCode = await runCli(['update', '--dry-run', '--json', '--project', projectRoot], io);
    assert.equal(dryCode, 0);
    const payload = JSON.parse(io.getStdout());
    const drySkill = payload.skills.find((item) => item.id === 'sigmawrite');
    assert.equal(drySkill.proposedRepair, diagnosis.proposedRepair);
    assert.deepEqual(snapshotTree(projectRoot), before);

    const yesIo = createMockIo();
    const yesCode = await runCli(['update', '--yes', '--project', projectRoot], yesIo);
    assert.equal(yesCode, 1);
    assert.match(yesIo.getStderr(), /malformed|--malformed-markers/);
    assert.deepEqual(snapshotTree(projectRoot), before);
    assert.equal(fs.readFileSync(skillMd, 'utf8').includes(CUSTOM_BLOCK_START), false);
  } finally {
    fs.rmSync(projectRoot, { recursive: true, force: true });
  }
});

test('update: skip leaves malformed skill unchanged while another skill updates', () => {
  const projectRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'sigma-malformed-skip-'));
  try {
    installWrite(projectRoot, 'sigmawrite');
    installWrite(projectRoot, 'sigmataste');
    breakMarkers(path.join(skillDir(projectRoot, 'sigmawrite'), 'SKILL.md'), 'duplicate');
    ageOfficial(projectRoot, 'sigmataste', null);
    const writeBefore = fs.readFileSync(path.join(skillDir(projectRoot, 'sigmawrite'), 'SKILL.md'), 'utf8');
    const writeStateBefore = JSON.stringify(readState(projectRoot).skills.sigmawrite);

    executeUpdate({
      catalog: getCatalog(ROOT),
      projectRoot,
      packageRoot: ROOT,
      malformedMarkers: 'skip',
    });

    assert.equal(fs.readFileSync(path.join(skillDir(projectRoot, 'sigmawrite'), 'SKILL.md'), 'utf8'), writeBefore);
    assert.equal(JSON.stringify(readState(projectRoot).skills.sigmawrite), writeStateBefore);
    assert.equal(
      fs.readFileSync(path.join(skillDir(projectRoot, 'sigmataste'), 'SKILL.md'), 'utf8').includes('<!-- sigma-older -->'),
      false,
    );
  } finally {
    fs.rmSync(projectRoot, { recursive: true, force: true });
  }
});

test('update: approved repair writes exact proposed bytes and keeps extra files', () => {
  const projectRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'sigma-malformed-repair-'));
  try {
    installWrite(projectRoot, 'sigmawrite');
    const dest = skillDir(projectRoot, 'sigmawrite');
    const skillMd = path.join(dest, 'SKILL.md');
    breakMarkers(skillMd, 'missing');
    fs.writeFileSync(path.join(dest, 'notes.txt'), 'keep me\n', 'utf8');
    const broken = fs.readFileSync(skillMd, 'utf8');
    const expected = applyProposedRepair(broken, 'sigmawrite');

    assert.throws(
      () => executeUpdate({
        catalog: getCatalog(ROOT),
        projectRoot,
        packageRoot: ROOT,
        malformedMarkers: 'repair',
        skillIds: ['sigmawrite'],
      }),
      /outside-edit|outside edit/i,
    );
    assert.equal(fs.readFileSync(skillMd, 'utf8'), broken);
    assert.equal(fs.readFileSync(path.join(dest, 'notes.txt'), 'utf8'), 'keep me\n');

    executeUpdate({
      catalog: getCatalog(ROOT),
      projectRoot,
      packageRoot: ROOT,
      malformedMarkers: 'repair',
      outsideEdit: 'skip',
      skillIds: ['sigmawrite'],
    });
    assert.equal(fs.readFileSync(skillMd, 'utf8'), expected);
    assert.equal(fs.readFileSync(path.join(dest, 'notes.txt'), 'utf8'), 'keep me\n');
  } finally {
    fs.rmSync(projectRoot, { recursive: true, force: true });
  }
});

test('update: backup plus clean install replaces a malformed skill after a private backup', () => {
  const projectRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'sigma-malformed-replace-'));
  try {
    installWrite(projectRoot, 'sigmawrite');
    const dest = skillDir(projectRoot, 'sigmawrite');
    const skillMd = path.join(dest, 'SKILL.md');
    breakMarkers(skillMd, 'duplicate');
    fs.writeFileSync(path.join(dest, 'notes.txt'), 'local\n', 'utf8');
    const broken = fs.readFileSync(skillMd, 'utf8');

    const result = executeUpdate({
      catalog: getCatalog(ROOT),
      projectRoot,
      packageRoot: ROOT,
      malformedMarkers: 'replace',
      outsideEdit: 'replace',
      skillIds: ['sigmawrite'],
    });
    assert.equal(result.results[0].action, 'replace');
    assert.equal(fs.readFileSync(skillMd, 'utf8').includes(`${CUSTOM_BLOCK_START}\n${CUSTOM_BLOCK_START}`), false);
    assert.equal(pathExists(path.join(dest, 'notes.txt')), false);
    const backupRoot = path.join(getProjectStateDir(projectRoot), 'backups', 'sigmawrite');
    const stamps = fs.readdirSync(backupRoot);
    assert.equal(stamps.length > 0, true);
    const backupMd = fs.readFileSync(path.join(backupRoot, stamps[0], 'SKILL.md'), 'utf8');
    assert.equal(backupMd, broken);
  } finally {
    fs.rmSync(projectRoot, { recursive: true, force: true });
  }
});

test('update: invalid repair, editor failure, backup failure, and cancel write nothing', () => {
  const projectRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'sigma-malformed-fail-'));
  try {
    installWrite(projectRoot, 'sigmawrite');
    const dest = skillDir(projectRoot, 'sigmawrite');
    const skillMd = path.join(dest, 'SKILL.md');
    breakMarkers(skillMd, 'duplicate');
    const duplicateBefore = fs.readFileSync(skillMd, 'utf8');

    assert.throws(
      () => executeUpdate({
        catalog: getCatalog(ROOT),
        projectRoot,
        packageRoot: ROOT,
        malformedMarkers: 'repair',
        skillIds: ['sigmawrite'],
      }),
      /invalid repair/i,
    );
    assert.equal(fs.readFileSync(skillMd, 'utf8'), duplicateBefore);

    fs.writeFileSync(skillMd, fs.readFileSync(path.join(ROOT, 'sigmawrite', 'SKILL.md'), 'utf8'), 'utf8');
    breakMarkers(skillMd, 'missing');
    const missingBefore = fs.readFileSync(skillMd, 'utf8');
    assert.throws(
      () => executeUpdate({
        catalog: getCatalog(ROOT),
        projectRoot,
        packageRoot: ROOT,
        malformedMarkers: 'repair',
        skillIds: ['sigmawrite'],
        repairEditor: () => { throw new Error('editor failed'); },
      }),
      /editor failed/,
    );
    assert.equal(fs.readFileSync(skillMd, 'utf8'), missingBefore);

    assert.throws(
      () => executeUpdate({
        catalog: getCatalog(ROOT),
        projectRoot,
        packageRoot: ROOT,
        malformedMarkers: 'replace',
        skillIds: ['sigmawrite'],
        afterBackup: () => { throw new Error('backup exploded'); },
      }),
      /backup exploded/,
    );
    assert.equal(fs.readFileSync(skillMd, 'utf8'), missingBefore);
  } finally {
    fs.rmSync(projectRoot, { recursive: true, force: true });
  }
});

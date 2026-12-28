import assert from 'node:assert/strict';
import { execFileSync, execSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { extractRawCustomContent, injectRawCustomContent } from '../src/customization.js';
import { packInto, installTarball } from './packed.js';

const ROOT = path.resolve(import.meta.dirname, '..');
const PACKAGE_VERSION = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')).version;
const MANIFEST = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.json'), 'utf8'));
// Every module a user runs. Release and registry automation live in scripts/ and never ship.
const USER_SRC_FILES = [
  'adoption.js',
  'backup.js',
  'catalog.js',
  'cli.js',
  'concurrency-lock.js',
  'customization.js',
  'destination-items.js',
  'destinations.js',
  'github-skill.js',
  'interactive.js',
  'key-input.js',
  'links.js',
  'paths.js',
  'personal.js',
  'plan.js',
  'ponytail.js',
  'prepack.js',
  'project-lock.js',
  'purge.js',
  'restore.js',
  'revision.js',
  'state.js',
  'status.js',
  'terminal.js',
  'transaction.js',
  'uninstall.js',
  'update.js',
  'agents.js',
  'install-run.js',
  'pack-discovery.js',
  'pack-install.js',
  'pack-source.js',
  'pack-transform.js',
  'packs.js',
  'report.js',
  'wizard.js',
];

function listFiles(root, relative = '') {
  const current = path.join(root, relative);
  return fs.readdirSync(current, { withFileTypes: true }).flatMap((entry) => {
    const next = path.join(relative, entry.name);
    if (entry.isDirectory()) return listFiles(root, next);
    return [next.replace(/\\/g, '/')];
  }).sort();
}

function assertOnlyUniversalProjectWrites(projectRoot) {
  const allowed = new Set(['.agents', 'skills-lock.json']);
  const extra = fs.readdirSync(projectRoot).filter((name) => !allowed.has(name));
  assert.deepEqual(extra, []);
}

test('tarball: pack, inspect contents, install into sandbox, and spawn installed executable', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sigma-tarball-test-'));
  try {
    const tarballFileName = packInto(tmpDir);
    assert.ok(tarballFileName, 'expected tarball filename from npm pack');
    const tarballPath = path.join(tmpDir, tarballFileName);
    assert.ok(fs.existsSync(tarballPath), `tarball does not exist at ${tarballPath}`);

    const listOutput = execFileSync('tar', ['-tf', tarballFileName], {
      cwd: tmpDir,
      encoding: 'utf8',
    });
    const packedFiles = listOutput
      .split(/\r?\n/)
      .map((f) => f.trim().replace(/\\/g, '/'))
      .filter(Boolean);

    // The tarball holds exactly the user package: no more, no less
    const expectedFiles = [
      'package/package.json',
      'package/README.md',
      'package/LICENSE',
      'package/CHANGELOG.md',
      'package/manifest.json',
      'package/bin/sigmaskills.js',
      'package/registry/agent-hosts.json',
      'package/registry/packs.json',
      'package/registry/schema.json',
      'package/registry/skill-baselines.json',
      'package/registry/source.json',
      ...USER_SRC_FILES.map((file) => `package/src/${file}`),
      ...MANIFEST.skills.flatMap((skill) => listFiles(path.join(ROOT, skill.id))
        .map((file) => `package/${skill.id}/${file}`)),
    ].sort();
    assert.deepEqual([...packedFiles].sort(), expectedFiles);

    const appDir = path.join(tmpDir, 'test-app');
    fs.mkdirSync(appDir, { recursive: true });
    if (process.env.SIGMA_SLOW_TESTS) {
      execSync('npm init -y', { cwd: appDir, encoding: 'utf8' });
      execSync(`npm install "${tarballPath}"`, { cwd: appDir, encoding: 'utf8' });
    } else {
      installTarball(appDir, tarballPath); // the same unpacked tree, without starting npm
    }

    const installedBin = path.join(appDir, 'node_modules', '@djordje-stojanovic', 'sigmaskills', 'bin', 'sigmaskills.js');
    assert.ok(fs.existsSync(installedBin), `installed bin script missing at ${installedBin}`);

    const versionOut = execFileSync('node', [installedBin, '--version'], {
      cwd: appDir,
      encoding: 'utf8',
    }).trim();
    assert.equal(versionOut, PACKAGE_VERSION);

    const helpOut = execFileSync('node', [installedBin, '--help'], {
      cwd: appDir,
      encoding: 'utf8',
    });
    assert.match(helpOut, /Usage:\s+sigmaskills/i);
    assert.match(helpOut, /sigmareview/);
    assert.match(helpOut, /sigmaimprove/);
    assert.match(helpOut, /sigmataste/);
    assert.match(helpOut, /sigmawrite/);
    assert.match(helpOut, /sigmamusk/);
    assert.doesNotMatch(helpOut, /release/);
    assert.doesNotMatch(helpOut, /--write-identities|--expected-(?:commit|version|digest)/);

    const jsonOut = execFileSync('node', [installedBin, 'list', '--json'], {
      cwd: appDir,
      encoding: 'utf8',
    });
    const parsed = JSON.parse(jsonOut);
    assert.equal(parsed.name, 'sigmaskills');
    assert.equal(parsed.version, PACKAGE_VERSION);
    assert.equal(parsed.skills.length, MANIFEST.skills.length);
    for (const skill of parsed.skills) {
      assert.match(skill.revision, /^[a-f0-9]{64}$/);
    }

    // Spawn the interactive Project Installation in static, no-color, narrow mode
    const interactiveProject = path.join(tmpDir, 'interactive-proj');
    fs.mkdirSync(interactiveProject, { recursive: true });
    const interactiveOut = execFileSync(
      'node',
      [installedBin, '--static', '--no-color', '--narrow', '--project', interactiveProject],
      { cwd: appDir, encoding: 'utf8', input: '1\n\n\ny\n' },
    );
    assert.match(interactiveOut, /Project Installation \(default\)/);
    assert.match(interactiveOut, /Resolved destinations:/);
    assert.doesNotMatch(interactiveOut, /\x1b\[/);
    assert.ok(fs.existsSync(path.join(interactiveProject, '.agents', 'skills', MANIFEST.skills[0].id, 'SKILL.md')));
    assertOnlyUniversalProjectWrites(interactiveProject);

    const isolatedProject = path.join(tmpDir, 'isolated-proj');
    fs.mkdirSync(isolatedProject, { recursive: true });

    const dryRunJsonOut = execFileSync(
      'node',
      [installedBin, 'install', 'sigmawrite', '--dry-run', '--json', '--project', isolatedProject],
      { cwd: appDir, encoding: 'utf8' },
    );
    const dryRunParsed = JSON.parse(dryRunJsonOut);
    assert.equal(dryRunParsed.skill, 'sigmawrite');
    assert.equal(dryRunParsed.dryRun, true);
    assert.ok(!fs.existsSync(path.join(isolatedProject, '.agents')));

    const installOut = execFileSync(
      'node',
      [installedBin, 'install', 'sigmawrite', '--project', isolatedProject],
      { cwd: appDir, encoding: 'utf8' },
    );
    assert.match(installOut, /Installed SigmaWrite \(sigmawrite\)/);
    assert.ok(fs.existsSync(path.join(isolatedProject, '.agents', 'skills', 'sigmawrite', 'SKILL.md')));
    assert.ok(fs.existsSync(path.join(isolatedProject, 'skills-lock.json')));
    assert.ok(fs.existsSync(path.join(isolatedProject, '.agents', '.sigmaskills', 'state.json')));
    assertOnlyUniversalProjectWrites(isolatedProject);

    const lockRaw = fs.readFileSync(path.join(isolatedProject, 'skills-lock.json'), 'utf8');
    assert.ok(!lockRaw.includes('installedAt'));
    assert.ok(!lockRaw.includes('destination'));
    const lockParsed = JSON.parse(lockRaw);
    assert.equal(lockParsed.release, PACKAGE_VERSION);
    assert.match(lockParsed.skills.sigmawrite.revision, /^[a-f0-9]{64}$/);

    const stateRaw = fs.readFileSync(path.join(isolatedProject, '.agents', '.sigmaskills', 'state.json'), 'utf8');
    const stateParsed = JSON.parse(stateRaw);
    assert.equal(stateParsed.scope, 'project');
    assert.equal(stateParsed.skills.sigmawrite.method, 'copy');
    assert.ok(stateParsed.skills.sigmawrite.ownedPaths.length > 0);
    assert.ok(stateParsed.skills.sigmawrite.baseHashes['SKILL.md']);

    // Spawn real install on isolated project with isolated custom state directory
    const customStateDir = path.join(tmpDir, 'custom-state-dir');
    const customStateProject = path.join(tmpDir, 'custom-state-proj');
    fs.mkdirSync(customStateProject, { recursive: true });

    execFileSync(
      'node',
      [installedBin, 'install', 'sigmataste', '--project', customStateProject, '--state-dir', customStateDir],
      { cwd: appDir, encoding: 'utf8' },
    );
    assert.ok(fs.existsSync(path.join(customStateProject, '.agents', 'skills', 'sigmataste', 'SKILL.md')));
    assert.ok(fs.existsSync(path.join(customStateProject, 'skills-lock.json')));
    assert.ok(fs.existsSync(path.join(customStateDir, 'state.json')));

    // The every-skill lifecycle below (install twice, customize, update, fail closed) spawns the packed CLI six more times:
    // Only SIGMA_SLOW_TESTS=1 runs it; no workflow sets that, so run it by hand.
    if (!process.env.SIGMA_SLOW_TESTS) return;

    const skillProject = path.join(tmpDir, 'all-skills');
    fs.mkdirSync(skillProject, { recursive: true });
    // One CLI run per step for all skills at once: one run per skill took minutes on a loaded PC.
    const allIds = MANIFEST.skills.map(({ id }) => id);
    const rawFor = (skillId) => `\r\n\tUser content for ${skillId}: café ✓  \r\n\n`;
    execFileSync('node', [installedBin, 'install', ...allIds, '--project', skillProject], { cwd: appDir, encoding: 'utf8' });
    execFileSync('node', [installedBin, 'install', ...allIds, '--project', skillProject], { cwd: appDir });
    for (const { id: skillId } of MANIFEST.skills) {
      const source = path.join(ROOT, skillId);
      const packed = path.join(path.dirname(path.dirname(installedBin)), skillId);
      const sourceFiles = listFiles(source);
      assert.deepEqual(listFiles(packed), sourceFiles, `${skillId}: packed tree differs`);
      for (const file of sourceFiles) {
        assert.deepEqual(fs.readFileSync(path.join(packed, file)), fs.readFileSync(path.join(source, file)), `${skillId}/${file}: packed bytes differ`);
      }
      const destination = path.join(skillProject, '.agents', 'skills', skillId);
      assert.deepEqual(listFiles(destination), sourceFiles, `${skillId}: installed tree differs`);
      for (const file of sourceFiles) {
        assert.deepEqual(fs.readFileSync(path.join(destination, file)), fs.readFileSync(path.join(packed, file)), `${skillId}/${file}: installed bytes differ`);
      }
      const skillMd = path.join(destination, 'SKILL.md');
      fs.writeFileSync(skillMd, injectRawCustomContent(fs.readFileSync(skillMd, 'utf8'), rawFor(skillId), skillId));
    }
    assert.throws(() => execFileSync('node', [installedBin, 'install', ...allIds, '--project', skillProject], { cwd: appDir, stdio: 'pipe' }), /Command failed/);
    for (const skillId of allIds) {
      const skillMd = path.join(skillProject, '.agents', 'skills', skillId, 'SKILL.md');
      assert.equal(extractRawCustomContent(fs.readFileSync(skillMd, 'utf8'), skillId), rawFor(skillId));
    }
    assertOnlyUniversalProjectWrites(skillProject);
    const status = JSON.parse(execFileSync('node', [installedBin, 'status', '--json', '--project', skillProject], { cwd: appDir, encoding: 'utf8' }));
    assert.equal(status.skills.length, MANIFEST.skills.length);
    // Simulate a successor package in the isolated installed artifact.
    for (const { id } of MANIFEST.skills) {
      fs.appendFileSync(path.join(path.dirname(path.dirname(installedBin)), id, 'SKILL.md'), '\nUpdated packaged guidance.\n');
    }
    execFileSync('node', [installedBin, 'update', '--yes', '--project', skillProject], { cwd: appDir });
    for (const { id } of MANIFEST.skills) {
      const markdown = fs.readFileSync(path.join(skillProject, '.agents', 'skills', id, 'SKILL.md'), 'utf8');
      assert.equal(extractRawCustomContent(markdown, id), `\r\n\tUser content for ${id}: café ✓  \r\n\n`);
      assert.match(markdown, /Updated packaged guidance\./);
    }

    // Spawn install on unowned existing folder to verify fail-closed behavior
    const unownedProject = path.join(tmpDir, 'unowned-proj');
    const unownedSkillDir = path.join(unownedProject, '.agents', 'skills', 'sigmawrite');
    fs.mkdirSync(unownedSkillDir, { recursive: true });
    fs.writeFileSync(path.join(unownedSkillDir, 'SKILL.md'), 'foreign content', 'utf8');

    assert.throws(
      () => {
        execFileSync('node', [installedBin, 'install', 'sigmawrite', '--project', unownedProject], {
          cwd: appDir,
          encoding: 'utf8',
          stdio: 'pipe',
        });
      },
      (err) => {
        const out = (err.stdout || '') + (err.stderr || '');
        return out.includes('already exists and is not owned by SigmaSkills');
      },
      'install should fail closed on unowned directory',
    );
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('tarball: packaging fails when manifest or skill resources are malformed (prepack gate)', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sigma-pack-fail-'));
  try {
    fs.cpSync(ROOT, tmpDir, {
      recursive: true,
      filter: (src) => !src.includes('node_modules') && !src.includes('.git'),
    });

    const skillPath = path.join(tmpDir, 'sigmawrite', 'SKILL.md');
    const validContent = fs.readFileSync(skillPath, 'utf8');
    fs.writeFileSync(skillPath, validContent.replace('<sigmaskills-custom>', '<broken-custom>'), 'utf8');

    assert.throws(
      () => {
        execSync('npm pack', {
          cwd: tmpDir,
          encoding: 'utf8',
          stdio: 'pipe',
        });
      },
      (err) => {
        const output = (err.stdout || '') + (err.stderr || '');
        return output.includes('Prepack validation failed');
      },
      'npm pack should fail when customization marker is malformed',
    );
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

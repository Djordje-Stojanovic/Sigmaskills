import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { ROOT, SOURCE, TARGETS, copyPath } from '../scripts/sync-harnesses.js';

const source = fs.readFileSync(path.join(ROOT, SOURCE), 'utf8');
const skillMarkdown = (skill) =>
  fs.readdirSync(path.join(ROOT, skill), { recursive: true })
    .filter((f) => f.endsWith('.md'))
    .map((f) => [path.join(skill, f).replaceAll('\\', '/'), fs.readFileSync(path.join(ROOT, skill, f), 'utf8')]);
const skills = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.json'), 'utf8')).skills.map((s) => s.id);

test('every skill that starts agents ships a byte-exact copy of registry/harnesses.md (run npm run harnesses:sync)', () => {
  for (const skill of TARGETS) {
    assert.equal(fs.readFileSync(path.join(ROOT, copyPath(skill)), 'utf8'), source, `${copyPath(skill)} drifted`);
  }
});

test('no skill keeps a harnesses.md the sync script does not own', () => {
  for (const skill of skills.filter((s) => !TARGETS.includes(s))) {
    assert.ok(!skillMarkdown(skill).some(([f]) => f.endsWith('/harnesses.md')), `${skill} has its own harnesses.md`);
  }
});

test('every target skill links its harnesses.md', () => {
  for (const skill of TARGETS) {
    const linked = skillMarkdown(skill).some(([f, text]) => !f.endsWith('/harnesses.md') && text.includes('harnesses.md)'));
    assert.ok(linked, `${skill} never links harnesses.md`);
  }
});

test('the source holds the T3 Code bridge and the Antigravity quota rule', () => {
  for (const fact of [
    'acp-mcp-call delegate_task',
    '$env:T3_ACP_MCP_CALL delegate_task -',
    'T3_ACP_MCP_NODE',
    'orchestrator_capabilities',
    'watch_pull_request',
    '**1x quota**',
    '**4x quota**',
    '`agy --agent <name>`',
    '`.agents/agents/*`',
    'invoke_subagent',
    'spawn_agent',
    '`Agent`',
    'pause`, `resume` and `clear` do not exist',
  ]) {
    assert.ok(source.includes(fact), `registry/harnesses.md lost: ${fact}`);
  }
  for (const host of ['Claude Code', 'Codex', 'Antigravity', 'T3 Code', 'Cursor', 'OpenCode', 'pi', 'Gemini CLI']) {
    assert.match(source, new RegExp(`^\\| ${host}[ ,|]`, 'm'), `no row for ${host}`);
  }
});

test('harness facts live only in harnesses.md: no other skill file repeats the quota rule or the bridge', () => {
  for (const skill of skills) {
    for (const [file, text] of skillMarkdown(skill)) {
      if (file.endsWith('/harnesses.md')) continue;
      assert.doesNotMatch(text, /\b[14]x quota\b(?! rule)|acp-mcp-call|T3_ACP_MCP/, `${file} repeats a harnesses.md fact: link it instead`);
    }
  }
});

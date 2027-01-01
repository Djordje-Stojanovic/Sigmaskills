#!/usr/bin/env node
/**
 * Maintainer script: rebuild registry/packs.json from local clones of the pack sources.
 *
 *   node scripts/packs-snapshot.js <clones-dir>
 *
 * <clones-dir> holds one shallow clone per repo, named by the repo name
 * (skills, threejs-skills, hyperframes, hyperframes-student-kit, MiniMax-H3, tstack, superpowers, impeccable,
 * security-audit-skill, anatomy, diagram-design, taste-skill, ponytail, logo-design-skill, lieflat-charts,
 * pixel2motion, line-art-animation, inference-optimisation-skill, swipe-feed).
 * A pack with a `ref` must be cloned at that commit or tag.
 * The snapshot lets the installer show every group at once, without cloning.
 * Packs this script does not list are kept as they are. So is a pack whose clone is not in <clones-dir>:
 * to refresh one pack, clone only that one.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseSkillFrontmatter } from '../src/catalog.js';
import { findSkillDirs } from '../src/pack-source.js';
import { ascii, shortDescription } from './pack-text.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const HYPERFRAMES_COMMIT = '9dd7dfd7f4d0064192bbf8950b463722376b0615';

// Theo Browne's tstack (MIT) is pinned to one commit. To move it, clone that commit, change this line, and re-run.
const TSTACK_COMMIT = 'b4260d887cf22bd26617cdf86847138577d46414';

const PACKS = [
  {
    id: 'sigma',
    title: 'Sigma',
    blurb: 'Review, improve, ship, research and write. The first-party Sigma skills.',
    category: 'Engineering',
    aliases: ['sigmaskills'],
    bundled: true,
  },
  {
    id: 'mattpocock',
    title: 'Matt Pocock',
    blurb: 'Skills for real engineers: grill, spec, TDD, triage, deep modules.',
    category: 'Engineering',
    aliases: ['matt', 'pocock'],
    sources: [{ repo: 'mattpocock/skills', clone: 'matt', path: 'skills', ref: '558baad362af1352fb24c7998d758ba15ed8d581' }],
  },
  {
    id: 'threejs',
    title: 'Three.js',
    blurb: 'Geometry, materials, lighting, shaders, loaders, post-processing, R3F.',
    category: 'Media',
    aliases: ['three'],
    sources: [{ repo: 'CloudAI-X/threejs-skills', clone: 'threejs-skills', path: 'skills', ref: '9dd1234d3a3bbc23be6d0d46bce63c2962b940c6' }],
  },
  {
    id: 'hyperframes',
    title: 'HyperFrames',
    blurb: 'HTML to video: the HyperFrames skill, CLI, registry, media and slideshows, plus the student kit.',
    category: 'Media',
    aliases: ['hf'],
    sources: [
      { repo: 'heygen-com/hyperframes', clone: 'hyperframes', path: 'skills', ref: HYPERFRAMES_COMMIT },
      {
        repo: 'nateherkai/hyperframes-student-kit',
        clone: 'hyperframes-student-kit',
        path: '.agents/skills',
        ref: '10511e5af86fc47756ea89803b397422e2d89284',
        only: ['cut-mistakes', 'cut-silences', 'edit-video', 'gsap', 'hyperframes-video-beats', 'make-a-video',
          'motion-showreel', 'short-form-edit', 'style-library', 'video-storytelling', 'website-to-hyperframes'],
      },
    ],
  },
  {
    id: 'minimax-h3',
    title: 'MiniMax H3',
    blurb: 'Prompt writing and eight video recipes for the MiniMax H3 model.',
    category: 'Media',
    aliases: ['minimax', 'h3'],
    sources: [{ repo: 'MiniMax-AI/MiniMax-H3', clone: 'MiniMax-H3', path: 'skills', ref: '199b7d0e1fd95e7b3eafa8c15eca692534142427' }],
  },
  {
    id: 'tstack',
    title: 'tstack',
    blurb: "Theo Browne's agent skills for shipping PRs: full-send, council, babysit-pr, file-pr and more.",
    category: 'Engineering',
    aliases: ['theo'],
    sources: [{ repo: 't3dotgg/tstack', clone: 'tstack', path: 'skills', ref: TSTACK_COMMIT, skip: ['leaving-pr-comments'] }],
  },
  // The fastest-growing skill repos of October 2026 (#273). Each is pinned to one commit, ponytail to its release tag.
  {
    id: 'superpowers',
    title: 'Superpowers',
    blurb: "Jesse Vincent's workflow skills: brainstorm, write a plan, execute it, TDD, debug, review, finish the branch.",
    category: 'Engineering',
    aliases: ['obra'],
    sources: [{ repo: 'obra/superpowers', clone: 'superpowers', path: 'skills', ref: '522986dabe61efd8bee711a6ffe30df679cf6195' }],
  },
  {
    id: 'impeccable',
    title: 'Impeccable',
    blurb: "Paul Bakaus's design vocabulary for agents: one skill with commands to audit, polish, critique and restyle a frontend.",
    category: 'Design',
    aliases: ['pbakaus'],
    sources: [{ repo: 'pbakaus/impeccable', clone: 'impeccable', path: 'plugin/skills', ref: '98b3a9d307d5e2477bac5fba66b557c8728bf3ad' }],
  },
  {
    id: 'security-audit',
    title: 'Security Audit',
    blurb: "Cloudflare's security audit skill: find vulnerabilities and verify each finding before it is reported.",
    category: 'Engineering',
    aliases: ['cloudflare', 'audit'],
    sources: [{ repo: 'cloudflare/security-audit-skill', clone: 'security-audit-skill', path: 'skills', ref: 'ff8913ca900023b4b50b7d0db54fb9c321d7d29f' }],
  },
  {
    id: 'anatomy',
    title: 'Anatomy',
    blurb: 'Detailed, interactive isometric illustrations of real machines and how they work.',
    category: 'Design',
    aliases: ['isometric'],
    // The skill is the repo root itself: its SKILL.md sits at the top, so the source names the skill id.
    sources: [{ repo: 'wheresryan22/anatomy', clone: 'anatomy', path: '', rootSkill: 'anatomy', ref: '1482e8469b0a9e0d8cc18ea2740a01423d29ae80' }],
  },
  {
    id: 'diagram-design',
    title: 'Diagram Design',
    blurb: "Cathryn Lavery's editorial diagrams: architecture, flow, sequence and more as clean HTML and SVG.",
    category: 'Design',
    aliases: ['diagram', 'diagrams'],
    sources: [{ repo: 'cathrynlavery/diagram-design', clone: 'diagram-design', path: 'skills', ref: '023cd7ad047b234c92ce11c769406301f55d9db1' }],
  },
  {
    id: 'taste-skill',
    title: 'Taste',
    blurb: 'Art direction for coding agents: reference images, a visual brief and a browser check, so a page does not look generated.',
    category: 'Design',
    aliases: ['taste', 'leonxlnx'],
    sources: [{ repo: 'Leonxlnx/taste-skill', clone: 'taste-skill', path: 'skills', ref: '033b4aa63209158a6a8dd90c8a20bc2e782efbca' }],
  },
  {
    id: 'ponytail',
    title: 'Ponytail',
    blurb: 'The lazy senior developer: the smallest change that fully works, plus audit, review, debt and gain reports.',
    category: 'Engineering',
    aliases: ['lazy'],
    sources: [{ repo: 'DietrichGebert/ponytail', clone: 'ponytail', path: 'skills', ref: 'c01848810e995f356b91dfcf5d1d24fa8c5dda67' }],
  },
  // The owner's November 2026 list (#338). Each is pinned to one commit.
  {
    id: 'anthropic-engineering',
    title: 'Anthropic Engineering',
    blurb: "Anthropic's engineering plugin as skills: architecture, code review, debugging, incidents, standups, system design, tech debt, testing.",
    category: 'Engineering',
    aliases: ['anthropic-eng'],
    sources: [{ repo: 'anthropics/knowledge-work-plugins', clone: 'knowledge-work-plugins', path: 'engineering/skills', ref: 'cda82fc853026cda5cfac488ea6d931cf5c89859' }],
  },
  {
    id: 'agent-skills',
    title: 'Agent Skills',
    blurb: "Addy Osmani's engineering workflow: spec, plan, build in small steps, test, review, harden and ship.",
    category: 'Engineering',
    aliases: ['addy', 'addyosmani'],
    sources: [{ repo: 'addyosmani/agent-skills', clone: 'agent-skills', path: 'skills', ref: '702dac3bb2282d8c88c003acb15070e21331cd08' }],
  },
  {
    id: 'caveman',
    title: 'Caveman',
    blurb: 'Terse answers that keep every fact, plus lean build, patch, refactor and verify skills.',
    category: 'Engineering',
    aliases: ['cave'],
    // Only the skills that work as plain files. Left out: cavecrew (needs its plugin's sub-agents), caveman-stats
    // (needs its hook), caveman-learn (needs its CLI) and the five Caveman Cloud skills (setup, manage, optimize, discover, evidence-review).
    sources: [{
      repo: 'JuliusBrussee/caveman',
      clone: 'caveman',
      path: 'skills',
      ref: '95227c7c981aa64e97c2398cb3d704e2612fe4b7',
      only: ['caveman', 'caveman-commit', 'caveman-compress', 'caveman-explore', 'caveman-help', 'caveman-review', 'investigate-first',
        'lean-build', 'megacave', 'migration', 'safe-refactor', 'surgical-patch', 'ultracave', 'verify-and-stop'],
    }],
  },
  {
    id: 'claude-red',
    title: 'Claude Red',
    blurb: 'Offensive security for authorized tests: web, API, cloud, Active Directory, wireless, exploit development and reports.',
    category: 'Engineering',
    aliases: ['red', 'snailsploit'],
    sources: [{ repo: 'SnailSploit/Claude-Red', clone: 'Claude-Red', path: 'Skills', ref: '6196ba7464662de34e8744d359f175d1a7bca530' }],
  },
  {
    id: 'dev-browser',
    title: 'Dev Browser',
    blurb: 'The agent drives a real Chrome through short scripts, with named pages that persist between runs.',
    category: 'Engineering',
    aliases: ['sawyerhood'],
    sources: [{ repo: 'SawyerHood/dev-browser', clone: 'dev-browser', path: 'skills', ref: '520ba5cb4fa2856a501376cd8a62fe54a6576549' }],
  },
  {
    id: 'emil-kowalski',
    title: 'Emil Kowalski',
    blurb: 'Design engineering from the maker of Sonner: animation, gestures, Apple-style design, taste and UI reviews.',
    category: 'Design',
    aliases: ['emil'],
    sources: [{ repo: 'emilkowalski/skills', clone: 'emil-skills', path: 'skills', ref: '3ee2f065beba5b627beba0217d79d17b9c2a8423', skip: ['animation-performance'] }],
  },
  {
    id: 'marketingskills',
    title: 'Marketing Skills',
    blurb: "Corey Haines's marketing skills: copy, SEO, CRO, ads, email, pricing, launches, analytics and more.",
    category: 'Marketing',
    aliases: ['corey', 'coreyhaines'],
    sources: [{ repo: 'coreyhaines31/marketingskills', clone: 'marketingskills', path: 'skills', ref: '47035bbd89c1b472dc54c011189d234d68e9c234' }],
  },
  {
    id: 'linkedin',
    title: 'LinkedIn',
    blurb: 'LinkedIn posts, comments, replies, hooks, profiles and analytics, each drafted for your approval.',
    category: 'Marketing',
    aliases: ['linkedin-skills'],
    sources: [{ repo: 'sergebulaev/linkedin-skills', clone: 'linkedin-skills', path: 'skills', ref: '690673a8f3a35af334ce5b816dce40d533bad9fe' }],
  },
  {
    id: 'baoyu',
    title: 'Baoyu',
    blurb: "Baoyu's content skills: cover images, infographics, comics, slides, diagrams, translation and posting to X, WeChat and Weibo.",
    category: 'Media',
    aliases: ['baoyu-skills', 'jimliu'],
    // JimLiu/baoyu-skills is written in Chinese; this fork's `english` branch is the same skills in plain English.
    sources: [{ repo: 'Djordje-Stojanovic/baoyu-skills', clone: 'baoyu-skills', path: 'skills', ref: '5847f0ac444300bc9457122301ff6685a9011e09' }],
  },
  {
    id: 'i-have-adhd',
    title: 'I Have ADHD',
    blurb: 'Answers shaped for a reader with ADHD: next action first, numbered steps, no tangents, visible wins.',
    category: 'Productivity',
    aliases: ['adhd'],
    sources: [{ repo: 'ayghri/i-have-adhd', clone: 'i-have-adhd', path: 'skills', ref: '658a9d0ff51e087300d864d8fa3569426337f997' }],
  },
  // The owner's 24 Nov list (#408): one pack per category, several one-skill repos in it, each pinned to one commit.
  {
    id: 'design-kit',
    title: 'Design Kit',
    blurb: 'Logos from brief to production files, and editorial charts, decks and reports from your data.',
    category: 'Design',
    aliases: ['logo', 'charts'],
    sources: [
      { repo: 'kaankiziltug/logo-design-skill', clone: 'logo-design-skill', path: 'skills', ref: '9e92d677c1c4b971c13f492d62d81a3de7d27442' },
      // The skill is the repo root itself, as in anatomy.
      { repo: 'larashero3-dotcom/lieflat-charts', clone: 'lieflat-charts', path: '', rootSkill: 'lieflat-charts', ref: '4b4e75bde11cbef44263de769f3705db54bbb277' },
    ],
  },
  {
    id: 'motion-kit',
    title: 'Motion Kit',
    blurb: 'A raster logo turned into a clean SVG and a logo animation; animated line-art scenes in SVG, exported to video.',
    category: 'Media',
    aliases: ['animation', 'motion'],
    sources: [
      { repo: 'nolangz/pixel2motion', clone: 'pixel2motion', path: '', rootSkill: 'pixel2motion', ref: 'ac0077c429d44b415ad16fe8ab463f892d00d413' },
      { repo: 'JDhruv14/line-art-animation', clone: 'line-art-animation', path: '', rootSkill: 'line-art-animation', ref: 'f9be468823ce9efa763be038dca1a90077d2404e' },
    ],
  },
  // Engineering single-skill collection (#411): one-skill engineering repos, each pinned to one commit.
  {
    id: 'engineering-kit',
    title: 'Engineering Kit',
    blurb: 'Single-skill engineering tools: local LLM inference hill-climbing under a memory cap.',
    category: 'Engineering',
    aliases: ['inference'],
    sources: [
      { repo: 'sybil-solutions/inference-optimisation-skill', clone: 'inference-optimisation-skill', path: 'skills', ref: 'fda968e7fc1996aa23c67139c755fe541c9d4be0' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    blurb: "Adam Holter's frontend skill: pulls your own past design feedback before building UI, then checks four widths.",
    category: 'Design',
    aliases: ['adamholter', 'frontend-skill'],
    sources: [{ repo: 'adamholter/frontend-skill', clone: 'frontend-skill', path: '', rootSkill: 'frontend', ref: '196f27ee8a2388a8bb36bd0087747d9d7c596846' }],
  },
  {
    id: 'nano-coding',
    title: 'Nano Coding',
    blurb: "NVIDIA's standalone lean-coding skill: flat layouts, minimal code, zero single-caller ceremony.",
    category: 'Engineering',
    aliases: ['nano', 'nanolize'],
    sources: [{ repo: 'NVlabs/nanolize', clone: 'nanolize', path: 'nano-skill', rootSkill: 'nano-coding', ref: '7ea403ba87a50bd7fc05b8196891621efb41ee37', licenses: ['LICENSE'] }],
  },
  {
    id: 'blender-arjun',
    title: 'Blender by arjun988',
    blurb: '16 selected Blender skills for animation, lighting, materials and art direction.',
    category: 'Media',
    aliases: ['arjun988'],
    sources: [{
      repo: 'arjun988/blender-skills', clone: 'arjun988', path: '.claude/skills',
      ref: '7867ac6d76b274f6b7fce65d53d996e4aed3ef2c', licenses: ['LICENSE'],
      only: ['animation', 'camera-cinematography', 'character-artist', 'cloth-sim', 'compositing',
        'dark-gritty-mood', 'hair-groom', 'historical-worlds', 'lighting', 'materials', 'physics-sim',
        'pixel-art-style', 'qa-review', 'realistic-style', 'rigging', 'vfx-fx'],
    }],
  },
  {
    id: 'blender-el4cteo',
    title: 'Blender by el4cteo',
    blurb: 'Blender workflows for modeling, rigging, rendering, optimization and export.',
    category: 'Media',
    aliases: ['el4cteo'],
    sources: [{
      repo: 'el4cteo/blender-skills', clone: 'el4cteo', path: 'skills',
      ref: 'd26a1324ab74b5e1b952b1f7d5e776231d3aae8e', licenses: ['LICENSE'],
    }],
  },
  {
    id: 'swipe-feed',
    title: 'Swipe Feed',
    blurb: "Adam Holter's X skills: principles for drafting posts and querying X post analytics.",
    category: 'Marketing',
    aliases: ['what-works-on-x', 'adamholter-x'],
    sources: [{
      repo: 'adamholter/swipe-feed', clone: 'swipe-feed', path: 'skills',
      ref: '03c141d70b73b81171e7cb4dc26809c6f8ac469d',
    }],
  },
  {
    id: 'local',
    title: 'Local',
    blurb: 'A folder of your own skills on this machine.',
    category: 'Productivity',
    aliases: ['own'],
    sources: [{ type: 'dir', env: 'SIGMA_LOCAL_SKILLS_DIR' }],
  },
];

function readDescription(dir) {
  const md = fs.readFileSync(path.join(dir, 'SKILL.md'), 'utf8');
  // parseSkillFrontmatter reads `description: >-` as the bare marker, so a folded or literal block is read here first.
  const block = md.match(/^description:\s*[>|][-+]?\s*\r?\n((?:[ \t]+.*\r?\n?)+)/m);
  if (block) return block[1];
  try {
    return parseSkillFrontmatter(md).description;
  } catch {
    return '';
  }
}

const clones = process.argv[2];
if (!clones) {
  console.error('usage: node scripts/packs-snapshot.js <clones-dir>');
  process.exit(1);
}

const out = { schemaVersion: 1, generatedBy: 'scripts/packs-snapshot.js', packs: [] };
for (const pack of PACKS) {
  const entry = { id: pack.id, title: pack.title, blurb: pack.blurb, category: pack.category, aliases: pack.aliases };
  if (pack.bundled) {
    entry.bundled = true;
  } else {
    entry.sources = [];
    for (const source of pack.sources) {
      if (source.type === 'dir') {
        entry.sources.push({ type: 'dir', env: source.env, prefix: source.prefix });
        continue;
      }
      const root = path.join(clones, source.clone);
      if (!fs.existsSync(root)) {
        entry.missing = source.clone;
        break;
      }
      const found = source.rootSkill ? new Map([[source.rootSkill, path.join(root, source.path || '')]]) : findSkillDirs(path.join(root, source.path));
      const skills = [...found.entries()]
        .filter(([id]) => (!source.only || source.only.includes(id)) && !source.skip?.includes(id)) // skip: unused, owner 2026-12-13
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([id, dir]) => ({ id, description: shortDescription(readDescription(dir)) }));
      entry.sources.push({
        type: 'git', repo: source.repo, path: source.path, ...(source.rootSkill ? { rootSkill: source.rootSkill } : {}), ...(source.ref ? { ref: source.ref } : {}), ...(source.licenses ? { licenses: source.licenses } : {}), skills,
        ...(source.only ? { only: source.only } : {}), ...(source.skip ? { skip: source.skip } : {}),
      });
    }
  }
  if (entry.missing) {
    console.error(`${pack.id}: no clone named ${entry.missing}; the pack is kept as it is`);
    continue;
  }
  out.packs.push(entry);
}
// Four packs are curated by hand and pinned by commit or tag: Anthropic, Design.md, last30days and
// Financial Services (their skill lists come from scripts/pack-list.js). Keep them as they are, in place.
const file = path.join(ROOT, 'registry', 'packs.json');
const before = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')).packs : [];
const fresh = new Map(out.packs.map((pack) => [pack.id, pack]));
const merged = before.map((pack) => fresh.get(pack.id) || pack);
for (const pack of out.packs) if (!merged.some((entry) => entry.id === pack.id)) merged.splice(Math.max(merged.length - 1, 0), 0, pack);
out.packs = merged;
// First owner keeps a name (a Sigma skill first, then registry order): a later pack drops it, and the run says so.
const owners = new Map(fs.readdirSync(ROOT).filter((dir) => fs.existsSync(path.join(ROOT, dir, 'SKILL.md'))).map((id) => [id, 'sigma']));
for (const pack of out.packs) {
  for (const source of pack.sources || []) {
    if (!source.skills) continue;
    source.skills = source.skills.filter((skill) => {
      if (!owners.has(skill.id)) return owners.set(skill.id, pack.id);
      console.error(`${pack.id}: ${skill.id} dropped, ${owners.get(skill.id)} has it`);
      return false;
    });
  }
}
fs.writeFileSync(file, `${ascii(JSON.stringify(out, null, 2))}\n`);
console.log(out.packs.map((pack) => `${pack.id}: ${(pack.sources || []).reduce((n, s) => n + (s.skills?.length || 0), 0)}`).join('\n'));

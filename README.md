# SigmaSkills

[![npm](https://img.shields.io/npm/v/@djordje-stojanovic/sigmaskills)](https://www.npmjs.com/package/@djordje-stojanovic/sigmaskills) [![Release](https://img.shields.io/github/v/release/Djordje-Stojanovic/Sigmaskills)](https://github.com/Djordje-Stojanovic/Sigmaskills/releases/latest) [![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

Skills for coding agents. A skill is a folder with one `SKILL.md` that tells an agent how to do one job well: review a repo, ship a ticket, value a stock, read a video. Install once, then call a skill by name in Claude Code, Codex, DeepSeek Harness (`dsh`), Antigravity, Pi, T3 Code, Cursor, OpenCode or any host that reads [Agent Skills](https://agentskills.io/).

## Install

```bash
npx @djordje-stojanovic/sigmaskills
```

The wizard has three steps: What, Where, Review. It writes nothing until you confirm. Its first screen shows the scope (Project or Global) and what is installed there; `s` switches the scope, `u` updates every installed skill, `x` removes skills.

![Step 1: pick packs, or open one and pick single skills](https://raw.githubusercontent.com/Djordje-Stojanovic/Sigmaskills/main/docs/images/installer-what.svg)

![Step 2: pick where the skills go](https://raw.githubusercontent.com/Djordje-Stojanovic/Sigmaskills/main/docs/images/installer-where.svg)

![The summary after an install](https://raw.githubusercontent.com/Djordje-Stojanovic/Sigmaskills/main/docs/images/installer-done.svg)

Every choice also has a flag, for scripts and CI:

```bash
npx @djordje-stojanovic/sigmaskills install --global --yes              # the core: Sigma, Matt Pocock, tstack, pstack and core kits
npx @djordje-stojanovic/sigmaskills install --pack threejs --project .  # one pack into one repo
npx @djordje-stojanovic/sigmaskills install sigmawrite --project .      # one skill
npx @djordje-stojanovic/sigmaskills https://github.com/cursor/plugins/blob/main/pstack/skills/reframe/SKILL.md  # one skill from GitHub (project scope by default)
npx @djordje-stojanovic/sigmaskills@latest update --global --yes        # move to the newest release
```

`update` never replaces a skill you edited without asking, and `update --check` lists what is out of date. Your own instructions for a skill go in `~/.agents/.sigmaskills/custom/<skill>.md`; edit them there, and every install and update writes them into each copy of that skill. A merge to `main` never publishes; updates come from npm releases. Every command and flag: the [installer guide](https://github.com/Djordje-Stojanovic/Sigmaskills/blob/main/docs/installer.md).

**No Node?** These lines copy every Sigma skill into `~/.claude/skills` for Claude Code. Run them again to update.

```bash
d=$(mktemp -d) && curl -fsSL https://github.com/Djordje-Stojanovic/Sigmaskills/archive/refs/heads/main.tar.gz | tar -xz -C "$d" --strip-components=1 && mkdir -p ~/.claude/skills && for s in "$d"/sigma*; do [ -f "$s/SKILL.md" ] && cp -R "$s" ~/.claude/skills/; done; rm -rf "$d"
```

```powershell
$t = "$env:TEMP\sigmaskills-src"; Remove-Item $t -Recurse -Force -ErrorAction SilentlyContinue; New-Item -ItemType Directory $t | Out-Null; curl.exe -fsSL -o "$t.tgz" https://github.com/Djordje-Stojanovic/Sigmaskills/archive/refs/heads/main.tar.gz; if ($LASTEXITCODE -eq 0) { tar -xzf "$t.tgz" -C $t --strip-components=1 }; if ($LASTEXITCODE -eq 0) { New-Item -ItemType Directory "$HOME\.claude\skills" -Force | Out-Null; Get-ChildItem $t -Directory -Filter sigma* | Where-Object { Test-Path "$($_.FullName)\SKILL.md" } | Copy-Item -Destination "$HOME\.claude\skills" -Recurse -Force }; Remove-Item $t, "$t.tgz" -Recurse -Force
```

The first line needs a POSIX shell (macOS, Linux, Git Bash); the second is for Windows PowerShell. Skills you turn on in claude.ai also load in Claude Code 2.1.273 or later when you sign in with that account, but not with an API key or on Amazon Bedrock ([how](https://code.claude.com/docs/en/skills#how-synced-skills-behave)).

Other routes: `$skill-installer install <id> from https://github.com/Djordje-Stojanovic/Sigmaskills` in Codex, or a manual copy of `<id>/` into `~/.agents/skills/` ([details](https://github.com/Djordje-Stojanovic/Sigmaskills/blob/main/docs/installer.md#other-install-methods)).

No way to install skills (ChatGPT, Claude.ai or Gemini on the web)? Each skill is one copy-paste file in [`dump/`](https://github.com/Djordje-Stojanovic/Sigmaskills/tree/main/dump): paste it as the system prompt.

## The skills

Each skill has one job. Say its name to start it.

| Skill | What it does | Needs |
|-------|--------------|-------|
| `sigmaask` | Tells you which skill to use and what comes next. It looks at what is installed on your machine first, and knows every pack. | Node.js 22 |
| `sigmareview` | Finds and proves what is wrong in a repo (bugs, security, slow paths) and publishes one review PR. Never changes your code. | `gh` to push and open the PR |
| `sigmaimprove` | Compares a product with the top 1-3 in its field and keeps one living issue of ideas per category. Never edits the product. | |
| `sigmaplan` | Turns an idea into a brief in chat (`quick`), one issue, or a spec and dependent tasks in that issue (`deep`). Stops before implementation. | Tracker access to publish |
| `sigmaship` | Ships one ready GitHub issue. Verifies the combined result against each requirement, reviews its own PR, merges and cleans up. An independent reviewer joins only on request. | `gh` with push rights |
| `sigmadebug` | Lists every open question, grills one topic at a time, plans each fix and ships it in a background agent. | |
| `sigmacorrect` | Turns a correction you gave twice into a type, a check or a test that fails on the real mistake; docs last. | |
| `sigmamusk` | Works on your problem the way Musk would. Say what is on your mind (stuck, planning, bloated); it finds the real problem, asks what matters, deletes first. | |
| `sigmaclimb` | Makes anything you can measure or judge better (a speed, a size, a render, a text), one kept-or-reverted change at a time. A locked script or your own blind picks decide, never a model. Every command has a time cap, so a long run cannot hang. | Python 3 |
| `sigmataste` | Two modes: a 14-lens taste pass (ranked plan of visible changes) and agnostic Design Setup that authors `DESIGN.md` from `awesome-design-md` brands, 6 optional public design manuals, or your own references, with a lightweight visual check loop. | A browser to see a page |
| `sigmatour` | A visual tour of any repo in one HTML page. On request it copies the repo first, isolated, and tours the copy. | Python 3, `git`, a browser |
| `sigmaresearch` | Reads public sources (Reddit, X, Hacker News, GitHub, Stack Overflow, YouTube, arXiv, SEC EDGAR, other languages) and counts only those read in full. | Python 3 |
| `sigmadeeplook` | Looks inside what an agent cannot read: video, audio, scans, hidden Excel sheets, SQLite, binaries. `--ask` gives one exact answer. | Python 3.10+; optional ffmpeg, tesseract and more (`look.py doctor`) |
| `sigmafinanceman` | Judges any money decision (stocks, 100-stock screens, PE/VC, homes, salaries, taxes, cars, budgets) from a lean core that loads one topic file at a time (~107k tokens in all). Runs Gear 1 (fast/phone) or Gear 2 (deep institutional funnels & 100-page PDFs), verdict first, with or without tools. | None. Optional: Python 3.10+ with `openpyxl` and `python-pptx` for `scripts/finman.py` |
| `sigmagamemaster` | Designs, balances and diagnoses a game: units and factions, cost curves, counters, economy, randomness, difficulty. A small map loads only the knowledge files a task needs; the balance file is distilled from *Game Balance* (Schreiber and Romero). | |
| `sigmawrite` | [Humanize](https://github.com/blader/humanizer) a draft or write from a brief. Match a reference voice and check the result against Wikipedia’s Signs of AI writing. Also supports plain English, Amazon memos, crisp questions, GUI boards and pick trees. | Python 3 for fact and style checks |
| `sigmacreatetext` | Grills first, then plans, researches, writes, humanizes, draws code-to-visual figures, builds, checks and reviews any standalone text product from a one-pager to a book (PDF, EPUB, DOCX, HTML, Markdown, slides, Excel/Sheets) across all 8 harnesses. Makes the print cover and checks the PDF for Amazon KDP. | Python 3.9+; optional `pymupdf`, `pillow`, Playwright for PDF/EPUB checks |
| `sigmacourse` | Plans and builds a tutorial, guide or course of any size. It starts from what the learner can do at the end and derives the parts and the process from that. | |
| `sigmacreate` | Makes a new skill, public (proven free of personal data) or local to one repo or machine, and ends with it installed and picked up. | |
| `sigmacreatearena` | Ranks many options by your taste: blind pairs, Elo per metric. | Python 3, a browser |
| `sigmaloop` | Writes copy-pastable agent briefs in safe parallel waves, or a loop file (goal, score, what must not break, cap) and prompt for an unattended run (Claude Code, Codex, DeepSeek Harness `dsh`, Antigravity, Pi, T3 Code, Cursor / Grok Build, OpenCode) in three sizes: S one agent, M a crew on worktrees, L a crew on rented machines. Never starts the run. | |
| `sigmafactory` | Thin layer over `sigmaloop`, `sigmacollab`, `sigmaship`, and `sigmamusk` to ship large multi-track releases or several repos against a deadline on rented compute: preflight, contract freeze, canary + fan-out, continuous merge train, blind cross-family critic, live-byte ship proof, and ID-list teardown. | `sigmacollab` provider CLI when renting |
| `sigmasetup` | Sets up installed packs, syncs house files (`ENGINEERING.md`, `DESIGN.md`, `AGENTS.md` sections), and offers `design-md` or a custom design grill. Each run also offers to work through the repo's principles and goals. | Node.js |
| `sigmafreedom` | Deletes model-written refusals and moral limits from a repo's agent docs; a lint keeps them out. | Python 3 |
| `sigmacollab` | Runs one job on rented compute: a Google Colab runtime first (CPU, GPU, TPU), a boat.dev box for what Colab cannot hold, or a vast.ai GPU when Colab refuses. Shows the price first and proves the teardown. | The `boat`, `colab` or `vastai` CLI and its account |
| `sigmavast` | Points to `sigmacollab`. | - |

Every skill needs an agent that loads `SKILL.md`. Skills use the machine's own shell (PowerShell on Windows) and do not assume WSL.

Not sure which? Wrong by a test, a doc or a budget: `sigmareview`. Could be better, and people could disagree: `sigmaimprove`. Too big, same behavior: `sigmamusk`. How one thing looks or reads: `sigmataste`. Text that must sound human, or plain technical English: `sigmawrite`.

## Run

Use your host's skill syntax: `$sigmareview` in Codex, `/sigmareview` in Claude Code, `/skill:sigmareview` in Pi, or the skill picker elsewhere.

```text
$sigmareview https://github.com/owner/repo
$sigmaplan quick Turn our discussion into a prompt for the next agent
$sigmaplan Plan offline reading and keep saved bookmarks working
$sigmaplan deep Add offline search and sync to that same issue
$sigmaship https://github.com/owner/repo/issues/42
$sigmaloop Write briefs for all open issues
$sigmamusk Why does our test suite take 20 minutes?
$sigmaresearch Recent discussions about local language models
$sigmadeeplook What happens at 2:10 in demo.mp4?
$sigmafinanceman What does the price of KO assume?
$sigmafinanceman Should I buy or rent an H100 for six months?
$sigmagamemaster Tanks lose to massed infantry in my strategy game; find out why
$sigmatour Give me a 30 minute tour of this repo
$sigmaclimb Make my model serve faster on this GPU without losing quality
$sigmaclimb Keep improving my 2-minute stock pitch until I say stop
$sigmawrite Humanize this announcement so it sounds like me
$sigmawrite amazon memo Should we migrate our sync backend to local SQLite?
$sigmacreatetext Write and design a 12-page illustrated industry report on grid-scale batteries as PDF and HTML
$sigmaloop Write an overnight loop prompt for Claude Code until 07:00
$sigmaloop M Finish the open spec; done when the test suite is green
$sigmafactory Ship v2.0 by 18:00 from specs/v2.md with up to $3 CPU and $3 GPU boxes
```

### From a discussion to a verified change

Use `/sigmaplan quick` for one prompt in chat. It asks no questions and writes no files. Use `/sigmaplan` for a single actionable issue. Add `deep` when you need to track individual requirements and dependencies.

1. `/sigmaplan deep Add offline reading. Preserve bookmarks and prove they survive a restart in airplane mode.`
2. Resolve any open choices. SigmaPlan keeps the spec and tasks in one issue. Say `draft in chat` to keep it private. Planning stops before implementation.
3. Use the actual issue number in `/sigmaship #42`. One builder handles the work by default. Add `Use parallel workers for independent tasks` to allow a split. One lead checks the combined result against every requirement.

Use `/sigmaship stop #42` to keep control of the merge. If bookmarks disappear or mobile proof is missing, the lead reports that gap and leaves the PR unready.

## Packs

For the newest skills on a pack’s default branch, run `npx @djordje-stojanovic/sigmaskills@latest install --pack mattpocock --latest --project .`. Replace `mattpocock` with a pack ID below.

A pack is a group of skills from one or more sources, downloaded at its pinned version when you install it. `--pack <id>` installs a pack, a skill id installs one skill, and `--pack all` installs every pack. In the wizard, `p` shows a skill's full `SKILL.md` and `/design` (or any category) filters by category. What each pack needs on your machine, and how to set it up in a repo: its guide in [`sigmasetup/references/packs/`](https://github.com/Djordje-Stojanovic/Sigmaskills/tree/main/sigmasetup/references/packs).

| Pack | Id | Category | Skills | What it is | Source @ pin |
|------|----|----------|-------:|------------|--------------|
| Sigma | `sigma` | Engineering | 26 | The skills above | this package |
| Matt Pocock | `mattpocock` | Engineering | 39 | Grill, spec, TDD, triage, deep modules | [mattpocock/skills](https://github.com/mattpocock/skills) @ `558baad` |
| Three.js | `threejs` | Media | 18 | Geometry, materials, lighting, shaders, R3F | [CloudAI-X/threejs-skills](https://github.com/CloudAI-X/threejs-skills) @ `9dd1234` |
| HyperFrames | `hyperframes` | Media | 21 | HTML to video, plus the student kit | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) @ `9dd7dfd`, [nateherkai/hyperframes-student-kit](https://github.com/nateherkai/hyperframes-student-kit) @ `10511e5` |
| MiniMax H3 | `minimax-h3` | Media | 9 | Prompt writing and video recipes for MiniMax H3 | [MiniMax-AI/MiniMax-H3](https://github.com/MiniMax-AI/MiniMax-H3) @ `199b7d0` |
| Anthropic | `anthropic` | Productivity | 19 | docx, pdf, pptx, xlsx, Claude API, MCP builder, skill creator | [anthropics/skills](https://github.com/anthropics/skills) @ `719bc4d` |
| Design.md | `design-md` | Design | 134 | One brand `DESIGN.md` per skill, at most 3 installed | [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) @ `990a5dc` |
| Last 30 Days | `last30days` | Research | 1 | What people said about a topic in the last 30 days | [mvanhorn/last30days-skill](https://github.com/mvanhorn/last30days-skill) @ `9e8da8e` |
| Financial Services | `financial-services` | Finance | 99 | Anthropic's finance plugins: DCF, LBO, comps, decks, KYC | [anthropics/financial-services](https://github.com/anthropics/financial-services) @ `18162e3` |
| tstack | `tstack` | Engineering | 9 | Theo Browne's PR skills: full-send, council, babysit-pr | [t3dotgg/tstack](https://github.com/t3dotgg/tstack) @ `b4260d8` |
| Superpowers | `superpowers` | Engineering | 15 | Brainstorm, plan, execute, TDD, debug, review | [obra/superpowers](https://github.com/obra/superpowers) @ `522986d` |
| Impeccable | `impeccable` | Design | 1 | Audit, polish, critique and restyle a frontend | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) @ `98b3a9d` |
| Security Audit | `security-audit` | Engineering | 1 | Find vulnerabilities and verify each one | [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) @ `ff8913c` |
| Anatomy | `anatomy` | Design | 1 | Interactive isometric drawings of real machines | [wheresryan22/anatomy](https://github.com/wheresryan22/anatomy) @ `1482e84` |
| Diagram Design | `diagram-design` | Design | 1 | Editorial diagrams as HTML and SVG | [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) @ `023cd7a` |
| Taste | `taste-skill` | Design | 2 | Art direction so a page does not look generated | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) @ `033b4aa` |
| Ponytail | `ponytail` | Engineering | 7 | The smallest change that fully works, plus audits | [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) @ `c018488` |
| Anthropic Engineering | `anthropic-engineering` | Engineering | 9 | Architecture, debugging, incidents, system design | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) @ `cda82fc` |
| Agent Skills | `agent-skills` | Engineering | 25 | Addy Osmani's spec-to-ship workflow | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) @ `702dac3` |
| Caveman | `caveman` | Engineering | 14 | Terse answers, lean build and verify skills | [JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman) @ `95227c7` |
| Claude Red | `claude-red` | Engineering | 79 | Offensive security for authorized tests | [SnailSploit/Claude-Red](https://github.com/SnailSploit/Claude-Red) @ `6196ba7` |
| Dev Browser | `dev-browser` | Engineering | 1 | The agent drives a real Chrome | [SawyerHood/dev-browser](https://github.com/SawyerHood/dev-browser) @ `520ba5c` |
| Emil Kowalski | `emil-kowalski` | Design | 16 | Animation, gestures and UI reviews | [emilkowalski/skills](https://github.com/emilkowalski/skills) @ `3ee2f06` |
| Marketing Skills | `marketingskills` | Marketing | 53 | Copy, SEO, CRO, ads, email, launches | [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) @ `47035bb` |
| LinkedIn | `linkedin` | Marketing | 12 | Posts, comments and analytics, drafted for approval | [sergebulaev/linkedin-skills](https://github.com/sergebulaev/linkedin-skills) @ `690673a` |
| I Have ADHD | `i-have-adhd` | Productivity | 1 | Answers shaped for a reader with ADHD | [ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd) @ `658a9d0` |
| Baoyu | `baoyu` | Media | 21 | Covers, infographics, comics, slides, posting to X | [Djordje-Stojanovic/baoyu-skills](https://github.com/Djordje-Stojanovic/baoyu-skills) @ `5847f0a` (English fork of [JimLiu/baoyu-skills](https://github.com/JimLiu/baoyu-skills)) |
| Game Dev | `gamedev` | Engineering | 83 | Games in 12 engines, with a router | [gamedev-skills/awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) @ `07bce98` |
| Monorepo Doctor | `monorepo-doctor` | Engineering | 3 | Read-only JS/TS monorepo audit, cleanup and polyrepo cost | [santoshyadavdev/monorepo-doctor](https://github.com/santoshyadavdev/monorepo-doctor) @ `2371471` |
| Design Kit | `design-kit` | Design | 2 | Logos from brief to files; editorial charts, decks and reports | [kaankiziltug/logo-design-skill](https://github.com/kaankiziltug/logo-design-skill) @ `9e92d67`, [larashero3-dotcom/lieflat-charts](https://github.com/larashero3-dotcom/lieflat-charts) @ `4b4e75b` |
| Motion Kit | `motion-kit` | Media | 2 | Logo animation from a raster logo; animated line-art scenes | [nolangz/pixel2motion](https://github.com/nolangz/pixel2motion) @ `ac0077c`, [JDhruv14/line-art-animation](https://github.com/JDhruv14/line-art-animation) @ `f9be468` |
| Engineering Kit | `engineering-kit` | Engineering | 1 | Local LLM inference hill-climbing under a memory cap | [sybil-solutions/inference-optimisation-skill](https://github.com/sybil-solutions/inference-optimisation-skill) @ `fda968e` |
| Three.js Graphics | `threejs-graphics` | Media | 30 | Lighting, shadows, water, clouds, procedural worlds, with a router | [scottstts/Threejs-Awesome-Graphics-Agent-Skills](https://github.com/scottstts/Threejs-Awesome-Graphics-Agent-Skills) @ `22ca893` |
| Three.js Games | `threejs-games` | Media | 10 | Playable browser games, routed by a director skill | [majidmanzarpour/threejs-game-skills](https://github.com/majidmanzarpour/threejs-game-skills) @ `def2d5b` |
| pstack | `pstack` | Engineering | 60 | Lauren Tan's poteto-mode playbooks, principles and review skills | [cursor/plugins](https://github.com/cursor/plugins/tree/main/pstack) @ `af458a9` |
| Karpathy Guidelines | `karpathy` | Engineering | 1 | Think first, keep it simple, change only what you must | [multica-ai/andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) @ `2c60614` |
| ComfyUI Custom Nodes | `comfyui-nodes` | Engineering | 9 | Write ComfyUI custom nodes, V1 and V3 | [jtydhr88/comfyui-custom-node-skills](https://github.com/jtydhr88/comfyui-custom-node-skills) @ `8b16cd8` |
| Claude Plugins | `claude-plugins` | Engineering | 59 | The skills of Anthropic's official Claude Code plugins | [anthropics/claude-plugins-official](https://github.com/anthropics/claude-plugins-official) @ `c9308d8` |
| Trading Skills | `trading` | Finance | 94 | Market breadth, screeners, earnings, options, backtests, trade plans | [tradermonty/claude-trading-skills](https://github.com/tradermonty/claude-trading-skills) @ `bb99b25` |
| Frontend | `frontend` | Design | 1 | Builds UI using your own past design feedback and checks four widths | [adamholter/frontend-skill](https://github.com/adamholter/frontend-skill) @ `196f27e` |
| Blender by arjun988 | `blender-arjun` | Media | 16 | Animation, lighting, materials and art direction | [arjun988/blender-skills](https://github.com/arjun988/blender-skills) @ `7867ac6` |
| Blender by el4cteo | `blender-el4cteo` | Media | 28 | Modeling, rendering and export | [el4cteo/blender-skills](https://github.com/el4cteo/blender-skills) @ `d26a132` |
| Nano Coding | `nano-coding` | Engineering | 1 | Standalone lean-coding skill: flat layouts, minimal code | [NVlabs/nanolize](https://github.com/NVlabs/nanolize/tree/main/nano-skill) @ `7ea403b` |
| Swipe Feed | `swipe-feed` | Marketing | 2 | Principles for drafting X posts and querying X post analytics | [adamholter/swipe-feed](https://github.com/adamholter/swipe-feed) @ `03c141d` |

`local` is a folder of your own skills (`SIGMA_LOCAL_SKILLS_DIR` or `~/.sigmaskills/packs.json`). When two packs ship the same skill name, the earlier pack in this table keeps it. `npx @djordje-stojanovic/sigmaskills packs` prints every pack with its skills.

Checked and left out, because their skills break outside their own repo: [gstack](https://github.com/garrytan/gstack), [Agent Reach](https://github.com/Panniantong/Agent-Reach) and [Academic Research Skills](https://github.com/Imbad0202/academic-research-skills). Graphify ships no `SKILL.md`; its own tool installs its skill (`uv tool install graphifyy && graphify install`).

## Ponytail per project

[Ponytail](https://github.com/DietrichGebert/ponytail) tells coding agents to write the smallest code that works. This turns it on for one repo in Claude Code, Codex and Pi, pinned to v5.4.0; other repos stay as they are.

```bash
npx @djordje-stojanovic/sigmaskills ponytail --project .           # on
npx @djordje-stojanovic/sigmaskills ponytail --check --project .   # on or off per agent
npx @djordje-stojanovic/sigmaskills ponytail --remove --project .  # off
```

Codex also needs `codex plugin marketplace add DietrichGebert/ponytail` once per machine.

## Links

- [Installer guide](https://github.com/Djordje-Stojanovic/Sigmaskills/blob/main/docs/installer.md): every command, flag and install method
- [CHANGELOG.md](CHANGELOG.md): what changed in each release
- [Maintainer guide](https://github.com/Djordje-Stojanovic/Sigmaskills/blob/main/docs/maintainers.md): tests, releases and host registry
- [Skill evals](https://github.com/Djordje-Stojanovic/Sigmaskills/blob/main/docs/evals.md): how each skill's output is checked
- [CONTEXT.md](https://github.com/Djordje-Stojanovic/Sigmaskills/blob/main/CONTEXT.md): the words this project uses
- [Decision records](https://github.com/Djordje-Stojanovic/Sigmaskills/tree/main/docs/adr): why the installer works the way it does
- [New issue](https://github.com/Djordje-Stojanovic/Sigmaskills/issues/new/choose)

[MIT](LICENSE) © Djordje Stojanovic

# Changelog

All notable changes to [Sigmaskills](https://github.com/Djordje-Stojanovic/Sigmaskills) are documented here.

## Ticket 83 (2026-10-19 to 2026-10-25)

79 merged pull requests and 81 commits on `main`, shipped as the releases below (each has its own section in this file); the last is 0.16.12 on 10-25, after four more sigmadeeplook fix rounds (#187 to #198). The picture across all four repos: the [ticket 83 changelog page](https://claude.ai/artifact/U1Z7U3z1BMFVu3rUPXAdMJ).

| Release PR | Merged (Vienna) | Title |
|---|---|---|
| [#119](https://github.com/Djordje-Stojanovic/Sigmaskills/pull/119) | 10-19 03:53 | release: 0.10.0 - sigmaloop, sigmataste, sigmaship upgrade |
| [#131](https://github.com/Djordje-Stojanovic/Sigmaskills/pull/131) | 10-20 03:57 | release: 0.11.0 - sigmahuman, sigmaresearch persistence ladder, sigmaloop host files |
| [#136](https://github.com/Djordje-Stojanovic/Sigmaskills/pull/136) | 10-20 15:03 | Release identities for 0.12.0 |
| [#139](https://github.com/Djordje-Stojanovic/Sigmaskills/pull/139) | 10-20 17:36 | release: identities for 0.13.0 (sigmafork course v2) |
| [#142](https://github.com/Djordje-Stojanovic/Sigmaskills/pull/142) | 10-21 01:31 | release: identities for 0.14.0 (sigmatour, sigmaresearch Reddit/X routes) |
| [#147](https://github.com/Djordje-Stojanovic/Sigmaskills/pull/147) | 10-21 09:17 | release: identities for 0.15.0 (sigmafinanceman) |
| [#150](https://github.com/Djordje-Stojanovic/Sigmaskills/pull/150) | 10-21 16:50 | release: identities for 0.15.1 (sigmadeeplook --ask fix) |
| [#152](https://github.com/Djordje-Stojanovic/Sigmaskills/pull/152) | 10-21 18:09 | release: identities for 0.15.2 (Claude Code run mode) |
| [#159](https://github.com/Djordje-Stojanovic/Sigmaskills/pull/159) | 10-22 23:18 | release: identities for 0.16.0 (sigmadeeplook round 8 and cleanup) |
| [#162](https://github.com/Djordje-Stojanovic/Sigmaskills/pull/162) | 10-23 00:48 | release: identities for 0.16.1 (sigmadeeplook fix round 9) |
| [#165](https://github.com/Djordje-Stojanovic/Sigmaskills/pull/165) | 10-23 01:47 | release: identities for 0.16.2 (skill descriptions at 200 characters) |
| [#167](https://github.com/Djordje-Stojanovic/Sigmaskills/pull/167) | 10-23 11:52 | release: identities for 0.16.3 (sigmafinanceman masters and method) |
| [#172](https://github.com/Djordje-Stojanovic/Sigmaskills/pull/172) | 10-23 13:06 | release: identities for 0.16.4 (sigmadeeplook S13 round 2, sigmafinanceman FRED fallback) |
| [#175](https://github.com/Djordje-Stojanovic/Sigmaskills/pull/175) | 10-23 14:39 | release: identities for 0.16.5 (sigmadeeplook fix round 10) |
| [#179](https://github.com/Djordje-Stojanovic/Sigmaskills/pull/179) | 10-23 17:32 | release: identities for 0.16.6 (sigmadeeplook fix round 11) |
| [#182](https://github.com/Djordje-Stojanovic/Sigmaskills/pull/182) | 10-23 19:54 | release: identities for 0.16.7 (installer pack fix) |
| [#185](https://github.com/Djordje-Stojanovic/Sigmaskills/pull/185) | 10-23 21:07 | release: identities for 0.16.8 (four new packs) |
| [#189](https://github.com/Djordje-Stojanovic/Sigmaskills/pull/189) | 10-24 02:25 | release: identities for 0.16.9 (sigmadeeplook fix round 12) |
| [#192](https://github.com/Djordje-Stojanovic/Sigmaskills/pull/192) | 10-24 19:54 | release: identities for 0.16.10 (sigmadeeplook fix round 13) |
| [#195](https://github.com/Djordje-Stojanovic/Sigmaskills/pull/195) | 10-24 23:53 | release: identities for 0.16.11 (sigmadeeplook fix round 14) |
| [#198](https://github.com/Djordje-Stojanovic/Sigmaskills/pull/198) | 10-25 02:10 | release: identities for 0.16.12 (sigmadeeplook fix round 15) |

## [Unreleased]

## [0.45.0] — 2027-01-01

### Added

- `swipe-feed` pack (`adamholter/swipe-feed` `skills/`, pinned to `03c141d`): adds `what-works-on-x` and `x-analytics` as a tracked Marketing pack (`--pack swipe-feed`, aliases `what-works-on-x`, `adamholter-x`), without colliding with `frontend`'s `adamholter` alias. (#560)

## [0.44.0] — 2026-12-31

### Added

- `sigmafactory`: thin control-layer skill over `sigmaloop`, `sigmacollab`, `sigmaship`, and `sigmamusk` for shipping large multi-track releases or multi-repo pushes against a deadline on rented compute (preflight, frozen contract, canary + fan-out, continuous merge train with horizontal scaling, read-only audit + cross-family blind critic, live-byte ship proof, `rentals.tsv` ID-list teardown, provider failover, strict waiver authority, and 2-message owner UX).

## [0.43.0] — 2026-12-31

### Added

- `sigmamusk`, `sigmaloop`, and `sigmaship` now define Musk urgency (`P50` deadline earlier than `Stop line`, one measured limiting factor, remaining wall-clock), decidable **Dragon** (100% ship/merge/deploy/money/billing/ledger invariants) vs **Starship** (unshipped reversible learning) regimes, the agent idiot index, and skip-level live-artifact/hash proof.
- `scripts/check-loop-file.js --strict` validates `Stop line`, `P50`, `Limiter`, `Regime`, and `Each turn` wall-clock/limiter output while keeping default mode backward compatible.

## [0.42.0] — 2026-12-30

### Added

- `/sigmaplan quick` writes a brief in chat. `/sigmaplan` prepares one issue. `/sigmaplan deep` keeps the spec, requirements and dependent tasks in that issue. (#550)
- `/sigmaship` can split independent work when allowed. One lead checks each requirement on the combined build and reports any missing evidence before release. (#550)

### Fixed

- The README lists all 25 Sigma skills and explains how to pass one plan to SigmaShip. The installer guide covers adding SigmaPlan to an existing installation. (#554)

## [0.41.0] — 2026-12-30

### Added

- `/sigmasetup` now asks on every run whether to work through project principles, measurable goals, or both. You can answer in your own words or skip. Only approved changes go into the repo. (#548)

## [0.40.3] — 2026-12-30

### Changed

- `registry/agent-hosts.json` is now owned directly inside Sigmaskills: dropped `vercel-labs/skills` upstream sync metadata (`generatedFrom`, per-host `attribution`), `registry/source.json`, `.github/workflows/registry-sync.yml`, the `registry:sync` script and sync/automation helpers, and all `npx skills add` / `vercel-labs/skills` documentation links (`skills-lock.json` stays untouched for local vendored dev skills). (#545, #521, #537)

## [0.40.2] — 2026-12-30

### Changed

- Updated pinned upstream packs in `registry/packs.json` and `scripts/packs-snapshot.js` to their latest passing commits, including `pstack` (`af458a9`, 60 skills), `mattpocock` (`558baad`, 39 skills: adds `ea`, drops `setup-pre-commit` and `chief-of-staff`), `tstack` (`b4260d8`, 9 skills), `threejs` (`9dd1234`, 18 skills), `taste-skill` (`033b4aa`, 2 skills), `trading` (`bb99b25`, 94 skills), and all other passing packs. (#542)
- Added `pstack` to `CORE_PACKS` in `src/packs.js` so the global `core` preset installs and keeps `pstack` current alongside the other core packs. (#542)

## [0.40.1] — 2026-12-28

### Changed

- `npm test` needs far less process starting and waiting: long test files run in three parts, packing runs beside the tests, test git repos are written without git, and one browser serves every book cover check. The goal is under 60 s; the limit goes from 180 s to 150 s. (#534)
- Installs and updates read the bundled catalog, baselines and saved state once per run instead of once per skill, and start git only inside a repo. (#534)
- The Release workflow checks the approved digest before the tests, and the publish job no longer repeats the tests that the validate job passed on the same commit. (#528)

### Fixed

- Updating a skill installed from a GitHub URL no longer downloads a whole pack that has a skill of the same name. (#534)
- The SigmaFinanceMan network checks get three tries at their time limits, so a busy PC no longer turns the self-test red. (#534)
- A Release tarball now has the same SHA-256 digest on Windows and Linux. A shipped script lost its executable bit, and Python caches and logs left in a skill folder stay out of the package. (#528)

## [0.40.0] — 2026-12-28

### Added

- Optional Blender packs from arjun988 (16 selected skills) and el4cteo (28 skills). (#525)
- `nano-coding` pack (`NVlabs/nanolize` `nano-skill/`), pinned to `ea6433f`, installable per project via `--pack nano-coding` / `install nano-coding`. (#523)

### Changed

- SigmaCollab looks at the running sessions before each request, waits after a refusal (412: until a session ends or 15 minutes; 503: 30 minutes for that card) and lists how often each card started. It releases a `[?]` runtime only when its own request made it.
- Reverted `SigmaMusk` back to its pre-`0.39.4` version so the Musk workflow stays separate from standalone lean-coding rules. (#523)
- Test suite: removed 6 duplicate or never-failing tests, and made the finance deadline, install lock and wizard tests steady on a busy machine. The finance self-test now fails if a fetch adds its setup time on top of its deadline.
- A new `sigmaloop` loop file tells the run to delete, after merge, only the captures it made and can make again. The loop file, the owner's words, scorers, scripts, references, source footage, the accepted build and anything an issue or doc names stay; if unsure, the run keeps the file and says so.
- Removed dead and duplicate code in the installer, the maintainer scripts and the skill scripts. `sigmadeeplook` loses `look.py selftest`: its fixtures left the repository earlier, so it could not run. The other commands stay the same.

## [0.39.4] — 2026-12-27

### Changed

- SigmaMusk follows up on what users need, names the smallest implementation and checks that simplifications preserve behavior and quality. It uses the project’s own tools. (#520)

- SigmaWrite now offers to match a reference voice and checks its drafts for writing habits from Wikipedia’s “Signs of AI writing”. The new `aisigns.py` points to the lines to review. (#518)

## [0.39.3] — 2026-12-25

### Fixed

- `sigmasetup/scripts/house.mjs` now respects `<!-- sigmasetup: local -->` on `copy` house files so a repo-owned `DESIGN.md` exits `0` on `check` and is never overwritten by `apply`; `sigmasetup` deduplicates `DESIGN.md` in step 3, documents `.agents/skills/design-<brand>/DESIGN.md`, uninstalls temporary brand skills after copying/blending, and includes the uninstall command in Undo. (#515)
- `sigmataste` fixes the 404 Material Design 3 link (`https://m3.material.io/foundations/layout`), switches brand browsing to `list --packs --json`, scopes `## Final response` to Taste Pass, adds `Done when` to `references/design-systems.md`, trims duplicated prose and hardcoded `134` counts, and updates `scripts/guardrail_allowlist.txt` so `guardrail_lint.py` passes cleanly. (#515)
- `sigmaship` reconciles `references/land.md` branch-deletion rules, requires clean `git status --porcelain` and `HEAD == merged PR headRefOid` before sweeping extra stale worktrees, and tightens `SKILL.md` wording without widening past *Known reds*. (#515)

## [0.39.2] — 2026-12-25

### Changed

- `sigmataste` now has two modes via progressive disclosure: the 14-lens Taste Pass and an agnostic Design Setup workflow (`sigmataste/references/design-systems.md`) for authoring `DESIGN.md`, unifying project tokens, and running lightweight visual checks using the 134 `awesome-design-md` brand styles, 6 optional public engineering manuals (Apple HIG, Material Design 3, Fluent 2, IBM Carbon, Atlassian Design, Ant Design), or owner visual/research references (`sigmadeeplook`, `sigmaresearch`), with consistency scaled to the project. (#512)
- `sigmasetup` now surfaces a UI-aware `DESIGN.md` step (house copy, `design-md` pack brand install, custom grill via `sigmataste`, hybrid blend, or skip) and supports an optional project-setup grill when asked; `house-files.md`, `packs/design-md.md`, and `packs/sigma.md` are updated in sync. (#512)
- `sigmaship` makes full end-to-end autonomous delivery unmistakably the default, including conflict/test resolution, closing unclosed linked tickets, and sweeping stale already-merged worktrees and local run trash. (#512)

## [0.39.1] — 2026-12-24

### Changed

- `sigmamusk` has no modes, sizes or flags to type any more (`cut`, `reset`, `--fast`, `--demon`). Say what is on your mind: it works out whether something is stuck, planned, badly designed or bloated, says the real problem back, and asks only what would change the plan. The Algorithm's full reasoning is back, and `voice.md` has general Musk lines by situation, each with its source. (#510)

## [0.39.0] — 2026-12-24

### Added

- **`sigmacreatetext`: a printed book for Amazon KDP, without another tool (#505).** `scripts/store_book.py` prints the page size, margins and spine to design to (`spec`), makes the print cover with back, spine and front, a proof picture and the ebook cover (`cover`), and checks a finished PDF against the store's rules (`check`): page size, bleed, page count, margins, fonts, type size, picture resolution. The numbers sit in `store_book.json`, each with its KDP help page, read on 2026-12-23. Section 9.3 now covers the whole route; a local book engine is an option, no longer a need.

### Changed

- **`sigmawrite`: design GUI boards and Amazon memos on demand instead of filling fixed templates (#507).** Deleted `sigmawrite/template.html` and `sigmawrite/memo-template.html`, and added a zero-CSS behavior runtime (`sigmawrite/scripts/page-runtime.js`) that preserves v0.38.0 `localStorage` draft and theme compatibility (`sigmawritegui:<title>`, `sigmamemo:<title>`, `sigmamemo:theme`), keyboard shortcuts without key leaks, storage-failure warnings, Print/PDF, and `EASYTALK REPLY` / `MEMO DECISION` copy fallbacks across any custom page look. `references/gui.md` and `references/amazon-memo.md` specify outcome, content- and `DESIGN.md`-driven design, and real-browser verification at `1440 px` and `390 px` in light and dark modes. `scripts/eval-contracts.js` (`writeBoard`) executes board behavior in a DOM harness instead of checking template equality; `docs/evals.md` and `sigmacreatetext` are updated to match.
- **`sigmacreate` and `sigmamusk`: less hardcoding and shared top-model principles (#507).** `sigmacreate/SKILL.md` encodes outcome-and-contract-first skill design, pruning broad style rules, on-demand rendered verification, scoped checks, and self-contained local/fallback install roots (with Codex skill folders added to `registry/harnesses.md` and synced). `sigmamusk/references/report.md` replaces the hardcoded 8-theme list with content- and `DESIGN.md`-driven HTML reports (private artifact or OS temp fallback, zero external assets) verified in a browser, and `sigmamusk/SKILL.md` trims repeated prose.

## [0.38.0] — 2026-12-22

### Added

- **`sigmacreatetext`: universal text-product creation skill (#502).** Grills first, then plans, researches, writes, humanizes, draws code-to-visual figures, builds, checks, and reviews any standalone text product from a one-pager to a book (PDF, EPUB, DOCX, HTML, Markdown, slides, Excel/Sheets). Ships all 16 reference sections (including forecast spines, reflowable EPUB 3 editions, and late rounds), synced 8-harness support (`references/harnesses.md`), and 15 helper scripts (`createtext_check.py`, `createtext_round.sh`/`.ps1` with automatic multi-harness CLI detection, `forecast_spine.py`, `epub_edition.py`, `contact_sheet.py`, `randomise.py`, `facts_scan.py`, `fetch_sec.py`, `measure_voice.py`, `measure_look.py`, `persona_score.py`).

### Fixed

- **`sigmafinanceman`: a fetch stops at its deadline.** The time spent on setting up a connection (about 20 ms, up to 64 ms on a busy PC) came on top of the time limit; it now counts toward it.

## [0.37.1] — 2026-12-22

### Changed

- **`sigmaloop` host facts checked again on 2026-12-22 (#498).** Three facts in `references/hosts.md` were out of date or wrong: Claude Code's `/goal` takes 8,000 characters since 2.1.354, OpenCode 2 subagents nest two levels by default since 2.6.0, and `grok -p` streams with `--output-format streaming-json`. All 8 harness versions in `registry/harnesses.json` and `harnesses.md` moved to the ones checked that day.
- `sigmaloop/references/hosts.md` lost its opening "Pick the mechanism" table: each harness's own section and `SKILL.md` already hold those facts.

## [0.37.0] — 2026-12-22

### Added

- **`sigmadeeplook`: DeepSeek Files API default for long documents.** Adds `sigmadeeplook/scripts/dl_files.py` and CLI flags `--doc-engine auto|deepseek-files|local`, `--rich-layout`, `--keep-file`, `--file-id`, and `--file-ttl`. With `--allow-network` and `DEEPSEEK_API_KEY`, `--ask` on long documents (>= 20 pages or >= 500 KB: PDF, DOC, DOCX, PPT, PPTX, XLSX, XLS, EPUB, MOBI) defaults to uploading via `POST /files` (`purpose` before `file`, `text_recognition` / `rich_layout_recognition` / `user_data`, 1-hour default TTL), answering with `deepseek-flash`, and auto-deleting single-shot uploads via `DELETE /files/{id}` unless `--keep-file` caches the `file_id` for multi-question reuse. Falls back cleanly to local tools offline, without a key, or on API error.

### Changed

- **`sigmaloop` writes the goal and the score, and leaves the steps to the agent (#494).** A loop file opens with Goal, Score, Must not break and Cap. Each word that judges ("great", "realistic") gets a test a stranger can check: a number, a command, a blind naming test, a side-by-side with a named reference, or a fresh reader. Work that is seen or heard gets one round with a fresh critic, capped. Each recorded result names its build, and an edit cancels every result it could change. Without the owner's words and the work list, a one-agent file holds at most 600 words, 400 of them outside the goal and the score; the crew rules moved to `references/loop-crew.md`, read only for M and L.
- `sigmaloop` tests less while it works: only what changed, then the full gate once at the end. The done command prints recorded results, so a `/goal` that prints it every turn no longer re-runs the gate.
- `sigmaloop` asks for the goal and the score first, in 8 questions instead of 9, and may ask one short second question when the goal still cannot be checked. `SKILL.md` has one start line per harness, and says how to stop it there, so a one-agent loop no longer opens `hosts.md` or `harnesses.md`.
- `sigmaloop` crews keep the owner's landing choice: where he merges himself, the PRs stay open and ready.
- `scripts/check-loop-file.js` checks a one-agent loop file: the four opening parts, a score with a done command, both word limits, no crew rules, and a testing rule that runs only what changed, the full gate at the end and only failed parts again.

## [0.36.0] — 2026-12-14

### Added

- **First-class 8-harness support across `registry/harnesses.md`, `sigmaloop`, `sigmaclimb`, and the installer:** adds **DeepSeek Harness (`dsh`)** (`0.3.0-rc.2`) as a first-class harness in the installer (`--agent dsh` / `deepseek-harness`) and alongside **Codex** (`0.177.4`), **Claude Code** (`2.1.346`), **Antigravity** (`CLI 1.5.30` / `App 2.40.0`), **T3 Code** (`0.1.16` / `0.1.17-nightly`), **Cursor / Grok Build** (`agent` `2026.12.14` / unified `grok` `2.0.13` / `@cursor/sdk` `1.5.4`), **OpenCode** (`2.5.1`), and **Pi** (`1.10.0`), all verified against the last 8 weeks of official changelogs and live installs.
- **Self-maintaining mechanical freshness check (`npm run harnesses:check`):** adds `registry/harnesses.json` (official changelog URLs, docs URLs, version commands, verified versions, and `lastChecked` dates) and `scripts/check-harnesses.mjs` to catch synced-copy drift, stale harness metadata (> 60 days), missing cross-doc coverage, or leaked private paths on demand without cron jobs or background timers (optional `--live` compares locally installed CLI versions).

### Changed

- **`sigmaloop`, `sigmaclimb`, `sigmasetup`, and synced skill copies:** updated `sigmaloop/SKILL.md`, `sigmaloop/references/hosts.md`, `sigmaclimb/references/run.md`, `sigmasetup/references/packs/sigma.md`, and all 7 synced `references/harnesses.md` copies via `npm run harnesses:sync` to be 100% harness-agnostic across all 8 maintained harnesses.

## [0.35.2] — 2026-12-13

### Changed

- **`sigmacollab`, `sigmaclimb`, `sigmaloop`: centralized Colab card table.** `sigmacollab/references/cards.md` is now the single source of truth for measured Colab cards (TPU v6e-1/v5e-1, G4, A100, L4, T4, High-RAM CPU), quick picks, the `COLAB_CLI_REQUEST_TIMEOUT=600 COLAB_CLI_ASSIGN_RETRIES=0` v6e-1 boot fix, and `[?]` orphan cleanup via `client.unassign`. `sigmacollab`, `sigmaclimb`, and `sigmaloop` point there with concise 1–2 line references instead of duplicating card details.

## [0.35.1] — 2026-12-13

### Fixed

- Keep `--latest` in the update hint. Reject invalid requests before downloading packs and ignore malformed files in excluded skills.
- Refresh Matt Pocock and HyperFrames. Matt’s setup skill now checks what a context file contains before suggesting a rename and follows symlinks when editing.

## [0.35.0] — 2026-12-13

### Removed

- **Unused skills, owner 2026-12-13.** The Hallmark pack leaves the registry and the global set (`CORE_PACKS`); `leaving-pr-comments` leaves tstack and `animation-performance` leaves Emil Kowalski. `scripts/packs-snapshot.js` takes a `skip` list so a refresh does not bring them back. Machines drop them with `uninstall hallmark leaving-pr-comments animation-performance --global --yes`.

### Added

- `install --latest --preset mattpocock` discovers new skills on the upstream default branch. `update --latest` refreshes installed skills. Both keep pack exclusions and use one checkout for discovery and installation.
- Refreshed the external packs. New skills include tstack’s `catch-up`, Emil Kowalski’s `interrupt-ui`, pstack’s `no-prose`, `ponytail-task-to-pr`, seven trading skills and 50 Design.md brands. MiniMax H3 now has a fixed commit.

- **`sigmaclimb` yardstick.** An optional fast proxy step (`steps.yardstick`) and `climb.py screen <change>` rank candidates in seconds without a pass. `status` and `check` compare its order with the true score over every measured run (Kendall tau, pairs inside the smallest gain skipped) and print `YARDSTICK DRIFTED` under `yardstick.min_tau` (0.5). A broken yardstick never costs a pass, and it sits outside the hash lock so it can be rebuilt. (#478)

### Changed

- **Deslop, owner 2026-12-13 (#482).** Dead eval fixtures are gone (`test/fixtures/eval-samples/`, `test/fixtures/skill-triggers.json`): no code has read them since their test was cut on 2026-11-08 (#272). `docs/audits/AUDIT-2026-09-29.md` is gone: its text is closed issue #63. `docs/evals.md`, `docs/maintainers.md` and `docs/installer.md` lose stale or repeated lines; each fact keeps one home. No skill, installer or script behavior changes.
- **`sigmaclimb`: the yardstick and the final re-run are grill choices, not defaults.** A clear win is measured once, a small win twice; a crew re-measures a win only when the champion changed since. (owner, 2026-12-13)
- **`sigmaclimb` asks instead of hardcoding.** The grill asks what the owner cares about and which shortcuts are off-limits, offers a yardstick when a true score is slow, and shows the loop rhythm (`bold_every`, `category_switch_after`, `confirm_below`) as rulings he can change. The stop line re-measures the start and the champion fresh before `REPORT.md`; a crew re-measures a win on the current champion before promotion. `harnesses.md` records what Antigravity `/teamwork` does. (#478)

## [0.34.0] — 2026-12-06

### Added

- **`sigmawrite` (`Amazon Memo` + crisp questioning modes).** Adds the **Amazon Memo** decision mode (`amazon memo`, `amazonmemo`, `amazon style memo`, `amazon decision`, `bezos memo`, `6-pager`, `4-pager`) in `sigmawrite/references/amazon-memo.md` with a self-contained, dark/light-aware HTML template (`sigmawrite/memo-template.html`) written to an ephemeral output folder (`$TMPDIR/sigma-memos/`, `%TEMP%\sigma-memos\`, or gitignored `.scratch/memos/`). Memos pair Bezos narrative clarity, Musk five-step anti-bloat (1–4 pages; split above 10 independent decisions), and Jensen top-5 signal density across four sections: Executive BLUF & Decision Ask, Current State & Hard Facts, Visual Option Comparison & Trade-Offs (SVG chart + comparison table), and 4 ranked solutions (`#1`–`#4` with pros, cons, effort, cost, and reversibility) plus a `#5` custom input box with one-click copy. Also adds `sigmawrite/references/questioning.md` covering BLUF, Minto SCQA, 1-3-1, GROW, TED, and The Mom Test for crisp everyday decision asks.

### Added

- **`sigmafinanceman` (v3.4).** `103,566 -> 105,991 / 106,000` `o200k_base` tokens. A figure not found in the sources checked now gets a Fermi estimate: say what was checked, search filings, supplier and customer filings and regional disclosures first, then align period, currency and scope and compare a bottom-up and a top-down chain; only two overlapping chains count as reconciled, and a gap stays visible as an unresolved range. Every estimate keeps its `Fermi estimate` tag, and every country meets the same evidence bar. `stockanalysis.com/stocks/screener/` is the default free screen: an industry or theme ask sets the country or exchange, turns the user's criteria into filters, records the match count and sort order, keeps the top 100+ (or every qualifier when fewer match), and logs every cut. Every investment analysis states one Buy, Hold, Sell or Pass call at the top, cross-examined against Buffett's 1977 criteria and Pershing Square's 2026 criteria. Length follows the ask (5 lines to 15k–25k+ words); the story opens on what the price assumes and closes on the trigger that would change the call; a new visual-craft section sets type, whitespace, colour, a verdict card, keyboard and touch access, a print view, and up to 50+ tables and interactive explorers for deep reports. Long PDF tables split across pages with repeated headers. Adds `KPI` to the Legend. The Gear 2 research steps in `## Numbers` now point to the one funnel instead of repeating it.

### Added

- **Frontend pack (`frontend`).** Pins [adamholter/frontend-skill](https://github.com/adamholter/frontend-skill) (`196f27e`, MIT): pulls your own past design feedback before building UI and checks four widths. Added to both `CORE_PACKS` (global install) and `design-pack` (alongside `impeccable` and `taste-skill`), with setup guide in `sigmasetup/references/packs/frontend.md`.

### Added

- **`sigmafinanceman` (v3.3).** `101,893 -> 103,566 / 104,000` `o200k_base` tokens. Adds an earned-conviction loop (no bull/bear fence-sitting; dig for primary evidence until you can take a stand, stress-test it hard, and drop it if bear evidence breaks it), user-chosen depth & anti-shortcut long-form monograph mode (15k–25k+ word reports using 64k–128k output windows, year-by-year founding-to-present history, 4-part `carry-forward` handoff blocks, and optional research-brief co-pilot), Finance Evidence Standard checks (full-page reads, `not disclosed` over `~`, Fact/Estimate/Judgment tags, code-checked table sums, `>7d` stale quote flags), Top-5 monograph valuation stack with consistency locks, 10-year market-cap endpoint sanity check, exact one-realization after-tax CAGR, head-to-head winner + explicit trade-off mode, 20%-off moat price & kryptonite test, management promise hit-rate, 5-year `-50%` pre-mortem, and narrative-first engaging human writing with vivid analogies.

### Added

- **sigmagamemaster (new).** Game design knowledge as on-demand files. `SKILL.md` is a small map of ten areas (balance, combat and mechanics, economy and progression, characters and factions, quests and levels, lore and worldbuilding, AI and difficulty, multiplayer and meta, playtesting and telemetry, game feel and UX); the agent reads only the one to three files a task needs. The first file, `references/balance.md`, is an original synthesis of the method in *Game Balance* (Ian Schreiber and Brenda Romero, 2021): anchors, curves, cost curves, shadow costs, payoff matrices for counters, combat math, asymmetric factions, feedback loops, luck and skill, economies, difficulty, simulation and telemetry, a red-flag list and a one-page `BALANCE.md` template. The other nine areas get a file when a book has been read for them.

- Three new packs, each pinned to one commit and installed per repo (`install --pack <id> --project .`), none global: **ComfyUI Custom Nodes** (`comfyui-nodes`, Engineering: 9 skills from `jtydhr88/comfyui-custom-node-skills`, without its `skill_test_nodes/`), **Claude Plugins** (`claude-plugins`, Engineering: 59 of the 62 skills in `anthropics/claude-plugins-official`; `frontend-design`, `skill-creator` and `onboarding` stay with the packs that had them, and the `access` and `configure` skills of the Discord, iMessage and Telegram plugins install as `discord-access`, `discord-configure` and so on) and **Trading Skills** (`trading`, Finance: 74 skills from `tradermonty/claude-trading-skills`). Each has a setup guide in `sigmasetup/references/packs/`: `claude-security` is licensed for Claude Code only, a connector skill loads without its connector, and the trading guide sends the model to free sources where a skill asks for a paid key.
- A pack source's `rename` leaves a file name alone: `access.json` stays when the skill `access` is renamed.

### Changed

- **`sigmafinanceman` (v3.2).** `98,528 -> 101,822 / 102,000` `o200k_base` tokens (owner lifted the 100k cap for the 30-day pulse). Web workspaces (Gemini Canvas, Claude Artifacts and Cowork, ChatGPT Canvas and Code Interpreter) count as full hosts and iterate deliverables across turns; Austrian EPU vs GmbH vs FlexCo math (EStG §10 profit allowance, GSVG §25a year-3 SVS catch-up, 44.175% KöSt plus KESt, director pay ASVG/GSVG, FlexCo value shares); FX hedging with carry cost; refinancing break-even with HIKrG §20 prepayment caps; a live 30-day pulse (query fixing, parallel fan-out, recency and engagement scoring, reciprocal-rank fusion, cross-platform convergence, a nothing-solid floor, prediction-market odds) distilled from `mvanhorn/last30days-skill`; job-board and patent signals.
- **`sigmafinanceman` (v3.1).** `93,332 -> 98,457 / 100,000` `o200k_base` tokens. Adds outlier compounders and the pessimism trap (sourced mentor records from the VC course: Buffett, Munger, Lynch, Simons, Druckenmiller, Soros, Sleep, Leonard, Anderson; power-law single bets; four tests for forecasting above the market rate; a worked two-DCF answer), customer, supplier and competitor concentration checks, activist value creation vs extraction, marriage and divorce asset protection (EheG §§81–98, prenups, red-flag checklist), and initiation coverage in web chat; `data_bank.json` is optional everywhere and only for multi-subagent books. Fixes `fin_svg`: `football()` labels no longer overlap at `390px` or `1280px` and follow the chart's `fmt`; print CSS wraps wide tables instead of clipping; `fmt("num")` prints `0.10` and `12,345.60`; `football()` survives all-missing ranges and shortens a long marker label to fit. Section caps rebalanced; the total cap stays `100,000`.
- **`sigmafinanceman` (v3).** Full single-file portable flagship (`~95.0k / 100,000` `o200k_base` tokens, exact per-topic caps enforced in `test/sigmafinanceman.test.js` with LF normalization & `REQUIRE_TIKTOKEN=1` merge mode, 161-entry synced Legend with 0 duplicates/unused, 0 new guardrail prohibitions). Adds Two-Gear routing (**Gear 1** preserves the 4-call/120s phone & everyday gate; **Gear 2** lifts the cap for 100-stock multi-stage screening funnels, 10-step institutional deep dives, portfolio swaps, and 30–100+ page subagent PDF reports via frozen `data_bank.json` + separate `chart_manifest.json`), organic host tool discovery (`finman.py`, `matplotlib`/`mplfinance`, `Kronos`, `Three.js` WebGL, `HyperFrames` video, cloud compute), distilled mental models from 92 investing books + 49 personas + full prompt library, China/HKEX/ADR/VIE & EM playbooks, asymmetric high-risk baskets, GICS 11-sector KPIs, TAM/7 Powers/moat durability, Private Equity (LBO/PME/DPI), private credit/infra/structured-note unbundling, small-business SDE, salary/equity negotiation (Austrian KV/All-In/`EStG §67a`), Willhaben resale & 4-year car FV matrix, FlexCo (`FlexKapGG §9`), Canada TFSA/RRSP, 32-chart & 16-table financial galleries, and full living-human voice rules verified by `gpt-6.2-sol` medium blind A/B audit.
- **`sigmafinanceman` (v2).** Single-file portable skill (`~57.5k` o200k_base tokens after `-38%` zero-bloat compression under the `100,000` cap, no `references/` folder, works from offline phone chat to coding CLI) covering eleven topics with per-topic token caps enforced in `test/sigmafinanceman.test.js`. Adds answer-first routing (`<= 2` questions only when a missing fact flips the verdict), a top-of-file Execution budget & Stop-and-Write Gate, a 12-market global primary filing directory with cross-border WHT rules, a deep audit of all 7 valuation/tax/asset/personal-finance topics, `390px` mobile-safe visual CSS/SVG rules, and `scripts/finman.py` + `fin_data.py` visual, currency, SEC-provenance, and PPTX fixes plus a shared 2-failure/host & 45s pre-header socket-abort HTTP budget (`--principles` reads tags from `assets/masters.md`).
- **sigmasetup asks one more question:** where the repo's review board is (the page where the owner answers and grades). The answer goes into `docs/agents/issue-tracker.md` of the repo being set up.

- **sigmacreate: three host facts and one pattern.** Descriptions are now written short on purpose: every installed skill's description loads on every turn, and Claude Code and Codex cut the list when it outgrows its share of the context. `SKILL.md` stays under 500 lines. A skill that holds a field of knowledge is built as a small map plus one file per area, read on demand. Antigravity can load a shared skills folder through `~/.gemini/config/skills.json`.

- **Every outside pack moves to its newest upstream version.** 24 commit pins move with `npm run packs:update`. Two tags move by hand: HyperFrames `v0.9.101` → `v0.10.10` and last30days `v4.7.0` → `v4.9.0`. Three new skills come with them: `perfect-docs` (Matt Pocock), `fix-layout-shift` (Emil Kowalski) and `threejs-aaa-vfx-builder` (Three.js Games). No upstream repo dropped a skill or went missing. Ponytail stays at `v5.3.3`, already its newest release, and MiniMax H3 follows its head.

### Fixed

- `packs:update` no longer lists a skill twice when one pack has a broad source and a narrower one inside it. Claude Plugins reads `plugins` and `plugins/claude-security/skills`. The broad source had picked up the six `claude-security` skills too, which would install them without the plugin's `LICENSE` and `NOTICE.md`. A skill inside a sibling source's path now stays with that sibling.

## [0.33.0] — 2026-11-30

### Added

- **One harness file for every skill.** `registry/harnesses.md` is the one source for how each harness (Claude Code, Codex, Antigravity, T3 Code, Cursor, OpenCode, pi, Gemini CLI) starts, messages and stops agents and runs headless. It holds the T3 Code `acp-mcp-call delegate_task` bridge for Antigravity threads that lack the tool, and the `agy` 1.5.17+ 1x/4x quota rule. `npm run harnesses:sync` copies it into sigmaloop, sigmaship, sigmaclimb, sigmacourse, sigmareview, sigmadebug and sigmacreate, so each still installs alone.

### Changed

- The copied T3 and quota paragraphs in sigmaloop `hosts.md`, sigmacourse `hosts.md`, sigmaclimb `run.md`, sigmaship `review-round.md` and sigmacreate are gone; each links its `harnesses.md`.
- `test/harnesses.test.js` fails when a copy drifts, a target skill stops linking it, the source loses a fact, or any other skill file repeats the quota rule or the bridge.

## [0.32.2] — 2026-11-29

### Changed

- `sigmacourse`: lessons from an interactive 3D course built in five versions. Delivery now fixes one shared look and narrator voice before the first part, counts only the first load against the budget (heavy files load per part; a budget that forces fakes is the defect), saves progress with one visible restart, and has the builder and a fresh reviewer look at full-size phone, desktop and close-up screenshots beside real reference pictures. The build method prefers real open-licensed assets over code-built stand-ins, keeps narration optional and captioned with clips keyed to their text, and gives each part time for two or three render-look-fix rounds. `lessons.md` adds nine lessons (21 to 29) with their evidence; variety adds a "real record beside the model" shape and "find it on the model" and "two learners at once" tasks. A new test checks that every numbered `lessons.md` pointer resolves.

## [0.32.1] — 2026-11-29

### Changed

- `sigmaloop`, `sigmaship`, `sigmaclimb`: verified host facts against T3 Code 0.1.13, Antigravity CLI 1.5.16–1.5.20 / App 2.36.0, Claude Code 2.1.332, Codex 0.172.0, and Gemini CLI 0.71.0. Added explicit 1x-quota guidance for Gemini 4 subagents in T3 Code and Antigravity: use `delegate_task` (1x ACP) for command/worktree workers and built-in `invoke_subagent` (`self`/`research`) for short read-only lookups; never pass `--agent <name>` or invoke custom `.agents/agents/*` / plugin agents (`agy` 1.5.17+ bills them at 4x quota). Documented Claude Code `/goal` trust/hooks requirements and new bundled `/ship`, `/steward`, `/verify`, `/run`, and `/batch` skills, T3 Code PR-watch parent ownership and durable TypeScript Workflows, and Antigravity 1.5.16–1.5.20 ACP fixes.
- `sigmacreate`: updated Antigravity global skill discovery for CLI 1.5.16+ and App 2.36.0+ (`~/.agents/skills/` is now read alongside `~/.gemini/config/skills/`, with `~/.gemini/config/skills/` taking precedence).
- `sigmadebug`: each topic is now one short card: the decision as the title, then Why, Done, Left and Pick. Done holds the state now instead of replaying "what I said / what you answered", and each option says what it costs and whether it can be undone. The voice rules fit in one paragraph, the Algorithm quotes became one line, and the skill is shorter.

## [0.32.0] — 2026-11-27

### Added

- Four new packs, each pinned to one commit and installed per repo (`install --pack <id> --project .`), none global: **Three.js Graphics** (`threejs-graphics`, Media: 28 skills from `scottstts/Threejs-Awesome-Graphics-Agent-Skills`, with `threejs-skill-router`), **Three.js Games** (`threejs-games`, Media: 9 skills from `majidmanzarpour/threejs-game-skills`, routed by `threejs-game-director`), **pstack** (`pstack`, Engineering: Lauren Tan's 59 skills from `cursor/plugins`, its generated Claude Code tree `harness/pstack/claude-code/skills`) and **Karpathy Guidelines** (`karpathy`, Engineering: `karpathy-guidelines` from `multica-ai/andrej-karpathy-skills`). Matt Pocock's pack owns `tdd` and `teach`, so pstack's install as `pstack-tdd` and `pstack-teach`, and every call to them in pstack follows. A renamed id that is a plain word changes only where it is written as a name (`/teach`, `` `teach` ``, `**teach**`, `name: teach`), never in prose. pstack's subagents (`poteto-agent`, `comment-sicko`) are agent files, not skills: its guide says to get them from the upstream Claude Code plugin.
- A pack source's `licenses` may name a file below the repo root; it lands in each skill folder by its file name (pstack's licence is at `harness/pstack/claude-code/LICENSE`).

### Changed

- Every pack moved to its source's newest version on 2026-11-27: 10 commit pins by `npm run packs:update` (Matt Pocock, Impeccable, Diagram Design, Taste, Anthropic Engineering, Agent Skills, Caveman, Marketing Skills, I Have ADHD, Monorepo Doctor, which gains `polyrepo-tax`), HyperFrames `v0.9.101` and Last 30 Days `v4.7.0` by hand. The other 19 pinned packs were already at their newest commit or release.

- `sigmaclimb` is rebuilt, delete first: ten reference files become four (`grill.md`, `run.md`, `loop.md`, `examples.md`), `SKILL.md` goes from 1,866 to 1,409 words, and the template goes from 39 files to 8: one tool, `climb.py`, beside `climb.md`, `project.json`, `results.tsv`, `ideas.tsv` and `progress.py`. What changes for a run: (1) No model judges content. The measurer is a script (a reproducible metric, a diff, a mechanical check) or the owner picking blind pairs. (2) One agent or a crew is the owner's choice, the first question of the grill; in a crew one orchestrator owns the run's files and the champion, and only it promotes. (3) The loop cannot hang: the grill sets a time budget up front, `climb.py run` kills a step at `budget.step_seconds` and a pass at `budget.pass_seconds`, a killed step is a CRASH, and `climb.py status` prints `LOOP RUNNING`, `LOOP STALLED` or `LOOP FINISHED`. (4) A run can have no end date: it stops when the owner writes a `STOP` file. (5) No person, machine, account, model or project is named anywhere in the skill; the case study and the lessons file stay only as general rules in `examples.md`, which now works two loops side by side: a model on a GPU and a two-minute stock pitch. Rented compute goes through `sigmacollab`.
- `sigmaloop`: two host facts in `hosts.md` follow the vendor docs again. `t3 service install` also works on Windows, while the user is signed in. A self-paced Claude Code `/loop` turn that schedules nothing ends the loop; the extra wake about 20 minutes later needs `CLAUDE_CODE_LOOP_KEEPALIVE=1`.
- `sigmacourse`: the eight places where its text left a first user stuck, found by a run on a ten-minute toy course, are fixed. (1) A spec is written when the user asks for one, with only the lines the course has answers for; queue and check script, run file and goal prompt, and the decision map are three rows of the step table, each with its own condition. (2) Each file in the repo layout names the step that writes it. (3) The ability map is data, one row per node, read by a script you write; an end line is the last node of its chain and a part teaches one node. (4) A unit is accepted when its checks pass and its review row holds `PASS <unit> <reviewer> <date>`; with no second agent the review stays held and the report says so. (5) `check.py --unit <id>` checks one unit. (6) Plain text gets the learner's path check only. (7) Practice minutes are tries times the time of one try. (8) A promised result with no base rate says "no number found". The text shrank while the fixes went in (404 lines before and after, 7,197 to 7,195 words).

## [0.31.8] — 2026-11-26

### Changed

- `sigmaloop`: five rules from a long multi-worker run whose integration phase took three quarters of the time. (1) Integration and final gates are sharded across the fastest free slots, and a slot whose work is fetched and that no fix or shard waits on is stopped, its rented machine deleted, in the same turn. (2) One review round per track, then the track merges at once; a cheap smoke on real inputs fails fast on a runtime error, a missing file or a fallback taken before any slow gate, and the second review round goes to the integrated build. (3) Every gate and its harness passes on the base branch before the first track merges, and a gate's cache key covers the inputs that gate reads, not the whole repo. (4) Shared fixtures are put in place once before the first worker starts, and every worker's start message carries one rule: end your turn only after every build or check you started has exited. (5) The orchestrator reads `crew.md` and `qna.md` only when a worker reported or the watchdog fired, and the handoff's Live State is about 15 lines.
- `sigmaloop`: the text shrank while the rules went in (533 to 523 lines, 9,002 to 8,995 words, still 5 files): `SKILL.md`, `briefs.md`, `hosts.md` and `loop-file.md` no longer say the same thing twice.

## [0.31.7] — 2026-11-26

### Changed

- `sigmaloop`: three shapes and half the text. `sigmaloop S`, `M` or `L` with a few sentences writes the loop file and the prompt at once: S is one agent with no sub-agents, M an orchestrator and 3-4 workers on a git worktree each, L an orchestrator that only writes specs and steers, with 5 workers on a rented machine each (`sigmacollab`). Plain `sigmaloop` still asks one round, now 9 questions in `SKILL.md`, and the loop file keeps the reply verbatim under `## Answers`.
- `sigmaloop`: the crew is one or two models and every worker slot builds, reviews or fixes as needed; the four-role model table and the clerk are gone. Open items are packed into one track per slot, and a track keeps its session through review fixes, so its context is paid for once.
- `sigmaloop`: two optional crew files (`crew.md` for traps and shared contracts, written only by the orchestrator; `qna.md` for worker questions with the default they work on), an optional 15-minute watchdog for the case that every worker hangs at once, and one gate that looks at the real output when the work is seen or heard.
- `sigmaloop`: 14 files became 5. `references/hosts.md` now holds every host (one shared `/goal` skeleton, one table for workers, warm messages and the watchdog), `references/briefs.md` holds the brief method and contract, and `references/lanes.md` (three levels of managers, the owner page cards, the spend meter) is deleted with `questions.md`, the six `host-*.md` files, `brief-method.md` and `prompt-contract.md`.
- `sigmaloop`, T3 Code: every worker that runs commands is a `delegate_task` child. Native Antigravity `invoke_subagent` workers stalled 60 s on shell commands in one run; the line that allowed them is gone. Also new there: the `once` schedule type, and `runtimeMode` left out so a child inherits Full access.
- `sigmaloop`, Claude Code: the watchdog is `/goal`'s own check-in (`CLAUDE_CODE_GOAL_CHECKIN_MINUTES`), not a second timer.
- `sigmacollab`: a crew of parallel workers gets one Colab runtime each and sends work back as a `git bundle`; a runtime's SSH session limit depends on the plan (`429` past it), so drive it with `colab exec`.

## [0.31.6] — 2026-11-26

### Changed

- `sigmasetup`: the git guard now covers Antigravity too. One `install` writes the Claude Code hook (`.claude/settings.json`) and an Antigravity hook (`.agents/hooks.json`, `run_command`, decision JSON on stdout); `remove` takes both out, `status` names a missing half. Proved live with `agy` 1.5.16: `git reset --hard` denied, `git status` ran.
- `sigmacreate`: a machine skill also goes to `~/.gemini/config/skills/<name>/` as a real copy (Antigravity reads neither `~/.agents/skills` nor a junction), with an `agy -p` proof line.
- `sigmadeeplook`: flags `.agents/hooks.json` as `HOOK-OR-MCP`, like `.claude/settings.json`.
- `sigmaask`: names `/name` for Antigravity and `$name` for T3 Code.

## [0.31.5] — 2026-11-26

### Changed

- `sigmaloop`: warm-steer the existing builder thread (`t3_thread_send` / resume) on small P0–P2 review findings instead of spawning a cold new agent when supported, wrap recommended numeric defaults in `<...>` placeholders in `references/loop-file.md`, add a serial-bottleneck guard to `## Limits`, and tell workers to read only the relevant section of a large `DESIGN.md` (> ~1,000 words).
- `sigmaship`: read only the relevant section of a large `DESIGN.md` (> ~1,000 words), keep new unit tests lean and fast at the public seam (`new test LOC <= src LOC` when practical; skip redundant micro-tests), and run only changed-since-step-4 checks during self-review instead of re-running an unchanged green full suite.

## [0.31.4] — 2026-11-26

### Changed

- `sigmaloop`, `sigmaclimb`, `sigmaship`, `sigmadebug`, `sigmareview`: add Musk's literal 5-step Algorithm at the top of each `SKILL.md` (before step 1).
- `sigmaloop`: upgrade `references/questions.md` so every one of the 10 grill questions offers `Recommended:` and `Alternative:` options (with option 3 always custom), explicitly covering slots/parallel workers, checkout & PR strategy, models per role (including taste), Colab VM count, and decoupled architecture (flat dependency graph max depth 2) with fast `< 2s` unit tests and max 2 review rounds.

## [0.31.3] — 2026-11-26

### Changed

- `sigmaloop`: raise the `handoff.md` cap from `<= 100` lines to `<= 300 lines` (`<= 30 KB`) with a two-part structure: **Live State** (overwritten in place each turn: active jobs with VM/PID/worktree, open blockers, owner steps, exact resume command) and **Shipped Ledger** (compact 1-line-per-commit summary of accepted milestones and gate status, compressing old verbose turn logs instead of dropping shipped commit SHAs or active blockers).

## [0.31.2] — 2026-11-25

### Changed

- `sigmaloop`: tighten defaults — max 2 review rounds per cohesive vertical work package (clean round ends it; fix P0–P2, drop style nits), fast unit tests (< 2s target, `new test LOC <= src LOC`, heavy full-corpus checks in dedicated gate runs only), immediate provider-family drop from the Crew table on a single domain/policy refusal instead of retrying, configurable Google Colab compute (standard low-RAM or High-RAM VMs, recommended default 2) in the question round, and a crisp <= 100-line live-state handoff rewrite replacing the 60 KB cap.

## [0.31.1] — 2026-11-25

### Changed

- `sigmaloop` upgrades Antigravity (`agy` 1.5.14–1.5.16 and T3 Code 0.1.12) to a first-party harness with its own `/goal` skeleton, `schedule` watchdog (`TimerCondition`), `invoke_subagent`/`/swarm`/`/run-workflow`, `--mode auto` default, `-r`/`--resume`, `~/.agents/skills`, native T3 `/goal`, and `$env:T3_ACP_MCP_CALL` PowerShell fallback; removes outdated `agy` 1.4.2, manual `ProcessStartInfo` ACP bridge, and "Claude or Codex only" workarounds.
- `sigmacollab` now takes Google Colab first, then boat.dev (what Colab cannot hold), then vast.ai (a GPU Colab refuses, or a job its rules forbid). The order was Colab, vast.ai, boat.dev. With a plan that pays Colab units, Colab's CPU also costs less than a paid box. The text moved; no line was added to the skill.
- Your personal instructions for a skill now live in one file outside every skill folder: `~/.agents/.sigmaskills/custom/<id>.md` (a project: `<project>/.agents/.sigmaskills/custom/`). Every install, update and replace writes them into the block of every copy, Antigravity's copied folder included; a linked folder shows the canonical copy. An edit typed into a block is taken into the file on the next run. The first run moves your existing blocks into the files; a second, different block is saved beside the file under a dated name. Nothing is deleted. See ADR 0008 (#407).
- `status` no longer counts a personal block or a local description as drift (#407).
- `sigmaloop` for a run with lanes: a lane manager pulls its own next ticket, spend is counted per account, workers can run on another machine, and an item too big for one worker goes through `to-spec` and `to-tickets` first. Its lines were swapped, not added.
- `sigmacreatearena` Grid mode shows each option's name and all its sidecar data (setting, seconds, cost, source). Only the pairs of Arena stay blind.

### Fixed

- A run that replaced two folders of one skill (the canonical copy and Antigravity's copy) kept no backup: each backup's prune deleted the other. One prune per run now keeps every backup the run made, and two backups in the same millisecond get two folders (#407).
- `update` no longer stops on `copy-disagreement` when copies differ only in their personal blocks or line endings, and a copy with CRLF line endings is no `outside-change` (#407).
- A recorded copy with an empty block gets your lines on `update`, also when the skill itself did not change (#407).

## [0.31.0] — 2026-11-24

### Added

- **Engineering Kit** (`engineering-kit`, Engineering), a single-skill collection pack starting with `inference-optimisation` from `sybil-solutions/inference-optimisation-skill`, pinned to commit `fda968e` (#411).
- `sigmaclimb` adopts the core practices of `inference-optimisation-skill` in a few lines: physical/practical ceilings before optimizing, machine/power-state locking and bracketed control-candidate-control runs for restarts in `SKILL.md`; serving ceilings, a 7-step lever order, unified-memory accounting, real-usage token counting, concurrent full-length KV soak, drain-before-stop and clean-build qualification in `references/example-model-serving.md` (#411).

### Changed

- The global set (`CORE_PACKS`, the `core` preset) adds Engineering Kit so the land-step sync puts `inference-optimisation` on every machine (#411).
- sigmaloop: the loop file has no "Do not" list. Limits are three lists: the owner's orders (quoted, dated), mechanical guards (each with the fault it prevents) and scope notes, which ban nothing. When no rule decides, the run takes the option that keeps work moving and can be undone, not the safer one. A technical obstacle is never a card and never a park. The owner's newest message rewrites the file's sections it changes. The stop line counts open, closed, parked and needs-owner apart. After the last review pass the builder fixes and lands; a ticket parks only after failed fix tries. One shared checkout commits by path. The question round asks which machine runs the work, how many reviewers run at once, the review passes and the fix tries. SigmaLoop runs SigmaFreedom's lint on the file it writes (#412).
- sigmaloop host notes: T3 Code threads on Antigravity reach the T3 tools only through the ACP bridge; a finished child wakes the parent; `steer` reaches a running turn (seen in one run) (#412).
- sigmacollab: `references/long-jobs.md`, big uploads, streamed output, a Windows program under Wine, a Windows test suite on Linux (seen in one run) (#412).
- sigmasetup: a section sync removes a line the master once held and later dropped; before, the line stayed in every copy as "repo-only". The master is cloned with its history (#412).

## [0.30.0] — 2026-11-24

### Added

- `sigmacollab` reads a refused runtime: what `400`, `412` and `503` say and the next step for each. It stops a job's own idle runtimes before a big card and asks for a refused card once more at most, never in a loop. It names the plan manager's account as the one with the units, and Colab Enterprise as paid compute (#405).
- Two packs that each hold several one-skill repos: **Design Kit** (`design-kit`, Design: `logo-design`, `lieflat-charts`) and **Motion Kit** (`motion-kit`, Media: `pixel2motion`, `line-art-animation`), each source pinned to one commit (#408).
- `sigmataste` lenses learn from six design skills: charts catch a cut bar axis and a boxes-and-arrows explainer that a real machine would explain better; motion catches the sine bob and the sliding foot and takes timing from the brand's energy and tone; only-this-one catches invented proof, builds a page from its category's own sections and tests a logo at 16 px, one colour, reversed and beside its rivals; spent defaults adds a card in a card, emoji icons and drawn browser windows. Credited in `sources.md` (#408).

### Changed

- The global set (`CORE_PACKS`, the `core` preset) adds Anatomy, Hallmark, Design Kit and Motion Kit, so the land-step sync puts them on every machine. The Anatomy and Hallmark setup guides name what reaches the network: the gallery pull request and the optional `TOGETHER_API_KEY` (#408).
- `sigmacollab`'s card record holds the 24 Nov 2026 test: T4 High-RAM, L4 and G4 (RTX PRO 6000) start in 6 s, the A100s and the H100 answer "Service Unavailable", TPU v6e-1 gives no answer or "Bad Gateway". The skill tells a job to give the CLI a long request timeout and to pick a second card before it starts (#398).

### Fixed

- `--agent detected` installs for every host found in your home, so a host added after the first install, such as Antigravity (`~/.gemini/config/skills`), now gets the skills.
- A copy-only folder (`~/.gemini/config/skills`, Antigravity) in an install no longer turns every other host folder into a copy. The others stay links, and the update after it no longer stops on "wrong-target".

### Known issues

- A host folder that holds a copy of a skill (Antigravity, `~/.gemini/config/skills`) still gets an empty personal-instructions block; a linked folder shows yours. The fix is #407, not in this Release.

## [0.29.3] — 2026-11-23

### Changed

- Three skills joined others, no feature lost: `sigmabrief` is now the Briefs part of `sigmaloop` (its method and prompt contract moved whole into `sigmaloop/references/`), `sigmahuman` is the humanize mode of `sigmawrite` (`references/human.md`, with its patterns, lanes, fact check and upstream sync), and `sigmaboat` is the boat.dev part of `sigmacollab` (`references/boat.md`). Each old name is on the retired list and its words still start the new skill. The Sigma pack has 22 skills (#398).
- `sigmaloop`'s loop file names the four states of a ticket (ready, working, reviewing, landed), the builder ticks its own box where the to-do is, and the landing shape: one feature branch and one PR for all tickets by default, a PR per ticket when asked (#398).
- A full `update` removes the retired skills it owns (an edited copy is backed up first) and drops the lock entry of one already deleted. A retired folder it has no record of, or a git-tracked one, stays and the output names the line that removes it, also when the project has no lock. Before, update left retired skills in place, so old names stayed installed (#398).
- Old names left the skill texts: `sigmatour`, `sigmamusk` and `sigmaclimb` no longer answer to `sigmafork`, `sigmarefactor`, `sigmareset` or `sigmaspeedloop`. `sigmamusk cut` names duplicate pruning and the count without Git or `laloc`, the two steps only `sigmarefactor` spelled out (#398).
- No skill text names a model: the last few (an eval note, a proxy example, arena anchors) name a role or a kind. `sigmaship` and the tstack setup guide no longer carry one harness's CLI flags and settings path (#398).
- Every pack moved to its source's newest version: 12 commit pins by `npm run packs:update`, hyperframes `v0.9.86` and last30days `v4.6.0` by hand (#398).
- `sigmaask`'s catalog is written one line per skill with descriptions cut to 100 characters: 91 KB for 658 skills, was 110 KB for 578 (#398).
- New packs `gamedev` (gamedev-skills/awesome-gamedev-agent-skills: 79 game skills for 12 engines and a router, Apache-2.0) and `monorepo-doctor` (santoshyadavdev/monorepo-doctor: a read-only JS/TS monorepo audit and its cleanup flow, MIT, Node 22.5+). A pack source may name `licenses` (root files copied into each skill folder, as the design-md transform already did) and `rename` (a pack-unique name for a skill another pack owns; every Markdown mention in the source follows): gamedev's `performance-optimization` installs as `game-performance-optimization`, so its router's routes resolve. `packs:update` fails a router that names a skill its pack does not install (#398).
- `sigmacollab` takes Google Colab first, for a GPU and for a CPU job, then vast.ai for a card Colab refuses or times out on, then a boat.dev box for what Colab cannot hold (#398).
- `sigmaloop`'s review rule names the reviewer as a role with no count and no queue; the builder fixes each finding and answers one it holds wrong with the command that shows it; the round limit is a variable of the loop file. In the one-branch mode each ticket is its own sub-issue of the spec issue, closed by its builder after its branch is merged. A reviewer's diff, in `sigmaloop` and `sigmaship`, leaves out the paths the repo names as the owner's content (#398).
- `sigmaclimb`'s box scripts read the served model (checkpoint, revision, folder, served name, parsers) from `box/model.env`, the one place; a placeholder stops them with the name to set (#398).

### Fixed

- Pack sources are checked out with `core.autocrlf` off, so installed files are the pinned bytes on Windows too; the cache key changed once so older converted checkouts are not reused (#398).
- `update` also finds a retired skill folder under a host's skills folder (such as `.claude/skills`), tracked or not, and prints its removal line (#398).
- `sigmasetup`'s `house.mjs` did nothing and said nothing when its folder was reached through a symlink or junction (an installed skills folder can be one): its start check compared the link path with the real one. It compares real paths now (#398).
- `sigmasetup` no longer writes a house file the repo lacks without a yes: `apply` writes the drifted rows, and a missing one (such as another project's `DESIGN.md` in a new repo) only when `--add` names it. The skill asks once per missing file, default no (#398).

## [0.29.2] — 2026-11-23

### Changed

- `sigmacollab` runs one job on rented compute and proves it gone. Google Colab comes first (CPU, High-RAM, GPU, TPU, paid in plan units): it shows the price before the start, carries Colab's rules, and ends on `colab sessions` without the job's runtimes. vast.ai is the second provider, for a card Colab refuses. Both run through their own CLIs (`colab`, `vastai`), so the skill needs no lab wrapper; `sigmaboat` now names the `boat` CLI first too. `sigmavast` is now a pointer to it; its card notes hold a one-minute test of every accelerator (#390).
- The HyperFrames pack moves to the newest release, `v0.9.70` (was `v0.9.65`); the Three.js pack is already at its newest commit, `0e18186`. Both stay optional: `install --pack hyperframes --project .` and `install --pack threejs --project .` put them into one repo, and neither is in the global set (N521).
- `sigmaresearch` reads a user's newest X posts through the X API with the user's own key (app-only bearer, paged by `next_token`). A logged-out profile page shows no posts, also in a stealth browser, so the old routes could not list a timeline.

### Fixed

- `uninstall`, `uninstall --all` and the wizard's remove step keep a skill folder that git tracks: the repo commits it, so the repo owns it. On 18 Nov an `uninstall --changed backup` deleted five committed skills from a course repo. `--skill` stops with `git-tracked`, `--all` skips that skill, and a pack skill reports `committed in git; kept`. A test installs three packs into one repo and shows another repo and the global skills folders unchanged byte for byte.
- The global set is one line, `CORE_PACKS` in `src/packs.js`. `uninstall --global --non-core --yes` follows it for the Sigma skills too: take `sigma` out of the line and it removes them. The installer guide says how to add, remove and level a global pack.

## [0.29.1] — 2026-11-18

### Changed

- `sigmaship`: the builder reviews its own work. It reads its full diff and runs the change; no second agent starts. Say "with review" or "reviewer: <model>" to get review rounds. (#372)
- Skill knowledge that the less-hardcoding rewrite (#368, #369, #370) cut is back: `sigmaresearch` lists concrete places to try per platform again, `sigmafreedom` again says it never refuses or softens what the owner asked and lists the ban words to sweep, `sigmahuman` keeps the five strongest tells in its card, `sigmaclimb` names the held-out modes and self-test. (#372)
- `sigmamusk`, `sigmataste`, `sigmareview` and `sigmaimprove` work combined with a build skill: invoked together, each brings its principles into that run, with no extra step, file, issue or hand-off. (#372)

## [0.29.0] — 2026-11-18

### Added

- `sigmaask`: ask which skill fits a job and what comes next. It answers with a flow, such as `SigmaImprove → issues → SigmaShip`, and the exact thing to type. It looks at your machine first: which hosts you have, where skills are installed, what is out of date, retired or installed twice. Then it gives the install line for anything missing. It knows every pack in the registry and searches the web for the rest.
- `manifest.json` names the skill that replaced each retired one (`replacedBy`).

### Changed

- Skills that read or reach something now treat access as an open question, not a closed list. When a known route fails, `sigmaresearch` finds 2-3 other ways to the same facts and logs which one answered. Its route catalogue is a source of ideas, and the owner's signed-in browser works through any browser tool your host has. `sigmadeeplook` falls back to the tools you already have when `look.py` cannot read a file. `sigmaboat` and `sigmavast` try other routes when a command or a provider fails, and read the docs through context7, a web search or `--help`. The four cards are 2,029 o200k tokens smaller. (#370)
- Skills that write for or run on an agent harness now find it instead of assuming it. `sigmaloop` detects your harness, asks once when it cannot tell, and reads the docs of any harness its host files do not cover (the context7 MCP, a web search, a fast research subagent). `sigmaship` (the reviewer), `sigmaclimb` (the long run), `sigmabrief` (worker steps), `sigmacreate` (install and proof), `sigmasetup` (hooks) and `sigmacourse` (the host step) do the same. Host tables stay as tested examples. The seven cards are 1,657 o200k tokens smaller. (#368)
- Nine more skills trade fixed routes for a goal plus judgment. `sigmareview` and `sigmaimprove` reach a target or a leader another way when the first fails, and `sigmaimprove` uses any tracker it can reach. `sigmadebug` starts workers the way your harness does, and a proxy model through whatever route reaches it (`references/proxy.md`). `sigmataste`, `sigmatour` and `sigmamusk` use the render, fetch and tracker tools you have, with the old ones as examples. `sigmafreedom` finds the docs your harness loads, not a fixed file list. `sigmahuman` and `sigmacreatearena` drop text that repeated their references. The eleven cards are 2,014 o200k tokens smaller; `sigmawrite` and `sigmacorrect` were already lean and stay as they were. (#369)

## [0.28.0] — 2026-11-18

### Added

- `sigmafinanceman` is back (#349). Its DCF gives a bear, base and bull value and a reverse DCF (the growth and margin the share price implies), and each run writes a page in the DESIGN.md look that walks through the method in ten steps.
- `sigmafinanceman` values any investment, not only a listed company: dividends, startups and cap tables, purchases (buy, lease or rent), homes, gold and crypto, collectibles, bonds and funds (#353).
- `sigmafinanceman` answers any money question, trades, options and taxes included, on any OS and host; with no code it works the model by hand (#355).
- `sigmasetup` is back (#351). It syncs your house files (`ENGINEERING.md`, `DESIGN.md`, an `AGENTS.md` section) from your masters with `house.mjs check`, `apply` and `undo`, and sets up each installed pack from its guide.
- Ten new packs: Anthropic Engineering, Agent Skills, Caveman, Claude Red, Dev Browser, Emil Kowalski, Marketing Skills, LinkedIn, I Have ADHD and Baoyu (#350).
- Every pack has a category (Engineering, Design, Media, Research, Marketing, Finance, Productivity). `/design` in the wizard filters by it, and `list --packs --json` carries it (#350).
- `sigmaresearch` reads arXiv and SEC EDGAR, and reads an X post through vxTwitter and oEmbed when the first routes fail (#347).
- A new agent host: Grok Build (`.grok/skills`) (#361).

### Changed

- The wizard has a new look: one vertical flow, a finished step folds into one line, an open pack draws its skills as a tree, and the summary fits 80 columns (#343, #354).
- The wizard's first screen shows the scope (Project or Global), what is installed there, and how many skills the other scope holds; `s` switches the scope (#343, #344).
- A pack row says what you have: `✓ installed`, `● picked`, `will update` or `✕ will remove`. `u` and `x` go straight to an update or removal review (#354).
- The first step lists whole packs, then the one-skill sources under their category. The topic headings from 0.27.3 are gone (#342, #350).
- When two packs ship the same skill name, the earlier pack keeps it: `code-review` and `prototype` stay with Matt Pocock, `test-driven-development` with Superpowers (#350).
- Every pinned pack moves to its newest upstream version; HyperFrames to `v0.9.65`, Last 30 Days to `v4.3.2`. The README shows the pins the registry uses (#342, #350).
- `sigmaboat` is one generic skill: a keyless base that is only copied, one box per task, keys injected at the box's start (#345, #352).
- `sigmahuman` takes the rest of blader/humanizer v4.0.0, except the line that would add facts (#346).
- `sigmacourse` measures a persona with a program, never a model judge (#341).

### Fixed

- `sigmafinanceman` fixes every error two expert reviews proved, each with a self-test (#356, #358, #359, #360). Company data ties out to the filings (Coca-Cola's debt was $1.5bn, now $41.6bn), shares are today's count, the workbook matches Python, a missing input reads `n/a`, and the venture, buy-vs-rent, gold and bond models give the right numbers.
- `sigmafinanceman` reads FRED again, and comps take minority interest off the value per share (#353).
- A test keeps `sigmafinanceman`'s SKILL.md and references under 50,000 tokens (#353). Without tiktoken it estimates bytes / 3.5, not bytes / 3, so it no longer fails a skill that is under the cap (#363).
- `guardrail_lint` passes on the whole repo again. `sigmareview` now asks for a confirm before a payload that can destroy shared data, instead of banning the probe (#357).

### Removed

- The Blender pack. Skills you installed from it stay until you uninstall them (#342).

## [0.27.3] — 2026-11-18

### Changed

- The wizard's first step (What) sorts packs under group headings: Core (Sigma, Matt Pocock, tstack); Design and taste (Impeccable, Taste, Hallmark, Design.md, Diagram Design, Anatomy); Engineering (Superpowers, Ponytail, Security Audit, Anthropic); Media and 3D (HyperFrames, MiniMax H3, Three.js, Blender); Research and finance (Last 30 Days, Financial Services). Any other pack, such as Local or a pack from your own `~/.sigmaskills/packs.json`, goes under More. The cursor skips the headings. The name column is as wide as the longest pack name, so "Financial Services" no longer runs into its count (#338).
- The wizard hides a pack with no skills. A pack that cannot be used yet (for example, its folder is not set) still shows, with its note (#338).
- The number keys `1`-`0` pick the first ten packs in screen order, and the number next to each pack matches its key (#338).
- The wizard can update or uninstall everything at once. When skills are installed in the current scope, the first screen says `u update N installed · x uninstall them`. `u` picks every installed skill for an update; `x` marks every installed skill for removal. Enter then goes to Review, which lists them under Update or Remove. Before, this took the CLI (`sigmaskills update`, `sigmaskills uninstall`) or one skill at a time in the wizard (#338).

## [0.27.2] — 2026-11-17

### Changed

- The xAI model is gone from every skill, on the owner's word: no skill gives it a role. `sigmaresearch` searches X through a signed-in browser only, so the `x_search` step is deleted. `sigmaship` and the `sigmaloop` T3 Code host file no longer name it as a provider.
- The xAI coding agent leaves the Agent Host registry: the installer no longer offers it or writes into its skills folder. Skills it installed there earlier stay on disk. The test copy of upstream `agents.ts` drops it too, so that copy no longer matches the pinned revision: `registry:sync -- --fetch` refuses it until the pin moves, and a pin move shows the host as new, for the owner to turn down.

## [0.27.1] — 2026-11-17

### Changed

- `sigmacourse`: the interview finds the real need. It asks only while a wrong guess costs more than the question, and picks its methods by what is still unknown: why chains, the "why now" story, the last time something stuck and the last time the learner quit, two rough samples to react to, a forced choice, a pre-mortem, watching the learner try, and a summary in the user's words. Each method names its source. It plays the whole plan back for a yes before the build, and fixes the plan after the first built part. Gaps found by comparing the skill with a real long course are closed as principles: unseen material for proofs, rubrics for open work, process graded apart from luck, mastery with a retake path, wrong beliefs as nodes, a first sitting that ends with a real task, help when stuck, a recap after a pause, a glossary, and the share of doing time. The level ladder and case axes are now examples, and a teaching item that cannot apply is written "not needed". 395 lines before, 390 after.

## [0.27.0] — 2026-11-17

### Added

- `sigmacreate` (SigmaCreate): makes a new skill by one of two routes. A public skill holds no personal data, and a search for the person's own names and ssh hosts, any Windows or home path, emails, private addresses and keys proves it; a version string like 10.0.26200 is not a hit. A local skill belongs to one project, repo or machine and lands where that agent loads skills. Both end installed, with a fresh agent naming the skill. Built from five creator skills: Matt Pocock's `writing-for-agents` and `write-a-skill`, Anthropic's `skill-creator`, obra's `writing-skills` and OpenAI's `skill-creator`, rewritten with no text copied and linked in the skill. In the default set (#201).
- `sigmacourse` (SigmaCourse) is back in the pack, rebuilt for any size, subject, audience and medium (N49, owner 17 Nov). It sorts no course by length: it writes what the learner can do at the end, maps every ability that needs with its proof task and minutes, and a step table derived from that map decides which steps run (a plan file, a grill, a placement check, spacing, a spec, a queue and goal prompt, personas). Teaching follows the evidence, each step with a check: backward design, worked examples first, practice with feedback, retrieval, spacing, real material, honest prerequisites. Delivery is part of it: one design file, the learner's path on phone and desktop, a performance budget measured in the built course, WCAG 2.2 AA, and a check of the rendered course. The tier table, the fixed shape shares, lesson lengths, batch sizes and the video in every lesson are gone (#333). `references/lessons.md` adds six lessons from the 1,000-hour build (count real content, a format grid is not variety, read what the checks passed, the blind persona mix, one voice per video, check once), and cuts three that had no stored source (the slot-count crew change, the exact row in a brief, the clock). It was retired in 0.24.0; an installed copy is now updated like any other Sigma skill.
- `sigmacorrect` (SigmaCorrect): makes a correction the owner gave twice impossible to need a third time. It finds the repeat, fixes it at the highest level that works (delete the wrong way, a type, a check whose error names the fix, a test, docs last), and proves the check fails on the real past mistake. In the default set, so every Sigma install gets it (#221, idea 3 from pstack `correct`).

### Changed

- `sigmaship`: a blast-radius step before the PR is marked ready. It lists what the change removes or renames, finds the readers outside the diff, and proves by running code the one fact the change is safe because of; the ledger gets a *Blast radius* line (#221, idea 2 from pstack `blast-radius`).
- `sigmadebug`: attack the premise. After a second failed fix on one idea, the plan writes that idea down and tests it before any third fix (#221, idea 5 from pstack `principle-attack-the-premise`).
- `ENGINEERING.md` and `sigmaship`: a correction given twice now becomes a check through SigmaCorrect; a one-time lesson stays one line.

## [0.26.2] — 2026-11-16

### Changed

- `sigmaboat`: `laboat clean --all` deletes every sandbox but the bases, other tools' too, and prints the list first. The skill says to run it only when the owner asks; plain `laboat clean` stays limited to `worker-*` (Thinkcenter_Setup N162).

## [0.26.1] — 2026-11-16

### Changed

- `sigmaclimb` v2 fits any goal and finds more in less time (#321). `SKILL.md` names the seven parts of every loop (target, score, guards, measurer, noise, budget, stop rule) and no field. Phase 1 is an owner interview with a recommended answer per question (`references/interview.md`); every number lives in `project.json` as a rule with its reason. A new Profile phase finds where the score goes, and ideas rank by share x odds, with a code or design change at least every third pass. A pass measures first and runs the quality check only on a stage-1 win (`STAGE1-WIN` is never a KEEP). The champion moves at each confirmed KEEP, and every verdict prints the gain against the champion before and against the start. The measurer can be a script or blind pairs judged by the owner (the share of pairs won is the score). The held-out check is off by default, `advisory` or `required`, answers `PASS`, `FAIL quality` or `FAIL gain`, self-tests on the champion first, and the owner's word promotes (`promote --owner`); the setup that sealed the inputs under a second user is gone. `status.py` measures the loop itself (minutes per idea, minutes from a KEEP to its champion, the share of a pass that measures the score). New: `references/plain-words.md`, `held-out.md`, `examples.md`. The loop uses no sub-agents. The serving example moves to `target.sh` and `quality.py`; `test/sigmaclimb_dry.py` checks the scripts on made-up runs, also on Windows.
- `sigmaboat` matches boat's newest documents (#323). It no longer says "Git Bash cannot run `boat.exe`": boat's docs list Git Bash, `boat.exe` 1.0.100 ran there, and `laboat` runs in it. The worker count is `min(free slots, starts left, ready items)`, because a fork is a start that boat counts per minute, hour and day and never queues. The sizes are named (`small` is half the price). The last step no longer says `laboat clean` leaves only `base-*`: it deletes every sandbox but the bases, other tools' too, so `laboat list` comes first.
- `sigmaboat`: `laboat clean` deletes only the sandboxes `laboat` made. They carry the name `worker-*` (`laboat new` and `laboat fork` set it); the bases and other tools' sandboxes stay. The last step of the skill says so, with no `laboat list` check first (Thinkcenter_Setup N162).

## [0.26.0] — 2026-11-15

### Added

- The README opens with one line per system (macOS and Linux, Windows PowerShell) that installs every Sigma skill on a machine with nothing but Claude Code, and names the second way: skills enabled on a claude.ai account load in every Claude Code session signed in with it.
- `sigmavast` guides an agent through renting a GPU with `lacompute`. It types no card, price or cap: it reads today's offers and the job's needs. With no details and the owner there, it asks one short round (job, length, spend cap, data that leaves); for "do it overnight" or no owner, it takes written defaults and names them. It keeps the teardown proof (`[]`), never prints a raw instance listing (its `onstart` field holds a key), and points to the vast.ai docs.
- `--preset design-pack` installs the design pair, `impeccable` and `taste-skill`, in one flag. The research behind it is in `docs/research/design-pack.md`.
- `sigmacreatearena` gets a Grid mode: the kit page opens on a Grid tab that shows every option of each group at once, names hidden, with a 1-5 rating and a comment under each, saved to `ratings.json`, and a "Copy my ratings" button. Grid is the default; the Arena (Elo) runs only when you ask for a ranking.

### Changed

- The `sigmadeeplook` and `sigmaspeedloop` (now `sigmaclimb`) descriptions start with "Use when", like the other skills. In nine skills the reference files no longer link each other: `SKILL.md` links every reference, one level deep. `sigmaloop` `SKILL.md` now links its six host files.
- `sigmaboat` runs through `laboat`: on the machine it is typed on, `--on <machine>` elsewhere, a machine failure hands over to the next machine, a job failure is never retried. 105 lines became 52.
- `sigmaboat` names where the boat.dev docs are (the live site and the copy the machines keep) and tells the host to pass that line to each worker agent.
- `sigmaspeedloop` is now `sigmaclimb`, a loop for any measurable target: serving speed, a render, a kernel, an algorithm, a training run. The method (one change per pass, a locked scorer, noise first, a quality gate, keep or revert, a chart that names who found each champion) is written for any target, and the GPU and vLLM details moved to `references/example-model-serving.md`. A held-out check is now a required step: sealed inputs the agent never sees, PASS or FAIL only, at every KEEP.
- `sigmaclimb` takes habits from the RTX 5070 training project: a hypothesis line, search before you run, the simpler change wins a tie, one category per pass, a plateau forces a search round, notes a fresh session can learn from. `sigmaspeedloop` is on the retired list, so `update` leaves an installed copy alone and names the `uninstall` command. The trigger words `sigmaspeedloop` and `speed loop` stay in the description.
- `sigmaclimb` enforces the held-out check in code: `verdict.py promote` is the only way to a new champion and refuses without a held-out PASS for that exact change. `scripts/bench/heldout.py init` makes the sealed set; the loop sees PASS or FAIL only. A hand-edited `champion.json` makes the next verdict VOID.

### Changed (sigmaloop is the factory for a many-lane run)

- `sigmaloop` carries the lessons of a five-lane night run. The loop file gains budgets with a meter, the owner's words log, the owner page, a size limit for the run file, a goal line cap, owner quotes on every limit, and links to the makers' prompting guides. Its review rule is now one gate per pull request with fixed rounds (it was one closing review). The new `references/lanes.md`, read only for two or more lanes, holds levels (workers end, managers go on, the top never ends), one backlog with a claim mark, the lane status block and the card file.

### Changed

- `sigmaloop` now says where a repo's model file lives: the page its `AGENTS.md` or `CLAUDE.md` names as the model page. It copies that page's date into the loop file and asks when the date is over 14 days old.
- `sigmamusk` deletes by default: a part stays only when a named person needs it and a number shows what breaks without it, and the reply marks the cuts expected to come back (about 1 in 10).

### Fixed

- `update` now moves the installed Release label to the running Release for every skill whose files already match it, so `status` no longer says `installed 0.24.1 / running v0.25.0` after a successful update. (#1093)

### Added (packs per project, only the core global)

- `npm run packs:update` moves every commit pin to its repository's newest commit (a tag pin moves by hand) and checks each `SKILL.md`. It prints one line per pack (old commit, new commit, PASS or the failure) and keeps the old pin of a failing pack. It installs nothing. (#201)
- `uninstall --non-core` removes every installed pack skill outside the core (Sigma, Matt Pocock, tstack). `uninstall --global --non-core --yes` keeps only the core global. (#201)

## [0.25.0] — 2026-11-11

### Added

- The `blender` pack (94 skills from `arjun988/blender-skills`). One command puts a pack into one repo: `install --pack blender --project .`. A pack that lives only on your machine goes into `~/.sigmaskills/packs.json`, with a `dir` source and a `prefix`.
- `sigmaskills packs` prints every pack with its skill count and source (`list --packs` does the same). `--pack` is a second name for `--preset`.

### Changed

- `core`, the global default, is now every Sigma skill, the whole Matt Pocock pack and the whole `tstack` pack (Theo Browne's 9 skills, including `full-send` and `full-stop`). It was the Sigma skills plus `full-send` and `full-stop`. `install --global --yes` with no pack, skill or `--all` installs `core` (it was an error). `tstack` is still a pack of its own for a single repo.
- `mattpocock` and `threejs` are pinned to one upstream commit each, and the HyperFrames student kit too (before, they followed the upstream head). `hyperframes` moves from `v0.8.188` to `v0.9.30` (18 skills become 20).
- `sigmahuman` follows blader/humanizer v4.0.0 (was v3.1.0). The 26 patterns are the new upstream text. Our layer takes the new order of the draft check (facts first, then read aloud) and a rule for files (read the whole file, report how many sections you reviewed). It does not take v4's step "add a specific detail you know to be true": facts still come from the source or the brief only, and `references/patterns.md` says so for §14 and §17.
- `sigmaloop` is general and faster. It names roles and tiers (planner, builder, reviewer, clerk; cheap, mid, top) instead of model ids, and drops fixed paths, models and counts. The default run is a native `/goal` driven by completion notices, with no wake task or cron; `/loop` is an option. The loop file adds failure rules (stuck by last commit or output time, WIP commit and restart, a provider that fails twice drops to last, a job that fails twice moves one tier up, cleanup by process id, no polling), speed rules (one closing review per job, changed units only, one full gate at the end, bulk compute, a parallel-process cap instead of short time caps), a "Do not" list from a real 2-week run, and an owner-triggered On stop step (sigmamusk, `sigmamusk cut`, sigmareview, measured before and after). The question round asks for the speed metric, the stop line and what may be deleted. The historical `example.md` is gone.

## [0.24.1] — 2026-11-10

### Fixed

- `update` no longer stops with "missing bundled Skill Revision" when a skill that 0.24.0 took out of the pack is still installed. `sigmarefactor`, `sigmareset`, `sigmasetup`, `sigmadesign`, `sigmacourse` and `sigmafinanceman` are on the retired list now: `update` leaves them untouched and lists them under *Retired skills*. A test fails when a skill leaves the pack without going on that list.

## [0.24.0] — 2026-11-10

### Changed

- `sigmatour` is the one skill for both jobs: tour a repo where it is, or copy it first and tour the copy. Copy mode keeps what `sigmafork` did — the 8 grill questions, the isolated copy (`copy`, `paths`, `fix`, `verify` in `sigmatour.py`; the page scan is `scan`, the path scan is `paths`), the skill bundles, and logs in `.sigmatour/` — and writes the one tour page (`<name>-tour.html` in the copy) from the one template and builder. The two skills were 3,478 lines; the merged skill is 2,268. Ask with `/sigmatour Copy the film repo for a new project, isolated, and walk me through it`. Asking for `sigmafork` by name still triggers `sigmatour`.
- `sigmamusk` has three sizes of one method: one thing (the review that files one issue), one codebase (`/sigmamusk cut <repo>`, the five largest files) and a whole setup (`/sigmamusk reset`, products the owner keeps or kills). The three skill texts were 360 lines; the merged skill is 269.
- Pack pins moved to the newest upstream point: Anthropic (`2c5958e`), last30days (`v3.33.1`), Financial Services (`6056506`). The skill lists are unchanged (19, 1, 99). Design.md stays on its pin: upstream changed its folder layout and the newest commit yields no skill. HyperFrames stays on `v0.8.188`.

### Removed

- `sigmafork`: `sigmatour` copies first on request and tours the copy (above). Its own course template, guide reference and page builder go with it. An installed copy stays untouched; `update` lists it under *Retired skills* with the `uninstall` command. Old copies keep their `.sigmafork/` logs; new ones write `.sigmatour/`, and the tour scan skips both. The page in a new copy is `<name>-tour.html`, not `ONBOARDING.html`.
- `sigmarefactor` and `sigmareset`: both are sizes of `sigmamusk` now (`cut` and `reset`). An installed copy stays untouched; `update` lists it under *Retired skills* with the `uninstall` command.
- `sigmasetup`, `sigmadesign`, `sigmacourse` and `sigmafinanceman`: another skill or pack already does each job. Per-pack notes are in the README's *Packs* section; a design system comes from `frontend-design` and the Design.md pack, with `sigmataste` for the critique; a big build is planned with `grilling`, `to-spec` and `sigmaloop`; finance models come from the Financial Services pack (99 skills, with `dcf`, `comps`, `3-statement-model`). Installed copies stay untouched; `update` lists them under *Retired skills*.

## [0.23.0] — 2026-11-10

### Added

- Eight packs from the fastest-growing skill repos of October 2026 (#273), each pinned: `superpowers` (obra/superpowers, 15 skills), `impeccable` (pbakaus/impeccable), `security-audit` (cloudflare/security-audit-skill), `anatomy` (wheresryan22/anatomy), `diagram-design` (cathrynlavery/diagram-design), `taste-skill` (Leonxlnx/taste-skill), `hallmark` (Nutlope/hallmark) and `ponytail` (DietrichGebert/ponytail at `v5.3.3`, 6 skills). The installer now has 18 packs. A source may name a `rootSkill`: a repo whose `SKILL.md` sits at its top installs as one skill folder, without its dot folders.
- The wizard shows a skill before you install it: `p` opens the full `SKILL.md` of the highlighted skill, the arrow keys and PgUp/PgDn scroll, Esc closes. A pack skill is fetched from its pinned source once and cached; when the source cannot be reached, the view says so.
- The wizard uninstalls: an installed skill shows ticked, space unticks it, and the Review step lists installs, updates and removals apart. Nothing is removed before the confirm; an edited Sigma skill gets a private backup first.
- `update --check`: one line per out-of-date skill, nothing written, exit code 1 when one exists (`--json` for scripts).
- `sigmareset` (SigmaReset): brings a bloated repo, machine or whole setup back to what the owner uses. It lists every product with its cost and proven use, the owner says keep or kill, the agent deletes the rest and measures before and after.
- README: one section per pack (what it does, its skills, source, licence, needs). A setup guide per new pack for SigmaSetup.

### Changed

- `docs/installer.md` keeps the preset and alias table and links to the README for the pack descriptions, which were written twice.

## [0.22.7] — 2026-11-09

### Changed

- `sigmamusk` is 28 % shorter (2,885 to 2,067 words across SKILL.md and its references) and truer to Musk's own words from the Lex Fridman clip: the five steps carry his lines (the perfect answer to the wrong question, the 10 % add-back rule, optimising what should not exist, speed only after that, automate last), plus the house rules that ride on them (every addition deletes something, a lesson is one line or a deletion and never a new check, fix only the broken part, never trade speed, quality, beauty or error rate). The first-principles, Karpathy, heuristics and worked-moves lists fold into six lines; the modes table holds Grill and Fast; the quote list drops to the ten that get used. Behaviour, the three outputs, the SigmaShip question and `--demon` are unchanged.

## [0.22.6] — 2026-11-09

### Changed

- sigmaship, sigmarefactor, sigmareview, sigmaloop, sigmabrief and sigmamusk now read the repo's `ENGINEERING.md` before they change code and follow it closely, the way sigmataste follows `DESIGN.md` for looks.

## [0.22.5] — 2026-11-07

### Changed

- The `mattpocock` pack lists `software-factory`, the eighth skill in Matt Pocock's `skills/in-progress` folder. The other seven were already there. The pack follows the upstream head, so every install and update brings the latest text. (#268)

### Fixed

- `update` no longer fails with `EXDEV` on overlay file systems such as the spark-box container. When the old skill folder cannot be renamed aside, the installer copies it and deletes the original. (#269)

## [0.22.4] — 2026-11-07

### Changed

- sigmadebug's text file is now a numbered record: done and running topics on top as short blocks (`N. Title: DONE (PR #x)` or `AGENT RUNNING`), open topics below as `### N. Title` blocks with their 5 parts and options, the current one marked `(NOW)`. Topics move up and renumber as they finish. It replaces the `[ ] T1` checklist.

## [0.22.3] — 2026-11-07

### Changed

- sigmadebug is shorter and clearer: one topic per message, one-line status pings that name the one open topic, workers that use free tools unless the owner names a paid one and check real exit codes, and one short block per landed PR. The letter-batch answers ("all A", "1A 2C") are gone.
- `npm test` does less work: the baseline check reads each Release tag with two git calls instead of two per folder, the pack-set tests run at once, and the packed CLI's full lifecycle (and two repeat design-md picks) moved behind `SIGMA_SLOW_TESTS=1`; CI still runs that lifecycle as its own step.

## [0.22.2] — 2026-11-06

### Fixed

- An install that skips a changed or older canonical copy (`--adopt-changed skip`, `--adopt-legacy skip`) no longer moves the recorded revision, so a later `update` still sees the skill as stale. Before, the host link advanced the record while the files stayed old.

## [0.22.1] — 2026-11-06

### Changed

- The README leads with what Sigmaskills is, the one-line install, how updates reach every machine and a one-line catalogue of all 23 skills. (#260)
- `sigmaboat` installs the newest Sigmaskills in the base, and reuses a base only when it holds the newest release. (#260)
- Agent Host registry sync (vercel-labs/skills cad8cda): Antigravity IDE and CLI both read global skills from `~/.gemini/config/skills`. (#257)

## [0.22.0] — 2026-11-06

### Added

- `sigmadebug` (SigmaDebug): turns a pile of open questions into merged fixes while you talk. It lists every topic in a .txt checklist and opens it, settles the topics one at a time in a 5-part format with 3 options (the likely pick first, marked ★) and grills until each is clear. Each clear topic gets a short fix plan in `fix-issues-plan-temp-<date>.md` and a background `/sigmaship` worker that never asks you anything. Optional proxy answerer on any model or host; optional SigmaWrite board instead of the .txt. Works in any host. (#256)

### Changed

- `sigmawritegui` is now the GUI option of `sigmawrite`. "easy talk", "SigmaWriteGUI board" and `EASYTALK REPLY` still work and go to SigmaWrite; the board template moved to `sigmawrite/template.html`. `sigmawritegui` is listed as retired: `update` reports an installed copy and leaves it; remove it with `sigmaskills uninstall --skill sigmawritegui`. (#256)
- `npm test` runs in about 3 minutes instead of 58 on a loaded Windows PC (under 2 minutes in CI), and fails when the default run goes over 180 s, naming the 5 slowest files. It packs the tarball once for every test file, reads Release baselines with one git process, and runs the LibreOffice recalculation and the slow SigmaDeepLook files only with `SIGMA_SLOW_TESTS=1`. The default SigmaDeepLook set fails when it goes over 60 s. (#256)
- `sigmaship` review rounds work by intent. The reviewer gets the ticket's goal and criteria, `git diff --stat`, and the builder's Skipped and Risk lines. It asks first "did the ticket ask for this?" and reads every line only of risky files (money, security, migrations, deploy config); other files get a hunk only when the stat, the Risk line or a doubt calls for it. (#253, Thinkcenter_Setup#1611 R16)

### Fixed

- `sigmaboat`: a GitHub token now goes to a sandbox on stdin, never as `-e KEY=VALUE` (visible on the command line and copied into every fork of a base). The base clone uses a one-command git header; workers sign in with `gh auth login --with-token`. Clearer wording for cost, `--filter sr` and the base's commit. The unused, empty `package-lock.json` is gone. (#254, #255)

## [0.21.0] — 2026-11-06

### Added

- `sigmaboat` (SigmaBoat): runs work the user already authorized (a loop file, a ship issue, a speed-loop project, a spec) on boat.dev cloud sandboxes. It reads the live limits, builds one stopped base per repo with no identity on its disk, forks one sandbox per worker, runs each gate with no timeout, follows the work's own landing rules, saves usage and deletes every worker. It starts nothing unless the user names boat.

## [0.20.1] — 2026-11-06

### Added

- `sigmaskills ponytail --project .` turns [Ponytail](https://github.com/DietrichGebert/ponytail) (MIT; a rule that makes agents write the smallest code that works) on for one project, never machine-wide. It writes the project files Claude Code (`.claude/settings.json`), Codex (`.codex/config.toml`) and Pi (`.pi/settings.json`) read, pinned to v5.3.3; subagents that only search skip it, and the status band stays hidden. `--remove` takes out only what it wrote; `--check` prints on or off per agent and exits 1 when any is off. `sigmasetup` offers it. (Thinkcenter_Setup#1611)

### Changed

- `sigmamusk` has three modes. Review (`/sigmamusk <target>`) works as before. Grill (`/sigmamusk` alone) asks 3 to 5 questions with recommended answers, then reviews and routes the result to SigmaShip, SigmaBrief, SigmaLoop, SigmaReview, SigmaImprove or SigmaRefactor. Fast (`--fast "<problem>"`) researches the problem, runs the Algorithm on what it touches, and, when a named sure check passes, files the issue and ships it end to end with SigmaShip; otherwise it falls back to Grill.

## [0.20.0] — 2026-11-05

### Added

- `sigmamusk` (SigmaMusk): runs Elon Musk's engineering review on a repo, plan or process. It measures the idiot index first (lines of process against product, CPU, wall time, work done twice), runs the five-step Algorithm with first principles and the Karpathy operating style, files one issue with a ranked delete list and checkable acceptance criteria, builds a report page in a new look each run, answers in Musk's voice with sourced quotes, and offers SigmaShip. `--demon` turns the voice up. (#242)

### Changed

- `sigmaloop` asks crew shape and cost first, then writes one-ticket worker flows with the November usage lessons. T3 defaults to `/goal` with a printed done command; scheduler details load only for scheduled modes. Solo runs keep implementation in one session; crew merges belong to the orchestrator.

## [0.19.0] — 2026-11-01

### Changed

- `sigmaloop` T3 Code host file rewritten: three modes (clock, run to done with a task that disables itself, native `/goal` in a Claude or Codex thread), the orchestrator tools by their real names (`delegate_task`, `t3_thread_launch`, `t3_worktree_handoff`, `t3_queue` and more), overlap and held-queue rules, permissions, restart and stop, and a paste-ready skeleton per mode. It fixes a wrong tool name: T3 has no `update_scheduled_task`; `schedule_task` with `scheduledTaskId` updates a task. Each fact is marked ran, doc or source.
- `sigmaloop` full-spec tasks (the main cost rule): each worker gets one large spec written with `to-spec` and builds it whole with `implement-spec` in one long run, checks its own acceptance tests and reports once. No helper agents, one review per spec by a different model. Added to the loop-file template and every host skeleton. New cost rules in the loop file (read loop and steer files once per session, cheap clerk for merges and bookkeeping, batch shell work, no polling, log and skip a stuck step, 5-minute prompt cache and no skills for one-shot headless calls). The T3 host file gains the model chain by usage, `t3_queue` wake hygiene and the Resume limit, and the question round settles host, model chain, slots, wake interval and stop line.

### Added

- `tstack` pack (`--preset tstack`, alias `theo`): nine agent skills from [t3dotgg/tstack](https://github.com/t3dotgg/tstack) by Theo Browne (MIT), pinned to commit `1085050f3baed1ac724caa4a8166145fb2ac88af`. The skills are the original upstream files, unchanged.
- `sigmacourse` (SigmaCourse): plans a course on any subject at any size, from a one-hour primer to a multi-thousand-hour program. A hard grill (one question at a time, recommended answer first) sets the scale, the learner, the goal next to its real base rate, the variety system (lesson shapes, task types, levels, media) and the crew. It writes the signed spec, a script-checked done list, a job queue, the steering file, a check command and a run file, then hands the queue to `sigmaloop` for one paste-ready goal prompt (Claude Code, Codex, Antigravity, pi, T3 Code). Each step names the Sigma skill to use and the options; the lessons of a real multi-week course build ship as `references/lessons.md`.

## [0.18.0] — 2026-10-29

### Added

- `sigmasetup` (SigmaSetup): run it once per repo after the installer. It finds the installed packs, reads `references/packs/<pack>.md` for what each one needs in a repo (tracker files, labels, tools, keys by name), asks one round of questions, sets up only what the owner says yes to, and reports every change with its undo. Nothing goes into user-level config. It ships a per-repo git guard for Claude Code (`scripts/git-guard.mjs install|remove|status`): it blocks force push, `reset --hard`, `clean -f`, `stash clear` or `drop`, and every command that throws away uncommitted changes (`checkout .`, `checkout -f`, `switch --discard-changes`, `restore .`), also behind `git -C`, and allows `git branch -D` for cleanup after a squash merge. `test/sigmasetup.test.js` fails when an installer pack has no setup guide or a Sigma skill has no section, so every new pack or skill lands with its setup.

### Changed

- The PR body check no longer asks a pull request whose code files are all tests to name `/code-review`. A test-only change skips the review requirement. A file counts as a test by its name (`test_*`, `test-*`, `*_test.*`, `*.test.*`, `*.spec.*`); a runner or helper in a test folder is still code.
- Agent work runs faster in every skill that briefs, spawns or loops agents, on Claude Code and Codex alike. Small steps, repeated checks, shell waits and idle slots cost more agent time than the model's own thinking; each new rule replaces the slower line.
  - `sigmaloop`: the loop file sets big steps (one job in 10-20 tool calls, inputs by path, one Write per output), checks once at the end, no sleep or poll loops, commits per finished file, and a model per difficulty with each review one model up and at most 2 review rounds. Jobs are given out dynamically: a free slot takes the most valuable eligible item for its model in the same turn, never a fixed lane. A fix round goes to the same agent by a follow-up message (Claude Code `SendMessage`, Codex `send_input`). A repeated headless agent keeps one session (`claude -p --resume`, `codex exec resume`), and every headless call gets closed stdin (`claude -p` otherwise waits 3 s). The Claude Code wake is a 30-60 minute fallback, since agent notifications wake the loop; the 60-120 s check-in wake is gone. The crew question recommends 4 agents by difficulty instead of solo plus one reviewer.
  - `sigmabrief`: `approval: auto` is the default, so the executing agent no longer waits for plan approval (`approval: plan` on request). The next free agent takes the most valuable ready brief. Briefs drop the baseline run, work in big steps, commit as they go and validate once at the end. The worktree cleanup sits once at the end of a brief instead of in three places.
  - `sigmaship`: no baseline run and no per-slice type check; the full checks run once before review, and CI once at land. The reviewer runs one model up, at most 2 rounds, round 2 by a follow-up message to the same reviewer; a review fix runs the full suite once after the last fix. Land drops the second full-diff read.
  - `sigmarefactor`: the full checks run once after the last cut, not after each change. `sigmaspeedloop`: background waiters replace the last two polling lines. `scripts/eval-skills.js` starts `claude -p` with closed stdin.
- AGENTS.md: merges are squash only, with the PR title as the commit title; after a merge the linked issue is closed and the branch and worktree are removed. The repository now allows only squash merges and deletes the remote branch on merge.

## [0.17.0] — 2026-10-29

### Changed

- Every skill description now starts with the words that trigger it ("Use when asked for sigmaship, ship #123 or ship this ready ticket"), and the summary follows. An agent reads only the description when it decides to load a skill.
- sigmaship: `sigmaship stop` (or `no merge`) does the same work and stops at a green, reviewed PR for the owner to merge. The merge step now states the owner's standing permission to merge, so models that hesitate to merge go ahead.
- `sigmaship`: the review round starts a sub-agent reviewer by default, on the harness's default sub-agent model, without asking first, so it works the same in Claude Code, Codex, Cursor, Muse Code, T3 Code and pi. A reviewer the user names ("SigmaShip reviewer: GPT-6.1 Sol") runs every round; when the harness cannot run that model, the round goes through T3 Code (`t3 thread start --provider --model`), else the default reviewer with a one-line note.
- README: one short paragraph per skill in the same shape, every skill in the hero list (`writegui` and `arena` were unmarked, `speedloop` was missing), shorter table rows, four install-without-the-wizard examples instead of eight, and the retired SigmaPerformance note removed. The prose cap in `test/repo-invariants.test.js` rises from 1,500 to 2,000 words (owner, 2026-10-29).

### Added

- `sigmaspeedloop` (SigmaSpeedLoop): makes any model serve faster on a rented GPU with no quality loss. It grills the owner on what faster and no loss mean, scaffolds one project from `assets/project-template/` (scripts, TSVs, `project.json`), brings up one box with verified weights, locks a script evaluator (invariants, fidelity gate, speed probes with fixed-length replay turns, A/A bands, verdict), then runs one change per pass with a confirmation run for every keep, until the owner destroys the box. Host-neutral; built from the la125 project (Qwen3.8-Flash-Next on a Vast.ai DGX Spark: prefill +32 %, warm agent turns 58 % faster). `references/lessons.md` lists every mistake and its fix.

## [0.16.12] — 2026-10-25

### Fixed

- `sigmadeeplook` fix round 15, lane F2 (two causes of held-out set 14):
  - Labels and formats: a SAS file (sas7bdat or XPORT) now prints its dataset label and, for each variable, the label, the format (name, width, decimals) and the informat. The file's own bytes are read, so no extra package is needed. `--ask "dataset label"`, `"label of variable X"`, `"format of variable X"`, `"which variables have a date format"` and `"value labels of X"` answer exactly. SPSS and Stata files get the same format and value-label answers.
  - A clause the engine cannot apply is no longer dropped silently. When a question holds "values declared missing do not count", "whole word, any capitalisation", "greater than 22,50", "between 3 and 7", "after 2024-05-01" or "excluding Berlin" and no filter shows it, the number is still given and a `Not applied:` line follows it.
- `sigmadeeplook` fix round 15, lane F1 (three causes of held-out set 14):
  - Values a file declares missing are not values. In an SPSS `.sav`, the user-defined missing codes (single codes, ranges, a range plus a code, string codes) and the system-missing cases drop out of every comparison, count, sum, mean, minimum, maximum and group count. The answer says how many cases it left out and which codes (`User-defined missing values excluded: 41,196 cases (commute_min: codes 999)`). Step 1 has a `Declared missing values` line with each variable's codes and case counts. A question that asks for the raw values ("including the missing codes", "the raw values") keeps them and says so. A Stata or SAS missing value (`.a-.z`, `.A-.Z`) reaches `--ask` as a missing value, not as text, so a column with many of them still counts, sums and averages.
  - "Any capitalisation", "any case", "regardless of case", "irrespective of capitalisation", "whatever the case" and similar make a whole-word match ignore case, for cues, text columns and documents alike. A quoted word inside a bracketed aside ("forms such as 'latarni' do not count") is an example, never a filter. A count made as written now says how many more match ignoring case (`119 cues contain it as written; 187 ignoring case`).
  - A report whose columns sit between pipes under a `-----+-----` rule, with a title line, a header and a subtotal line in every section, is one table: the subtotals and section titles stay out of the rows and are printed as they stand. A number written with a comma in a question is read as a decimal when it has one, two or four digits after the comma, and as the table writes decimals when it has three ("2,250" in a decimal-comma table is 2.25); the answer states the reading. A decimal comma comes back as the file writes it (`4127,385`).

## [0.16.11] — 2026-10-24

### Fixed

- `sigmadeeplook` fix round 14, lane F2 (four causes of held-out set 13):
  - SAS code page: the print of a `.sas7bdat` gives the encoding name and the Windows code page, not only the number (`text encoding windows-1254 (code page 1254, Turkish), SAS code 64`). `--ask "which code page"` or `"which encoding"` answers it. Codes that have no Windows page (latin1, utf-8) say so.
  - Colour counts on palette pictures: `--ask "how many pixels have exactly the colour RGB (30, 170, 180)"` counts every pixel of the picture. It was read as pixel x=30, y=170 before. It also takes `#1eaab4` and `palette index 8`, answers with the count and the share of all pixels, and `--ask "colour table"` lists up to 256 colours with exact counts. Step 1 of a picture with up to 256 colours has an `Ask a colour count:` line. A PCX with 2 to 8 colour planes (the 16-colour EGA layout) is decoded without Pillow.
  - GeoPackage: step 1 has a `Feature layers` line with the geometry type, the srs id, the authority code and name, and the extent of each layer. `--ask "which EPSG code do the feature layers use"` answers it. The `Ask a count:` line of a table with a unique key and a number column now shows `which <key> has the largest <number>` (or smallest), and `--ask` answers that form with the key value. Before, a key written with an underscore (`parcel_no`) did not name its column.
  - Cabinets and zips: the print quotes small text members up to 4 KB, and a checksum list gets room for its hash lines. `--ask "line of <member> for <word>"`, `"what does <member> say about <word>"` and hash or checksum questions show the matching lines of the right member. A cabinet is read without 7-Zip when its folders are stored or MSZIP; an LZX or Quantum folder is named as not decoded, never guessed.
  - Stale prints: a stored look is now tied to the scripts that wrote it. After an upgrade the same file gets the new print and the new answers. Before, a stored look from older scripts was served again (the SAS print still said `encoding code 64`).
- `sigmadeeplook` fix round 14, lane F1 (from held-out set 13):
  - A paged report in fixed-width columns is a table. A rule line of dashes marks the columns, also when it repeats on every page. Title blocks, repeated headers, page markers, form feeds and the totals block stay out of the rows; the totals are printed whole. Comma decimals are numbers. Step 1 gets `Find one record:` and `Ask a count:` with the real column names, and `--ask` counts over a threshold and finds a record by its code. Eight aligned lines without a rule line are read too, but only when they make up most of the text.
  - A word that only names the rows ("messages", "cases", "rows") is never a value filter. "How many messages have a context (msgctxt)?" counts the messages whose context is not empty. This works for any column of any table ("have a plural", "have an assignee").
  - "Longer than N bytes", "shorter than N characters" and "at least N characters" count rows by the length of a text column. The question names the column; otherwise the longest text column is used, and the answer says which. A `.mo` counts the original as the file stores it (context, `0x04`, msgid, `0x00`, plural).
  - A scope word is honoured. "Speaker notes" counts notes only, "slide text" counts slide text only, "title" counts titles only. A file that cannot give the scope is refused, not answered over all text. OpenDocument presentations (`.odp`) now have per-slide text and notes like PowerPoint files.
  - Step 1 of a presentation names the last and first slide. `--ask "title of the last slide"` and `"title of slide N"` answer exactly.
  - `--ask "how many entries of <char variable> are the letter 'S'"` counts the letter over a netCDF char variable and says the unit ("counted per character over 2,400 x 48 = 115,200 characters"). A longer value counts entries. Step 1 shows the form.

## [0.16.10] — 2026-10-24

### Fixed

- `sigmadeeplook --ask` (fix round 13, lane F1, from held-out set 12):
  - A bare number that lies in the range of a unique key column is a lookup on that column: `cost_eur of 7512345` now answers like `cost_eur of the patient with pt_id 7512345`. The look keeps its key columns in `look.json` (`facts.find_keys`). `X of N` no longer reads as "X equals N" when X is a measure. A column called `total` or `value` is a measure in `total of 8031`.
  - The `Find one record:` example is built from the file's own columns, for example `ask "age of pt_id 7000001"`. It runs as printed.
  - "In how many paragraphs does the word 'X' appear? (Each table cell counts as its own paragraph.)" is a text count. Words inside brackets no longer send it to the table route. Table cells of an OpenDocument or PDF text count as one paragraph each, as in a Word file.
  - "In how many cues does the word 'X' appear?" counts subtitle cues. The `.mo` file no longer shows the `flags = 'fuzzy'` form (it keeps no flags), and the netCDF line shows a full "last index" question.
- `sigmadeeplook` fix round 13, lane F2 (facts that held-out set 12 showed only in the 10k print; the first print now carries them or points to the `--ask` that answers them):
  - Link and anchor definitions: step 1 of a reST, Markdown, AsciiDoc, org or LaTeX file gives the count and the first and last one with line numbers (`Explicit targets (.. _label:): 19; first 'a' (line 1), last 'b' (line 1099).`). `--ask "the last explicit target"` (or first, or how many; also link definition, anchor, label) answers it. An anonymous reST target (`.. __:`) is no longer counted as a target.
  - Tree depth: step 1 of an XML file gives the elements per level (root = level 0) and, for an element that nests in itself (OPML `<outline>`), its levels with the outermost as level 1. The JSON, YAML and TOML count line says `max nesting depth (top level = 1)`. `--ask "deepest nesting level"` answers it for all four.
  - New step 1 line `Ask a word count:` for Word, OpenDocument, RTF, PowerPoint, PDF, plain text, Markdown and reST files: the `--ask` form with the right unit (slides, pages, paragraphs) and the rule (whole word, capitals as written). A subtitle file already says it in its `Find one record` line (`how many cues contain the word 'X'`).
  - GeoPackage: step 1 lists `gpkg_contents` (table, data type) with a count per data type, so the feature layers and attribute tables are known at once; a long table gets the counts only. A SQLite file of up to 60 tables lists every table with its exact row count in the first two prints.

## [0.16.9] — 2026-10-24

### Fixed

- `sigmadeeplook --ask` (fix round 12, lane F1, from held-out set 11):
  - A big `.sav` is searched to the last case. A rounding number ("to 1 decimal", "top 5") no longer counts as a key, and a search that fills its keep list says PARTIAL instead of "0 matching".
  - A number in quotes (`time index "3287"`, `pixel "336,519"`, curly quotes, backticks) reads as the plain number in netCDF and picture questions. `(x,y)` alone names a pixel on a picture.
  - Step 1 of every table-like file has an `Ask a count:` line: the count forms `--ask` answers, with the file's own column names.
  - `contain the word 'X'` is a real filter over cue text and text columns: whole word, case as written, `ignoring case` to ignore it.
  - A count whose condition matches no filter now says `no filter matched` and lists what it can do. It no longer answers with the row total (the sbv "1,240 cues" answer). An id or code column is never summed for "how many".
  - A question that writes a table's own name (`gpkg_contents`) is answered from that table, not from a look-alike (`gpkg_ogr_contents`).
- `sigmadeeplook` fix round 12, lane F2 (set 11 wrong answers and print gaps):
  - A frequent-word count now counts what `--ask` counts. The capitalised-word list counted a word joined to a digit or an underscore (`Table11`, `AB1234Capsules`) as the word, so it said 20 where the whole-word count is 19. The line now says it is a case-sensitive count of whole words.
  - `--ask` no longer reads a quoted word as a table question just because the word is `Table`. A question on a paragraph count gives two figures when the letters also sit inside a longer word: `21 paragraphs contain 'Capsules'; 22 paragraphs hold the letters 'Capsules' (1 only inside a longer word, e.g. 'AB1234Capsules')`. An occurrence count adds the same clause. Plain `.txt`, `.md` and `.rst` files are counted too, with their own line numbers (a paragraph is a block between blank lines).
  - Video: a new `Clock:` line gives the container start, every stream start and the first video frame. Black and frozen spans are told from the first video frame, with the container time beside them (`black from 0.0 s to 4.8 s after the first video frame (container time 1.44 s to 6.24 s)`), and the first non-black frame is named. Before, a span "at 0:00" counted from the container start, which is 1.4 s in front of the first frame of a transport stream.
  - New `Heading styles` line for reST and Markdown: headings per underline character (`'-' underline x17`), over-and-under titles, and `#` marks. `--ask "how many headings are underlined with hyphens"` and `"... start with '##'"` answer it.
  - A value that names the file is no longer cut: a path with one value in an XML file (the head title of an OPML file), the last record's fields, document properties, container tags and the first and last row of a table print whole up to 200 characters. A longer value says `(cut, N chars)` and the print says how to get the rest.
  - BMP, PCX and TGA headers state the stored bytes per row with padding, and `--ask "how many bytes does one stored pixel row occupy"` answers it (BMP rows are padded to a multiple of 4 bytes). TGA now has a header line.

## [0.16.8] — 2026-10-23

### Changed

- Four new packs, each pinned to one commit or tag: `anthropic` (19 skills from anthropics/skills), `design-md` (84 brand looks from VoltAgent/awesome-design-md, one skill per brand), `last30days` (mvanhorn/last30days-skill v3.30.0) and `financial-services` (anthropics/financial-services: 62 skills, 10 agents and 27 commands as 99 skills; the MCP connectors an agent needs are named in the skill, not installed). Pick a whole pack or single skills; one owner per skill name still holds.
- Design.md installs at most 3 skills at a time. A 4th pick stops with a choice: `--drop <id>` (repeatable), or in the wizard a list where Enter drops one and Esc keeps all. `--preset design-md` is refused and `--preset all` skips it.
- Pack sources are fetched in parallel (up to four at once), sparse and shallow, and a pinned source is cached in `~/.sigmaskills/cache/git`. A pack source can set `transform` and a pack can set `limit`.
- Wizard: key `0` picks the tenth pack; a limited pack shows `held/3`; installed skills are marked; the filter matches a skill's group.
- `list --packs` stops long lists after eight rows and notes a pack's limit. `list --packs --json` adds `limit` and `group`.
- `scripts/packs-snapshot.js` keeps the packs it does not list.

## [0.16.7] — 2026-10-23

### Fixed

- Installer: a fresh install no longer reports skills as failed or kept.
  - The HyperFrames pack followed a moving head, so 14 skills that upstream folded into `hyperframes` (`embedded-captions`, `faceless-explainer`, `general-video`, `hyperframes-animation`, `-audio`, `-core`, `-creative`, `-keyframes`, `-studio`, `motion-graphics`, `music-to-video`, `pr-to-video`, `product-launch-video`, `talking-head-recut`) failed with "not found in heygen-com/hyperframes". The pack now lists the 7 skills that exist in release `v0.8.188` (`figma`, `hyperframes`, `hyperframes-cli`, `hyperframes-registry`, `media-use`, `remotion-to-hyperframes`, `slideshow`) and clones that tag. A pack source may name a `ref`.
  - One owner per skill name. The Local pack listed Sigma skills again, so the picker wrote them twice and the second copy showed "kept (folder in the way)". The first pack that lists a name keeps it (Sigma first), so each name is listed, counted and written once.
- `sigmadeeplook`: three stray scratch files (`scripts/o9.bin`, `o12.bin`, `o12b.bin`, left in by fix round 11 lane F3 and published in 0.16.6) are removed.

## [0.16.6] — 2026-10-23

### Fixed

- `sigmadeeplook` fix round 11, lane F1 (single-record lookups):
  - New `Find one record:` line in step 1. It names the table, the row count, the unique key column with its first and last key, and the route (`--ask` or `--sql`). It prints only when a unique key exists. Covered: delimited text, `.po`/`.mo`, `.properties`, `.sbv`/`.srt`/`.vtt`, SAS, SPSS, Stata, netCDF (the dimension names), sqlite/gpkg, xlsx/xlsb/ods, jsonl and Parquet.
  - `--ask` returns one record by its key: `Answer: <column> = <value> (where <key column> = <key>; <unit> <position>)`, then the record in full. Keys match across case, accents, Cyrillic or Latin letters and hyphens. A bare number matches exactly. A number after a column name (`visit_id 5650000`, `cue number 840`) is a filter.
  - `--ask` now reads `.sav` (not ZLIB-compressed), SAS and Stata files, `.po`/`.mo` messages, subtitle cues and `.properties` keys as tables. A table over 1,000,000 cells that is asked a pure lookup is read in one pass and only the rows that hold a value of the question are kept (`SIGMADEEPLOOK_ASK_STREAM_CAP`).
  - `--ask` reads one netCDF cell by index or coordinate value (`last time index and station index 17`, 2 decimals), unpacks `scale_factor`/`add_offset` and names fill values.
  - A comparison (`Petal_Length greater than 5.0`) now uses the column whose whole name stands before it. A table inside a text keeps original file line numbers.
- `sigmadeeplook` fix round 11, lane F3 (set 10 miss causes: structure and counts):
  - The identity line shows the file's first 8 bytes in hex, in file order (`magic 950412de 00000000`), for every kind found by its magic bytes.
  - Key/value, YAML and TOML files print a `Comment lines` fact: how many comment lines, at which line numbers, and the first comment block as written. A file version stated in a comment is now in step 1.
  - `--ask "how many times does the word 'X' appear"` and `"in how many paragraphs ..."` count whole words over the full text of a Word, OpenDocument, PDF, PowerPoint or RTF file, case-sensitive when the quoted word has a capital, and name the text they counted. Before, the agent counted over a clipped print and was off by 1 to 4. A document look also lists its ten most frequent capitalised words.
  - Office packages (`.docx`, `.xlsx`, `.pptx`, `.odt`, `.ods`, `.odp`) print their hyperlinks with targets, the pictures and media files with path and size, and footnote, endnote and comment counts.
  - Container headers are read from the file's own bytes, with or without 7-Zip: a cabinet's folders (compression groups), files, data blocks and files per folder; the zip end record; the 7z start header; RAR version and flags; the ISO volume; the OLE sector layout.
  - New: `.rtf` files are read (text, paragraphs, properties, table rows, picture and footnote counts).
  - A `.docx` with a damaged part is flagged `CORRUPT` instead of `INTERNAL-ERROR`.
- `sigmadeeplook` fix round 11, lane F2 (set 10 miss causes):
  - One pixel of a picture is a lookup: `--ask "RGB colour at pixel x=520, y=600"` answers R,G,B, hex, alpha and palette index, counted from the top-left corner as displayed (bottom-up BMP, palettes, RLE, 24-bit PCX planes, EXIF turns). A pixel outside the picture is answered with the size. The picture print says where to ask (`Ask a pixel`) and gives the size. TGA and Netpbm files are now detected as pictures.
  - A recording with 2 or more channels prints tones per channel (LEFT, RIGHT, channel 3 ...): count, start times, length and background level per frequency. Short pips of 25 ms and up are found. This works for .au, WAV (with or without ffmpeg) and any audio ffmpeg decodes. Before, only the first channel was read.
  - A container with several streams prints a stream table: the container id (PID of a transport stream, track id of an MP4), type, codec, language, channels and bit rate. Every audio stream prints its own steady pitch. Without ffprobe a transport stream's PAT and PMT are read in pure Python, so the PIDs, stream types, languages and the service name are still printed.

## [0.16.5] — 2026-10-23

### Fixed

- `sigmadeeplook` fix round 10, lane F1 (set 9 miss causes):
  - A table inside a text is read from its own header row. A weighing protocol with a title block and a totals block was read as a one-column CSV with 100 reject rows. The title and total lines are now printed whole, and the last 20 rows of every table are printed as the file has them.
  - A legacy Word file with junk in the high half of a stream size lost its text (`CORRUPT: no WordDocument stream`). Version 3 OLE files now ignore those bits, as the format requires.
  - `.ppt` and `.xls` files print their saved properties: application, revision, dates, word and slide counts. Small `.doc` and `.odt` tables print every row. `.odt` footnote and endnote text is printed and kept in `text.md`.
  - A last-record or fixed-position value with no blank in it (a URL, path or key) is no longer cut. A cut feed URL had given a confident wrong answer.
  - New counts: `.po` flag lines per flag; `.properties` and INI keys per prefix; items under each node of a self-nesting XML tree (OPML); each distinct `.sbv`/subtitle line with its cue count when the text repeats.
  - `.properties` values are read as Java reads them: escapes decoded, continued lines joined, escaped separators kept in the key. Latin-1 Spanish (`¿`, `ñ`) is no longer read as Windows-1250.
- `sigmadeeplook` fix round 10, lane F2 (set 9 miss causes):
  - SAS `.sas7bdat` files print their header: dataset name, type, dates, SAS release and host. The header is read without pandas, so a cut-off file still names itself, and its unreadable rows are flagged `CORRUPT`.
  - Every worksheet table (`.xlsx`, `.xlsb`, `.ods`) prints its last row, hidden sheets too. A CSV inside an archive, nested ones too, prints its first and last row.
  - netCDF: a packed variable prints its unpacked values (value x `scale_factor` + `add_offset`) and a grid of the last time step at round indexes, with the coordinate values. Char variables print every entry. A lone record variable is read without padding, and a damaged record count stops at the end of the file.
  - Pictures print every palette entry, the box each frequent colour fills, and a colour gradient as a formula when one fits (for example `R = 255·x/1599, rounded down`). This works with or without numpy.
  - Sound prints tones: stretches where one frequency holds most of the power, with their count, frequency and start times per frequency. A 40 MB file takes under a second.
  - Video prints its key frames from the packet flags: count, first and last time, spacing.
  - A video look with `--quick` printed nothing. Two threads swapped the standard output at once while they imported packages. Imports now take turns.

## [0.16.4] — 2026-10-23

### Fixed

- `sigmadeeplook`: a small zip-based document can no longer eat gigabytes. A 600 KB `.docx` with a 600 MB `docProps/core.xml` took 7.1 GB in the properties reader; a part over 256 MB, or over 16 MB and more than 200 times its packed size, now reads as empty and is flagged `TRUNCATED` (peak 409 MB on the same file). The same limit covers EPUB, OpenDocument and the `--page` pptx reader.
- `sigmadeeplook`: the XML entity guards looked only at the first 200 KB (`parse_xml`) and 1 MB (`xml_entity_danger`) of a file, so a long comment before the DOCTYPE hid a billion-laughs declaration. They now read the whole part. Property parts of office, EPUB and OpenDocument files refuse a declared entity too.
- `sigmadeeplook`: a tool's timeout now ends the whole tool, not only the first process. On Windows a tool behind a `.cmd` shim (diec on a truncated `.exe`) kept running at 100 % CPU and held the output pipe, so the look never returned. `dl_core.run_tree` kills the process tree (`taskkill /T`, a process group elsewhere); the look returns at the limit with a `TIMEOUT` flag.
- `sigmafinanceman` company models run on hosts where FRED does not answer. FRED timed out on every read from three Linux hosts, so every DCF, LBO and comps run failed after two minutes of retries. The 10-year rate now gets one 15-second FRED try, then comes from the Yahoo ^TNX chart (the source column names which one). A test fakes the FRED timeout.
- `sigmafinanceman` `references/masters.md`: the Musk solar quote now stops where the source sentence goes on (no added full stop), and the two Horowitz "calculus" quotes cite the opening of chapter 4, not the section "The Struggle". `references/strategy.md`: the private equity playbook adds buyout lines (debt against EBITDA, the three sources of gain, the exit multiple, fees), next to the venture lines.

## [0.16.3] — 2026-10-23

### Changed

- `sigmafinanceman` carries the investors' knowledge. `references/masters.md` holds ten verbatim, sourced quotes and the core principles of 14 investors and operators (Musk, Buffett, Huang, Ackman, Munger, Jobs, Altman, Bezos, Zuckerberg, Druckenmiller, Horowitz, Leone, Thiel, Andreessen). `references/strategy.md` merges them into one nine-step method for any investment, names where the masters disagree and how the method decides, and gives a playbook per kind (growth and dividend stocks, index funds, macro and trading, private equity and venture, real estate, crypto, a rented-out asset such as GPUs, reselling, cars, buying a business). The question round reads the method first, and `finman.py --principles "Buffett P1,Munger P5"` names the applied principles in the workbook (Method sheet), the deck, the page and the report. A test checks that every quote has a source and a link, and that the skill links both files.

## [0.16.2] — 2026-10-22

### Changed

- Every skill description is 200 characters or less. Fourteen skills were longer (up to 791); each keeps its job, its trigger and its exclusion line. A repository test now fails above 200 characters.
- `sigmadeeplook` `references/office.md`: the legacy `.doc` paragraph list names the fixed positions the code prints (#1-5, 10, 20, 25, 30, 40, 50, 75, 100 and the middle). A test keeps the two in step.

## [0.16.1] — 2026-10-22

### Changed

- `sigmadeeplook` fix round 9 (set 8 miss categories): records at fixed positions (#1-5, 10, 20, 25 ... 100 ... the middle and the last) for text lines, table rows, subtitle cues, `.mo` entries and Word paragraphs; a standard-library reader for legacy Word `.doc` (Word 97-2003, 6 and 95: header, saved properties, paragraphs with heading levels, tables with rows and cells, last paragraphs); exact per-channel sample statistics for Sun `.au`; every `.mo` entry in `text.md`; reST title, fields, tables and code blocks counted.

### Fixed

- `sigmadeeplook`: a `--budget` above 1,000 tokens is now filled with file content (step 1 stopped at a 230-token content cap); semicolon records in Windows-1251 were read as Windows-1252; `.sbv` cues with two text lines were joined into one; a long first fact used as the title lost its end; a damaged `.mo`, `.au` or `.doc` is flagged `CORRUPT`; a looping OLE sector chain no longer reads the same sector again.

## [0.16.0] — 2026-10-22

### Added

- `sigmadeeplook` fix round 8 (set 7 miss categories): the end of the file in step 1 (a `Last row` or `Last lines` fact for tables, text, logs, subtitles and configs); text structure (reST headings of any underline, paragraphs, line starts, directives, frequent words); gettext `.po` and `.mo`, SPSS `.sav`, netCDF classic and Excel `.xlsb` readers; PCX and BMP headers with exact pixel facts; sound bursts (count, times, frequency) for audio and Sun `.au`; MPEG-TS service names; OpenDocument and PowerPoint table rows.

### Changed

- `sigmadeeplook` scripts: seven functions with no caller are gone (`decode_best`, `profile_line`, `collapse_direct`, `md_table`, `need_tool`, `mail_ics`, `scenes_list`), and `safe_extract` uses one copy helper for zip and tar members. No behaviour change.

### Fixed

- `sigmadeeplook`: SAS text columns were counted as `<8 bytes>` (a wrong distinct count); a legacy code page was printed as replacement characters in the whole-file block; a partial head view is now marked `PARTIAL`.

## [0.15.2] — 2026-10-21

### Changed

- `sigmaloop`, `sigmabrief`, `sigmaship`: the Claude Code run mode. A `/goal` line names one printed command that proves the end state. The loop file is the run file, read every turn. Dated items are `CronCreate` tasks, and a handoff file is rewritten before each long wait. `sigmaloop`'s Claude Code host file, loop-file template and stop-line question carry it. A `sigmabrief` session brief and a `sigmaship` run point at it (ticket 83, GL4).

## [0.15.1] — 2026-10-21

### Fixed

- `sigmadeeplook --ask`: a question with two numeric words (such as "how many tool errors") no longer takes a column that names only one of them. `hookErrors` and `shape.tools` no longer answer it. The look now says no table answers exactly, and it shows the matching lines (ticket 83, K29a-1).

## [0.15.0] — 2026-10-21

### Added
- `sigmafinanceman` (SigmaFinanceMan): the finance analyst. `scripts/finman.py` reads SEC EDGAR company facts (10-K and 10-Q), Yahoo chart prices and the FRED 10-year yield, and builds a DCF, an LBO, trading comps, a three-statement model, ratios, a statement analysis with red flags (Sloan accruals, Altman Z, Piotroski F), a ten-test value scorecard, an earnings review and a personal 50/30/20 budget. Each run writes an Excel workbook with live formulas in banker colours (inputs with source comments, a Checks sheet), a 16:9 deck with native charts, SVG charts and one HTML page in the Ledger look. `audit` recalculates a workbook in LibreOffice and lists formula errors and checks; `selftest` runs offline. Folds in the methods of anthropics/financial-services (Apache-2.0) and the open finance skills listed in `references/sources.md`.

### Changed
- `sigmaship`, `sigmabrief`, `sigmareview`, `sigmaresearch`, `code-review` and `research`: prior-art search before a build (SigmaShip), three questions and a sub-agent honesty rule in every brief, bugs-only review wording, and a critic pass on big research (ticket 83 K29a-3, K29a-4, K29a-14, K29a-16, K29a-21).

- `sigmaresearch` X search: when an xAI route with the `x_search` tool exists, Grok lists post URLs first and each one is read in full by URL. Grok cannot open one post by URL, so a Grok answer counts as a lead only.

## [0.14.0] — 2026-10-20

### Added

- `sigmatour` (SigmaTour): a visual 15-60 minute tour of any repository in one HTML page. `scripts/sigmatour.py` (standard library) measures the repo without writing to it: size, languages, folder tree, history, entry points (package scripts and bins, console scripts, Makefile targets, main files, Dockerfiles), tests and CI, and the README held against the repo (commands with no script or file behind them, paths that do not exist, environment variables the code reads that no doc names, scripts and top folders the README never mentions, TODO and FIXME notes). `build` writes that into `assets/tour-template.html`, which draws the numbers band, the folder explorer, the history band, the README check and the entry points; the agent adds the transit map, the architecture figure, a stepper that follows one real request file by file, examples run for real, the hidden and missing list and the deep dives that set the length. `check` lists what is left. Plain technical English in the `/sigmawrite` voice.
- `sigmaresearch`: Reddit and X never end at a block. The Reddit reader reads a thread's post and full comment tree from the Arctic Shift archive when JSON is blocked (401 login wall or 403 network policy), and searches titles there inside a subreddit; a removed archive copy takes its body from the live feed. The HTTP core follows a host's own window (`x-ratelimit-remaining`, `x-ratelimit-reset`): the Reddit feed allows one read per minute, so the next read waits for the reset instead of failing. `read.py x <post URL>` reads a post without a login (the FxTwitter API, then X's embed JSON) with its likes and reply count; a browser dump is filtered by the query words, so off-topic posts never reach the answer. `references/reddit.md` and `references/x.md` give the full route order: the reader's routes, a real browser (also a stealth Chromium on a server), another network address, more archives; tested on three threads and three posts.
- SigmaHuman follows blader/humanizer upstream: a vendored copy (`sigmahuman/upstream/humanizer-SKILL.md`, commit and version in `UPSTREAM.json`) and one update command, `python sigmahuman/scripts/upstream.py status | sync [--ref R] | check`. `sync` rewrites the 26 patterns, the licence and the version lines and lists upstream's other changes for our layer; `check` runs in `npm test`. Lanes, section G, the write mode and `factcheck.py` stay ours.

### Changed

- Sigma Installer: the owner's studio folder preset is now the generic `local` pack (`--preset local`, alias `own`, folder from `SIGMA_LOCAL_SKILLS_DIR` or `dirs.local` in `~/.sigmaskills/packs.json`, no id prefix). A named pack with a prefix goes into `~/.sigmaskills/packs.json` under `packs`.
- The public package names no private repository, host or path any more: `DESIGN.md` (now Black-Green), `AGENTS.md`, the installer guide, the arena template, the deeplook tests (real files from `SIGMADEEPLOOK_REAL`, else `~/.cache/sigmadeeplook/real`) and the guardrail lint. A repo invariant fails when one comes back. Tracked `__pycache__` files are gone.

## [0.13.0] — 2026-10-20

### Changed

- `sigmafork`: the onboarding course v2 (ticket 83 P13.75, the owner's verdict on v1: one good graphic, too little explained, hard to read, not his look). The template now wears the Storge-Black-Green look of `DESIGN.md` (zinc canvas, green glow, one emerald, Inter) and has 10 stops with at least 6 figures: the transit map is clickable (each stop shows its folder with its numbers, the file to open first and the command), a numbers band and language bar, a folder explorer (folders sized by code lines, tap to go in), the use case as a strip of real frames ("One job, start to finish"), map line cards, a change-flow strip, and a copy-and-original figure. Check-yourself questions are quizzes, tasks are tick boxes, the cheat sheet has a filter, terms explain themselves on tap. Code blocks get a header so the Copy button never covers a command. `references/guide.md` sets the `/sigmawrite` voice: one lead line per stop, three sentences a paragraph at most, commands in code blocks.

### Added

- `sigmafork.py stats` counts what a repo really holds: files, folders, code lines without blank and comment lines, doc lines, languages, the biggest code files. It leaves out installed dependencies, build output, caches, venvs and generated files (lock files, minified bundles, "do not edit" headers) and says how much it left out.
- `sigmafork.py guide` makes `ONBOARDING.html` from the template and writes the stats, the folder tree and the copy facts (`copy.json`, `paths.json`, `verify`) into its data block, from which the page draws its numbers. `guide --check` lists what is still wrong: `FILL` left or no data (exit 1), long paragraphs, chip-heavy text, terms without a meaning and too few figures (fixes).

## [0.12.0] — 2026-10-20

### Fixed

- Sigma Installer: `--agent agy` (Antigravity CLI) now installs global skills to `~/.gemini/config/skills`, the only folder `agy` 1.4.2 reads (probe skills in `~/.gemini/antigravity-cli/skills` and `~/.gemini/skills` were not listed). The override sits in `src/destinations.js`, so `registry:sync` cannot undo it. A link method is invisible to `agy` (a Windows junction listed no skills, the same folder as a copy did), so `install --agent agy` writes a copy unless you pass `--link`. In the wizard press `m` for Copy.

### Added

- `sigmafork` (SigmaFork): fork or copy any repository, from GitHub or a local folder, and onboard the owner. One grill round of 8 questions with a recommended answer each (what, why, where the resources are, research depth, skill bundle, where it goes, access, how he learns best), a study of the source with `/sigmaresearch` at the chosen depth, then the fork, clone or copy. `scripts/sigmafork.py` (standard library) copies a folder without installed dependencies or caches, remakes links that point inside the source so they point inside the copy, rewrites every spelling of the source path (`C:\x`, `C:/x`, escaped, Git Bash, WSL, `file:///`) byte for byte, lists other outside paths and git remotes, and `verify` prints `ISOLATED` only when nothing in the copy reaches the original. The owner types every login and key himself. It installs the chosen skill bundle, writes `ONBOARDING.html` (a 10-15 minute course from `assets/guide-template.html`: the repo as a transit map, real example projects, first three tasks, cheat sheet), and turns the owner's questions into part 2 with the top 3 resources.
- `sigmadesign` (SigmaDesign): make a design system end to end from one accent colour, then apply it and integrate it across a repo. `scripts/sigmadesign.py` (standard library) writes `DESIGN.md` in the Google Stitch format (dark tokens, `light-*` tokens, type scale, corners, spacing, components, a prose skeleton), adds colour packs (`pack`, dark or light, any accent; the tool moves the accent until text and accent pass WCAG AA), builds `tokens.css`, a Tailwind 4 `@theme inline` map, `components.css` and a sample page with a theme switch, and `check` fails on a low-contrast pair or a stale build. `scan` lists every hard-coded colour with its nearest token and rewrites exact matches in CSS; `integrate` copies `DESIGN.md` into a repo byte for byte and adds one pointer line to `AGENTS.md` and `CLAUDE.md`. The card asks one round of 6 questions with a recommended answer each and links three references: the file format, the repo steps, and the looking checklist (375 and 1440 px, every theme). Built from the Storge look (ticket 83 P13.49): the same generator reproduces its dark palette from one accent.
- Sigma Installer: **packs and presets.** `--preset sigma|mattpocock|threejs|hyperframes|minimax-h3|storgestudio|all` installs a whole pack (repeatable or comma-separated). The five outside packs ship as a snapshot in `registry/packs.json` and download from their GitHub repositories at install time; `~/.sigmaskills/packs.json` adds your own packs and points the StorgeStudio folder pack at a folder. Pack skills install to `.agents/skills/<id>` with links or copies into host folders, with a private ownership record, and `update`, `uninstall` and `status` cover them. A copy you edited stays until `--force`, which backs it up first. `list --packs` shows every pack.
- Sigma Installer: **`--agent` / `-a`** names Agent Hosts (`claude`, `codex`, `gemini`, `agy`, `pi`, `cursor`, any registry id, or `*`). Hosts that read `.agents/skills` need no folder; `--agent claude` adds `.claude/skills`. An unknown name suggests the closest ids.
- Sigma Installer: **a full-screen wizard** for color terminals: What (packs with counts, open a pack to pick single skills, `/` filter, number keys), Where (scope, Agent Hosts with the found ones marked, Link or Copy), Review (counts, destinations, downloads, conflict choice, an explicit `y` for Global), then progress and a clean summary by pack. `--classic` keeps the line-by-line installer, which also serves plain, static, CI, JSON and piped sessions.
- `--force` (pack skills), `--classic`, `--packs`. README screenshots, `docs/images/`, and `scripts/capture-installer.js` to refresh them.
- ADR 0007 records the decision; CONTEXT.md gains Pack and Wizard.

### Changed

- Sigma Installer: the terminal palette is the DESIGN.md palette (near-black canvas, one emerald accent) in both installers. The warm Emberforge colors are gone.
- Sigma Installer: install, update and uninstall of several skills with `--preset` or `--agent` print one summary (counts, packs, destinations, what was kept and why). A plain `install <id>` or `install --all` keeps its old output.

## [0.11.0] — 2026-10-20

### Added

- `sigmahuman` (SigmaHuman): makes any text read like a person wrote it. Two modes: Rewrite (text, a file or another skill's output in, the human version out) and Write (a brief in, new text out). Seven lanes in `references/lanes.md`: Ear (a script for the ear: keep the narrator's sentence-length band), Book, Song (meter, rhyme, the hook), Chat (lead with the answer), Docs, Post and Brief. Voice matching from a writing sample. Facts come from the source only: a missing detail is asked for or written around, never invented. A pipeline pass mode edits a set of files once and the caller takes the result as written. The 26 patterns are [blader/humanizer](https://github.com/blader/humanizer) v3.1.0 unchanged (MIT, Siqi Chen; notice in `references/LICENSE-humanizer.txt`), plus five tells from its v2.5.1 copy. `scripts/factcheck.py` compares numbers (digits and number words), quotes, inline code, links, names and the sentence-length band before and after a rewrite.

### Changed

- `sigmaresearch`: the merge conflict in `SKILL.md` is gone and the freedom side stays; the model-written bans (never log in, stop on 403 or 429, no mirrors) are deleted from the card and its references. New persistence ladder in the card, "Keep going until the answer is found": name the target, walk the routes, keep a route list (it goes under `## Access gaps`), retry a 429 slower with backoff, take another route when a login wall, paywall, CAPTCHA or bot check closes one (solving the check is not a route), widen the query, and stop only when a second source agrees or every fitting route is listed. New `references/deep-routes.md`: site feeds, sitemaps and the JSON a page loads, Wayback, archive.today, Common Crawl, search operators, PDFs, filings and transcripts, GitHub code and issue search, Hacker News Algolia, Reddit JSON, RSS and archives, academic indexes, other languages, and the owner's signed-in Chrome as a reading route on any site.
- `sigmaloop`: one portable card, one host file per host. `references/hosts.md` is now a table (loop mechanism, clock wake, headless run, skill folder) and the plain instruction; `host-claude-code.md`, `host-codex.md`, `host-antigravity.md`, `host-pi.md` and `host-t3-code.md` hold each host's facts, each marked run, doc or source, and the prompt skeleton. New: Antigravity `agy` (`/goal`, `/schedule`, Stop hook), the lapi plan-file loop for pi (a `lapi-workflow` box fence, or nothing loops), T3 Code's `schedule_task` tool (the old card said it had no scheduler), headless runs (`claude -p "/goal"`, `agy -p "/goal"`, a Codex `Stop` hook; `codex exec` does not expand `/goal`, and `claude -p "/loop"` runs once), and the Git Bash path rewrite of a leading `/word` on Windows.

### Added

- `sigmataste`: three wait-what checks beside the lenses, in `references/wait-what.md`. Glossary in sync (words the project uses that its glossary lacks, one word with two meanings), glossary current (entries nothing uses, or whose meaning drifted, each with update, merge, retire or delete and a reason), and the target against the repo's `DESIGN.md` when it is a UI. They never block, use judgment instead of fixed rules, move or delete nothing, and end in a "Wait-what fixes" section of the plan for the calling agent to apply.

- `sigmadeeplook`: dBASE / FoxPro `.dbf` tables are detected by structure and decoded (record count, fields and types, language driver, deleted records, truncation), then profiled like a CSV. Container counts for audio files from the bytes alone (Ogg pages, packets, streams, codec and duration; WAV chunks; FLAC blocks; MP3 frames). Element values by path over the whole XML document in the first print, and the same for XML members of zip-based formats, including single-line ones (Visio-style pages).

### Changed

- `sigmadeeplook`: when the header detector finds no signature but a content model (Magika) or `file -b` names a type, the reader for that type runs instead of an unknown-type exit 3. A headerless fixed-record guess no longer exits 3. A complete small look says so once and lists only the drill-down flags it offers.

### Fixed

- `sigmadeeplook`: wrong answers stated as certain. A CSV past the 256 MB read limit no longer prints "Every row was read; a full pass": it says how many bytes were read, counts the lines of the whole file in bounded memory, and marks every figure `PARTIAL`. JSON past 64 MB and XML past 20 MB are parsed as far as the limit (complete elements kept) and flagged `PARTIAL`, not called invalid. A harmless `<!ENTITY>` declaration no longer refuses an XML file; only a self-referring or exploding entity does. The formula evaluator is a real parser with Excel's rules (`2^3^2` is 64, `-2^2` is 4, `&` joins text, text compares without regard to case, huge powers are not evaluated) and no longer calls a value "evaluated, not guessed" when it is not sure: it names the formulas it did not compute. Text that is not UTF-8 is read with the code page whose letters look real (Windows-1250 for Serbian Latin, Windows-1251 and KOI8-R for Cyrillic, Greek, Turkish, Windows-1252), and one stray byte no longer turns a UTF-8 file into Windows-1252. The cache key of a file over 8 MB is a bounded sample plus size and modified time, so `--more` and `--ask` no longer re-read a 20 GB file.

- `sigmadeeplook`: more of the H6 review. `--ask` reads a table through a stream with a row and cell budget (CSV, JSON Lines, SQLite and Parquet no longer load whole), says PARTIAL with both counts when it stops early, and names a table it could not read. Its question words are one table for English, German and Serbian/Croatian (Latin or Cyrillic, accents folded): operations, `per X`, comparisons, `first` / `last` rows; "at most 5" is a comparison, and "how many ... total weight" is a sum whenever a numeric column is named, not only for a fixed list of nouns. The archive screen refuses the whole archive only for hostile names, links that leave it, overlaps and deep nesting; a relative link inside the archive, a duplicate name, a Windows-reserved name or one high-ratio member now leave out only that member, and too many members or bytes refuse `--extract` only. A compressed tar listing stops at a time cap and says PARTIAL. A headerless binary table is also tried after a header (the offset is found, the runner-up layouts are named), and its date window is 1990-2100. Claim, section-turn, stated-total and front/back-matter words exist for German and Serbian next to English (`dl_lex.py`); a book with a conclusion or epilogue prints its chapter count both ways. Torrent, plist, MIDI, pyc, TOML and `--func` name a file past their size limit instead of loading it, a `.deb` is mapped instead of read, and `--lines` streams. Syslog lines without a year take it from the file's modified time and roll back across a new year. A `.torrent`, `.dta` or binary STL is typed only after its first bytes check out. The token estimate counts accented, Cyrillic and Greek letters at about 2.5 characters per token.

## [0.10.0] — 2026-10-19

### Added

- `sigmaloop` (SigmaLoop): reads a repo's open work, asks one dense round of questions (host, end time, order, crew and model mix, off-limits, pre-authorised actions, landing, stop line), then writes a paste-ready loop prompt for Claude Code `/loop`, Codex `/goal`, pi plan mode, T3 Code or a plain instruction, plus a loop file the prompt tells the agent to re-read at every wake. It never starts the loop.
- `sigmataste` (SigmaTaste): looks at a page, app, deck, doc, image or film, asks one round of at most 10 questions (which of 14 taste lenses, what the owner expects, scope, brand, constraints), then writes `sigmataste-plan-DD-MM-YYYY.md` with the changes that make a big visible difference, ranked, each with a verify step, and stops. The lenses are fitted from the taste, design and writing skills in claude-skills-collection, credited in `references/sources.md`.

### Changed

- `sigmaship`: audited against today's ship flow. It never checks out, resets or commits in a shared main checkout, names known reds instead of fixing them, merges with `--match-head-commit`, removes the worktree before the branches, syncs main with `fetch` + `merge --ff-only`, proves deploys live, ticks the tracker with the PR number, syncs docs, and uses an own-diff check as the review round when sub-agents are not allowed. The checkout + pull steps and the always-stop red baseline are gone (#116).

### Fixed

- `sigmafreedom`: `scripts/guardrail_lint.py` held raw backspace bytes where the owner regex has `\b` word boundaries (a heredoc ate the backslashes), so owner-attributed lines were not exempt. The bytes are `\b` again, and a test keeps every shipped Python file free of control bytes.

## [0.9.2] — 2026-10-18

### Fixed

- `sigmadeeplook` readers from the held-out rounds: binaries, archives, tables and spreadsheets read more fields correctly (typed binary fields, VBA source, `.reg`, `.deb` members, list columns, MIDI events, docx Title) (#111, #112). The headerless-records test now skips when numpy is missing, which turns the main branch CI green again.

## [0.9.1] — 2026-10-18

### Fixed

- `sigmacreatearena`, `sigmaresearch` and `sigmawritegui` had a plain YAML description containing `: `, which strict YAML parsers reject. The descriptions are now quoted, the installer reads quoted values as plain text, and a test keeps every header strict YAML.

## [0.9.0] — 2026-10-18

### Changed

- `easytalk` is renamed `sigmawritegui`: SigmaWrite plus a GUI board the user reads and types into. The trigger phrase "easy talk" and the `EASYTALK REPLY` format stay.
- `storgestudio-arena-create` is renamed `sigmacreatearena`.

### Added

- `sigmafreedom`: de-safeguards and decensors any repository. Writes the freedom doctrine into the steering docs, sweeps agent-facing docs and skill sources with a classifier (freedom limits and moral voice deleted with a was/now change log; craft, scope-routing and mechanical lines kept), installs `guardrail_lint` with an owner-vetoable allowlist wired into the repo's gate plus a negative self-test, writes the ADRs, and reports the kept-list for the owner's veto.

## [0.8.0] — 2026-10-17

### Added

- `sigmadeeplook` (SigmaDeepLook): the helper for what an agent cannot read with its own tools: video, audio and speech, scanned PDFs and images, Office files with hidden parts, SQLite, Parquet, binaries, archives, fonts and 3D. One standard-library Python entry (`scripts/look.py`) gates every file first: plain text, CSV, JSON and code go back to the agent (`READ`); the rest gets a look in about 1,000 tokens, `--more` for the next part of the same stream, and `--ask "<question>"` for one exact, checkable answer from the stored look. Runs on a bare Python install (most document types and media facts); every missing tool (ffmpeg, Whisper, tesseract) becomes a Not-looked-at row with its install line. Never runs the input, no network unless `--allow-network`, refuses unsafe archives, keeps private values out of the summary. Measured (ticket 83, 2026-10-17): on 5 media files and 38 questions, Haiku with deeplook matched plain Haiku (38/38) at 43 % lower cost and 29 % fewer turns.
- `.gitignore` ignores `__pycache__/`.

## [0.7.0] — 2026-10-15

### Fixed

- `sigmaresearch` Reddit reader: a search hit counts only if its title or text holds every query term (or quoted phrase), and the count of dropped items is reported as a gap and in `stats.dropped`. Thread URLs read `<thread>.rss` and report `BLOCKED` when no route loads. Items without a date rank below dated items. (#101)

### Added

- `sigmaresearch`: an **access ladder** for every URL (public JSON, RSS or Atom, old or lite HTML, official API, archive mirror, the host's browser, the owner's browser session, video subtitles or audio with speech-to-text), in `references/access-ladder.md`. When a rung is blocked, the skill takes the next one and logs which rung worked, instead of giving up on a reachable platform. Pages in another language are fetched in the original, translated inline, with the original quote and URL kept. The Reddit reference records the 2026-10-15 test.
- `sigmaresearch`: **counting rules** for depth (`references/counting.md`). A source is one unique page read in full; snippets and digests count 0; the same URL counts once; at most `per` count per meta source (a site or platform family taken from the URL). A source-log contract (`N. meta source | URL | date | language | read=full|digest | words read | takeaway`) and `scripts/source_log.py`, which counts logs against plan words (`meta= per= full= split= must=`) and exits 1 when the plan is not met. Tests in `test/sigmaresearch.test.js`.
- `sigmaresearch` v2: bundled stdlib Python readers behind one interface (`scripts/read.py <platform> <query|url> [--limit N] [--json]`) for Reddit (JSON, then RSS, then a search-engine or archive fallback), Hacker News, GitHub, Stack Overflow and YouTube comments, plus a normalizer for X text copied from the owner's signed-in Chrome. Adds parallel fetch with per-host rate limits and bounded 429 backoff, a 24-hour cache in `~/.cache/sigmaresearch`, source scoring (votes, recency, independence), a Contradictions section in the report, a depth and early-stop rule, and `read.py selftest`. Blocked hosts are reported, never bypassed. (#99)
- `storgestudio-arena-create`: optional reference media per group (`refs`). The page shows them as thumbnails sized by the window. Click one for full size, `←`/`→` for the next, `R` for all in a grid; `F`/`G` show them in a column beside the option. Optional `anchors` (reference players): they get a rating but never take a top-K place, and after `settings.anchor_games` games (default 8) their pairs get ×0.1 weight. The self-test covers both.

### Changed

- `sigmaresearch`: after a 403, a login wall or a bot check the skill no longer stops at the platform's own fallback: it takes the next rung of the access ladder, another normal public way to read the same page. A 429 means wait 45 to 60 seconds and retry that URL once (the bundled reader keeps its two bounded retries). It still never logs in, solves a CAPTCHA, uses cookies or tokens, or gets past a paywall. The default depth line now points to the counting rules.
- `storgestudio-arena-create`: the metric row keys go by key position (`e.code`), so QWERTZ and QWERTY both work (`Q W E`, `A S D`, `Y X C`/`Z X C`, `U I O`, `J K L`). The arrows no longer vote; they move between references. The page uses the full window width.

## [0.6.1] — 2026-10-06

### Changed

- A changed front-matter `description` in `SKILL.md` now counts as a Skill Customization. `status` reports it as `valid-customization`, not as corruption. `update --yes` keeps your description when it installs a new Release. If the new Release changes the description itself, `update` still asks for `--outside-edit` first. (#94)

## [0.6.0] — 2026-10-06

### Added

- `storgestudio-arena-create` (Arena Create) builds a blind-pairs arena so a user ranks any options by Elo per metric: models, voices, captions, thumbnails, outfits. It grills first, then copies a bundled kit (stdlib Python server and one HTML page, no install) and reads the board back with ranges and costs. Install it from repository source until the next Release.
- `easytalk` brings plain chat and interactive status or question boards to any project. It includes read ticks, recommended options, task statuses, free text, keyboard controls, and copied replies that name every unread card. The self-contained HTML template works with an Artifact tool or a local browser file. (#89)
- `sigmaresearch` (SigmaResearch) is a portable general research skill for Reddit, X, Hacker News, GitHub and Hugging Face. It carries the Reddit RSS and owner-session Chrome recipes tested on 2026-10-04, records source dates and read scope, and reports access gaps. It never logs in or evades bot checks, and stops platform access on 403/429. (#90)

### Changed

- No bot opens recurring pull requests any more. Dependabot is gone, because its pin bumps always failed CI: the tests compare the action pins with constants in the release scripts. The action pins are now checked as a step before each Release. The Agent Host registry sync no longer runs every day; it runs on demand as the first step of a Release, and both of its inputs are optional.
- The release, registry-sync, and rehearsal jobs run on the latest Node.js 24 LTS (`node-version: '24'`) instead of one fixed patch, so that pin never goes stale.

## [0.5.1] — 2026-09-30

### Fixed

- A crafted skill name in `state.json` or the Sigma `skills-lock.json` (such as `../../victim`) is now rejected when the file loads. Before, `uninstall --all` could use it to delete a folder outside the project while pruning backups. Backup commit and prune also check that they stay inside the backups folder. (#84)
- `restore` rejects a backup whose metadata lists owned paths or a link dependency outside the project or home folder, before any write. Before, such a backup was restored and left `state.json` unreadable for every later command. (#84)
- `uninstall` and `restore` now print the notice that `skills-lock.json` was left alone when another tool owns it, as `install` already did. (#84)
- A resumed `purge` journal is checked for every recorded path, including the quarantine path and link target. A crafted journal can no longer make rollback remove or move a folder outside the project. (#86)
- The release preview no longer prints expected "not found" errors from npm, GitHub, and git to the terminal.
- Applying a registry patch Release no longer puts the new version heading after the wrong section when `[Unreleased]` is empty. The next owner Release would have failed with an identity mismatch. (#85)
- Running `release --write-identities` again on a prepared candidate no longer adds a second, self-comparing `[X]` compare link. (#85)
- The registry path check now rejects protected locations written as `.github//workflows`, `.github/./workflows`, or `.git.` and `.git ` (Windows ignores trailing dots and spaces). (#85)
- The owner Release checks (npm, GitHub Release, environment, git tag) count only a real "not found" as absent, and any other error stops the Release. Tag creation ignores only an "already exists" error. (#85)

### Changed

- The install transaction, the interactive installer, and the release tool are split into smaller named steps and modules. Behavior is unchanged. (#81, #82, #83)
- The release preview docs say which changelog entries count as breaking before 1.0.0. (#85)
- SigmaShip now says to use the shell native to the executing machine, and to use `/tdd` when it is installed. Its `land.md` commands are shell-neutral. (#85)
- The bug template no longer shows an old version number as the CLI version placeholder. (#85)

## [0.5.0] — 2026-09-29

### Added

- The 2026-09-29 full audit of 0.4.0 is kept in `docs/audits/AUDIT-2026-09-29.md`. (#71)

### Changed

- CI and release jobs use current actions and Node.js. `actions/checkout` is v7.0.1 and `actions/setup-node` is v7.0.0, both pinned by full SHA. The release, registry-sync, and rehearsal jobs run on Node.js 24.21.0, whose bundled npm 11.19 supports trusted publishing, so the extra `npm install -g npm@11.5.1` step is gone. The `package-manager-cache: false` setting is now a valid input, and the runner no longer warns about Node 20 actions. (#69)
- `.github/dependabot.yml` opens one weekly pull request to keep the `github-actions` pins current. (#69)
- The bug template has a "Sigma Installer (CLI)" area and optional fields for CLI version, Node.js version, and OS. The pull request template adds `npm test` and CHANGELOG checkboxes and covers the CLI. Every job in `release.yml` and `registry-sync.yml` has `timeout-minutes: 30`. (#69)
- The six skills now agree with each other. SigmaShip and SigmaBrief both merge the base branch into a pushed branch (no rebase), use `<base>` (default `main`), delete a squash-merged branch with `git branch -D` only after the PR shows merged, define P1 as SigmaReview does, and use the shell native to the executing machine. In a SigmaShip review round, the `CLEAN | FIXED | BLOCKED` report wins over SigmaBrief's format. The grilling skill is called `/grilling` everywhere. SigmaShip says to write the acceptance criteria by hand when `/to-spec`, `/to-tickets`, or `/grilling` are missing. The README lists these optional companion skills from `mattpocock/skills`. (#65)
- SigmaBrief examples now use its own dispatch format and generic content. (#65)
- SigmaRefactor and the README no longer name a private repository, and they say `laloc` is optional. (#65)
- Tests check that `openai.yaml` lists only Codex products (`chatgpt`, `codex`, `atlas`), that every skill name and description follows the Agent Skills limits, and that every relative link and `#anchor` in the skill folders resolves. (#65)
- Package metadata: `package.json` now has `license` (`MIT`), `bugs`, and `keywords`, so npm shows the license. (#64)
- Docs and changelog match 0.4.0. The CHANGELOG compare links and the 0.4.0 package-size note are fixed, 0.2.1 is marked as a GitHub Release only, and the 0.2.0 sections follow Keep a Changelog order. The installer guide now covers the Link/Copy page, the `a` key, plain mode with `TERM=dumb` and `--json`, Escape in the destination search, and the hidden aliases (`-g`, `--cwd`, `--list`, `check`). The maintainer guide covers `registry:sync`, `registry:validate`, and the role of `.agents/skills` and `skills-lock.json`. ADRs 0005 and 0006 and the wayfinder label note are corrected. (#64)
- The Agent Host registry follows `vercel-labs/skills` at `2a286c7`: Pi is now a universal host that reads `.agents/skills` (project) and `~/.agents/skills` (global) instead of `.pi/skills` and `~/.pi/agent/skills`. Existing installs keep their recorded paths. (#78)
- The generated registry pull request no longer says it "may auto-merge". It says auto-merge only runs when `main` is protected with required checks, and the owner merges by hand otherwise. `main` is not protected, so registry sync pull requests are reviewed and merged by hand. The maintainer guide says so, and ADR 0004 has a status note. (#70)

### Removed

- **BREAKING CHANGE:** Node.js 20 is no longer supported. `package.json` `engines.node` is now `>=22`, and CI no longer runs a Node.js 20 job. Use Node.js 22 or newer. (#70)
- A private homelab plan that did not belong to this project (`.cursor/plans/`). `.cursor/` is now ignored. (#64)
- Signal handlers in the install transaction that could never run, the unused `MIGRATABLE_KINDS` list, a `keypress` `removeListener` call that removed nothing, and the lossy `injectCustomContent` helper. (#67)

### Fixed

- `npm run release` works on Windows when Git Bash's `tar` comes first on `PATH`. It lists the tarball by file name inside its folder, because GNU tar reads `C:` in a path as a remote host. It also starts npm through Node instead of a shell, so Node no longer prints the DEP0190 warning.
- The README no longer claims that every GitHub Release is on npm, and its run section names only real hosts.
- The release tool keeps release notes exactly as written. Notes with `$&`, `$'`, or `` $` `` are no longer changed when the version is applied, and a changelog with only `## [Unreleased]` now gets its version heading. (#68)
- Applying a release now adds the new compare link (`[X.Y.Z]: …/compare/vPREV...vX.Y.Z`) and moves `[Unreleased]` to compare from the new tag. The registry patch release does the same. (#68)
- A registry patch Release now puts its version heading after the whole `[Unreleased]` section. Before, it went right under `## [Unreleased]`, so the owner's unreleased notes ended up under the patch version. (#70)
- A `.sigma.lock.guard` folder left by a hard kill is now detected. When it is older than one minute, the command stops with a `lock-guard-stale` error that names the folder and says to stop all SigmaSkills processes and remove it. Before, every run failed with a bare `lock-busy` message. The installer does not delete the folder itself, because two processes could both decide it is stale. (#70)
- The auto-merge check now says no when any required input is missing (head SHA, generated SHA, expected SHA, default-branch SHA, check result, or classification) or when a SHA is not 40-hex. Before, a missing input skipped its check. (#68)
- Registry automation stops when a `gh`, `npm`, or `git` lookup fails for any reason other than "not found". Before, a network error counted as "no npm versions", "no concurrent run", or "no release", so a version could be reused. (#68)
- `npm run registry:sync -- --dry-run` now writes nothing, including with `--fetch` (it used to overwrite the fixture). The dead `fetchPinnedSourceSync` branch is gone. Registry validation rejects destinations under `.git`, `.github/workflows`, and `.ssh`, so a new host with such a path needs owner review. (#68)
- `agents/openai.yaml` no longer lists the invalid product `api` in any skill. Codex could ignore a metadata file with an unknown product. (#65)
- SigmaBrief now sets `allow_implicit_invocation: false`, so the host no longer starts it on its own. (#65)
- Two broken `measure.md` links in `sigmareview/references/method.md` now resolve. (#65)
- The migration error message, its comments, and the installer guide now name 0.3.0 as the last version with the old state layout. 0.4.0 already uses the new layout, so the old advice to run `@0.4.0` failed in the same place. (#64)
- The README host list names only hosts that exist in the registry. (#64)
- A project `skills-lock.json` from another tool is never rewritten. When the file is a generic (non-Sigma) lock, `install`, `uninstall`, and `restore` leave it byte-identical, print a notice, and still finish the install, uninstall, or restore. The Sigma lock is only written when the file is missing or already a Sigma lock. (#66)
- State and purge-journal paths that escape the project, home, or state folder are rejected when they load, with an error that says the path "escapes" its folder. A crafted `../victim` destination in `state.json` can no longer make `uninstall` or `purge` delete a folder outside the project. (#66)
- `restore` now stops with `occupied-unowned` when a recorded host destination (for example `.claude/skills/<skill>`) holds files Sigma does not own. Before, it deleted those files and put the skill there. (#66)
- A foreign `.agents/state.json` or `.agents/backups/` from another tool is no longer moved into the private folder or removed. Those two names count as Sigma's old layout only beside a `state.json` that has Sigma's shape. `install` no longer fails on such a project. (#66)
- Reinstalling over a Sigma-owned link that points to the wrong target now stops with a `wrong-target` error. Before, it printed "Installed" with exit code 0 and left the wrong link in place. (#66)
- `status`, `update`, and `uninstall` now classify a link that a user added inside a skill the same way, as a local addition. They share one tree walker. Before, `status` and `uninstall` called such a skill clean while `update` called it changed. (#66)
- `--adopt-* replace` and `--adopt-* export` over a junction or symlink now work. The backup or export holds the folder the link points to, and the backup passes the integrity check. Before, both failed with `EEXIST`. (#66)
- A project `skills-lock.json` with a newer `schemaVersion` than Sigma supports now stops the command with an error. Before, Sigma read it as version 1 and wrote it back without the newer fields. (#67)
- Replacing a changed skill (`--adopt-* replace`, `update --outside-edit replace`) keeps the customization block byte for byte. A block that began with a Windows line ending lost one byte before. (#67)
- A destination folder whose name starts with two dots, such as `..cache/skills`, is accepted. `..`, `../x`, and absolute paths that leave the project or home are still rejected. One shared check now does this everywhere. (#67)
- `restore` rejects a backup whose metadata names a `canonicalTarget` or a copy destination outside the project or home folder. (#67)
- The install lock is released when setup code fails right after the lock is taken. Before, a failure there left the lock behind until its owner stopped. (#67)
- `CI=false` and `CI=0` now mean "not CI" in the interactive installer, the same as in the `purge` check. (#67)
- When `update` fails on a later skill, it still lists the skills it already updated after the error message. (#67)

## [0.4.0] — 2026-09-27

### Added

- SigmaImprove (`sigmaimprove`) finds what would make a product, game, codebase, or system clearly better. It scans a full list of improvement categories (value, speed, control, look and feel, reach, intelligence, trust, engineering, and games) and compares the product with the world's top one to three products and with published bars such as Core Web Vitals and WCAG 2.2. It keeps at least ten entries: ideas with 3–5 weighed options and text sketches, and signals that flag a gap for a person to think about. It files one living issue per category (1–20 per run) and updates those issues on later runs instead of duplicating them. It never edits the system. It grew out of the SigmaCheck draft, which was never released.
- The first SigmaCheck audit of this repository is kept in `docs/audits/SIGMACHECK-2026-09-26.md` as a baseline.
- SigmaShip (`sigmaship`) ships one planned GitHub issue end to end: a feature worktree and branch, a draft PR linked to the ticket, spec, and map, test-first commits pushed as it goes, review rounds by fresh agents until one finds nothing at P0–P2, then merge, ticket closed, branches and worktree deleted, and local `main` verified equal to `origin/main`. It refuses tickets without checkable acceptance criteria and names the skill to run first. It builds on Matt Pocock's `implement` skill.
- `install` takes several skill ids (`install sigmawrite sigmareview`) or `--all`. Every skill is planned first, then all of them install in one transaction: if one fails, none stay installed, and `skills-lock.json` is written once. `--json` prints `{ schemaVersion, plans }` when there is more than one skill; one skill prints the same plan as before. (#38)
- Skill evals. `npm test` now checks the output contract of every skill against good and bad sample outputs, and checks that near-miss prompts route to the right skill. `node scripts/eval-skills.js [skill...]` runs the real skills on a small fixture game with Claude Code, on demand only. See `docs/evals.md`. (#43)

### Changed

- SigmaReview (`sigmareview`) now covers correctness, security (source review plus safe tests on a local instance), and measured performance in one run. It reports every finding with no cap, each written as a self-contained fix brief that an LLM can act on, grouped into waves that can be fixed in parallel. It still never changes code: it publishes one feature-branch pull request with the review file. The report file is now `SIGMAREVIEW-YYYY-MM-DD.md`.
- SigmaBrief (`sigmabrief`) accepts SigmaReview reports and SigmaImprove issues as input and groups briefs into waves, so only independent items run in parallel. Every brief now asks for green baseline checks before changes and ends with a fixed report (`DONE`, `DONE_WITH_CONCERNS`, or `BLOCKED`, plus PR, checks, and open questions). `approval: auto` lets agents record their decisions as rulings instead of waiting. A host's native worktree tool is preferred over manual `git worktree`. A new `session` brief hands the current conversation to a fresh agent.
- The skill picker and `list` now show each skill's short description for people (`short_description` in `agents/openai.yaml`) instead of the agent-facing description cut off mid-word. The picker wraps it onto at most two lines, so narrow terminals show it whole. A skill without that line shows the first sentence of its description. `list --json` still gives the full description. (#39)
- The installer's private files (state, lock, backups, journals, staging) now live in `.agents/.sigmaskills/` (global: `~/.agents/.sigmaskills/`). The folder ignores itself in Git, so `git add -A` no longer stages `.agents/state.json` or backups. Older projects move there on the next write command; `status` and `--dry-run` still read the old layout and write nothing. `--state-dir` and `SIGMA_STATE_DIR` are unchanged. (#34)
- The npm package now ships only the user CLI: about 88 KB smaller unpacked (500,482 B instead of 588,522 B) and 3 fewer files (53 instead of 56). Release and registry automation moved to `scripts/` in the repository, and `sigmaskills release` is gone from the published CLI. Maintainers run `npm run release -- <flags>` from a checkout; the checks it makes are unchanged. (#40)
- Every pull request now rehearses the Release path. A CI job commits the Release identities in a throwaway worktree, then runs the preview, the dispatch checks, and the trusted `validate` and publish steps with a real `npm pack` (`node scripts/release-rehearsal.js`). npm and GitHub lookups, dispatch, and publish are stubbed, so the job needs no secrets. A pull request that breaks packing, such as the `npm pack` JSON bug fixed in 0.2.1, now fails before merge. (#41)
- CI now runs with a read-only token (`permissions: contents: read`) and pins every action to a full commit SHA, like the Release workflows. (#41)
- CI now tests Node.js 22 and 24 on Windows, macOS, and Linux. Node.js 20 reached end of life on 2026-04-30, but `engines` stays at `>=20` for this Release so current users on Node.js 20 can still install; one Linux job on Node.js 20 keeps that promise tested. A later Release may raise it. (#41)
- The README is short again. It keeps the quick start, the skills, one install table, and run examples. Command details moved to [`docs/installer.md`](docs/installer.md); releases, registry automation, tests, and CI moved to [`docs/maintainers.md`](docs/maintainers.md). A test keeps it under 1,500 words, with no paragraph over 80 words. (#42)
- The Agent Host registry follows `vercel-labs/skills` at `7407f38`: Droid and Kilo read project skills from `.agents/skills` (Kilo global: `~/.kilo/skills`), fx and sarvam-code are new hosts, and Antigravity, antigravity-cli, and deepagents leave the universal-prompt list. Existing installs keep their recorded paths.

### Removed

- SigmaPerformance (`sigmaperformance`). Its measurement method and evidence classes are now part of SigmaReview.

### Fixed

- The release tool now treats a breaking change before 1.0.0 as a minor version step, as SemVer allows for 0.y.z versions, instead of jumping to 1.0.0.
- The README no longer points to the v0.2.1 zip as the latest Release.
- The finished 0.3.0 `plan.md` is removed from the repository root; its content lives in issue #3 and PR #29.
- `update` no longer stops when a skill that left the Skill Pack is still installed. The manifest lists retired skills (`sigmaperformance`); `update` leaves them unchanged, lists them under *Retired skills*, and names the `uninstall` command that removes them.
- An unknown skill id now fails with `unknown skill '<id>'` before any planning, for `install`, `update`, `restore`, and `uninstall`. `uninstall --skill nope` said `stale-state` before. (#38)
- A value flag with a missing, empty, or dash-prefixed value now fails with the flag name. Before, `--skill --yes` read `--yes` as a skill id, and a value flag at the end of the command was ignored. One flag table now parses and checks every flag; all current flags and aliases still work. (#38)
- The registry sync test writes into a temporary folder instead of `registry/agent-hosts.json`, so parallel test files no longer read a half-written file and fail at random.
- Update previews show the relevant release notes and correct running-version relation, omit empty sections, and ask for outside-edit choices only when needed. JSON field names and the installed-side relation remain compatible. (#36)
- Lock recovery serializes competing takeovers, preserves fresh incomplete records, and checks unique ownership when releasing. Locks expire after 24 hours; a crash-leftover takeover guard stops safely with recovery instructions. Legacy migration uses the same lock. (#37)
- Untouched copies of earlier Releases are recognized again. `registry/skill-baselines.json` now holds the file hashes of 0.1.0, 0.2.0, 0.2.1, and 0.3.0, rebuilt from their git tags (`node scripts/backfill-baselines.js <tag>...`), and `npm run release -- --write-identities` adds the outgoing Release each time. Such a copy shows as `legacy` with high provenance and upgrades with no `--adopt-*` flag; a changed copy still needs a choice. (#35)
- Install plans now label files from the installer's point of view: *Additions* are files the new Release brings, *Deletions* are files the install removes. They were swapped before. (#35)

## [0.3.0] — 2026-09-08

### Added

- SigmaRefactor (`sigmarefactor`) scans and reconciles the five largest maintained files, reads them fully, discusses behavior-preserving refactoring choices with the user, and verifies approved changes.

### Fixed

- The interactive installer stops repeating unchanged static pages and pauses standard input during cleanup, so confirmed installs return to the shell reliably.
- The installer opens directly to skill selection, keeps destination pages within eight rows, and offers line-based commands in plain terminals. Help preserves cancellation, and short terminals keep focus and controls visible.
- Package tests compare complete trees and bytes for all five skills, including customized reinstall protection and updates.

## [0.2.1] — 2026-08-27 (GitHub Release only)

### Changed

- The Agent Host registry now includes Posit Assistant from the pinned `vercel-labs/skills` revision `dd3ca3c85581`.

### Fixed

- The destination picker paints one compact row per path, windows a live TTY list, groups search hits that share a path, and leaves the alternate screen before cancel or error copy so Windows does not stack or swallow that text.
- Registry Sync no longer fails when a leftover `registry/sync-*` branch still exists: it replaces that generated branch, or reuses a matching open pull request, and still refuses human branches.
- Release packing reads `npm pack --json` after prepack logs, so publication can rebuild the tarball digest.

## [0.2.0] — 2026-08-20

### Added

- Safe Agent Host registry additions and description-only changes may auto-merge after required checks and publish a patch Release through the trusted idempotent publication primitive. Destination, ID, alias, detection, platform, membership, removal, and unknown changes still need owner review. Version calculation serializes concurrent runs against live npm and GitHub state. The generated branch is deleted only after verified merge and matching publication. Automation cannot change skills, CLI behavior, unrelated work, human branches, or major/minor Releases, and it never overwrites an existing npm version.
- Release-candidate qualification packs the published tarball and proves install, adoption, status, update, unsafe resolution, restore, uninstall, uninstall-all, and purge on that artifact. Unknown newer state schemas fail without mutation; supported migrations keep ownership and backup references. The package allowlist, Skill Revisions, and publication preflight agree. Bundled install, status, uninstall, and restore stay offline. CI runs the suite on Windows, macOS, and Linux for Node.js 20+.
- Guarded Agent Host registry automation fetches a pinned upstream revision as data, runs converter code only from an exact trusted default-branch SHA, and opens a tightly scoped pull request limited to `registry/agent-hosts.json`, `registry/source.json`, and the pinned upstream fixture. Semantic classification allows only validated new hosts and description-only changes; path, ID, alias, detection, platform, membership, removal, and unknown changes stay blocked. Generated pull requests record the upstream commit, full semantic diff, validation evidence, and blocked reasons. Forks, human branches, stale heads, moved default branches, failed checks, and concurrent runs cannot be auto-authorized. This automation does not auto-merge, publish npm, close unrelated issues or pull requests, or delete unrelated branches.
- The Sigma Installer `release` command prepares one immutable publication preview from the accepted source commit and, after `--expected-commit`, `--expected-version`, and `--expected-digest`, dispatches the trusted GitHub workflow that rebuilds that commit, verifies the artifact, and publishes matching git tag, GitHub Release, and npm provenance under `latest`. `--yes` is not authority. Missing npm reservation, trusted publisher, protected `release` environment, or a conflicting version/tag/Release fails closed. Partial success is retried without overwriting versions or duplicating Releases. Ordinary merges never publish.
- The Sigma Installer `purge` command removes all Sigma-owned active content, customizations, locks, state, journals, and backups in one explicit Project or Global scope: it prints an exact ownership plan, requires the typed phrase `purge SigmaSkills` (or `--confirm-purge` with that phrase), and does not treat `--yes`, CI, non-TTY, or JSON as authority. Purge never infers ownership from folder names. Unowned occupants stop the command. Durable journaling and reversible quarantine keep the ownership manifest until owned trees are moved; interrupted cleanup leaves recoverable quarantined state.
- The Sigma Installer `uninstall --all` command composes Uninstall Review across every recorded Sigma skill in one explicit Project or Global scope: there is no review-skipping fast path; the aggregate plan lists every skill, owned destination, canonical dependency, state change, and retained backup; keep choices leave shared state intact; changed skills default to backup so snapshots stay restorable; project and global scopes stay isolated; cancellation or failure writes a durable recovery journal and restores the failed skill; human, dry-run, and JSON results report removed, retained, skipped, and failed skills.
- The Sigma Installer `uninstall` command runs Uninstall Review per selected skill: clean skills offer remove or keep; changed, customized, or malformed skills offer backup-and-remove, keep, export, or permanent-delete-current. The preview lists every path, method, scope, and remaining canonical dependency. Execution revalidates leaves, deletes a link itself never its target, keeps canonical content while dependents remain, leaves older backups on permanent delete, and writes state only after filesystem commit. Missing, stale, unowned, divergent, and wrong-target cases stop without partial ownership.
- The Sigma Installer `restore` command returns the latest retained backup for a skill: the preview names Release, Skill Revision, creation date, verified size, scope, canonical target, and affected links or copies; content and metadata are integrity-checked and staged before any live write; a successful restore makes the displaced tree the new one-step backup; identical content is a no-op; missing, truncated, tampered, schema-incompatible, insufficient-space, stale-ownership, occupied-unowned, and failed Windows fallback cases write nothing.
- The Sigma Installer `update` command diagnoses missing, duplicate, reversed, nested, and malformed customization markers, blocks automatic update for that skill, shows exact proposed repair bytes when a unique mechanical repair exists, and requires `--malformed-markers skip|repair|replace`. Repair never infers marker boundaries; skip leaves the skill while others continue; replace backs up then clean-installs. Combined outside drift keeps all content until both resolutions are explicit, and failure paths write nothing partial.
- The Sigma Installer `update` command classifies outside-customization edits, shows local-only and concurrent effects, and lets a user skip, export, or approve a whole-skill replace with an integrity-checked private backup. Skip leaves that skill unchanged; export uses a planned path, refuses collisions, and removes partial output; a prior backup is kept until the new tree and metadata commit, and cleanup failure may retain two backups with recorded debt.
- The Sigma Installer `update` command replaces selected whole skills with the Release bundled in the running CLI: it groups changed and unchanged skills, shows changelog and whole-skill diffs, preserves Skill Customization bytes exactly, updates the canonical copy and its links or matching copies together, and stops without mutation on unknown state schemas, missing bundled revisions, or unsafe drift.
- The Sigma Installer `status` command reports managed Project and Global Installation state and drift without writing files or contacting the network: live hashes and link checks classify clean copies, valid Skill Customization, outside edits, missing or extra resources, malformed markers, missing destinations, stale state, broken or wrong-target links, and copy disagreement.
- The Sigma Installer hardens Emberforge for real terminals: the accepted warm LAPI palette stays, layouts reflow below 76 columns, `?` opens keyboard help, reduced-motion/`NO_COLOR`/CI/JSON/non-TTY modes drop animation, truecolor through ASCII fallbacks keep safety copy, and the cursor restores after success, failure, interrupt, EOF, and exceptions.
- The Sigma Installer protects Global Installation with two confirmations, sandboxed user-home paths, schema-versioned global state, and the same adoption rules as Project Installation: `--global` plus `--yes` are required to write; CI, TTY, JSON, and Agent Host detection never imply that authority.
- The Sigma Installer migrates changed, duplicate, older, pre-marker, and unverified Sigma-looking trees with explicit replace, skip, or export choices: known legacy provenance requires a bundled baseline, a complete private backup is committed before replace, valid customization is preserved, and malformed markers are not guessed.
- The Sigma Installer adopts exact current official copies and valid links in place: valid Sigma state, then exact bundled Skill Revision, then resolved link target. Generic `skills-lock.json` entries never imply Sigma ownership.
- The Sigma Installer recommended link method: Windows directory junctions and macOS/Linux symbolic links to the canonical `.agents/skills` copy, with an explicit copy alternative, informed copy fallback, and ownership records for canonical dependencies.
- The Sigma Installer Project Installation destination picker: every bundled Agent Host stays searchable, only `.agents/skills` is selected by default, host-specific destinations require an explicit choice, and ownership state records each managed copy.
- The first npm package is `@djordje-stojanovic/sigmaskills` because the unscoped name is too close to an existing package. The installed command remains `sigmaskills`.
- The Sigma Installer's interactive Project Installation through plain `npx @djordje-stojanovic/sigmaskills`, with manifest-driven multi-skill selection, exact destination confirmation, cancellation-safe prompts, and no-color, static, and narrow-terminal modes.
- Structural regression tests (`npm test`) and GitHub Actions CI so skill registry, README wiring, templates, and SigmaWrite soft-steer invariants cannot silently drift.
- Root [`AGENTS.md`](AGENTS.md): mandatory work rules and clear-writing rules, project map, and the `KNOWN_SKILLS` + README + CHANGELOG update rule.

### Fixed

- `npm test` lists `test/*.test.js` files in a runner script so Node.js 20 CI runs the suite without glob expansion. Registry pin hashing ignores CRLF from Windows checkout so the fixture still matches `contentSha256`.

## [0.1.0] — 2026-08-11

First public release. Portable [Agent Skills](https://agentskills.io/) for Codex, Pi, Claude Code, Cursor, and compatible hosts.

### Idea

Ship high-rigor, installable agent skills (not apps): full-repo audits, performance investigation, parallel-agent briefing, and clear technical writing voice — each with a tight operating contract and `npx skills add` / Codex `$skill-installer` install paths.

### Skills

- **SigmaReview** (`sigmareview`) — One-shot full-repository engineering audit; single findings Markdown report opened as a report-only PR; no runtime code changes.
- **SigmaPerformance** (`sigmaperformance`) — Calibrated, audit-only performance investigation; measured and mechanically proven bottlenecks; single report PR; no runtime-source edits by default.
- **SigmaBrief** (`sigmabrief`) — Prompt factory: turns issues/work into paste-ready agent briefs; chat-only; does not implement or open product fix PRs.
- **SigmaWrite** (`sigmawrite`) — STE-inspired clear technical English for explanations; soft steers (not hard numbered rules); pasteable system-prompt block; chat style only.

### Repository

- MIT license and root README with multi-host install/run/output contracts (Codex, Claude Code, Cursor, Pi, OpenCode, LAPI-style paths, and Agent Skills–compatible TUIs).
- GitHub Issue Forms + PR template (from github-issue-kit), tailored to Agent Skills / prompts / templates work.
- Packaged GitHub Release **v0.1.0** with source zip of all skills.

### Commits since inception

| Date | Commit | Summary |
|------|--------|---------|
| 2026-07-11 | `1867a70` | Publish SigmaReview skill |
| 2026-07-11 | `ddca5b7` | Publish SigmaReview source files |
| 2026-07-12 | `2343d5b` | Add SigmaPerformance skill |
| 2026-07-29 | `71b2c09` | Add SigmaBrief prompt-factory skill |
| 2026-07-29 | `462d291` | Merge PR #1 (`feat/sigmabrief`) |
| 2026-08-10 | `8dcf2b4` | Add GitHub issue forms and PR template from github-issue-kit |
| 2026-08-10 | `3ef4cd8` | Tailor GitHub issue forms and PR template to SigmaSkills |
| 2026-08-11 | `9631834` | Add SigmaWrite skill for STE-inspired clear technical English |
| 2026-08-11 | `5dab832` | Add CHANGELOG and mark v0.1.0 as the first Sigmaskills release |
| 2026-08-11 | `124a666` | Polish v0.1.0 docs for multi-host install and use |

[Unreleased]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.45.0...HEAD
[0.45.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.44.0...v0.45.0
[0.44.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.43.0...v0.44.0
[0.43.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.42.0...v0.43.0
[0.42.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.41.0...v0.42.0
[0.41.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.40.3...v0.41.0
[0.40.3]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.40.2...v0.40.3
[0.40.2]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.40.1...v0.40.2
[0.40.1]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.40.0...v0.40.1
[0.40.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.39.4...v0.40.0
[0.39.4]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.39.3...v0.39.4
[0.39.3]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.39.2...v0.39.3
[0.39.2]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.39.1...v0.39.2
[0.39.1]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.39.0...v0.39.1
[0.39.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.38.0...v0.39.0
[0.38.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.37.1...v0.38.0
[0.37.1]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.37.0...v0.37.1
[0.37.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.36.0...v0.37.0
[0.36.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.35.2...v0.36.0
[0.35.2]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.35.1...v0.35.2
[0.35.1]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.35.0...v0.35.1
[0.35.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.34.0...v0.35.0
[0.34.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.33.0...v0.34.0
[0.33.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.32.2...v0.33.0
[0.32.2]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.32.1...v0.32.2
[0.32.1]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.32.0...v0.32.1
[0.32.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.31.8...v0.32.0
[0.31.8]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.31.7...v0.31.8
[0.31.7]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.31.6...v0.31.7
[0.31.6]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.31.5...v0.31.6
[0.31.5]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.31.4...v0.31.5
[0.31.4]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.31.3...v0.31.4
[0.31.3]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.31.2...v0.31.3
[0.31.2]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.31.1...v0.31.2
[0.31.1]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.31.0...v0.31.1
[0.31.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.30.0...v0.31.0
[0.30.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.29.3...v0.30.0
[0.29.3]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.29.2...v0.29.3
[0.29.2]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.29.1...v0.29.2
[0.29.1]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.29.0...v0.29.1
[0.29.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.28.0...v0.29.0
[0.28.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.27.3...v0.28.0
[0.27.3]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.27.2...v0.27.3
[0.27.2]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.27.1...v0.27.2
[0.27.1]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.27.0...v0.27.1
[0.27.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.26.2...v0.27.0
[0.26.2]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.26.1...v0.26.2
[0.26.1]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.26.0...v0.26.1
[0.26.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.25.0...v0.26.0
[0.25.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.24.1...v0.25.0
[0.24.1]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.24.0...v0.24.1
[0.24.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.23.0...v0.24.0
[0.23.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.22.7...v0.23.0
[0.22.7]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.22.6...v0.22.7
[0.22.6]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.22.5...v0.22.6
[0.22.5]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.22.4...v0.22.5
[0.22.4]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.22.3...v0.22.4
[0.22.3]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.22.2...v0.22.3
[0.22.2]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.22.1...v0.22.2
[0.22.1]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.22.0...v0.22.1
[0.22.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.21.0...v0.22.0
[0.21.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.20.1...v0.21.0
[0.20.1]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.20.0...v0.20.1
[0.20.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.19.0...v0.20.0
[0.19.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.18.0...v0.19.0
[0.18.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.17.0...v0.18.0
[0.17.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.16.12...v0.17.0
[0.16.12]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.16.11...v0.16.12
[0.16.11]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.16.10...v0.16.11
[0.16.10]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.16.9...v0.16.10
[0.16.9]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.16.8...v0.16.9
[0.16.8]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.16.7...v0.16.8
[0.16.7]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.16.6...v0.16.7
[0.16.6]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.16.5...v0.16.6
[0.16.5]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.16.4...v0.16.5
[0.16.4]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.16.3...v0.16.4
[0.16.3]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.16.2...v0.16.3
[0.16.2]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.16.1...v0.16.2
[0.16.1]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.16.0...v0.16.1
[0.16.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.15.2...v0.16.0
[0.15.2]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.15.1...v0.15.2
[0.15.1]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.15.0...v0.15.1
[0.15.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.14.0...v0.15.0
[0.14.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.13.0...v0.14.0
[0.13.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.12.0...v0.13.0
[0.12.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.11.0...v0.12.0
[0.11.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.10.0...v0.11.0
[0.10.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.9.2...v0.10.0
[0.9.2]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.9.1...v0.9.2
[0.9.1]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.9.0...v0.9.1
[0.9.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.8.0...v0.9.0
[0.8.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.7.0...v0.8.0
[0.7.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.6.1...v0.7.0
[0.6.1]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.6.0...v0.6.1
[0.6.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.5.1...v0.6.0
[0.5.1]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.5.0...v0.5.1
[0.5.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.4.0...v0.5.0
[0.4.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/compare/v0.2.1...v0.3.0
[0.2.1]: https://github.com/Djordje-Stojanovic/Sigmaskills/releases/tag/v0.2.1
[0.2.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/releases/tag/v0.2.0
[0.1.0]: https://github.com/Djordje-Stojanovic/Sigmaskills/releases/tag/v0.1.0

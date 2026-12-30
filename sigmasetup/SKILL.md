---
name: sigmasetup
description: 'Use when asked for sigmasetup, to set up a repo after the Sigma installer, to sync house files (ENGINEERING.md, DESIGN.md, AGENTS.md sections) from your masters, or to grill a repo''s setup and DESIGN.md choices. Do not use to install skills.'
---

# SigmaSetup

The installer puts skills on the machine; a repo still needs its own setup (tracker files, labels, tools, keys, a git guard, Ponytail, design setup) and current **house files**, the copies of your master rule files (`ENGINEERING.md`, `DESIGN.md`, a shared `AGENTS.md` section) that drift as the masters change. SigmaSetup finds what this repo lacks, asks once, sets up what you say yes to, and reports every change with its undo.

## Operating contract

- **Per repo.** Every write lands in the current repo, hooks in the repo's own config folder of each agent (`.claude/` for Claude Code, `.agents/` for Antigravity). The user-level config of every agent (`~/.claude/`, `~/.gemini/config/`) stays as it is.
- **Ask once, then act.** Write nothing before the owner answers the one list (step 3) — or finishes an optional setup grill when asked.
- **Every change has an undo:** a command or the files to delete, repeated in the final report.
- **Keys by name only.** Keys go in the environment or an ignored `secrets/` folder. Never print a key.
- **The guides are the source.** `references/packs/<pack>.md` says what a pack needs; where a guide is silent, write "not stated".

## Flow

1. **House files.** Run `node <sigmasetup>/scripts/house.mjs check .` (`<sigmasetup>` is the folder this skill is installed in). It prints one row per house file: current, drift or missing, and the repo-only lines a section merge keeps. When it says there is no house source, ask the owner once where the masters live, and show how to save the answer: [house-files.md](references/house-files.md). Done when every house file has a row, or the owner says this repo has none.
2. **Packs.** Run `npx @djordje-stojanovic/sigmaskills status --project . --json` and `--global --json`; map each skill to its pack with `npx @djordje-stojanovic/sigmaskills list --packs`. For each pack with an installed skill, read `references/packs/<pack>.md` and check what is in place: files, labels (`gh label list`), tools on `PATH`, environment variables by name. A skill the installer did not install (a plugin, a hand copy) counts when the owner names it. Done when every item of every guide is marked present or missing.
3. **Ask once (or grill when asked).** One numbered list: the house-file rows first (one item for the whole sync, one per section with repo-only lines: keep them or `--exact`, and one per missing house file — except `DESIGN.md`, which is asked once under **Design setup** below), then pack by pack what is missing, the step that fixes it, its undo, and a recommended answer. Include **Project principles and goals** once in that list or grill, without a recommendation. Mark the owner's own steps: a login, a key, a purchase. A `missing` row is default no: a repo takes a house file only where it asks for one. A `drift` row is the sync itself. When the owner asks to **grill** the repo setup (custom stack, leaving defaults out, tailored design or architecture docs), run a quick grill and confirm the final list of changes before writing anything.
4. **Do the yes items.** House files: `node <sigmasetup>/scripts/house.mjs apply . --add <the missing files he said yes to>` writes them in one go and prints its undo command; a missing file not in `--add` is not written. A `seed` row means the repo lacks that file: write it from the named template with this repo's facts. Run the chosen design setup if any, then each pack step. Check every step worked; run `house.mjs check .` again, it exits 0. Commit on a branch when the repo uses PRs.
5. **Report.** A table with the columns Item, Set up, Checked and Undo, one row per change, then what is left for the owner.

## Project principles and goals

On every run, even if both files exist, ask what the owner wants to work through. Suggest options that fit this repo, such as a tradeoff to settle, a result to measure, both, or skip. Offer to review or refine existing decisions. Give no default or preselection. Accept the owner's own words throughout, even beyond the suggestions. If they skip or leave this unanswered, change nothing for this option.

Follow up only on what they chose this time, adapting to each answer. Never invent numbers, priorities or decisions.

- **Principles** (`PRINCIPLES.md`). When two priorities conflict, which wins here and why?
- **Goals** (`GOALS.md`). What result matters and how will we measure it? Record the check and any measured baseline. Mark unknowns and ask before setting targets.

After the follow-ups, show the proposed text and links for explicit confirmation before writing anything. In step 4, create or update only what the owner approved. Keep these files local to the repo and out of house sync. Preserve all other decisions.

If `AGENTS.md` exists after normal setup, link each approved document once. Reuse existing links outside the shared section. Place new links before `## How we work` or under a separate level-two heading so an exact sync preserves them. Never create `AGENTS.md` for this option.

Verify the approved text and links in step 5. For undo, list only the new files and links to remove and the previous text to restore for edits.

## Design setup (`DESIGN.md`)

When the repo has no `DESIGN.md` yet, detect whether the project has UI or visual surfaces (web, app, game, docs, slides, print). On pure backend or CLI repos, default to **skip** (still mention it once in case UI is planned). On UI repos, offer one combined choice in step 3:

1. **Sync your house `DESIGN.md`** (when a house source provides one — passed via `--add DESIGN.md`).
2. **Pick a brand from the `design-md` pack** (`VoltAgent/awesome-design-md`: [packs/design-md.md](references/packs/design-md.md)): read `.agents/skills/design-<brand>/DESIGN.md`, copy it to root `DESIGN.md`, and uninstall the temporary brand skill so one file owns the rules.
3. **Run a fast design grill to author a custom `DESIGN.md`** via `sigmataste` Design setup.
4. **Blend a `design-md` brand look with a public design manual** via `sigmataste` Design setup, then uninstall the temporary brand skill.
5. **Skip** (no `DESIGN.md` needed here).

For any repo-owned `DESIGN.md` (options 2–4), append `<!-- sigmasetup: local -->` at the bottom so `house.mjs check .` exits `0` and future house syncs leave it alone. Wire one short read-first pointer into `AGENTS.md` (and any existing repo doc the owner names) without duplicating design rules. Undo: delete `DESIGN.md`, remove the added pointer line, and if a `design-<brand>` skill was kept installed, run `npx @djordje-stojanovic/sigmaskills uninstall --skill design-<brand> --project . --yes`.

## Review board

One item of the list in step 3, in every repo: where is this repo's review board, the page where the owner answers and grades? Skip it when `docs/agents/issue-tracker.md` already has a `## Review board` section. Write the answer there as that section (create the file when it is missing), for example `Review board: https://review.example.com/<repo>`; when the repo has no board, write `Review board: none`. Undo: delete the section.

## Ponytail

Offer it where agents write code: `npx @djordje-stojanovic/sigmaskills ponytail --project .` turns on [Ponytail](https://github.com/DietrichGebert/ponytail) (the smallest code that works) for this repo. Check: `ponytail --check --project .`. Undo: `ponytail --remove --project .`.

## Git guard

An optional hook for this repo only: it blocks force push, `reset --hard`, `clean -f`, `stash clear` and anything that throws away uncommitted changes (`checkout .`, `checkout -f`, `restore .`), and allows branch deletes. Offer it with the Matt Pocock pack or when the owner asks for git safety. One install covers Claude Code and Antigravity ([git-guard.md](references/git-guard.md)); for another agent, find its pre-command hook in its docs and port the block list.

## Personal instructions

<sigmaskills-custom>
</sigmaskills-custom>

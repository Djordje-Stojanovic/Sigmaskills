# Installer guide

This guide covers the Sigma Installer (`npx @djordje-stojanovic/sigmaskills`) and the other ways to install SigmaSkills. For a first install, the [README install](../README.md#install) is enough.

The Sigma Installer needs Node.js 22 or newer.

Run `npx @djordje-stojanovic/sigmaskills --help` for the full flag list of the Release you run.

Some short forms are hidden from `--help` on purpose. They work, and scripts may use them: `-g` (for `--global`), `--cwd` (for `--project`), `--list` (for the `list` command), and the `check` command (for `verify`).

## Contents

- [Scopes](#scopes)
- [Interactive install](#interactive-install)
- [Install from the command line](#install-from-the-command-line)
- [Packs and presets](#packs-and-presets)
- [Agent Hosts](#agent-hosts)
- [Your own packs](#your-own-packs)
- [Existing copies](#existing-copies)
- [Global Installation](#global-installation)
- [Private state folder](#private-state-folder)
- [status](#status)
- [update](#update)
- [restore](#restore)
- [uninstall](#uninstall)
- [purge](#purge)
- [list and verify](#list-and-verify)
- [Other install methods](#other-install-methods)

## Scopes

The installer works in one scope at a time:

- **Project Installation** belongs to one project. It is the default. `--project <path>` selects another project root.
- **Global Installation** is available to every project of one operating-system user. It always needs an explicit choice. See [Global Installation](#global-installation).

## Interactive install

Run the installer with no command:

```bash
npx @djordje-stojanovic/sigmaskills
```

In a color terminal it opens the full-screen wizard, drawn in the [DESIGN.md](https://github.com/Djordje-Stojanovic/Sigmaskills/blob/main/DESIGN.md) palette (near-black canvas, one emerald accent). Each screen reads top to bottom along a rail on the left: a finished step folds into one line, and the active step opens below it. Three steps:

1. **What.** The top line names the scope the wizard works in (Project or Global) and its folder, then says how many skills are installed there. `s` switches the scope. Packs comes first: every pack with more than one skill, each whole, in the registry's order, then Local (once its folder is set) and any pack from your own `~/.sigmaskills/packs.json`. The sources that ship one skill follow under their category: Engineering (Security Audit, Dev Browser, Engineering Kit, Nano Coding), Design (Impeccable, Anatomy, Diagram Design, Frontend), Research (Last 30 Days) and Productivity (I Have ADHD). Every pack has one category from a fixed list: Engineering, Design, Media, Research, Marketing, Finance, Productivity. Local always sits under Packs, however few skills its folder holds. The cursor skips the headings. Each pack row says what you have: `✓ 22 installed` when the pack is installed in this scope, `● 22/22 picked` or `◐ 5/22 picked` when you picked it, `will update` or `✕ will remove` for what Review will do, and a bare `○` when it is none of these. A pack with no skills is hidden. At 100 columns and wider each row also shows the pack's blurb; the highlighted row's text always shows under the list. Space on a pack row picks or clears the whole pack; the number keys `1`-`9` and `0` do the same for the first ten packs on screen, and each row shows its key. A pack with a limit (Design.md) shows `up to 3` and opens instead of picking all. Right arrow opens a pack so you can pick single skills; left arrow closes it. `/` filters every skill by name, description, pack, or category: `/design` lists every skill in a Design pack or a Design single skill. `a` picks everything that is available. `p` opens the full `SKILL.md` of the highlighted skill; the arrow keys and PgUp/PgDn scroll it and Esc closes it (a pack skill is fetched once, then cached). An installed skill shows `✓`: space clears it (`✕ will remove`), and space again picks it for an update. The Local pack stays hidden until its folder is set (`SIGMA_LOCAL_SKILLS_DIR` or `dirs`); a set folder that is missing or empty shows `!` and the reason. When skills are installed in this scope, the screen shows `N installed here   u update them · x uninstall them`. `u` goes straight to the update review (`Update N skills`, `enter update`), and `x` to the removal review (`Remove N skills`, `enter remove`). Both skip Where: the skills stay in the scope you see. `b` goes back to the list. Switch the scope first to act on the other one. A notice, such as the one after `s`, gets its own line under the count.
2. **Where.** The scope (`s` switches between Project and Global), then the Agent Hosts. The first row is `.agents/skills`: it is always on, and it names the hosts that read it (Codex, Gemini CLI and more). Under it are only the hosts with their own folder. A host with its own folder, such as Claude Code, is a row you can toggle; a host whose folder exists in your home folder is marked `found here` and starts checked. `/` searches every host in the registry. `m` switches Link and Copy.
3. **Review.** Installs, updates and removals in three separate lists, each with its skill count per pack (nothing is removed before you confirm; an edited Sigma skill gets a private backup first). Then the destinations, in the words Where uses: `files` for `.agents/skills`, `linked` or `copied` for a host folder. Then the sources that will be downloaded, and a warning for Global Installation (it needs an explicit `y`; Enter alone does not install globally). If a Sigma skill already exists with different content, you choose `r` replace (after a private backup), `s` skip, or `e` export before you can continue.

`b` goes back, Escape cancels, Ctrl+C aborts with exit code 130. Nothing is written before the last step. After the confirmation the wizard leaves the alternate screen and prints progress and a summary into your normal scrollback. A removal lists the removed skills per pack. The summary fits 80 columns and ends with the command that opens the wizard again, where `u` and `x` live.

The summary groups the result by pack, lists each destination with its method, names every skill it kept and why, and ends with the call syntax for Claude Code, Codex, and Pi.

`--classic` opens the older line-by-line installer instead. It also opens wherever the wizard cannot draw, in [plain mode](#plain-mode). The rest of this section describes that installer.

### Classic installer

The classic installer reads the Skill Pack from `manifest.json` and the Agent Host registry that ships with it. It opens straight to the skill picker. Each skill shows its short description (`short_description` in `agents/openai.yaml`) on at most two lines.

Next, you choose destinations. Only the universal `.agents/skills/` folder is selected by default. The installer lists the Agent Hosts that read that folder. Host folders such as `.claude/skills` stay unselected until you choose them, even for detected hosts. Search finds every supported Agent Host, detected or not. A destination page shows at most eight rows and fits the terminal height. The first Escape on this page clears the search; a second Escape cancels.

If you chose a host folder, the next page is the Link/Copy page. **Link** (the default) keeps one canonical copy in `.agents/skills` and links the host folder to it. **Copy** writes a full copy into each host folder. If you chose only `.agents/skills`, this page does not appear.

The last page is the confirmation plan. It shows every full destination path and method. Long paths wrap onto more pages. Escape, EOF, Ctrl+C, or a "no" at the confirmation exits without writing. When the installer stops, it restores the cursor, raw mode, input, and listeners.

### Plain mode

The installer uses plain, line-based prompts with `--static`, `--no-color`, `--json`, `NO_COLOR`, `TERM=dumb`, `CI`, redirected output, or a session that is not a TTY. Enter one command per line:

| Input | Effect |
|-------|--------|
| a row number | Toggle that row |
| `/claude` | Search destinations for "claude" |
| `/` | Clear the search |
| `next`, `prev` | Change page (arrow keys do the same in interactive mode) |
| `a` | Select all skills, or clear all when every skill is already selected |
| `g` | Switch to Global Installation (shows the scope warning) |
| `?` | Help |
| `esc` | Cancel |
| Enter | Continue |
| `y`, then Enter | Confirm the installation |

Other display flags: `--no-color` turns color off, `--static` stops screen repainting, and `--narrow` uses the narrow-terminal layout. Reduced motion keeps the same picker without the opening animation.

## Install from the command line

Name one or more skill ids, or pass `--all`. `add` is an alias for `install`.

```bash
npx @djordje-stojanovic/sigmaskills install sigmawrite --project .
npx @djordje-stojanovic/sigmaskills install sigmawrite sigmareview sigmaship --project .
npx @djordje-stojanovic/sigmaskills install --all --project .
npx @djordje-stojanovic/sigmaskills install sigmawrite --project . --destination .claude/skills
npx @djordje-stojanovic/sigmaskills install sigmawrite --project . --destination .claude/skills --copy
npx @djordje-stojanovic/sigmaskills install sigmawrite --global --dry-run
npx @djordje-stojanovic/sigmaskills install sigmawrite --global --yes
npx @djordje-stojanovic/sigmaskills https://github.com/cursor/plugins/blob/main/pstack/skills/reframe/SKILL.md
npx @djordje-stojanovic/sigmaskills https://github.com/cursor/plugins/tree/main/pstack/skills/reframe --yes --agent claude
```

Passing a GitHub skill URL (`blob/.../SKILL.md`, `tree/<ref>/<dir>`, or `raw.githubusercontent.com/.../SKILL.md`) downloads that skill and its sibling files into a temp folder and opens the menu with only that skill pre-selected in Project scope (`s` or `--global --yes` switches to Global). Adding `--yes`, `--dry-run`, `--agent`, `--destination`, `--json`, or `install` skips the menu; `manifest.json` is never modified and the temp folder is removed on exit.

What happens:

- The canonical copy of each skill goes to `.agents/skills/<id>`.
- `--destination <dir>` adds a host folder. You can repeat it.
- Host folders link to the canonical copy. Windows uses directory junctions; macOS and Linux use symbolic links. `--link` asks for links explicitly.
- `--copy` writes an independent managed copy at every selected destination instead.
- If a link fails, the installer reports the exact cause and offers a copy. It never changes the method silently.
- `--dry-run` shows the plan and writes nothing.
- `--json` prints the plan as JSON.

Several skills install in one transaction. The installer plans every skill first. If one skill fails, none stay installed. It writes `skills-lock.json` once. If `skills-lock.json` already exists and belongs to another tool (it has no Sigma `schemaVersion`), the installer leaves that file byte-identical, prints a notice, and skips the lock update. This holds for `install`, `uninstall`, and `restore`. The skill work itself still succeeds. With `--json`, several skills print `{ "schemaVersion": 1, "plans": [...] }`, and one skill prints one plan.

The installer checks input before it plans anything:

- An unknown skill id stops with `unknown skill '<id>'`.
- A flag that needs a value stops with the flag name when the value is missing or starts with `-`. For a value that really starts with `-`, write `--flag=value`.
- `--all` cannot be combined with skill ids.

## Packs and presets

A **pack** is a named group of skills. `--preset <pack>` installs all of it, and you can repeat the flag or join names with commas. `--pack` is the same flag. `packs` (or `list --packs`) prints every pack with its skill count, source and skills. One pack into one repo: `install --pack threejs --project .`.

| Preset | Aliases |
|--------|---------|
| `sigma` | `sigmaskills` |
| `mattpocock` | `matt`, `pocock` |
| `threejs` | `three` |
| `hyperframes` | `hf` |
| `minimax-h3` | `minimax`, `h3` |
| `anthropic` | `anthropics` |
| `design-md` | `design`, `awesome-design-md` |
| `last30days` | `last30` |
| `financial-services` | `fsi`, `finance` |
| `tstack` | `theo` |
| `superpowers` | `obra` |
| `impeccable` | `pbakaus` |
| `security-audit` | `cloudflare`, `audit` |
| `anatomy` | `isometric` |
| `diagram-design` | `diagram`, `diagrams` |
| `taste-skill` | `taste`, `leonxlnx` |
| `ponytail` | `lazy` |
| `anthropic-engineering` | `anthropic-eng` |
| `agent-skills` | `addy`, `addyosmani` |
| `caveman` | `cave` |
| `claude-red` | `red`, `snailsploit` |
| `dev-browser` | `sawyerhood` |
| `emil-kowalski` | `emil` |
| `marketingskills` | `corey`, `coreyhaines` |
| `linkedin` | `linkedin-skills` |
| `i-have-adhd` | `adhd` |
| `baoyu` | `baoyu-skills`, `jimliu` |
| `gamedev` | `games`, `game` |
| `monorepo-doctor` | `monorepo` |
| `design-kit` | `logo`, `charts` |
| `motion-kit` | `animation`, `motion` |
| `engineering-kit` | `inference` |
| `threejs-graphics` | `threejs-awesome`, `scottstts` |
| `threejs-games` | `threejs-game`, `majid` |
| `pstack` | `poteto`, `lauren-tan` |
| `karpathy` | `karpathy-skills`, `andrej-karpathy` |
| `comfyui-nodes` | `comfyui`, `jtydhr88` |
| `claude-plugins` | `claude-plugins-official`, `anthropic-plugins` |
| `trading` | `claude-trading-skills`, `tradermonty` |
| `frontend` | `adamholter`, `frontend-skill` |
| `blender-arjun` | `arjun988` |
| `blender-el4cteo` | `el4cteo` |
| `nano-coding` | `nano`, `nanolize` |
| `local` | `own` |
| `core` | the global default: every Sigma skill and the whole Matt Pocock, tstack, Anatomy, Design Kit, Motion Kit, Engineering Kit, pstack and Frontend packs. `install --global --yes` with no pack, skill or `--all` installs it |
| `design-pack` | the design trio for one repo with a page: `impeccable`, `taste-skill` and `frontend`, at their pinned commits. `sigmataste` is a Sigma skill, so `core` has it already. `frontend-design` is in the `anthropic` pack (19 skills): add it alone with `install frontend-design`. Research: [`docs/research/design-pack.md`](research/design-pack.md) |
| `all` | every pack that is available on this machine |

What each pack does, its source and its pin: [Packs in the README](../README.md#packs). What it needs: its guide in [`sigmasetup/references/packs/`](../sigmasetup/references/packs/). `local` is a folder of your own skills; see [Your own packs](#your-own-packs).

```bash
npx @djordje-stojanovic/sigmaskills install --preset threejs --agent claude --project .
npx @djordje-stojanovic/sigmaskills install --preset sigma,mattpocock --global --yes
npx @djordje-stojanovic/sigmaskills install grill-me tdd sigmawrite --project .
```

You can also name a pack skill by its id, next to Sigma skills. `--all` keeps its old meaning (every bundled Sigma skill); `--preset all` means every pack.

### Get the newest upstream skills

```bash
npx @djordje-stojanovic/sigmaskills@latest install --preset mattpocock --latest --project . --dry-run
npx @djordje-stojanovic/sigmaskills@latest install --preset core --latest --global --yes
npx @djordje-stojanovic/sigmaskills@latest update --latest --global --yes
```

Remove `--dry-run` to install. Replace `mattpocock` with any Git pack ID or alias. A preset discovers new skills. For a pack with an install limit, name the picks too, as in `install --latest --pack design-md design-github`. Name a listed skill to install just that one. Update refreshes installed skills and leaves retired copies in place. Pack exclusions, name ownership, install limits and local edit checks still apply.

`@latest` selects the published installer and its bundled Sigma skills. `--latest` fetches the current default branch of each selected Git source, including sources normally pinned to tags. It needs a network connection and leaves the saved pins alone. A later command without the flag uses the release pins again. Local folders still come from disk.

How pack skills install:

- The group list ships with the package in `registry/packs.json`, so the picker needs no network. Installing a pack skill downloads only the folder it needs (a shallow, sparse `git` fetch), so `git` must be on the path. `--dry-run` also downloads, to compare content.
- Sources are fetched in parallel, up to four at once. A source with a `ref` is pinned: a tag or a full 40-character commit. It is cached in `~/.sigmaskills/cache/git` (`SIGMA_CACHE_DIR` moves it), so a second install, an update and a dry run need no network. A commit pin that does not match what was fetched fails the install. A source without a `ref` follows the default branch and is not cached.
- You can pick the whole pack or one or several of its skills: `--preset anthropic`, or `install pdf docx`.
- Some packs convert their source. `design-md` writes one skill per brand folder. `financial-services` turns plugin skills, agents and commands into skills: an agent keeps its instructions and gains a "Tools this skill expects" section that names the MCP connectors it needs (the connectors themselves are not installed); a command that matches a skill by name is folded into that skill as "When called as /name". A plugin file that does not parse is skipped.
- A pack can set a limit. Design.md installs at most 3 skills at a time, counted over what is installed plus what you pick. `--preset design-md` is refused and `--preset all` skips it. A 4th pick stops with the installed names and the fix: `install design-vercel --drop design-stripe`. `--drop <id>` can repeat, removes only installed skills of that pack, and runs before the install. The wizard opens a list on the 4th pick: Enter drops the highlighted skill and adds the new one, Esc keeps all.
- tstack's skills keep their own names (`/full-send`, `/file-pr`, `/babysit-pr`, `/sol-loop` ...) with no `tstack-` prefix, so `/t` in an agent's slash menu does not list them. They call each other by name (full-send runs sol-loop, file-pr and babysit-pr), and a rename would break those calls. `sigmaskills packs` lists them, and so does the tstack pack in the wizard.
- One skill name has one owner. If two packs list the same name, the first pack in the table keeps it (Sigma comes first) and the later pack does not list or install it. A fresh folder therefore gets no "kept" skills from a second copy of a name.
- Each skill is copied to `.agents/skills/<id>`. A host folder links to that copy, or holds its own copy with `--copy`, as for Sigma skills.
- A private record, `packs.json` in the [state folder](#private-state-folder), says what the installer owns. It never touches a folder it does not own.
- A folder that is in the way and not owned stays untouched, and the summary says so. A copy you edited stays during `update` and `uninstall`. `--force` replaces or removes either one after a backup in `pack-backups/` in the state folder.
- Bundled Sigma skills install first, as one transaction. If a pack skill then fails, the Sigma skills stay installed and the summary lists the failure. The exit code is 1.
- `update` also refreshes pack skills: it downloads each source again and replaces only the copies that are unchanged since the install. `update --skill <id>` limits it. `uninstall --skill <id>` and `uninstall --all` remove pack skills and every link the installer made for them. `status` lists them under *Pack skills*.
- `uninstall --non-core` removes every installed skill outside the core. Run `uninstall --global --non-core --yes` to keep only the core global.

**The global set.** One line lists the packs that install globally: `CORE_PACKS` in `src/packs.js`, today `['sigma', 'mattpocock', 'tstack', 'anatomy', 'design-kit', 'motion-kit', 'engineering-kit', 'pstack', 'frontend']`. Every other pack installs per repo (`install --pack <id> --project .`). To make another pack global, add its id to that line and merge. To stop one being global, take it out of the line, merge, and run `uninstall --global --non-core --yes` on each machine; with `sigma` out, that also removes the Sigma skills. The owner's three machines take the change at the land step of the merge (`project_skills.py --global`, see `AGENTS.md`), which also brings them level. No timer runs it.
- `purge` removes bundled Sigma content only. Use `uninstall --all` for pack skills.
- Global scope works the same way, under your home folder, and needs `--global --yes`.

## Agent Hosts

`--agent <host>` (`-a`) adds the host's folder to the install. It takes a host id, a display name, a registry alias, or one of these short names: `claude`, `gemini`, `agy`, `copilot`, `kimi`. Repeat the flag, or join names with commas. `--agent '*'` selects every host in the registry, `--agent detected` each host whose folder is in your home (`.gemini/antigravity` for Antigravity). An unknown name stops with the closest ids.

Most hosts (Codex, Cursor, Gemini CLI, Antigravity CLI, Pi, OpenCode, GitHub Copilot, Kimi Code CLI and others) read `.agents/skills`, which every install writes, so `--agent codex` adds no folder. Claude Code, Windsurf, Reasonix and a few others read their own folder, and `--agent claude` adds `.claude/skills`. `--destination <dir>` still adds a raw folder.

## Your own packs

`~/.sigmaskills/packs.json` adds packs or points a folder pack at a folder on this machine:

```json
{
  "dirs": { "local": "D:/work/my-skills" },
  "packs": [
    {
      "id": "acme",
      "title": "Acme",
      "aliases": ["ac"],
      "sources": [
        { "type": "git", "repo": "acme/skills", "path": "skills", "skills": [{ "id": "alpha" }] },
        { "type": "dir", "path": "C:/team/skills", "prefix": "acme-" }
      ]
    }
  ]
}
```

A `git` source can name a `ref` (a tag or a full commit SHA); it is then fetched at that point and cached. The built-in HyperFrames, Anthropic, Design.md, last30days and Financial Services sources are pinned this way. A source can also set `transform` (`design-md` or `financial-services`), and a pack can set `limit` (`{ "max": 3, "counts": "installed", "onFourth": "choose-drop" }`). A `git` source needs the skill ids in `skills`, so the picker can show them without a download. A `dir` source lists the skills it finds. `prefix` keeps only ids that start with it. The `local` pack is a `dir` source with no prefix; set its folder with `dirs` or with the `SIGMA_LOCAL_SKILLS_DIR` variable. `SIGMA_GIT_BASE` changes where `repo` names are cloned from (default `https://github.com/`), which tests and mirrors use.

## Existing copies

A skill folder can already exist, for example from `npx skills add`, the Codex installer, or a manual copy. The installer classifies it before it writes:

- **Current official copy or valid link:** the installer records it as managed. It does not rewrite the skill files.
- **Untouched copy of an earlier Release:** it matches a baseline in `registry/skill-baselines.json`. It shows as `legacy` with high provenance. It upgrades with no flag, after a private backup. `--adopt-legacy skip|export` still overrides that.
- **Managed copy that changed since the installer wrote it:** the installer shows a file diff with high confidence. You choose with `--adopt-changed`.
- **Sigma-looking copy with no matching baseline:** for example, an edited copy from another installer. The installer shows a file diff with low confidence. You choose with `--adopt-unverified`.
- **Malformed customization markers:** the install stops until you choose with `--adopt-malformed`.

The choices mean:

- `replace` takes a private backup first, then installs the official copy.
- `skip` leaves the folder as it is.
- `export` writes a collision-safe copy, in `--export-dir` when you give one.

The installer never guesses extra content in a pre-marker copy into the customization block.

## Global Installation

Project Installation stays the default. In the interactive installer, press `g` to switch to Global Installation. A scope warning appears at once. The final confirmation then repeats every selected Agent Host, resolved path, method, overwrite or delete effect, and backup action. A cancel at either prompt leaves user-level state unchanged.

Without the interactive installer, a global write needs both `--global` and `--yes`. CI, a TTY, `--json`, and Agent Host detection never count as that permission. `--global --dry-run` shows the full impact and writes nothing.

The installer stops on a global state file with an unknown, newer schema. Supported migrations keep ownership, hashes, methods, and backup references. Existing copies go through the same checks as in Project Installation.

## Private state folder

The installer keeps its private files in `.agents/.sigmaskills/`. For Global Installation, the folder is `~/.agents/.sigmaskills/`. It holds `state.json`, the `.sigma.lock` file, backups, journals, and staging.

The folder contains its own `.gitignore` with `*`. So `git add -A` stages only `.agents/skills/**` and `skills-lock.json`. The installer never edits your root `.gitignore`.

`--state-dir <dir>` or `SIGMA_STATE_DIR` chooses an exact folder instead. The installer never migrates that folder.

### Locks

Only one write command runs at a time in a scope. The `.sigma.lock` file enforces this:

- A lock expires after 24 hours.
- An incomplete lock record gets a five-second grace period.
- A short-lived `.sigma.lock.guard` folder serializes lock takeover and release.

A guard folder normally lives for milliseconds. If a crash leaves one, a command that finds it older than one minute stops with a `lock-guard-stale` error that names the folder. The installer never deletes it for you. Stop all SigmaSkills processes, remove that folder, and retry.

### Projects from 0.3.0 and older

Older projects keep these files directly in `.agents/`. `status` and every `--dry-run` read them there and write nothing. The next `install`, `update`, `uninstall`, `restore`, or `purge` moves them into `.agents/.sigmaskills/` in one step. A crash leaves either the old layout or the new one, never a mix.

If an interrupted `uninstall` or `purge` journal is still in the old layout, the installer stops. Finish that run with 0.3.0 first: `npx @djordje-stojanovic/sigmaskills@0.3.0 uninstall --all --yes`. 0.4.0 already uses the new layout, so it cannot finish that run.

## status

```bash
npx @djordje-stojanovic/sigmaskills status
npx @djordje-stojanovic/sigmaskills status --global --json
```

`status` is read-only. It reports Project Installation by default, or Global Installation with `--global`. The human and `--json` output name:

- the scope;
- the installed and the running Release;
- each Skill Revision;
- Agent Hosts, methods, exact paths, and ownership.

It checks live per-file hashes and links. A valid Skill Customization (your personal block or a local description) is neither drift nor damage. Drift still exits `0`; a command failure exits `1`.

`status` never migrates, repairs, or writes anything. It does not rewrite `skills-lock.json`, and it does not use the network.

## update

`update` moves whole skills to the Release of the CLI you run. Preview first:

```bash
npx @djordje-stojanovic/sigmaskills update --dry-run
npx @djordje-stojanovic/sigmaskills update --check      # one line per out-of-date skill; exit 1 when one exists
npx @djordje-stojanovic/sigmaskills update --yes
npx @djordje-stojanovic/sigmaskills update --skill sigmareview --skill sigmaship
```

The preview:

- groups changed and unchanged skills and leaves out empty groups;
- shows the changelog sections newer than the installed Release, up to the running one;
- labels the running Release as newer, same, or older than the installed one;
- asks for a choice only for a skill with local or concurrent edits.

To apply, pass `--yes` for every changed skill, or `--skill <id>` (repeatable) for chosen skills. `--yes` works only when no skill is blocked. `--json` keeps its field names.

A skill that left the Skill Pack stays untouched. `update` lists it under *Retired skills* and names the `uninstall` command that removes it.

### Your customizations

Your personal instructions for a skill live in one file outside every skill folder: `~/.agents/.sigmaskills/custom/<id>.md` for a Global Installation, `<project>/.agents/.sigmaskills/custom/<id>.md` for a project. Every install, update and replace writes that file's lines into the block between the markers in each copy's `SKILL.md`, Antigravity's copied folder included. A linked host folder shows the canonical copy. No rewrite of a skill folder can lose them, because they are not kept there ([ADR 0008](adr/0008-personal-instructions-live-outside-skill-folders.md)).

- Edit your lines in that file: `~/.agents/.sigmaskills/custom/<id>.md`. The block in each `SKILL.md` is rewritten from it on every run. A line typed into a block is not lost: the next run takes it into the file.
- The file keeps your lines without the blank lines around them and without trailing spaces, so a change that is only such whitespace is not taken in.
- Delete the file, and the next run rebuilds it from the blocks.
- When the file and a block both changed since the last run, the file wins. The block's lines are saved beside it, byte for byte and once, as `<id>.saved-<date>-<n>.md`, and the run prints that path.
- The first run after an upgrade moves each non-empty block into its file. A second, different block is saved the same way. Nothing is deleted.
- A file that holds a marker (`<sigmaskills-custom>` or `</sigmaskills-custom>`) is not written into any skill. The run prints the file's path.
- `uninstall` and `purge` move the blocks into the files first, and leave the `custom/` folder alone.
- The `custom/` folder is readable by you only (0700, its files 0600, where the file system has such modes); every run sets these again. The skill copies keep the modes of skill files, because the host tools read them.
- Leave the file empty and every block goes empty; each emptied block's lines are first saved beside the file, once, and the run prints that path.
- In a project, every copy's `SKILL.md` carries your lines. If they are private, keep the skill folders out of git.

The front-matter `description` is part of the customization too. If you change it, for example to fit a host's skill-list limit, `status` lists it as a customization, not damage, and `update` keeps your text on the new `SKILL.md`. Two limits apply. If the new Release changes the official description, `update` cannot tell your edit from the old official text, so it asks for `--outside-edit` first. To get the official description back, run `install <id> --adopt-changed replace`.

### Edits outside the customization block

`update` classifies them as local-only or concurrent with an upstream change. The preview names each case and the overwrite or delete effect. You must choose `--outside-edit replace|skip|export` before `update` writes:

- `replace` takes a complete, integrity-checked private backup, then updates.
- `skip` leaves that skill and its state untouched. Other skills continue.
- `export` copies the old folder to a planned path. It refuses a path that already exists.

### Malformed markers

A missing, duplicated, reversed, or nested marker blocks the automatic update for that skill. `update` never guesses a customization boundary. The preview shows the marker shape. When exactly one mechanical repair exists, it shows the repair bytes and the resulting changes. You must choose `--malformed-markers skip|repair|replace`:

- `skip` leaves that skill unchanged. Other skills continue.
- `repair` writes only the approved, exact repair.
- `replace` takes a complete private backup, then installs a clean official copy.

When a skill has malformed markers and outside edits, `update` keeps all content until you pass both flags.

### Safety

- A cancel, an invalid repair, an editor failure, a backup failure, or a transaction failure writes nothing partial.
- The latest valid backup stays until the new folder and its backup record commit. If cleanup fails, two backups can stay, and the state records the cleanup debt.
- `update` stops without writing on an unknown, newer state schema, a missing Skill Revision, a broken link, or copies that disagree.
- `update` uses the same transaction as `install` and refreshes state only after the commit.

## restore

`restore` brings back the latest retained backup of one skill.

```bash
npx @djordje-stojanovic/sigmaskills restore --skill sigmareview --dry-run
npx @djordje-stojanovic/sigmaskills restore --skill sigmareview --yes
```

The preview shows the Release and Skill Revision when known, the creation date, the verified size, the scope, the canonical target, and the affected links or copies.

With `--yes`, the installer stages the backup and checks its integrity before any live write. After a successful restore, the replaced folder becomes the new backup. Restoring identical content changes nothing and keeps the backups as they are. A removed skill can come back from its ownership record, without claiming unrelated paths.

`restore` stops and keeps the live folder and the backup intact when the backup is missing, truncated, tampered with, or from an incompatible schema. It also stops on low disk space, stale ownership, an unowned folder in the way, or a failed Windows fallback.

## uninstall

Every uninstall starts with an Uninstall Review. There is no way to skip it.

```bash
npx @djordje-stojanovic/sigmaskills uninstall --skill sigmareview --dry-run
npx @djordje-stojanovic/sigmaskills uninstall --all --dry-run
npx @djordje-stojanovic/sigmaskills uninstall --all --yes
```

`--skill <id>` reviews chosen skills. `--all` reviews every recorded Sigma skill in one scope. You cannot combine the two. The plan lists every skill, owned destination, canonical dependency, state change, and retained backup.

Each skill needs a choice:

| Skill is | Flag | Choices |
|----------|------|---------|
| Clean | `--clean` | `remove` (default with `--yes` or `--all`), `keep` |
| Changed, customized, or malformed | `--changed` | `backup` (default with `--all`), `keep`, `export`, `delete` |

What each choice does:

- `remove` deletes only Sigma-owned paths, checked again just before the delete.
- `backup` takes a snapshot of the current folder, then removes it. `restore` can bring it back.
- `export` copies the current folder to `--export-dir`, then removes the managed paths.
- `delete` removes the current content. An older retained backup stays.
- `keep` writes nothing. Shared state and canonical dependencies stay intact.

Rules during the run:

- Each path is checked again with `lstat`. A link is deleted itself, never its target.
- Canonical content stays until its recorded dependents are gone.
- A skill folder that git tracks belongs to the repo. No uninstall deletes it: `--skill` stops with `git-tracked`, `--all` skips it, a pack skill is kept. Remove it with `git rm`.
- With `--skill`, a missing path, stale state, an unowned replacement, a managed copy that differs, or a link to the wrong target stops the run. Ownership does not change.
- With `--all`, those cases skip that one skill. The rest continue, and the result lists it as skipped.
- If the run is interrupted or fails, a recovery journal (`uninstall-journal.json`) stays in the private state folder. The failed skill is restored, so no partial links remain.
- State and the lock update only after the file operations commit.

A project `uninstall --all` never writes Global Installation. A global `uninstall --all` never scans projects.

The human, dry-run, and JSON results list removed, retained, skipped, and failed skills. A failed skill makes the command exit `1`.

## purge

`purge` removes all Sigma-owned content in one scope: owned folders, links or junctions, copies, backups, staging, journals, and the relevant locks.

```bash
npx @djordje-stojanovic/sigmaskills purge --dry-run
npx @djordje-stojanovic/sigmaskills purge --confirm-purge "purge SigmaSkills"
```

`--dry-run` lists the exact plan. `purge` never guesses ownership from folder names.

To apply, type the phrase `purge SigmaSkills` when asked. Without a prompt, pass `--confirm-purge "purge SigmaSkills"`. `--yes`, CI, a non-TTY session, and `--json` do not count as confirmation.

Safety:

- A project purge never writes Global Installation. A global purge never scans projects.
- An unowned item in the way stops the command and stays untouched.
- A delete across file systems writes a journal first. Owned folders go to quarantine before the ownership record is removed.
- An interrupted purge leaves quarantined state that can be recovered, never active partial links. Run it again with the same phrase to finish.

## list and verify

- `list` prints every skill in the Skill Pack with its Skill Revision and short description. `list --json` gives the full description and the file list.
- `verify` checks the manifest and every skill's files and prints each Skill Revision.

`list --packs` prints every pack with its category, preset name, aliases, and skills (long lists stop after eight rows). With `--json` it prints the same data, with each pack's `category`, `limit` and each skill's `group`.

## Other install methods

These methods copy skills without the Sigma Installer. They have no `status`, `update`, `restore`, or `uninstall`. The Sigma Installer can adopt these copies later; see [Existing copies](#existing-copies).

Every [GitHub Release](https://github.com/Djordje-Stojanovic/Sigmaskills/releases) has a matching git tag. Every Release from 0.2.0 on is also on npm, except 0.2.1. 0.1.0 and 0.2.1 are GitHub Releases only. A skill that is in the repository but not yet in a Release is available only from the repository source.

### `npx skills`

The cross-agent [skills](https://github.com/vercel-labs/skills) CLI detects Codex, Claude Code, Cursor, OpenCode, Pi, and many more hosts.

```bash
# Everything, all detected agents, global
npx skills add Djordje-Stojanovic/Sigmaskills --all -g -y

# One skill at a time
npx skills add Djordje-Stojanovic/Sigmaskills --skill sigmareview -g
npx skills add Djordje-Stojanovic/Sigmaskills --skill sigmaimprove -g
npx skills add Djordje-Stojanovic/Sigmaskills --skill sigmaship -g
npx skills add Djordje-Stojanovic/Sigmaskills --skill sigmafreedom -g
npx skills add Djordje-Stojanovic/Sigmaskills --skill sigmaloop -g
npx skills add Djordje-Stojanovic/Sigmaskills --skill sigmataste -g
npx skills add Djordje-Stojanovic/Sigmaskills --skill sigmatour -g
npx skills add Djordje-Stojanovic/Sigmaskills --skill sigmaclimb -g
npx skills add Djordje-Stojanovic/Sigmaskills --skill sigmamusk -g
npx skills add Djordje-Stojanovic/Sigmaskills --skill sigmavast -g
npx skills add Djordje-Stojanovic/Sigmaskills --skill sigmacollab -g
npx skills add Djordje-Stojanovic/Sigmaskills --skill sigmawrite -g
npx skills add Djordje-Stojanovic/Sigmaskills --skill sigmadebug -g
npx skills add Djordje-Stojanovic/Sigmaskills --skill sigmacorrect -g
npx skills add Djordje-Stojanovic/Sigmaskills --skill sigmacreate -g
npx skills add Djordje-Stojanovic/Sigmaskills --skill sigmacreatetext -g
npx skills add Djordje-Stojanovic/Sigmaskills --skill sigmacourse -g
npx skills add Djordje-Stojanovic/Sigmaskills --skill sigmafinanceman -g
npx skills add Djordje-Stojanovic/Sigmaskills --skill sigmagamemaster -g
npx skills add Djordje-Stojanovic/Sigmaskills --skill sigmasetup -g
npx skills add Djordje-Stojanovic/Sigmaskills --skill sigmaask -g
npx skills add Djordje-Stojanovic/Sigmaskills --skill sigmacreatearena -g
npx skills add Djordje-Stojanovic/Sigmaskills --skill sigmaresearch -g
npx skills add Djordje-Stojanovic/Sigmaskills --skill sigmadeeplook -g

# Pin to specific hosts
npx skills add Djordje-Stojanovic/Sigmaskills --skill sigmawrite -g -a cursor -a claude-code -a codex -a opencode -a pi

# List what this repository ships, without installing
npx skills add Djordje-Stojanovic/Sigmaskills --list

# The full GitHub URL also works
npx skills add https://github.com/Djordje-Stojanovic/Sigmaskills --skill sigmaloop -g
```

### Codex

```text
$skill-installer install sigmareview from https://github.com/Djordje-Stojanovic/Sigmaskills
$skill-installer install sigmaimprove from https://github.com/Djordje-Stojanovic/Sigmaskills
$skill-installer install sigmaship from https://github.com/Djordje-Stojanovic/Sigmaskills
$skill-installer install sigmafreedom from https://github.com/Djordje-Stojanovic/Sigmaskills
$skill-installer install sigmaloop from https://github.com/Djordje-Stojanovic/Sigmaskills
$skill-installer install sigmataste from https://github.com/Djordje-Stojanovic/Sigmaskills
$skill-installer install sigmatour from https://github.com/Djordje-Stojanovic/Sigmaskills
$skill-installer install sigmaclimb from https://github.com/Djordje-Stojanovic/Sigmaskills
$skill-installer install sigmamusk from https://github.com/Djordje-Stojanovic/Sigmaskills
$skill-installer install sigmavast from https://github.com/Djordje-Stojanovic/Sigmaskills
$skill-installer install sigmacollab from https://github.com/Djordje-Stojanovic/Sigmaskills
$skill-installer install sigmawrite from https://github.com/Djordje-Stojanovic/Sigmaskills
$skill-installer install sigmadebug from https://github.com/Djordje-Stojanovic/Sigmaskills
$skill-installer install sigmacorrect from https://github.com/Djordje-Stojanovic/Sigmaskills
$skill-installer install sigmacreate from https://github.com/Djordje-Stojanovic/Sigmaskills
$skill-installer install sigmacreatetext from https://github.com/Djordje-Stojanovic/Sigmaskills
$skill-installer install sigmacourse from https://github.com/Djordje-Stojanovic/Sigmaskills
$skill-installer install sigmafinanceman from https://github.com/Djordje-Stojanovic/Sigmaskills
$skill-installer install sigmagamemaster from https://github.com/Djordje-Stojanovic/Sigmaskills
$skill-installer install sigmasetup from https://github.com/Djordje-Stojanovic/Sigmaskills
$skill-installer install sigmaask from https://github.com/Djordje-Stojanovic/Sigmaskills
$skill-installer install sigmacreatearena from https://github.com/Djordje-Stojanovic/Sigmaskills
$skill-installer install sigmaresearch from https://github.com/Djordje-Stojanovic/Sigmaskills
$skill-installer install sigmadeeplook from https://github.com/Djordje-Stojanovic/Sigmaskills
```

### Manual copy

Use this when a host only watches a skills folder: Pi, custom TUIs, or air-gapped machines.

**POSIX**

```bash
git clone https://github.com/Djordje-Stojanovic/Sigmaskills.git
mkdir -p ~/.agents/skills
cp -R Sigmaskills/sigmareview ~/.agents/skills/sigmareview
cp -R Sigmaskills/sigmaimprove ~/.agents/skills/sigmaimprove
cp -R Sigmaskills/sigmaship ~/.agents/skills/sigmaship
cp -R Sigmaskills/sigmafreedom ~/.agents/skills/sigmafreedom
cp -R Sigmaskills/sigmaloop ~/.agents/skills/sigmaloop
cp -R Sigmaskills/sigmataste ~/.agents/skills/sigmataste
cp -R Sigmaskills/sigmatour ~/.agents/skills/sigmatour
cp -R Sigmaskills/sigmaclimb ~/.agents/skills/sigmaclimb
cp -R Sigmaskills/sigmamusk ~/.agents/skills/sigmamusk
cp -R Sigmaskills/sigmavast ~/.agents/skills/sigmavast
cp -R Sigmaskills/sigmacollab ~/.agents/skills/sigmacollab
cp -R Sigmaskills/sigmawrite ~/.agents/skills/sigmawrite
cp -R Sigmaskills/sigmadebug ~/.agents/skills/sigmadebug
cp -R Sigmaskills/sigmacorrect ~/.agents/skills/sigmacorrect
cp -R Sigmaskills/sigmacreate ~/.agents/skills/sigmacreate
cp -R Sigmaskills/sigmacreatetext ~/.agents/skills/sigmacreatetext
cp -R Sigmaskills/sigmacourse ~/.agents/skills/sigmacourse
cp -R Sigmaskills/sigmafinanceman ~/.agents/skills/sigmafinanceman
cp -R Sigmaskills/sigmagamemaster ~/.agents/skills/sigmagamemaster
cp -R Sigmaskills/sigmasetup ~/.agents/skills/sigmasetup
cp -R Sigmaskills/sigmaask ~/.agents/skills/sigmaask
cp -R Sigmaskills/sigmacreatearena ~/.agents/skills/sigmacreatearena
cp -R Sigmaskills/sigmaresearch ~/.agents/skills/sigmaresearch
cp -R Sigmaskills/sigmadeeplook ~/.agents/skills/sigmadeeplook
```

**Windows (PowerShell)**

```powershell
git clone https://github.com/Djordje-Stojanovic/Sigmaskills.git
New-Item -ItemType Directory -Force -Path "$HOME\.agents\skills" | Out-Null
Copy-Item -Recurse Sigmaskills\sigmareview   "$HOME\.agents\skills\sigmareview"
Copy-Item -Recurse Sigmaskills\sigmaimprove  "$HOME\.agents\skills\sigmaimprove"
Copy-Item -Recurse Sigmaskills\sigmaship     "$HOME\.agents\skills\sigmaship"
Copy-Item -Recurse Sigmaskills\sigmafreedom  "$HOME\.agents\skills\sigmafreedom"
Copy-Item -Recurse Sigmaskills\sigmaloop     "$HOME\.agents\skills\sigmaloop"
Copy-Item -Recurse Sigmaskills\sigmataste    "$HOME\.agents\skills\sigmataste"
Copy-Item -Recurse Sigmaskills\sigmatour     "$HOME\.agents\skills\sigmatour"
Copy-Item -Recurse Sigmaskills\sigmaclimb "$HOME\.agents\skills\sigmaclimb"
Copy-Item -Recurse Sigmaskills\sigmamusk "$HOME\.agents\skills\sigmamusk"
Copy-Item -Recurse Sigmaskills\sigmavast "$HOME\.agents\skills\sigmavast"
Copy-Item -Recurse Sigmaskills\sigmacollab "$HOME\.agents\skills\sigmacollab"
Copy-Item -Recurse Sigmaskills\sigmawrite    "$HOME\.agents\skills\sigmawrite"
Copy-Item -Recurse Sigmaskills\sigmadebug      "$HOME\.agents\skills\sigmadebug"
Copy-Item -Recurse Sigmaskills\sigmacorrect "$HOME\.agents\skills\sigmacorrect"
Copy-Item -Recurse Sigmaskills\sigmacreate "$HOME\.agents\skills\sigmacreate"
Copy-Item -Recurse Sigmaskills\sigmacreatetext "$HOME\.agents\skills\sigmacreatetext"
Copy-Item -Recurse Sigmaskills\sigmacourse "$HOME\.agents\skills\sigmacourse"
Copy-Item -Recurse Sigmaskills\sigmafinanceman "$HOME\.agents\skills\sigmafinanceman"
Copy-Item -Recurse Sigmaskills\sigmagamemaster "$HOME\.agents\skills\sigmagamemaster"
Copy-Item -Recurse Sigmaskills\sigmasetup "$HOME\.agents\skills\sigmasetup"
Copy-Item -Recurse Sigmaskills\sigmaask "$HOME\.agents\skills\sigmaask"
Copy-Item -Recurse Sigmaskills\sigmacreatearena "$HOME\.agents\skills\sigmacreatearena"
Copy-Item -Recurse Sigmaskills\sigmaresearch "$HOME\.agents\skills\sigmaresearch"
Copy-Item -Recurse Sigmaskills\sigmadeeplook "$HOME\.agents\skills\sigmadeeplook"
```

Point other hosts at the same folders, or copy again:

| Host family | Typical skills path |
|-------------|---------------------|
| Universal (Codex global since registry sync #105, Pi) | `~/.agents/skills/<id>/` |
| Cursor | `~/.cursor/skills/<id>/` or project `.agents/skills/` |
| Claude Code | `~/.claude/skills/<id>/` |
| OpenCode | `~/.config/opencode/skills/<id>/` |

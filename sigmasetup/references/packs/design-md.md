# Design.md pack setup

Source: [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md). One brand's `DESIGN.md` per skill; the SigmaSkills installer keeps up to three installed at a time per scope.

- **Browse and install** any brand by skill ID (never `--pack design-md` whole):
  - `npx @djordje-stojanovic/sigmaskills list --packs --json` lists every available `design-<brand>` ID without truncation (`packs` truncates long lists).
  - `npx @djordje-stojanovic/sigmaskills install design-<brand> --project .` installs a brand into `.agents/skills/design-<brand>/DESIGN.md`.
  - `npx @djordje-stojanovic/sigmaskills install design-<new> --drop design-<old> --project .` swaps one out when 3 are already installed.
- **Apply to the repo:** copy or blend `.agents/skills/design-<brand>/DESIGN.md` into root `DESIGN.md` (ask first if one exists), append `<!-- sigmasetup: local -->` if this repo uses a house source but owns its own design, and uninstall the temporary brand skill (`npx @djordje-stojanovic/sigmaskills uninstall --skill design-<brand> --project . --yes`) so its `SKILL.md` does not conflict with root `DESIGN.md`.
- **House sync:** when the owner chooses their house `DESIGN.md` instead, house sync owns the file (`../house-files.md`).
- **Wire once:** point `AGENTS.md` (and any existing repo doc the owner names) at `DESIGN.md`.
- Tools, keys and MCP servers: none stated.

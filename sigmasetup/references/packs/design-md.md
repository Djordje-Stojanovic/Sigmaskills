# Design.md pack setup

Source: [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md). 134 skills, one brand's `DESIGN.md` per skill; the SigmaSkills installer keeps up to three installed at a time per scope.

- **Browse and install** any brand by skill ID (never `--pack design-md` whole):
  - `npx @djordje-stojanovic/sigmaskills packs` lists every available `design-<brand>` ID.
  - `npx @djordje-stojanovic/sigmaskills install design-<brand> --project .` installs a brand into the repo.
  - `npx @djordje-stojanovic/sigmaskills install design-<new> --drop design-<old> --project .` swaps one out when 3 are already installed.
- **Apply to the repo:** place the chosen look at the project root as `DESIGN.md`. Ask first when `DESIGN.md` already exists: replace it, keep it, or blend selected tokens/visual mood with layout and spacing mechanics from `sigmataste` Design setup (public engineering manuals or custom rules).
- **House precedence:** when the owner keeps a house `DESIGN.md` for this repo, that copy wins and house sync owns the file (`../house-files.md`).
- **Wire once:** point `AGENTS.md` (and any existing repo doc the owner names) at `DESIGN.md` with one short line: read `DESIGN.md` before UI work and verify rendered output visually.
- Tools, keys and MCP servers: none stated.

# Skill bundles

Install into the copy (project scope), from inside `<dest>`. The Sigma Installer writes to `.agents/skills/` and any selected host folder; `--copy` writes real files instead of links, so the copy stays independent of any shared folder.

| Bundle | What it brings | Install |
|---|---|---|
| The source's own skills | The skills the repo ships (for example its own `studio-*` set), nothing else | They came with the copy. Remove the others: list the skill folders (`.agents/skills`, `.claude/skills`) and delete the folders not in the kept set |
| All Sigma | Review, improve, ship, brief, research, taste, loop, and the rest | `npx @djordje-stojanovic/sigmaskills install --all --project . --copy` |
| All Matt Pocock | Grilling, TDD, domain modeling, codebase design, prototype, PR, code review | `npx @djordje-stojanovic/sigmaskills install --pack mattpocock --project . --copy` |
| All Three.js | Fundamentals, geometry, materials, lighting, shaders, loaders, animation, performance | `npx @djordje-stojanovic/sigmaskills install --pack threejs --project . --copy` |
| HyperFrames | The HyperFrames video skills (core, CLI, animation, captions, registry) | `npx @djordje-stojanovic/sigmaskills install --pack hyperframes --project . --copy` |
| HyperFrames + Sigma | Both rows above | `npx @djordje-stojanovic/sigmaskills install --pack sigma,hyperframes --project . --copy` |
| None | No skills | Delete the copied skill folders, or keep them: ask in the grill |

Any other GitHub skill URL works directly with `npx @djordje-stojanovic/sigmaskills <github-skill-url> --project . --copy --yes`.

## After the install

- List what is installed (`npx @djordje-stojanovic/sigmaskills status --project .`, or the skill folders) and put the list in the tour page's "Where things are".
- Skills copied with the source can carry hardcoded paths too: they are inside `<dest>`, so `paths` and `fix` already covered them. Run `verify` again after the install.
- When the copy's agent instructions (`AGENTS.md`, `CLAUDE.md`) name skills that are now gone, mark those lines for the owner in the tour page's "Where things are"; do not rewrite his instructions unasked.

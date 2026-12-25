# Design setup and public design systems

Build or upgrade a project's design direction without hardcoding a style, framework, template, model or harness. Read the repo first, infer what kind of product it is, agree on the direction with the owner, write one clear `DESIGN.md`, wire the smallest useful pointers into the repo's agent docs, and leave a lightweight visual check loop that fits the project.

## 1. Match consistency to the project

Not every project wants the same strictness. State the chosen level in `DESIGN.md` so later agents follow it instead of guessing:

- **One unbroken system** (books, print editions, docs sites, flagship brand products): one palette, one type scale, one spacing rhythm across every page.
- **Disciplined core with room to adapt** (SaaS apps, dashboards, productivity tools): shared tokens, grid, spacing and controls everywhere; density and layout adapt to each screen's job.
- **Cohesive base with deliberate moments** (landing pages, marketing sites, editorial hubs): shared brand tokens plus one or two distinct visual moments per page.
- **Multi-world or chaptered** (games, interactive stories, multi-brand suites): shared readability and interaction rules, while chapters, factions or areas shift palette, typography or texture on purpose.
- **Open or experimental** (demos, prototypes, throwaway explorations): light guardrails only (legibility, alignment, no broken layout); mix styles freely when the prompt asks.

## 2. Optional reference inputs (never forced)

Pick from any combination below — or start from the repo's own code and brand. None of these is mandatory.

### A. Brand `DESIGN.md` library (`design-md` pack)

The SigmaSkills installer ships a library of brand `DESIGN.md` files from [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) (up to 3 installed at a time per scope):

```text
npx @djordje-stojanovic/sigmaskills list --packs --json
npx @djordje-stojanovic/sigmaskills install design-<brand> --project .
npx @djordje-stojanovic/sigmaskills install design-<new> --drop design-<old> --project .
npx @djordje-stojanovic/sigmaskills uninstall --skill design-<brand> --project . --yes
```

`install design-<brand>` places the brand file at `.agents/skills/design-<brand>/DESIGN.md`. Read it to copy, adapt, or blend its visual mood (palette, typography, tone) with layout and spacing mechanics from one of the public engineering manuals below, then uninstall the temporary brand skill once root `DESIGN.md` is written so its `SKILL.md` does not conflict with the repo's own `DESIGN.md`.

### B. Six public engineering design manuals

Use these as compact, optional additions alongside the brand library whenever a project needs proven layout, spacing, hierarchy or responsive mechanics. Read the live official doc URL when you need deeper component rules than this summary holds.

| System | Best-known strength | Core spacing & grid | Responsive & ergonomics | Official docs |
|---|---|---|---|---|
| **Apple HIG** | Visual hierarchy, generous whitespace, calm native craft | Adaptive margins, clear content-first grouping, optical alignment | Safe areas across phone, tablet, desktop; 44x44 pt minimum tap targets | [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/) |
| **Google Material Design 3** | Cross-device responsive adaptation and tonal elevation | 4dp / 8dp grid; canonical panes (list-detail, supporting panel, feed) | Window size classes (compact <600dp, medium 600–839dp, expanded ≥840dp); 48x48dp touch targets | [Material 3 Layout](https://m3.material.io/foundations/layout) |
| **Microsoft Fluent 2** | Clear component relationships and density control | Disciplined 4px spacing ramp separating intra-component, group and section gaps | Consistent cross-device density and clear focus/keyboard ergonomics | [Fluent 2 Layout](https://fluent2.microsoft.design/layout) |
| **IBM Carbon** | Information-dense tools and enterprise data interfaces | 2px–64px spacing scale (`01`–`10`) + 16-column responsive grid | Built for dense tables, multi-pane tools, tight scannability without clutter | [Carbon Spacing](https://carbondesignsystem.com/elements/spacing/overview/) |
| **Atlassian Design** | Visual consistency across dozens of collaborating pages | Token-driven spacing scale (8px base, 4px half-step) and shared layout primitives | Keeps complex multi-screen team apps coherent as pages multiply | [Atlassian Spacing](https://atlassian.design/foundations/spacing) |
| **Ant Design** | Admin consoles, data dashboards and SaaS backends | Classic 24-column responsive grid with consistent gutters and form rhythm | Structured breakpoints and predictable table/filter/form alignment | [Ant Design Layout](https://ant.design/docs/spec/layout) |

*Starting hints (never rules):* personal sites and mobile apps often draw on Apple HIG + Material 3; SaaS apps and dashboards on IBM Carbon + Ant Design; productivity and team software on Fluent 2 + Atlassian. Mix, swap or ignore them whenever the product calls for something else.

### C. Visual, media and research inputs

- **Owner-supplied references:** screenshots, URLs, existing UI code, mockups or reference apps. Extract their real palette, scale, rhythm and hierarchy instead of guessing.
- **Media & complex assets:** when the reference is a video, game footage, sprite/concept sheet, PDF or scan, inspect it with `sigmadeeplook` when installed.
- **Live exploration:** when the owner wants inspiration from live sites, genre norms or current docs, gather primary examples with `sigmaresearch` when installed.

## 3. Fast design grill (skip settled questions)

Before writing `DESIGN.md`, read the repo (existing styles, tokens, `AGENTS.md`, `ARCHITECTURE.md` or other project docs, framework and target platforms). If the prompt already settles the direction, skip grilling and note your choices. Otherwise ask **one crisp round** (BLUF, concrete options, one recommended pick per question, zero unexplained jargon):

1. **Source & direction:** start from a house `DESIGN.md`, pick a brand from the `design-md` pack (`awesome-design-md`), derive from one or two of the 6 engineering manuals, blend a brand mood with a layout system, or build from the owner's references/codebase?
2. **Consistency level & skill precedence:** how tight should the look stay across screens, chapters or demos (section 1), and how should `DESIGN.md` relate to any external design skills installed in this repo?
3. **Target surfaces & stack:** what devices, viewports or outputs matter (phone, desktop, print, game viewport, terminal) and where tokens should live in code?
4. **Repo docs & exclusions:** which project docs should hold the short read-first pointer (`AGENTS.md`, `CLAUDE.md`, `ARCHITECTURE.md`, etc.), and is there anything in the stack or defaults to leave out?

## 4. Write `DESIGN.md` and wire the repo

1. **Write `DESIGN.md` at the repo root** in whatever clear structure fits the project (YAML token frontmatter plus concise prose works well for web/app repos and stays compatible with `design.md` linters, without forcing a rigid template on a book, game or custom stack). Cover only what guides real work:
   - **Direction, consistency level & precedence** (as agreed in the grill).
   - **Design tokens** (colors with roles, typography scale, spacing scale, radii, elevation/borders, breakpoints/grids, component dimensions) and the single code location where those tokens live so agents reuse tokens instead of scattering one-off values.
   - **Layout, whitespace & responsive rules** for the target surfaces.
   - **Do / Don't rules** specific to this product.
   - **Lightweight visual check:** which viewports or renders to inspect after UI edits (using whatever browser, preview, simulator or export tool the host has — or `sigmadeeplook` for non-web renders) to verify alignment, whitespace, hierarchy and responsive fit before finishing, scaled to the change without heavy test bloat.
   - If the repo uses a `sigmasetup` house source but owns its own `DESIGN.md`, append `<!-- sigmasetup: local -->` at the bottom so house sync leaves it alone.
2. **Unify tokens in code** when the repo already has stylesheets or theme config and the owner wants setup completed now: centralize spacing, color, radius and type tokens in the stack's native mechanism (CSS custom properties, Tailwind `@theme`, SwiftUI/Compose theme, game UI theme, etc.).
3. **Wire minimal repo pointers:** add one short line in `AGENTS.md` (and `CLAUDE.md` only if it does not already include `AGENTS.md`, plus any existing architecture doc the owner named): read `DESIGN.md` before UI edits, follow its tokens/consistency level, and visually check rendered output before finishing. Keep project docs lean — never duplicate `DESIGN.md` across files.

## Done when

`DESIGN.md` is written, any requested code token centralization and repo pointers are in place, and any temporary `design-<brand>` skill used as input is uninstalled (unless the owner asked to keep it). Report:

1. Path to `DESIGN.md`, the chosen direction/consistency level, and which sources informed it.
2. Repo pointers and code token files updated (plus undo).
3. Suggested next step (e.g., build with the new tokens, or run a `sigmataste` Taste pass once screens are rendered).

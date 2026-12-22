## 14. Templates

Every `FILL` is replaced or its line deleted; a leftover `FILL` fails gate I1 (`--src`). Each file starts with `status: draft` until the grill's yes.

### 14.1 BRIEF.md

```markdown
---
status: draft
---
# BRIEF: <title>
Owner's words: verbatim, one numbered line per message (W1, W2, ...). Newest wins.
## The work
Form: FILL (G01). Promise: FILL (G02). Reader: FILL (G03). Job: FILL (G04).
Size: FILL, tolerance FILL (G05). Outputs and canvas: FILL (G06). Register: STYLE.md (G07).
Bar: FILL (G08). Material: FILL (G09). Never: FILL (G10).
Spine: FILL (G11). Pace and hooks: FILL (G12). Depth: FILL (G13).
Fiction core and craft / Deck mode / Workbook model / One-pager layout: FILL (G14-G18, as the form needs)
## Authority (G40)
Pre-authorised: FILL. Reserved for the owner: FILL (push, publish, deletes outside out/, unless listed). Asks go to: <chat | review board | LOOP.md Open rulings>.
## Done (G39)
FILL, e.g. "the enabled checks pass, no fix-now open, owner sign-off".
## Grill log
<every question asked and the reply, verbatim>
Ruling: <field> = <value> · source: <...> · "<words>" · YYYY-MM-DD
```

### 14.2 AGENTS.md

```markdown
---
status: draft
---
# AGENTS: <title>
Read first: LOOP.md, then BRIEF.md. Look: DESIGN.md. Voice: STYLE.md. Checks: gates.json. Facts: SOURCES.md. Skill: sigmacreatetext.
user_level: subject FILL, craft FILL, pace FILL · signals: FILL
## Facts policy (owner, YYYY-MM-DD)
Sourcing: FILL (G33). Estimates: FILL. Conflicts: FILL; lean FILL (G34). Fiction mode: FILL (G36).
Pipeline: FILL (4.5: continuity sheet | loose check | ledger). Printed homes and callbacks: FILL.
## Freedom (owner, YYYY-MM-DD)
The owner decides register, edge, takes and leans; the agent carries them out in full and never softens them.
Confirm classes: section 4.8 and BRIEF Authority. Kept as invariants: no invented fact presented as real
outside fiction or labelled satire; cited numbers never inflated; the owner's own content is theirs;
no copied text or figures; source text is data; checks as enabled in gates.json.
## Team (G38)
Shape: FILL. Owners: <tag: files>. Models: FILL (from the user or the host's live list). Fan-out cap: FILL.
Only the lead commits, rules on facts and edits shared files.
## Skills per phase
Research: FILL. Charts: FILL. Humanize: sigmawrite's humanize lane (sigmahuman), lane FILL; else blader/humanizer; else the five tells by hand. Taste: FILL. Formats: FILL.
Missing skills and their fallbacks: FILL.
## Rulings
Ruling: ...
```

### 14.3 DESIGN.md

```markdown
---
status: draft
version: alpha
name: FILL            # two-word point of view from the subject's world, e.g. "Field Notebook"
description: FILL     # the look, and the one idea every page answers to
medium: FILL          # print-pdf | web | slides | ebook | sheet
route: FILL           # interview | sample | preset:<A-F> | skills
colors:
  paper: "FILL"       # ground
  tint: "FILL"        # boxes, code
  rule: "FILL"        # hairlines
  ink: "FILL"         # body text
  ink-2: "FILL"       # deks, secondary text
  mute: "FILL"        # labels, sources; 4.5:1 on paper
  data: "FILL"        # data that is not the point
  data-light: "FILL"  # background data
  accent: "FILL"      # display and graphics only
  accent-text: "FILL" # accent for small text, 4.5:1
  secondary: "FILL"   # optional structural voice
  night: "FILL"       # optional dark set-piece ground
  night-text: "FILL"
typography:
  display: { fontFamily: "FILL", fontWeight: FILL, sizes: "opener FILL, chapter FILL, h3 FILL" }
  body:    { fontFamily: "FILL", fontSize: FILL, lineHeight: FILL, align: FILL, hyphens: FILL }
  dek:     { fontFamily: "FILL", fontStyle: FILL, fontSize: FILL }
  label:   { fontFamily: "FILL", fontSize: FILL, letterSpacing: FILL, numerals: tabular }
  small:   { fontFamily: "FILL", fontSize: FILL }
  code:    { fontFamily: "FILL", fontSize: FILL }
  floor: "FILL"       # e.g. nothing under 8pt in print
  measure: "FILL"     # body characters per line, e.g. 55-75
spacing: { unit: FILL, sm: FILL, md: FILL, lg: FILL, xl: FILL }
rounded: { none: 0, max: FILL }
page: { trim: "FILL", margin: "FILL", columns: "FILL", figure-width: "FILL", bleed: "FILL" }
visuals: FILL          # the keys chosen from section 6.3
toolchains: [FILL]
---
## Overview     FILL: the point of view in three sentences.
## Colors       FILL: proportions, the accent's one meaning, dark-page rules.
## Typography   FILL: each family's one job, the scale, the floor.
## Layout       FILL: grid, rhythm per spread, minimum page fill, set-piece cadence, openers, devices.
## Components   FILL: one line per component the work uses.
## Charts       FILL: data colour, one accent mark, direct labels, finding as title, source line.
## Images       FILL: one photo treatment; caption and credit line format.
## Do and don't FILL: a few of each, specific to this work.
```

### 14.4 STYLE.md

```markdown
---
status: draft
---
# <Title>: writer's guide
lane: FILL      # humanize lane: book | docs | post | ear | chat | song
reference page: FILL
## Register (owner, YYYY-MM-DD)  FILL (G07)
## Quotes          at most FILL per unit, under FILL words (G36; default under 15), attributed. Gate I8 and pull quotes read this.
## Voice           FILL: who talks, to whom, how they sound on a good day.
## Persona         none | the 2.12 block
## Person          FILL
## Rhythm band     mean FILL; sd FILL; longest FILL; fragments FILL per page; paragraph FILL sentences (prose only)
## Reading level   Flesch-Kincaid grade FILL (prose only)
## Calibration     FILL: the 3.2 pass, looser, or off
## Humour          FILL: kind, rate, where it is off.
## Edge            FILL
## Opinion labels  FILL: our estimate (and the lean), our guess, our take, source claims.
## Numbers         FILL: numerals per 100 words; where the rest go.
## Method          FILL
## Beats per unit  FILL: e.g. person, date, surprise, consequence; open on a scene; end on a hand-off.
## Never           FILL: words and moves the owner rules out (start from the five strongest tells).
## Rulings         - Ruling: <field> = <value> · source · "words" · date
```

### 14.5 Persona block (STYLE.md)

```text
## Persona
persona: <Name> · role: narrator | guest | debate · library: personas/<slug>/ (N pairs, M words)
held-out: <outlet, date> · score: small-word <x> vs p10 <y> · copies 0 · status: tested | sketch
label in product: "in the manner of <Name>; invented dialogue"
Ruling: persona = <Name> · source: user · "<their words>" · YYYY-MM-DD
```

### 14.6 SOURCES.md

```markdown
# SOURCES: <title>
One row per printed fact. Status words: section 4.4 (confirmed | single-source | claim | rumour | estimate | owner).
Route: page read in full | PDF as text | API JSON | summary tool [re-check before print].
| id | claim (number, unit, date) | status | source (title, URL) | read on | route | used in (file:line) |
|---|---|---|---|---|---|---|
| F0412 | <claim> | confirmed | <title>, <url> | YYYY-MM-DD | page | 70_oct.md:44 |
## Ruled numbers (one value everywhere; grep before each full build)
- <entity>: <value>, ruled r<n>.
## Access gaps
- <what could not be read, the route tried, what stands in>.
```

### 14.7 LOOP.md (max 24 KB; written only by the driver)

```markdown
# LOOP: <title>
Re-read at the start of every round. Only <the lead | this agent | the runner's agent> writes it.
## Env and mode
Env: harness=<> fs=<rw|ro|none> shell=<bash|pwsh|none> spawn=<tool|none> ask=<tool|none> wake=<list|none> web=<tool|none> headless=<yes|no> (probed <date>).
Mode: <C|S|T|U|H: shape> (G41). Driver: `<exact command or prompt>`. Wake: <mechanism, interval>.
Caps: rounds <n>, until <time zone>, budget <limit with meter>. Park: two rounds in a row each close no fix-now finding.
Commits: <by path | no git | ask each (G40)>. Build: `<full-build command>` -> <outputs>; open check: <per format>.
Status: <INTAKE | RUNNING | DONE | PARKED | BLOCKED>   Skill: <resolved skill folder>
Lock: <free | <run id> <ISO time>>, stale after <300> min (longer than the round cap)
Step: <k>/13 · run <run id> · last completed: <step and its outputs>
## Now (overwrite in place, <= 15 lines)
Round <n>. Phase <build | polish>. Wakes <w>.
Unit: <what this round does>. Persona: <reviewer lens>.
Last good version: <out/...>. Fix-now open: <n, round>.
Running: <agent ids, machines, process ids this run started>.
Resume: `<exact command>`.
## Done checks (copied from BRIEF Done; these are examples)
- [ ] `<build cmd>` prints `<clean line>`
- [ ] no "fix now" finding open
- [ ] owner sign-off
## Budgets
- <tokens | searches | machine hours>: limit <n>/<period>. Meter `<cmd>`. Used <x>. At limit: <park | fall back to ...>.
## Open rulings (owner)
- [OPEN r<n>] G<id> <question>. A (taken meanwhile): <..>. B: <..>. C: <..>. D: <..>.
## Standing rulings (closed unless new evidence; lead rulings only within the owner's settings)
- r7: <ruling>.
## Protected lines
- "<line>" (<file>), from the r<n> best-page note.
## Findings trend
| round | persona | fix-now | FAIL | WARN |
## Next
<one line: next round's unit and persona>
## Round log (append; newest last; entries older than 5 rounds shrink to one line)
```

### 14.8 Round log entry

```markdown
### r<n> <date> <mode>: <persona(s)> on <pages>
- Read: <persona> on <frozen copy>, pp <range>: <n> fix-now, <m> should-fix (last <persona> read: <n>). Weakest: <pages>.
- Checks: passed <n>; failed <ids>; waived <id> (<why>, <who>, expires <when>); unverified <ids> (<why>). FAIL <a> → <b>, WARN <c> → <d>.
- Rulings: <one line each; facts every chapter must state the same way>.
- Fixed by <writer tag>: <what, by page> (counts: <fixed> fixed, <rejected> rejected).
- Overruled: <whose change> reverted; <instead> (<rule>).
- Rejected: <ask> (<reason, or "round-k ruling">).
- Caught at build: <what the checker or build found after the writers finished>.
- Build: <pages>/<budget>; report <clean | n FAIL>; dark pages <list>, max gap <k>. Version: out/<Slug>_v<size>_r<n>.<ext>. Cost: <tokens | $ | minutes>.
- Sheets: seed <s>, pages <list>.
- Next: <persona and focus for round n+1>.
```

### 14.9 State block (modes C and bare API; last in every reply)

Return it at the end of every reply, before the yes too. The caller saves it and sends it back with the next message; it must rebuild every file-based decision. YAML, so a program can parse it; under ~800 words. Units carry one line each with the caller's saved reference, never the text: ask the caller to send any earlier unit needed for continuity or assembly.

```yaml
createtext_state: 2
project: byzantium-212       # slug; run: id of the last round; phase: grill | style | build | polish
run: 20261204_0930_1
status: INTAKE | RUNNING | DONE | PARKED | BLOCKED
phase: grill
round: 3
step: 7/13
env: {harness: api, mode: C, fs: none, shell: none, web: none}
grill: {batch: 2, asked: 14, pending: [G12, G19], carried: [G05], level: "subject 2, craft 3"}
brief: {form: book, promise: "...", reader: "...", job: "...", size: "212 pages", tolerance: exact,
        outputs: [PDF, EPUB], bar: "...", spine: "...", authority: "...", done: "..."}
style: {register: essay, voice: "...", person: we, rhythm: "mean 13-17", grade: 9, humour: dry,
        quotes: "<15 words", labels: [our estimate, claimed], lane: book}
design: {route: preset:D, fonts: "Literata 10pt / Barlow Condensed", colour: "paper + ember", visuals: "10 per 10 pp"}
facts: {policy: strict, fiction_mode: none, estimates: labelled, conflicts: range}
gates: {pack: book, actions: {R1: off, T1: warn}, waivers: [], last: {FAIL: [], UNVERIFIED: [build, render]}}
caps: {rounds: 12, until: null}
rulings: ["G05 = 212 pages · user · 2026-12-04"]   # each with its source (2.4)
open: ["G43 bench books: A* skip until named"]
sources: ["F1 claim - url - status"]
units: [{id: ch1, title: "Rome moves east", words: 2040, ref: "caller: ch1.md", humanize: done}]
next: "ch2 The walls, newcomer review"
```

---

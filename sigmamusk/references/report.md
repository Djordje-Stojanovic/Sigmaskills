# The issue and the report page

## The issue

Title: `sigmamusk: <the one change that buys the most>`. Keep it under ~600 words; the page carries the visual detail. Use the sections that apply. Write `unknown` or `not measured` where you have no evidence. Give SigmaShip repeatable checks with expected results. Where there is no command, give the exact action and what to observe.

```markdown
## Verdict
<who needs what, the case that proves it, and why the proposed change is the smallest one that works>

## Measured
| Number | Value | Command |
|---|---|---|
| <constraint> | <result and unit> | `<command>` |

## Delete first (ranked by gain)
1. <part or process> — <gain, measured or estimated and labelled> — <file or command>

## Keep
- <part> — needed by: <name> — breaks without it: <observed consequence>

## Dumb requirements
- "<requirement>" — owner: <name> — ask: <question>

## Bottleneck
<the constraint now, and how to remove it>

## Smallest ship
<entry point → change → visible result. Name the affected files, functions or process steps, what to reuse or remove, and what stays out.>

## Do not automate yet
- <item>

## Acceptance criteria
- [ ] <input and action> produces <required result>. Today it produces <observed result, if known>.
- [ ] <unchanged case, including a failure or boundary> still produces <result> under <same conditions>.
- [ ] `<command>` shows <measured improvement> within <quality limits>.

Ship with: `sigmaship #<this issue>`
```

For example, if writes already succeed but users cannot tell, show the last confirmed save in the editor's status area. Reuse the save result. Leave the writer alone. Save once, force the next save to fail and check that the timestamp stays put and the error remains visible.

## The report page

Design one self-contained offline HTML file (zero external assets such as CDNs, fonts, or remote scripts; normal links like the issue URL are fine) that fits the target and its findings: the verdict up top, measured numbers as clear figures, the delete list ranked with gain bars, then dumb requirements, bottleneck, smallest ship, and the issue link.

Follow the target repo's `DESIGN.md` or brand tokens when present; otherwise pick a distinct look suited to the data instead of reusing a fixed template or canned theme list. Support light and dark modes (`prefers-color-scheme`) and `1440 px` / `390 px` widths; when a browser tool is available, inspect screenshots at both widths and fix any overflow, overlap, or clipped text first. Publish it as a private artifact when the host supports it, else save in the OS temp folder as `sigmamusk-<repo>-<yyyy-mm-dd>.html` and open it — never inside the target repo.

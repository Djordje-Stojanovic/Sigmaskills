# The issue and the report page

## The issue

Title: `sigmamusk: <the one change that buys the most>`. Keep it under ~600 words; the page carries the visual detail. Every acceptance criterion names a command and a target so SigmaShip can check it.

```markdown
## Verdict
<two or three blunt sentences with the key numbers>

## Measured
| Number | Value | Command |
|---|---|---|
| Lines of process / lines of product | 22,800 / 456 files | `git ls-files checks test | xargs wc -l` |

## Delete first (ranked by gain)
1. <part or process> — <gain, measured or estimated and labelled> — <file or command>

## Keep
- <part> — needed by: <name> — breaks without it: <number>

## Dumb requirements
- "<requirement>" — owner: <name> — ask: <question>

## Bottleneck
<the constraint now, and how to remove it>

## Smallest ship
<the one task to do first>

## Do not automate yet
- <item>

## Acceptance criteria
- [ ] `<command>` shows <number> at or below <target> (now <value>).
- [ ] <the deleted part> is gone and `<test command>` passes.

Ship with: `sigmaship #<this issue>`
```

## The report page

Design one self-contained offline HTML file (zero external assets such as CDNs, fonts, or remote scripts; normal links like the issue URL are fine) that fits the target and its findings: the verdict up top, measured numbers as clear figures, the delete list ranked with gain bars, then dumb requirements, bottleneck, smallest ship, and the issue link.

Follow the target repo's `DESIGN.md` or brand tokens when present; otherwise pick a distinct look suited to the data instead of reusing a fixed template or canned theme list. Support light and dark modes (`prefers-color-scheme`) and `1440 px` / `390 px` widths; when a browser tool is available, inspect screenshots at both widths and fix any overflow, overlap, or clipped text first. Publish it as a private artifact when the host supports it, else save in the OS temp folder as `sigmamusk-<repo>-<yyyy-mm-dd>.html` and open it — never inside the target repo.

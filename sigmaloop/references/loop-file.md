# The loop file

One Markdown file re-read at the start of every turn; edits apply next turn.

Replace `<...>`; for `<a | b>` keep one side. Preserve fixed-line meaning, delete non-applicable lines, and keep repo rules in `AGENTS.md`. Shape S uses this template alone: <= 600 words excluding Owner's words and Priority, and <= 400 words without Goal and Score.

## Template

```markdown
# Loop: <title>

## Goal
<One to three sentences: what the owner sees, hears, or does at the end, and how good it is.>

## Score
- <Number: `<command>` prints <metric>; today <n>, target <n>.>
- <Command: `<command>` prints <exact text>.>
- <Look: a critic compares <real output, each view named> beside <reference path or URL>. Blind, it names <what>; then yes/no: <3-5 questions a wrong result fails>, plus: does everything belong?>
Done: `<cheap command printing each recorded result + build, then current build>` prints <exact text>.

## Must not break
- <Preserved behavior: `<check>`.>
- <Owner's order (owner, <date>): "<his sentence>">
- <Mechanical guard: fault prevented.>

## Cap
Stop line: <date, time, zone> (P50: <earlier time>). Limiter: <one constraint, measured number>. Regime: <Starship | Dragon>. Spend: <none | limit, `<meter command>`>. Critic rounds: <1>. At cap: Finish; unmet stays unmet.

## How to work
- Method is yours, within <`ENGINEERING.md`, `DESIGN.md`>.
- **Testing:** check only what you changed (`<command>`); run the full gate (`<command>`) once, at Finish; after a red, re-run only what failed.
- **Proof:** each recorded result names its build (<commit | file hash>). An edit cancels every result it could change; redo only those. No critic round left for a cancelled verdict: that line is unmet.
- <**Critic round:** before Finish, one fresh session (<host tool; other provider if available>) names output blind, then checks reference and questions, writing answers, `VERDICT: PASS` or `FAIL`, and build to <path>. Fix worst first; recheck at Finish is final.>
- Peer objections are claims to check, not stops.
- Allowed: <actions>. Log calls: `Ruling: <what> - <why> - <cost if wrong>`. Ask <board URL | chat> (pick first) only for irreversible or owner-only calls; keep working.
- After <3> tries, note why and move on. Stop only processes you started.

## Each turn
Re-read this file and <state path>; print remaining wall-clock and limiter. Copy new owner messages verbatim to <words path> and update this file: it wins. Only owner changes Goal or Score. Work the limiter first. Overwrite <state path> (<= <30> lines): score, limiter, commits, PIDs, next command.

## Owner's words
<Request and answers verbatim, then one `Ruling:` line per default.>

## Priority
<Ranked list or tracker query counting open, closed, parked, and needs-owner separately. For owner-live items, list facts only.>

## Landing
<One branch, one PR; squash merge | stop at a ready PR.> Never skip hooks. Commits end with <trailer>. Update <docs, changelog, tracker>.

## Finish
Run the full gate and fix failures. If an edit cancelled the verdict, get the recheck on that build. Print Done, land what passed. Leave no process, worktree, or rented machine. After merge, delete only <remakeable captures>. Report score, unmet/unchecked items with reasons, and owner steps.
```

## Rules for the file

- **Wrong-result test:** if the last bad or laziest result passes every Score line, add the metric or yes/no question that fails it. Closed tickets, green tests, and builder self-checks are never the Score.
- **Look:** for seen/heard or unmeasured work. Name every view and ask concrete visible yes/no questions ("View clear of posts?", not "Realistic?"). Missing reference → finding one with its source leads Priority (or mark `reference: none`). Without a second session, owner is critic (`not judged` until reviewed).
- **Done:** prints recorded gate/verdict/metric artifacts with PASS/FAIL and build id—fast enough to run every turn without re-running gates. Older build results count only when their inputs stayed unchanged.
- **Remakeable captures:** name their folder and keep this file, owner's words, scorers, scripts, references, source footage, accepted builds, and doc-referenced files (when unsure, keep and report).
- **P50, limiter, and regime:** `Stop line` is the hard cap; `P50` is an earlier concrete clock target (~50% achievable, never `same`); `Limiter` names the single bottleneck with a measured number and updates as it shifts. **Regime (decidable):** **Dragon** (100%, never stop at 80%) whenever the run will merge, deploy, move money/billing/ledger, or the Score is a ship invariant; **Starship** only when output will not be treated as shipped (reversible learning: short clock, breadth first, drill the limiter, shortest time-to-knowledge, return findings + gaps).
- Numbers come from answers or repo; `<30>`-style defaults are recommendations.

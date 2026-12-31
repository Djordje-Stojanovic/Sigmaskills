# The loop file

One Markdown file the loop agent re-reads at the start of every turn. Edits apply on the next turn.

Replace each `<...>`; a `<a | b>` is a choice: keep one side. Keep the meaning of every fixed line, delete a line that does not apply, and add no rule of your own: what `AGENTS.md` holds stays there. An S file is this template alone. Not counting Owner's words and Priority, it has at most 600 words, and at most 400 without Goal and Score.

## Template

```markdown
# Loop: <title>

## Goal
<One to three sentences: what the owner can see, hear or do at the end, and how good it is.>

## Score
- <Number: `<command>` prints <metric>; today <n>, target <n>.>
- <Command: `<command>` prints <exact text>.>
- <Look: a critic sets <the real output, each view named> beside <reference path or URL>. Blind, it must name <what>. Then yes or no: <3-5 questions a wrong result fails>, and always: does everything belong?>
Done: `<cheap command that prints each recorded result with its build, then the current build>` prints <exact text>.

## Must not break
- <What works today and stays: `<check>`.>
- <Owner's order (owner, <date>): "<his sentence>">
- <Mechanical guard: the fault it prevents.>

## Cap
Stop line: <date, time, zone> (P50: <~50% target | same>). Limiter: <one constraint, measured number>. Regime: <Starship 80/20 | Dragon 100%>. Spend: <none | limit, `<meter command>`>. Critic rounds: <1>. At cap: Finish; unmet stays unmet.

## How to work
- Method is yours, within <`ENGINEERING.md`, `DESIGN.md`>.
- **Testing:** check only what you changed (`<command>`); run the full gate (`<command>`) once, at Finish; after a red, re-run only what failed.
- **Proof:** each recorded result names its build (<commit | file hash>). An edit cancels every result it could change; redo only those. No critic round left for a cancelled verdict: that line is unmet.
- <**Critic round:** before Finish, one fresh session (<host tool; other provider if available>) names the output blind, then checks reference and questions, writing answers, `VERDICT: PASS` or `FAIL`, and build to <path>. Fix worst first; its recheck at Finish is final.>
- Other agents' objections are claims to check, not stops.
- Allowed: <actions>. Log calls: `Ruling: <what> - <why> - <cost if wrong>`. Ask <board URL | chat> (your pick first) only for irreversible or owner-only calls; keep working.
- After <3> tries, note why and move on. Stop only processes you started.

## Each turn
Re-read this file and <state path>; print remaining wall-clock and limiter. Copy any new owner message verbatim to <words path> and update this file: it wins. Only he changes Goal or Score. Work the limiter first. Overwrite <state path> (<= <30> lines): score, limiter, commits, PIDs, next command.

## Owner's words
<His request and his answers, verbatim. Then one `Ruling:` line per default taken.>

## Priority
<The ranked list, or the tracker query that prints it with open, closed, parked and needs-owner counted apart. For an item that needs the owner live, write the facts, never the decision.>

## Landing
<One branch, one PR; squash merge | stop at a ready PR.> Never skip hooks. Commits end with <trailer>. Update <docs, changelog, tracker>.

## Finish
Run the full gate and fix failures. If an edit cancelled the verdict, get the recheck on that build. Print Done, land what passed. Leave no process, worktree or rented machine. After merge, delete only <remakeable captures>. Report score, unmet or unchecked items with reasons, and owner steps.
```

## Rules for the file

- **The wrong-result test.** Would the last bad result, or the laziest one, pass every Score line? Then add the number or the question that fails it. Closed tickets, green tests and the builder's own look are never the score.
- **Look** is for work that is seen or heard, and for work no number or command can judge. Each question names one visible thing: "Is the view ahead clear of posts?", not "Is it realistic?". Name every view, so nobody picks the flattering ones. No reference yet: finding the real thing, with its source, is the first item of Priority. Work that has none says "reference: none" and is judged by the questions alone. Where no second session can start, or the owner forbids one, he is the critic and the score reads "not judged" until he looks.
- **Done** prints what was recorded: the gate's last line, the verdict file, the number. It runs every turn, so it never runs the gate. It shows those records, not a summary the builder wrote; each says PASS or FAIL and names its build. A result from an older build counts only when nothing it depends on changed since.
- **Remakeable captures**, in Finish: write "captures this run made and can make again; keep this file, the owner's words, scorers, scripts, references, source footage, the accepted build and anything an issue or doc names; if unsure, keep it and say so". Name their folder if you know it.
- Goal and Priority name results. A step belongs in the file only when the owner ordered it or a past run failed without it.
- **P50, limiter, and regime:** `Stop line` is the hard cap; `P50` is the aggressive ~50% deadline (not padded, not impossible); `Limiter` names the single constraint holding back the Score with a measured number and updates when the bottleneck moves. Pick **Starship** for reversible exploration, audits, or prototypes (fixed short time/tool cap, breadth-first 80/20, stop once 80% is clear, zero extra process gates) or **Dragon** for irreversible ship, customer, safety, or data-integrity invariants (100% proof, live verification, blast-radius check).
- Every number comes from an answer or the repo; a `<30>` style default is a recommendation.

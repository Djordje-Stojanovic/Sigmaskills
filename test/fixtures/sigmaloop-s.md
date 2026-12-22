# Loop: a plant page people can read on a phone

## Goal
On a phone, a visitor finds any plant in the catalogue within ten seconds and knows when to water it, on a page that looks as calm as the printed guide.

## Score
- Number: `npm run -s lcp` prints the load time in ms; today 4100, target 1500.
- Look: a critic sets the list, detail and empty-search shots in `out/shots/` beside `refs/guide-p4.jpg`. Blind, it must name what the page is for. Then yes or no:
  1. Is the watering day readable without zooming?
  2. Does each plant have its own photo?
  3. Does everything belong?

Done: `cat out/lcp.txt out/gate.txt out/verdict.txt; git rev-parse --short HEAD` prints `LCP PASS <build>`, `GATE PASS <build>`, `VERDICT: PASS <build>` and the current build.

## Must not break
- Old plant links still open: `npm test -- links`.
- Owner's order (owner, 2026-12-01): "keep the green"

## Cap
Stop line: 2026-12-02, 07:00, Europe/Vienna. Spend: none. Critic rounds: 1. At a cap: Finish; unmet stays unmet.

## How to work
- The method is yours, within `ENGINEERING.md`.
- **Testing:** check only what you changed (`npm test -- <file>`); run the full gate (`npm test`) once, at Finish; after a red, re-run only what failed.
- **Proof:** each recorded result names its build (the commit). An edit cancels every result it could change; redo only those. No critic round left for a cancelled verdict: that line is unmet.
- **Critic round:** before Finish, one fresh session that built nothing names what the output shows, then gets the reference and the questions. It writes its answers, `VERDICT: PASS` or `FAIL` and the build to `out/verdict.txt`. Fix the worst first; its one recheck, at Finish, is final.
- Another agent's objection is a claim to check, not a stop.
- Allowed: commit, push, one PR. Log your calls: `Ruling: <what> - <why> - <cost if wrong>`. Ask in the chat, your pick first, only what cannot be undone or only the owner can do; keep working.
- After 3 failed tries, note why and move on. Stop only processes this run started.

## Each turn
Re-read this file and `out/state.md`. Copy a new owner message verbatim to `out/words.md` and update this file: it wins. Only the owner changes Goal or Score. Do what moves the score most. Overwrite `out/state.md` (<= 30 lines): score, commits, process ids, next command.

## Owner's words
"Make the plant page good on a phone. Keep the green. Run all tests after every change if you like, I don't care."

Ruling: 1500 ms is the target - no number was given - the bar may be too low.

## Priority
1. The watering day on the list itself.
2. Photos that load fast.

## Landing
One branch, one PR; stop at a ready PR. Never skip hooks. Update `CHANGELOG.md`.

## Finish
Run the full gate and fix what fails. If an edit cancelled the verdict, get the recheck on that build. Print Done, land what passed. Leave no process, worktree or rented machine. Report the score; what is unmet, weak or unchecked, and why; owner steps, each tried once.

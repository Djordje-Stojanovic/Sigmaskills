# Crew sections (shapes M and L)

Fill the template in loop-file.md first, then put these sections after its How to work. Where they differ from it, they win, except on Allowed and Landing: those hold the owner's answers. The whole file stays under about 1,300 words.

```markdown
## Crew
Slots: <N> workers, each on <its own git worktree | its own rented machine (sigmacollab)>, capped by CPU and by independent tracks; slots behind one checkout, build lock or machine count as one. Models: primary <id + effort>, fallback <secondary model family + effort> (pre-declared for quota walls); a job that fails twice moves to the stronger one.
1. **Tracks, not tickets.** The open items are packed into <N> tracks, one per slot: a spec path and a done line. Tracks share no files, and at most one waits on another. A track with no spec gets one first (`to-spec`, or by hand).
2. **Before the first worker.** The orchestrator puts shared fixtures (test data, assets, tools) where all workers read them, and proves each gate on the base branch: one that never passes is fixed or cut. A start message is the spec path, the Score lines the track moves, the done line and one rule: end your turn only after every build or check you started has exited.
3. **Any slot, any job.** In the turn a job ends, its slot takes what unblocks the most: a build, a review, a fix, a gate shard. Keep a worker until its part is landed and checked in the integrated build; then stop it and delete its rented machine.
4. **Warm sessions.** Fixes reach a track's own session as a message (hosts.md names the tool); a finding on the integrated build goes to the worker who made that part. Only a review starts fresh.
5. **Orchestrator.** <M: plans, starts and steers workers, and merges each passed track into the feature branch. | L: writes specs, starts, steers and stops workers, answers them and keeps the run's files. Workers do every build, review and commit, and each merge and deploy that is allowed, so its turns stay short.> It alone runs Each turn and writes the state file. **Skip-level proof:** inspect raw diffs, logs, live bytes, and running processes directly instead of chaining coordinator-to-coordinator summaries. Every requirement or gate names a real person, not "the spec", "CI", or "the swarm".
6. **Review.** The builder re-reads its own diff. Then one fresh reviewer (<another slot | a model of another provider>) runs the change and ends with MERGE or findings; its diff leaves out the paths the repo names as the owner's content. The builder fixes P0-P2, drops style nits, and answers a wrong finding with the command that shows it. <1> round, then the track lands (Crew landing).
7. **Integrated build (batched per wave).** Run one batched compile and verify per wave after merging disjoint tracks—skip per-helper or per-error compiles; collect wave errors, fix together, then compile once more. A cheap smoke on real inputs runs after each wave merge (a runtime error, a missing asset, a fallback taken). Once it passes, one fresh reviewer, and the critic for seen or heard work, takes this build, not a track on stand-in data. Slow gates run only on a build that passed the smoke, once, at Finish, split across the free slots.
8. **At the cap** start no new job. Running jobs finish and write their state; then Finish.
When accepted output falls while drafts pile up, stop drafting and land.

Crew files <3 or more workers; else delete>, in this file's folder:
- `crew.md`, written by the orchestrator, read by every worker at start and when steered: each trap (a command or flag that wasted <15> minutes, written when seen) and each contract tracks must agree on (a shared type, an interface, a landed commit).
- `qna.md`: a worker appends `[OPEN] <slot>: <question> - default: <what it does meanwhile>` and works on. The orchestrator answers in place and copies a shared answer to `crew.md`.
The orchestrator reads them only when a worker reported or the watchdog fired.
Watchdog: <off | <15> minutes | none: this host has no timer>. On: one timer (hosts.md) wakes the orchestrator when no worker reported for that long; it runs the Stuck rule on every worker and sets the timer again.

## Failure rules
- **Stuck:** no new commit and no new output for <15> minutes, read from the last commit or log line when a notice or the watchdog wakes you. Steer it once. Still stuck: WIP commit, stop, restart from that commit with the same spec, and note the cause as a trap. Stuck <3> times: parked, with the reason.
- **Provider failover:** when the primary model hits a quota wall, hot-swap active and queued slots straight to the pre-declared secondary model family so the swarm keeps moving without stalling. Two transient errors (429, rate limit, cut-off run) put a provider last; an account at its limit drops out until its period resets. A model that refuses the task's domain once takes its provider family out for the run.
- **Machines:** at most <N> heavy processes at once; one server and one browser per worker, closed when its check ends. A command on another machine names exact folders and carries a time limit that fits the work. Restart a machine only in the window the answers name: it ends every background job.

## Crew landing
- <One feature branch and one PR: each track branches from it and merges into it | a PR per track, each with `Closes #N`>. After the full gate the PR merges only if Landing says so; else it stays open, ready. The integrated build is <the feature branch | the base branch, or a test branch that joins the open PRs>.
- One branch: each track is a sub-issue of the spec issue (`gh issue create --parent <spec>`, gh 2.94 or later). Its builder closes it (or, with no leave to close, comments there) once its branch is merged, so a waiting track does not start early. Ticking boxes in one shared issue text loses ticks: GitHub keeps the last save.
- A track built on a rented machine comes back as a git bundle (sigmacollab). Remove a finished track's worktree.
- One shared checkout (only when asked): commit by path, `git add <paths>` then `git commit -m <msg> -- <paths>`; `git add -A`, `commit -a`, `stash`, `reset`, `checkout <file>` and `clean` take another worker's open work.
- State file: at most <300> lines. Live State on top, overwritten: active jobs (machine, process id, worktree), blockers, owner steps, the resume command. Then one line per accepted commit and gate result.
- Spend with no meter (a rented machine) gets a ledger line before the spend.
- Finish also proves: no open PR of this run but the ready ones Landing leaves to the owner, one worktree, sigmacollab's teardown proof, no timer left.
```

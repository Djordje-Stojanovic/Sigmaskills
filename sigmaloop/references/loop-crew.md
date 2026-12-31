# Crew sections (shapes M and L)

Fill `loop-file.md` first, then append these sections after `How to work`. Where they differ, these win—except on Allowed and Landing, which keep the owner's answers. Keep the full file under ~1,300 words.

```markdown
## Crew
Slots: <N> workers on <separate git worktrees | rented machines (sigmacollab)>, capped by CPU and disjoint tracks; slots sharing a checkout, build lock, or machine count as one. Models: primary <id + effort>, fallback <none | optional secondary model family + effort> (if declared, used on quota walls); a job failing twice escalates to the stronger model.
1. **Tracks, not tickets.** Pack open items into <N> tracks (one per slot): spec path + done line. Tracks share no files; at most one waits on another. Missing specs get written first (`to-spec` or by hand).
2. **Before the first worker.** Put shared fixtures/assets/tools where every worker reads them, and prove each gate on base (fix or cut any broken gate). Start message: spec path, Score lines moved, done line, and one rule—end turns only after started builds/checks exit.
3. **Any slot, any job.** In the turn a job ends, assign its slot to the top unblocker (build, review, fix, gate shard). Keep a worker until its part is landed and checked in the integrated build; then stop it and delete its rented machine.
4. **Warm sessions.** Route fixes to the track's existing session (`hosts.md` names the tool); a finding on the integrated build goes to the worker who made that part. Only reviews start fresh.
5. **Orchestrator.** <M: plans, starts/steers workers, merges passed tracks into the feature branch. | L: writes specs, starts/steers/stops workers, answers Q&A, maintains run files; workers run builds, reviews, commits, and allowed merges/deploys.> It alone runs Each turn and updates the state file. **Skip-level proof:** inspect raw diffs, logs, live bytes, and running processes directly instead of coordinator-to-coordinator summaries. Every requirement or gate names a real person, not "the spec", "CI", or "the swarm".
6. **Review.** Builder self-reviews its diff; one fresh reviewer (<another slot | other provider>) verifies and outputs MERGE or findings (excluding owner-content paths). Builder fixes P0–P2, drops style nits, disproves wrong findings with commands. <1> round, then land (Crew landing).
7. **Integrated build (batched per wave).** Run one batched compile and verify per wave after merging disjoint tracks—skip per-helper or per-error compiles; collect wave errors, fix together, compile once more. Run a cheap smoke on real inputs per wave (runtime errors, missing assets, fallbacks). Once green, a fresh reviewer (plus critic for visual/audio work) checks the integrated build, not stand-in data. Slow gates run once at Finish on a smoke-passing build, sharded across free slots.
8. **At the cap** start no new job. Running jobs finish and write state; then Finish.
When accepted output stalls while drafts pile up, stop drafting and land.

Crew files <3+ workers; else delete>, alongside this file:
- `crew.md` (orchestrator writes; workers read at start and on steer): traps (commands/flags that cost ><15> min) and cross-track contracts (shared types, interfaces, landed commits).
- `qna.md`: worker appends `[OPEN] <slot>: <question> - default: <interim choice>` and continues; orchestrator answers in place and copies shared answers to `crew.md`.
Read them only on worker report or watchdog wake.
Watchdog: <off | <15> min | none: host lacks timer>. On: one timer (`hosts.md`) wakes orchestrator after quiet period to check Stuck rule and reset timer.

## Failure rules
- **Stuck:** no new commit or output for <15> min (checked via last commit/log on wake). Steer once; still stuck → WIP commit, stop, restart from that commit with same spec, log trap. Stuck <3> times → park with reason.
- **Provider failover:** if an optional fallback model family is declared, hot-swap active and queued slots straight to it when primary hits a quota wall. Two transient errors (429, rate limit, cut-off) demote a provider last; an exhausted account waits for reset. A domain refusal drops that provider family for the run.
- **Machines:** <= <N> heavy processes concurrently; <= 1 server and 1 browser per worker, closed after check. Remote commands name exact folders and timeouts. Reboot only inside approved windows.

## Crew landing
- <One feature branch + one PR: tracks branch from and merge into it | one PR per track with `Closes #N`>. After the full gate, merge only if Landing allows; else leave open, ready. Integrated build: <feature branch | base or combined test branch>.
- One branch: make each track a sub-issue (`gh issue create --parent <spec>`, gh 2.94+). Builder closes (or comments on) it once merged so waiting tracks unblock cleanly; shared issue checklists lose concurrent ticks.
- Rented-machine tracks return as git bundles (`sigmacollab`). Remove finished worktrees.
- Shared checkout (only if requested): stage/commit by explicit paths (`git add <paths> && git commit -m <msg> -- <paths>`); skip `git add -A`, `commit -a`, `stash`, `reset`, `checkout <file>`, and `clean`.
- State file (<= <300> lines): overwritten Live State on top (active jobs with machine/PID/worktree, blockers, owner steps, resume command), then one line per accepted commit and gate result.
- Unmetered spend (rented machines) gets a ledger line before spend.
- Finish proves: no open PR of this run but the ready ones Landing leaves to the owner, one worktree, `sigmacollab` teardown proof, no active timer.
```

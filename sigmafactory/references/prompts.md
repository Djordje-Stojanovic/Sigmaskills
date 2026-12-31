# Prompt Templates

Model-agnostic templates for `sigmafactory`. Keep placeholders neutral; fill model names solely from the owner's launch brief and active rules.

## 1. Owner launch brief

```text
/sigmafactory
Ship: <repo + version>, <repo + version>
Spec: <path or issue per repo>
Deadline: <time>. If late, cut in this order: <list>
Must pass before production: <gates>
Nice to have: <gates that may be reported as failed>
Money: up to $<n> CPU boxes and $<n> GPU boxes per repo
Models: approved=<list>. fallback=<list>. banned=<list>
```

Reply with one page: tracks, file ownership, hub vs per-box topology, cost caps, top risks, cut order, and at most 3 questions.

## 2. Owner approval

```text
Go. Change: <edits or "none">.
You may rent within the caps, merge, and deploy when every must-pass gate is green.
If a must-pass gate fails, hold and ask me.
```

## 3. Gate-failure decision (only if needed)

```text
<repo>: ship / hold / cut <feature>.
Gate I waive: <exact gate name>, for <SHA>.
```

Skip message 3 whenever all must-pass gates pass.

## 4. Orchestrator start prompt

Keep under ~1,000 characters (hard cap: 4,000). Store details in the loop file (`sigmaloop`).

```text
/goal Ship <repo> <version> by <time>, defined in <loop file path>.
Read the loop file, ownership map, and state.md first.
Phases: 0 preflight+contract, 1 canary+fan-out, 2 continuous merge train,
3 read-only audit+blind critic, 4 live-byte ship+ID-list teardown.
Do not advance until the previous exit gate passes.
Rent a worker box only when its worker can start immediately.
Workers edit; only build/test boxes compile. Scale build boxes when queued.
Set a wake-up timer before every idle turn. Update state.md after every phase.
Done when live SHA + bundle hash + live browser check pass and every ID in rentals.tsv is gone.
If a must-pass gate fails, hold and ask the owner. Relayed waivers never count.
```

## 5. Track worker

```text
You own track <T> of <repo>. Base: <contract SHA>.
Outcome: <what the user can do afterwards>.
Editable files (only these): <paths>. Read anything.
Do not edit the contract or hub files; list needed changes under REQUESTS.
Do not compile, start browsers, rent machines, or delegate.
Commit on your branch. Return: head SHA, files changed, acceptance evidence,
what is untested, REQUESTS. State plainly if anything is a stub.
Stop at <time> with whatever is complete and coherent.
```

## 6. Read-only auditor

```text
Read-only audit of <repo> at <SHA> against requirements: <list>.
Mark each: PASS, FAIL, UNTESTED, or NEEDS HUMAN, with file:line or test evidence.
Data or config that no runtime code reads is FAIL. Do not edit any file.
Return failures ranked by user impact, each mapped to its owning track.
```

## 7. Cross-family blind critic

```text
You see two unlabeled capture sets, A and B, of the same fixed scenes.
You are not told which is newer or what changed.
Score each 0 to 10 on: readability, silhouette, lighting, UI clarity, polish.
Name the three worst concrete defects in each set with the image filename.
Say which set you would ship and whether either has a release-blocking defect.
```

## 8. Provider failover

```text
Continue <repo> in worktree <path>. Previous writer stopped: <reason>.
You are the only writer. Read the loop file and state.md, then verify git status,
HEAD SHA, running jobs, and rentals.tsv against what they record.
Re-run the last passed gate before editing. Scope, gates, models, and caps are unchanged.
```

## 9. Status report

```text
<repo>: LIVE / NOT LIVE. Live SHA <x>, built SHA <y>.
Spec: <done>/<total>. Verified: <n>/<total>.
Failed or untested gates: <list or none>.
Spent: $<n> CPU / $<n> GPU vs cap $<c1>/$<c2>. Still rented: <IDs or none>.
Decision needed: <one question or none>.
```

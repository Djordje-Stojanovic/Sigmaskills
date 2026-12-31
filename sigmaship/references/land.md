# PR ledger, landing, and cleanup

## PR ledger

Title: `<issue title> (#<issue>)`. Body:

```markdown
Closes #<issue>
Spec: <link or "in the issue"> · Map: <parent issue or "none">

## Acceptance
- [ ] <requirement ID if present> <criterion> — <check on integrated result> → <observed result or gap>
- [ ] <behavior to preserve, if applicable> — <baseline> → <observed result or gap>

## Blast radius
Safe because: <one sentence> — proof: <command> → <output> (or `unproven`)

## Rulings
- <decision> — <reason> — <cost if wrong>

## Follow-ups (not in this PR)
- <thing noticed, with location>

## Known reds (not mine)
- <failing test> — also red on origin/<base> — <lane or ticket that owns it>

## Review rounds
| Round | Status | P0–P2 found / fixed | P3 | Commits |
|---|---|---|---|---|
```

For coupled tickets, add one `Closes #<n>` line each; otherwise one ticket per PR.

## Land

Verify in order; fix any failure and recheck:

1. Last review round is clean and recorded in the ledger.
2. Branch contains base: `git fetch origin && git merge-base --is-ancestor origin/<base> HEAD`. If behind, merge `origin/<base>` (never rebase a pushed branch), fix regressions, run full checks, and push.
3. CI is green on HEAD with zero open review threads.

Merge by repo convention (default squash): `gh pr merge <n> --squash --match-head-commit <sha>` (`--auto` if required checks are running). Squash subject: PR title + `(#<n>)`. Never force-push, merge red, skip rules with `--admin`, or delete another author's unmerged branch.

Skip `--delete-branch` while a worktree holds the branch; clean up after merge below.

Then:

1. Confirm linked issues (and any completed sibling tickets) are closed; close manually with the PR link if needed.
2. Tick or comment the PR link on the parent map.
3. Update the tracker (date, PR number, one-line evidence) only after merge and branch/worktree removal.
4. File *Follow-ups* as new issues when tracked and link them from the PR.

## Clean up

Run from the main checkout (host's native shell), never from inside the worktree. In a shared main checkout, never check out, reset, or force.

```text
git worktree remove <worktree-path>   # --force only for untracked build output
git worktree prune
git branch -D <branch>                # only after PR is merged; squash makes -d refuse
git push origin --delete <branch> 2>/dev/null || true
git fetch --prune origin
git merge --ff-only origin/<base>     # no checkout, no pull
```

Sweep **stale merged worktrees and local run trash**: list `git worktree list`; for any extra worktree with a merged PR, verify empty `git status --porcelain` and `git rev-parse HEAD` == merged PR `headRefOid` before deleting the worktree, merged branch, and run-created scratch files. Leave worktrees with uncommitted edits, untracked files, or post-merge commits intact and report them.

If `--ff-only` refuses over another agent's uncommitted files, report and leave them alone. Remove host-created worktrees with the host's native tool.

## Deploy and prove

If the repo has a deploy, install, or sync step, execute it from updated main (`<deploy command>`), then inspect the **served artifact hash, live bytes, or live behavior** directly with a command (fetch the live endpoint, compare the served bundle/artifact digest against the built bytes, or verify live response payload). Reject worker summaries, stale state files, cheap version strings, or "PR merged" status as deploy proof: no direct live-byte/hash proof means not done. If published guides changed, sync docs (`<docs sync command>`) and inspect the live page directly.

## Verify

Every line must print the expected result; report the output.

```text
test "$(git rev-parse <base>)" = "$(git rev-parse origin/<base>)" && echo "main in sync"
test -z "$(git status --porcelain)" && echo "tree clean"
git worktree list                      # no entry for the ship worktree
git branch --list <branch>             # empty
git ls-remote --heads origin <branch>  # empty
```

In a shared checkout, name another agent's dirty files without touching them. Confirm issue `closed` and PR `merged` via the host.

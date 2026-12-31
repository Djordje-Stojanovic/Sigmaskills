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

For tickets that must land together, add one `Closes #<n>` line each. Otherwise one ticket per PR.

## Land

Check in order; fix any failure and check again:

1. The last review round is clean, and the ledger shows it.
2. The branch is current with the base: `git fetch origin && git merge-base --is-ancestor origin/<base> HEAD`. If behind, merge `origin/<base>` in (resolve any conflicts cleanly, never rebase a pushed branch), fix any newly failing tests, run the full checks, and push.
3. CI is green on the head commit, and no review thread is open.

Merge with the repository's convention: squash when it has none (one short-lived branch, one logical change). Use the host's merge so branch protection applies: `gh pr merge <n> --squash --match-head-commit <sha>` (the flag refuses the merge if someone pushed after your check; add `--auto` while required checks still run). The squash subject is the PR title with `(#<n>)`. Never force-push, merge red, or use `--admin` to skip a rule. Never delete an unmerged branch you did not create.

Skip `--delete-branch` while the worktree holds the branch: the local delete fails. Clean up after the merge, as below.

Then:

1. Confirm every linked issue is closed. If `Closes` did not close one, close it with a comment that links the PR. Check for any unclosed sibling tickets whose acceptance criteria this PR already completed, and close them with the PR link too.
2. Tick the ticket on the parent map, or comment there with the PR link.
3. Tick it in your tracker (a file, a board): date, PR number, one line of evidence. An item leaves the open list only when the PR is merged and its branch and worktree are gone.
4. File each *Follow-up* as a new issue when the user wants them tracked, and link it from the PR.

## Clean up

Run from the main checkout, not from inside the worktree. The lines show POSIX shell; use the machine's own shell (PowerShell on Windows). In a shared main checkout, never check out, reset, or force.

```text
git worktree remove <worktree-path>   # add --force only for untracked build output
git worktree prune
git branch -D <branch>                # only after the PR shows merged; a squash merge makes -d refuse
git push origin --delete <branch> 2>/dev/null || true   # already gone if the host deleted it
git fetch --prune origin
git merge --ff-only origin/<base>     # no checkout, no pull
```

Also sweep **stale completed worktrees and local run trash**: list `git worktree list`; for any extra worktree whose branch has a merged PR, confirm both empty `git status --porcelain` (no modified or untracked files) and `git rev-parse HEAD` equals that merged PR's `headRefOid` before removing the worktree and its merged local branch, and delete temporary scratch/build files created by this run. Leave any worktree with uncommitted edits, untracked files, or post-merge local commits alone and name it in the report instead.

`--ff-only` refuses safely when another agent's uncommitted files would be overwritten. Report the refusal and leave those files alone. If the host made the worktree with a native tool, remove it with that tool.

## Deploy and prove

If the repository has a deploy, install, or sync step, run it from the updated main checkout (`<deploy command>`), then inspect the live artifact or live bytes directly with a command (fetch the live endpoint, hash or check the served bundle, verify the live version or behavior). Accept no worker summary, stale state file, or "PR merged" status as deploy proof: a deploy without direct live-byte proof is not done. If published guides changed, run the docs sync (`<docs sync command>`) and verify the live page directly.

## Verify

Each line must print the expected result. Report the output.

```text
test "$(git rev-parse <base>)" = "$(git rev-parse origin/<base>)" && echo "main in sync"
test -z "$(git status --porcelain)" && echo "tree clean"
git worktree list                      # no entry for the ship worktree
git branch --list <branch>             # empty
git ls-remote --heads origin <branch>  # empty
```

In a shared checkout, "tree clean" may fail on another agent's files: name them as theirs, do not clean them. Also check the issue (`closed`) and the PR (`merged`) through the host.

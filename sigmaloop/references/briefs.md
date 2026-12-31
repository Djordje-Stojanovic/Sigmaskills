# SigmaLoop Briefs

Turn actionable work into short, paste-ready briefs: research lightly, emit dispatch lines and fenced briefs, stop. Workers implement, validate once at the end, and open a PR for review.

- **Brief factory only.** Output to chat; leave the target repo untouched (no code, branch, commit, push, PR, or `SIGMABRIEF-*.md`).
- **One shot.** Work present → research, write, return. No target → ask one question (which issues/work/repo). Grill only if asked.
- **Honor given constraints** (`do not merge`, skip N, max agents, `approval: auto|plan`) without re-asking.
- **Order.** Respect `Depends on`; rank by value so each free agent grabs the highest-value ready brief.
- **Match worker's harness** (named by user, else current). Prefer native worktree/sub-agent tools when known; otherwise check host docs (context7/web) or emit portable git/shell steps.
- If `ENGINEERING.md` or `DESIGN.md` exists, instruct workers to follow them (if `DESIGN.md` > ~1,000 words, only the relevant section).

## Inputs

Infer repo from issue URLs or workspace. Accept:
- issue URLs/numbers (`#12`, `12`) or `all open` with label filters;
- a SigmaReview report (`SIGMAREVIEW-*.md`) or wave: one brief per finding/group, preserving fix, proof test, and `Done when` verbatim;
- SigmaImprove `chosen` entries with chosen option and sketch;
- plain-English features, bugs, or upgrades outside GitHub;
- `this session`: handoff brief naming loop file, handoff file, scheduled wakes, and goal line;
- constraints: skip N, do not merge, finish PR M only, max agents.

## Light research

Run the minimum needed to avoid bad briefs:

```text
gh repo view --json nameWithOwner,url
gh issue list --state open --limit 50 --json number,title,labels,url
gh issue view <N> --json number,title,body,labels,state,comments,url
gh pr list --state open --json number,title,url,headRefName,body
```

Detect in-flight PRs/branches (`Closes #N`, `fix/issue-N-…`); skim repo standards (`CLAUDE.md`, `AGENTS.md`, `README`, `CONTRIBUTING`, LEARNINGS, version pins) for short required-read paths; note file overlaps and blockers; redact secrets. Skip deep archaeology (that is SigmaReview).

## Classify each item

| Type | When |
|------|------|
| `greenfield` | No open PR covers it |
| `finish-PR` | Open PR/branch exists: finish only, no duplicate implementation |
| `skip` | Already on default branch, fixed, or excluded |
| `blocked` | Upstream/human gate: smallest workaround or tracking note |
| `session` | Hand this conversation to a fresh agent |

Group items into **waves**. Items are independent only when touching disjoint files and no shared state (schema, config, lockfile, generated files, shared fixtures). Parallelize disjoint items in one wave; sequence overlaps.

Isolation: parallel writers get one worktree each; sequential items may share main; `finish-PR` gets a worktree only alongside other writers.

**Quality regime (decidable split):** tag every brief **Dragon** or **Starship**:
- **Dragon (100%):** if the run will **merge, deploy, move money/billing/ledger**, or the **Score is a ship invariant** (customer, safety, data-integrity) → 100% proof, blast-radius check, live verification; never stop at 80%.
- **Starship (reversible learning):** **only** when output will not be treated as shipped (exploration, audits, prototypes) → short clock, breadth first, drill the named limiter, shortest time-to-knowledge, return findings + gaps, zero extra process gates.

## Chat output

Return only three parts:
- **Dispatch** (one line per item):
  `wave N | #N or title | isolation: on|off|ask | type: greenfield|finish-PR|skip|blocked|session`
- **Briefs:** one standalone fenced `text` block per worker, no prose inside the fence.
- **Notes** (only if useful): overlaps, upstream waits, already fixed, human-only checks.

## Invariants every brief carries

1. Exact work target (issue URL or task) and `Regime` (`Dragon` or `Starship`).
2. `approval: auto` (default): decide trade-offs, log `Ruling: <what> — <why> — <cost if wrong>` in PR body, pause only for irreversible/security/out-of-branch calls. `approval: plan` (only when asked): post plan + focused questions, wait.
3. Branch from latest `<base>` (default `main`) or continue existing PR branch.
4. One-sentence definition of done and concrete required-read paths.
5. Big steps (10–20 tool calls): read inputs whole, write each file cleanly, validate once at end (name reds also red on `origin/<base>` without fixing; SigmaReview proof tests must fail before fix and pass after). Long commands run in background and finish before turn end; no sleep/poll.
6. Commit finished parts, self-review (quality, docs, validation, regression risk), push, open PR (`Closes #N`). **Do not merge.**
7. Explicit out-of-scope list, native host shell (no WSL assumptions), no secrets.
8. **Keep worktree while PR is open; clean up only after human merge or abandon.**
9. Report format: `Status: DONE | DONE_WITH_CONCERNS | BLOCKED` · PR URL · checks run · rulings/open questions · concerns.
10. Answer in PR body before building: "Is there a stupid simple solution?" "How hard is this before you build?" "Could a prompt answer this instead of a feature?"
11. Honesty rule: read real code for every claim; cite no unopened file.

## Worktrees

When isolation is on, the **worker** creates the worktree (native host tool first, else git below; skip if already in a linked worktree). Prerequisites: `git fetch origin`, clean-enough main checkout, unused branch name, free sibling path (not under `.git`). If creation fails, fix prerequisites instead of writing to shared main alongside other writers.

```text
git fetch origin
git worktree add -b <branch> <sibling-path> origin/<base>    # e.g. ../repo-issue12
```

**Cleanup** (every worktree brief includes this; run only after human merge or abandon; non-worktree briefs say `Cleanup: N/A — no worktree`):

```text
# Only after human merge OR abandon — never while PR is open
gh pr view <N> --json state,mergedAt
git push origin --delete <branch>   # if remote remains
git worktree remove <sibling-path>  # --force only if needed
git worktree prune
git branch -D <branch>              # after merge (squash makes -d refuse)
git worktree list                   # confirm path gone
```

## Brief skeletons

### Greenfield

```text
<issue-url or task>
Regime: Dragon (100% ship invariants).

Read the target and touched files. Decide trade-offs and log each as Ruling: <what> — <why> — <cost if wrong> in the PR body.
Isolation: <on: create worktree from origin/<base> (unique branch, free sibling path) and work there | off (sequential). Cleanup: N/A — no worktree>.
Follow repo standards and required reads: <paths>.
Work in big steps (10-20 tool calls), commit finished parts, validate once at end with: <tests/smoke> (name reds also red on origin/<base>, do not fix them). Update docs/LEARNINGS only for non-obvious findings.
Before building, answer in PR body: "Is there a stupid simple solution?" "How hard is this before you build?" "Could a prompt answer this instead of a feature?" Read real code for every claim; cite no unopened file.
Self-review diff (quality, docs, validation, blast radius). Push, open PR (Closes #<N>). Do not merge.
Out of scope: <boundaries>. Stay surgical; prefer delete+simplify. Native shell; no secrets.

CLEANUP (only after human merge OR abandon): confirm merge/abandon, delete remote branch, git worktree remove <path>, git worktree prune, git branch -D <branch>, verify git worktree list.
REPORT BACK: Status: DONE | DONE_WITH_CONCERNS | BLOCKED · PR URL · checks run · rulings/open questions · concerns.
```

### Finish-PR

```text
<issue-url>
Existing PR: <pr-url> (branch <name>) · Regime: Dragon (100% ship invariants).

Read issue and existing PR; no duplicate implementation.
Continue existing branch: merge latest origin/<base> (never rebase pushed branch), resolve conflicts cleanly, re-validate, self-review, push, confirm mergeable. Do not merge.
Isolation: <on: worktree for PR branch (same create/cleanup rules) | off>. Out of scope: unrelated issues.
REPORT BACK: Status: DONE | DONE_WITH_CONCERNS | BLOCKED · PR URL · checks run · rulings/open questions · concerns.
```

### Starship (Reversible Learning / Unshipped Explore)

Use only when output will **not** be treated as shipped (audits, prototypes, research). Includes an explicit **agent heuristic** (80/20 breadth-first cap, not Musk's Starship rule) to stop deep-reasoning models from hyperfixating on one corner:

```text
<audit, prototype, or exploration target>

Regime: Starship (reversible learning — output not shipped). Time cap: <5-10 min>. Tool-call cap: <15-25>.
Named limiter: <one question or bottleneck this run resolves>.
Required reads: <concrete paths>.

Breadth first (agent heuristic: 80/20 pass to prevent hyperfixation): map every target/angle before drilling; drill deeper only on the named limiter to maximize time-to-knowledge.
Stop rule: stop and return findings + open gaps once the limiter is answered or either cap hits. Skip ship polish and extra process gates; cite exact paths and measured numbers from code you opened. Leave repo clean unless brief requests a throwaway patch.

REPORT BACK: Status: DONE | DONE_WITH_CONCERNS | BLOCKED · key findings · named limiter verdict · open gaps.
```

### Session

```text
Continue this work: <one-sentence goal>.
Where it stands: <3-6 lines>.
Decided, with reasons: <settled decisions>.
Artifacts (source of truth): <spec, issue, PR, branch, commit, paths/URLs>.
Next step: <first concrete action + done check>.
Open questions: <only open ones>.
Suggested skills: <e.g. $sigmareview, /tdd, $sigmawrite>.
```

Write for a fresh agent; link artifacts instead of copying; redact secrets and personal data.

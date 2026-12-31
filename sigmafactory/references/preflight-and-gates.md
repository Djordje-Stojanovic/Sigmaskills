# Preflight, Patch Train, Scaling & Teardown

Branch-only reference for `sigmafactory`. Read the section you need for the active phase; do not copy `sigmaloop`, `sigmacollab`, or `sigmaship` internals.

## Preflight checklist

Complete every box before renting a worker fleet (Phase 0 exit gate).

### Authority
- [ ] Goal, deadline, cut order, and must-pass gates recorded in the owner's words.
- [ ] Ship rule settled: auto-deploy when all must-pass gates pass, or hold for sign-off; only an owner quote waives a must-pass gate.
- [ ] `approved`, `fallback`, and `banned` model/provider lists recorded explicitly.
- [ ] Per-repo CPU and GPU spend caps recorded (defaults: `$3` CPU, `$3` GPU).

### Access
- [ ] Cloud CLIs answer a read-only listing command; any 2FA session is already valid on the controlling machine.
- [ ] Git push, PR merge, and deploy permissions verified for every target repo.
- [ ] Quota remaining and reset time checked for every approved provider.
- [ ] If using the linked hub topology: hub environment is linked, visible to the orchestrator, and one delegated task returned.

### Technical
- [ ] Base commit builds and passes smoke tests on the build box.
- [ ] Deploy/container build includes every embedded asset or generated file.
- [ ] One real screenshot/capture runs cleanly on the target renderer hardware (catches software-GPU timeouts early).
- [ ] Hardware-specific gates have matching hardware booked or marked blocked before launch.
- [ ] External API balances and gated model access verified with a tiny live check.

### Run control
- [ ] Orchestrator start prompt stays under ~1,000 characters (hard cap: 4,000); details live in the loop file (`sigmaloop`).
- [ ] Any prior goal is cleared; no conflicting delegation rule appears in the prompt or repo instructions.
- [ ] Box TTL covers `deadline + 60 minutes`.
- [ ] A wake-up timer is set before every idle turn (per `sigmaloop/references/hosts.md`).

## Ownership and patch train

Record every track's allowed paths in an ownership table before Phase 1. Hub/entrypoint files belong exclusively to the integrator.

```text
track | owner       | allowed paths                    | acceptance command        | fallback if dropped
------+-------------+----------------------------------+---------------------------+--------------------
T1    | worker-1    | src/feature_a/**, tests/a_*.rs   | <narrow test command>     | defer feature A
HUB   | integrator  | src/main.rs, src/registry.rs     | <full build + smoke>      | n/a (always kept)
```

### Cheap ownership gate (run before applying each patch)

```bash
# Given a patch file and newline-separated allowed glob/prefix list:
git apply --numstat "$TRACK.patch" | cut -f3 | while read -r file; do
  grep -qxF "$file" "$ALLOWED_FILE" || { echo "OUT_OF_SCOPE: $file"; exit 1; }
done
```

Reject any patch that touches a file outside its track, or edits the contract commit or a hub file. Have the worker commit only its own files and place hub-file edits under `REQUESTS`.

### Continuous merge train & horizontal scaling

- **One integrator per repo** applies finished, ownership-checked patches directly onto the integration branch (`main` when authorized) so parallel read-only audit, deep-look, and playtest agents inspect live changes immediately:

```bash
# Worker (on top of frozen contract SHA):
git diff --binary "$BASE_SHA"..HEAD > "$TRACK.patch"

# Integrator (one track at a time, cheap checks first):
git apply --3way --index "$TRACK.patch" && git commit -m "Integrate $TRACK"

# Push (retry only when remote moved; abort on real conflict):
for i in 1 2 3; do
  git push origin HEAD:"$BRANCH" && break
  git pull --rebase origin "$BRANCH" || { git rebase --abort; exit 1; }
done
```

- **Horizontal scaling rule:** whenever queued compiles, browser captures, or test suites wait behind one build box (or exceed the next phase share), add another build/test box—subject to the 70% spend cap—to shard independent suites or platform builds in parallel. Do not let editing workers wait idle behind a single serial queue.
- Re-run the final gate on the exact pushed SHA whenever a rebase changed the tree.

## Cross-family blind critic

Eliminate score drift and self-grading bias:

- Fix the critic model, rubric, scene list, resolution, and seed before round 1.
- Pick a critic from a **different provider family** than the builder/fixer.
- Send before and after captures **unlabeled** (`A` and `B`) in random order.
- Start round 1 by roughly 50% of the schedule so fixes can land and be re-scored.
- Block release on **named concrete defects** (broken asset, clipped/unreadable UI, occluded silhouette, dead control), not an arbitrary numeric score alone.

## Live-byte ship proof (Phase 4)

HTTP 200 alone never proves a deploy shipped. All three must pass on the production URL:

1. **Version / SHA match:** live page, health endpoint, or header returns the expected version or build SHA.
2. **Served bundle hash:** hash of the served bundle/artifact matches the built artifact from the pushed SHA.
3. **One live user check:** open the live URL in a browser and confirm one newly shipped feature works with zero console/runtime errors.

## `rentals.tsv` & ID-list teardown

Append a line the moment each rental is created (tab-separated, header on line 1):

```tsv
id	provider	name	price_per_hour	ttl	purpose
```

Teardown rules:

1. Stop creating rentals at **70%** of either cap; at **100%**, fetch outputs and tear down.
2. Destroy an idle box after **10 minutes** once its outputs are fetched.
3. Read IDs **only** from `rentals.tsv`—never filter by name prefix or wildcard (shared accounts hold other sessions' boxes).
4. Before destroying a box, confirm its commits/artifacts are fetched; if not, keep the box and list it under `Still rented` in the final report.
5. Run a fresh provider listing command filtered to `id` (never print raw listings that could expose secrets in startup scripts) and quote both the clean ID check and the provider bills.

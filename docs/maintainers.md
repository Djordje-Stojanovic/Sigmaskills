# Maintainer guide

This guide is for people who change this repository. Users of the skills need only the [README](../README.md) and the [installer guide](installer.md). Agents working here must also follow [AGENTS.md](../AGENTS.md).

## Repository layout

```text
Sigmaskills/
├── AGENTS.md                 Agent working contract
├── CONTEXT.md                Project words (Skill Pack, Agent Host, …)
├── README.md · CHANGELOG.md · LICENSE · package.json · manifest.json
├── bin/ · src/               The user CLI (Sigma Installer)
├── scripts/                  Test runner, skill evals, and release automation (not published)
├── registry/                 Agent Host registry and Release baselines
├── docs/                     Guides, decision records, audits
│   └── agents/               Issue tracker, triage, and domain notes for agents
├── test/                     npm test
├── .github/                  Issue forms · PR template · Release workflow
├── .agents/skills/           Vendored dev skills for people who work here (not shipped)
├── skills-lock.json          Pins those dev skills; see below
└── sigma*/                   One folder per skill: SKILL.md · agents/, plus the references/, scripts/, assets/ or templates it needs
```

Each top-level folder with a `SKILL.md` is one installable skill. The folder name, the frontmatter `name`, and the `--skill` id are the same.

### Dev skills and `skills-lock.json`

`.agents/skills/` holds 25 dev skills vendored from `mattpocock/skills`. They help maintainers and agents work in this repository. They are not part of the Skill Pack, and the npm package does not ship them.

`skills-lock.json` pins those vendored dev skills for local development in this repository. Do not delete the lock or remove entries from it.

## Tests

The tests use Node.js only, with no dependencies:

```bash
npm test
```

The goal for a local `npm test` is under 60 s: a slower run names its slowest files, and it fails at 150 s (other work on a busy PC can double the time). A test file that imports `test` from `test/sharded.js` runs as three parts side by side; do that for a file whose tests take long one after another. Slow checks (the packed CLI's full lifecycle, LibreOffice, real media passes) run only with `SIGMA_SLOW_TESTS=1 npm test`. Run `node --test test/tarball.test.js test/release-candidate.test.js` with that variable before a Release.

They cover the installer, the package contents, and the repository itself: the skill registry, `SKILL.md` frontmatter, `agents/openai.yaml`, README and installer-guide install lines, the package contents, and the manifest.

To run the skills themselves on a small fixture game, use `node scripts/eval-skills.js [skill...]`. It calls Claude Code, costs money, and stays out of `npm test`. The [skill evals guide](evals.md) has the method and the latest results.

No GitHub workflow runs tests (owner 2026-11-08: the failure mails). Run `npm test` locally before every merge; `package.json` requires Node.js 22 or newer (`engines.node`). Only the Release workflow remains, started by hand.

The land step of a pull request ends with the global install line in AGENTS.md (**Merging**): it installs `main` on the PC, the dev box and the Spark.

### Adding, renaming, or removing a skill

Change these together in one pull request:

- `KNOWN_SKILLS` in [`test/repo-invariants.test.js`](../test/repo-invariants.test.js);
- `manifest.json` and the `files` list in `package.json`;
- the README skills table, Sigma pack count and run examples;
- the per-skill install lines in [installer.md](installer.md#other-install-methods);
- the CHANGELOG.

If one is missing, `npm test` fails on purpose.

### Registry scripts

- `registry/agent-hosts.json` is owned directly in this repository; edit it directly when adding or updating an Agent Host.
- `npm run registry:validate` checks `registry/agent-hosts.json` against `registry/schema.json` and the safety rules. `npm test` runs the same checks.
- `npm run harnesses:sync` copies `registry/harnesses.md` into every skill that starts agents; `npm run harnesses:check` (add `-- --live` to compare locally installed CLI versions) verifies all 8 first-class harnesses in `registry/harnesses.json`, synced-copy parity, freshness (60-day window), cross-doc coverage, and public safety on demand with no cron jobs.

### Packs and screenshots

- `registry/packs.json` is the snapshot of the outside packs (ids and one-line descriptions), so the picker needs no network. Rebuild it with `node scripts/packs-snapshot.js <clones-dir>`, where the folder holds a shallow clone of each source repo (the script's header names them). Review the diff: a skill that left its repository should leave the snapshot. The pack list lives in that script. It keeps the packs it does not list (Anthropic, Design.md, last30days, Financial Services) as they are; their skill lists come from `node scripts/pack-list.js <transform> <repo checkout> <source path>`, run against a checkout at the pinned commit. To move every pin to its repository's newest commit in one step, run `npm run packs:update` (`-- --dry-run` to only look). It fetches each pack into a temporary folder, checks every `SKILL.md` (valid frontmatter with a name and a description, as the installer reads it), prints one line per pack (old commit, new commit, PASS or the failure), keeps the old pin of a failing pack, and writes the new `ref` and skill list to `registry/packs.json` and the new `ref` to `scripts/packs-snapshot.js`. It installs nothing. A pack without a `ref` is skipped. Tag pins move to the newest commit too. Both the updater and `install --latest` read the same `only` and `skip` lists in the registry. To move one pin by hand, change `ref` in `registry/packs.json`, re-run that list and review the diff.
- `node scripts/capture-installer.js` runs the real wizard in a simulated terminal and rewrites the three SVG screenshots in `docs/images/`. The README shows two of them. Run it after any change to the wizard or the summary. It needs the network for the summary capture.

## Releases

Releases run from a repository checkout, never from the published package. The npm package ships only the user CLI. Release automation lives in `scripts/`.

Before step 1, bring the inputs up to date. Nothing does this on a schedule, so no pull requests wait between Releases:

- **Action pins:** compare the `actions/checkout` and `actions/setup-node` SHAs in `.github/workflows/release.yml` with their latest releases (`gh api repos/actions/checkout/releases/latest`). To bump, change the SHA and the `# vX.Y.Z` comment in `.github/workflows/release.yml` and the matching `CHECKOUT_ACTION_PIN` or `SETUP_NODE_ACTION_PIN` in `scripts/release-publication.js`. The tests check that they agree.

1. `npm run release -- --dry-run` previews the next Release.
2. `npm run release -- --write-identities` writes the version identities. Commit them and merge.
3. `npm run release -- --expected-commit <sha> --expected-version <version> --expected-digest <sha256>` dispatches `release.yml`.

Rehearse these steps, together with the trusted `validate` and publish steps, with `node scripts/release-rehearsal.js` before a Release. The rehearsal uses a real `npm pack` and stubs the network, dispatch, and publish.

### Preview

`--dry-run` calculates the next semantic version and the full change set from the accepted source commit. It prints one publication preview:

- the commit and the version;
- the required tests;
- the tarball contents and its SHA-256 digest;
- each Skill Revision;
- the git tag, the GitHub Release, the npm package, and the `latest` dist-tag.

Before 1.0.0, a breaking change raises the minor version, as SemVer allows for 0.y.z versions. A `### Removed` heading, or the text `BREAKING CHANGE`, in `[Unreleased]` counts as breaking. Put non-breaking cleanups under `### Changed`.

### Identities

`--write-identities` writes matching identities to `package.json`, `manifest.json`, and `CHANGELOG.md`, and adds the outgoing Release's skill hashes (read from its local `v<version>` tag) to `registry/skill-baselines.json`. The owner then commits these files. The baselines let the installer recognize untouched copies of that Release later.

### Dispatch and publish

Ordinary merges never publish. `--yes` and informal text cannot dispatch a Release. Dispatch needs `--expected-commit`, `--expected-version`, and `--expected-digest`, and all three must match the rebuilt preview.

The trusted `release.yml` workflow then checks everything again on its own:

- It checks out the approved commit, rebuilds the tarball, and verifies the commit, version, digest, and gate. A mismatch stops the run before the tests.
- Then it runs the tests. The publish job starts only after they pass.
- The publish job rebuilds and verifies everything again. It does not repeat the tests: they passed on the same commit in the same run.
- Validation runs with `contents: read` only.
- Only the final job gets `id-token: write`, `contents: write`, and the protected `release` environment.
- Every action is pinned by commit SHA.
- Every job has a 30-minute timeout.

After a publish, read `npm view @djordje-stojanovic/sigmaskills dist-tags`: a green run proves nothing. npm can hold the version as staged until the package owner releases it on npmjs.com, and a second run then fails with `E409 Cannot publish over previously staged version`.

Publishing fails closed, with setup guidance, when the npm name is not reserved, the trusted publisher or environment protection is missing, or a version, tag, or GitHub Release conflicts. A matching npm provenance or an existing GitHub Release at the same commit is skipped. It is never overwritten or duplicated.

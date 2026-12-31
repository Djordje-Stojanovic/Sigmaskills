# Sigma pack setup

The first-party skills. Most need nothing in the repo. For each skill: what it needs, and the one-time setup to offer. Do only what the owner says yes to.

Machine-wide for the whole pack: `git`, Python 3, and `gh` signed in (`gh auth status`) for every skill that opens issues or PRs.

## Repo setup shared by several skills

- **House files.** `ENGINEERING.md`, `DESIGN.md` and the shared sections of `AGENTS.md` come from the owner's masters: `../house-files.md`.
- **Agent docs.** sigmareview, sigmaship, sigmamusk and sigmaloop read `AGENTS.md` or `CLAUDE.md`. Offer to create `AGENTS.md` when neither exists.
- **Issue tracker.** sigmaloop reads `docs/agents/issue-tracker.md`; sigmaimprove uses "the tracker named in the repository's agent docs". The Matt Pocock setup writes that file (see `mattpocock.md`). Without it, sigmaimprove falls back to `.scratch/sigmaimprove/`.
- **Merge habit.** sigmaship squash-merges, closes the linked issue, deletes the local and remote branch, removes the worktree and syncs the base. Offer the GitHub settings that match: squash only, PR title as the commit title, delete the branch on merge:
  `gh api -X PATCH repos/<owner>/<repo> -F allow_squash_merge=true -F allow_merge_commit=false -F allow_rebase_merge=false -F delete_branch_on_merge=true -f squash_merge_commit_title=PR_TITLE`

### sigmareview

Needs: push rights or a fork, `gh`. Reads the agent docs, README, contribution rules and ADRs. Setup: none.

### sigmaimprove

Needs: `gh` and a named tracker. It uses labels only when they exist and never creates them. Setup: the tracker file above.

### sigmaplan

Works standalone. Quick mode needs only chat. For one published plan, use the project's issue tracker. Deep mode keeps the spec and tasks in that issue. Offer tracker setup only when the user wants to publish.

### sigmaship

Needs: an issue with acceptance criteria, git worktrees, `gh` with merge rights, the repo's test, type-check and lint commands. Optional: the `t3` CLI for a named reviewer model. Companions: `/to-spec`, `/to-tickets`, `/grilling`, `/tdd`. Setup: write the deploy command and the docs-sync step into `AGENTS.md`, so the land step has real commands; apply the merge habit above.

### sigmawrite

Needs: nothing for plain use or crisp questioning; the Amazon Memo and GUI ("easy talk") options need a browser; the humanize mode optionally Python for `factcheck.py`. Setup: optional, paste its system-prompt block into the host's instructions.

### sigmaresearch

Needs: Python 3. Optional: `yt-dlp`, whisper, `GITHUB_TOKEN` or `GH_TOKEN`, an xAI key for X, Claude in Chrome. Setup: none in the repo.

### sigmadeeplook

Needs: Python. Many optional tools (ffmpeg, poppler, tesseract, LibreOffice, Ghidra and more). Setup: run `python sigmadeeplook/scripts/look.py doctor` and install only what the owner's files need.

### sigmadebug

Needs: a writable folder (Downloads by default) and a text editor. Hands each clear topic to `sigmaship` in a background agent, uses `sigmawrite` for its voice and `grilling` when installed. Setup: none.

### sigmacreatearena

Needs: Python 3 and a browser. Setup: none; it makes an `arena/` folder when it runs.

### sigmafreedom

Needs: Python. Setup: it is the setup. On a yes it copies `guardrail_lint.py` into the repo and wires it into the checks.

### sigmaloop

Needs: any of the 8 first-class harnesses (Claude Code, Codex, DeepSeek Harness `dsh`, Antigravity `agy`, Pi, T3 Code, Cursor / Grok Build, or OpenCode 2; see `sigmaloop/references/hosts.md`). Reads `docs/agents/issue-tracker.md`. Its briefs point to `/grilling` and `/tdd`, its loop file to `to-spec` (Matt Pocock pack). Shape L rents machines through `sigmacollab`; the gate that looks at real output uses `sigmadeeplook` when installed. In the Sigmaskills repo, refresh harness facts on demand with `npm run harnesses:check` (add `-- --live` for local CLI versions) and `npm run harnesses:sync` — no cron jobs. Setup: the tracker file above.

### sigmafactory

Needs: `sigmaloop`, `sigmacollab`, `sigmaship`, and `sigmamusk`; git push/merge/deploy access for every target repo; provider CLIs signed in on the controlling machine when renting compute. Setup: none beyond those skills; write each repo's build, test, and live-byte deploy check into its loop file.

### sigmataste

Needs: a browser or renderer for screenshots. Two modes: 14-lens Taste Pass and agnostic Design Setup (`sigmataste/references/design-systems.md`). Setup: none.

### sigmatour

Needs: Python, git, a browser. Setup: none.

### sigmafinanceman

Needs: nothing beyond the agent host; the skill is a lean SKILL.md plus topic files in references/ and works without tools. Optional, for the calculator in `scripts/`: Python 3.10+ and `pip install openpyxl python-pptx`; LibreOffice and `pdftoppm` for its `audit` and `render`. Setup: none; before the calculator fetches SEC data, set `SEC_USER_AGENT="Name email"` in the environment (never in the repo).

### sigmagamemaster

Needs: nothing beyond the agent host. A simulation it writes uses whatever the game's repo already runs (Python, Node). Setup: none.

### sigmacourse

Needs: nothing beyond the agent host. The goal prompt it ends with needs `sigmaloop`; research steps use `sigmaresearch` and `sigmadeeplook` when installed. Setup: none; it sets up the course repo it plans.

### sigmamusk

Needs: nothing for `cut` and `reset` but the repo's tests; `gh` signed in to file the issue (without it, the issue body prints in chat). Hands off to `sigmaship` when installed. Setup: none.

### sigmacorrect

Needs: the repo's test or check command. Setup: none.

### sigmacreate

Needs: git; `gh` for a public skill shipped by PR. Setup: none; it installs the skill it makes.

### sigmacreatetext

Needs: nothing beyond the agent host for chat or Markdown drafts. Optional, for the scripts in `scripts/`: Python 3.9+ (`randomise.py`, `facts_scan.py`, `measure_voice.py`, `persona_score.py`, `fetch_sec.py`, `forecast_spine.py`, `store_book.py spec` use the standard library only); `pip install pymupdf` for `createtext_check.py` (PDF gates), `contact_sheet.py` and `store_book.py check`; `pillow` for `measure_look.py`; `beautifulsoup4`, `lxml`, `playwright` and Chrome for `epub_edition.py` and HTML-to-PDF rendering; `pillow`, `playwright` and Chrome for `store_book.py cover`. Works across all 8 first-class harnesses; `createtext_round.sh`/`.ps1` auto-detect the installed CLI or take `CREATETEXT_HARNESS`. Setup: none; each text project lives in its own folder with `BRIEF.md` and `LOOP.md`.

### sigmaclimb

Needs: Python 3 and a target a script can measure or the owner can judge in blind pairs. Uses `/grilling` when installed; rents compute through `sigmacollab` when the local machine cannot hold the target. Setup: none; it writes its own project folder.

### sigmacollab

Needs: the `colab` CLI (`uv tool install google-colab-cli`), the Google Cloud CLI for the sign-in, and a Google AI or Colab plan with units. For boat.dev boxes: the `boat` CLI (static download from boat.dev for Linux, macOS and Windows) and `BOAT_API_KEY` in the environment or a secrets file; `boat login --key-stdin` once per machine; a repo installs on a box from `.boat/setup.sh`, else its lockfiles. For Vast: the `vastai` CLI with credit. Setup: `gcloud auth application-default login` once per machine (the skill names the scopes), then `colab --auth adc usage`; `vastai set api-key` once for Vast.

### sigmavast

Needs: `sigmacollab`, which it points to. Setup: none.

### sigmaask

Needs: Node 22 for `scripts/ask.mjs` (standard library only). Setup: none. It reads the skill folders of every host and the installer's state, and asks npm for the newest release; `--offline` skips that.

### sigmasetup

Needs: Node (the installer already needs it); git to read a house source that is a repo. Setup: none; it is the setup. Point it at the owner's masters once: `../house-files.md`.

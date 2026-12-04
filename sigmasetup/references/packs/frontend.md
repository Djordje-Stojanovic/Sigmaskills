# Frontend pack setup

Source: [adamholter/frontend-skill](https://github.com/adamholter/frontend-skill) pinned to one commit. License: MIT.

- **Python 3.** Check with `python3 --version` (or `python --version` on Windows). Used by `scripts/find.py`, `scripts/collect.py`, `scripts/extract.py`, `scripts/add.py` and `scripts/design_log.py`.
- **Optional one-time feedback library setup** (builds `feedback/entries.jsonl` in the skill folder from your past design feedback): follow `SETUP.md` inside the installed `frontend` skill folder (`collect.py` -> `extract.py` -> `add.py`). Without `feedback/entries.jsonl`, the skill still runs its workflow and four-width checks.

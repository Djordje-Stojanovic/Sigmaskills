# Swipe Feed pack setup

Source: [adamholter/swipe-feed](https://github.com/adamholter/swipe-feed) (`skills/`), pinned to one commit. No `LICENSE` file is published in the repository at the pinned commit.

- The installer copies only the two `SKILL.md` skills (`what-works-on-x` and `x-analytics`). Both work standalone as guidance; their companion CLI commands live in a clone of `adamholter/swipe-feed`:
  - **`what-works-on-x`:** publishing drafts into the swipe-feed app calls `node agent/feed.mjs` inside a clone of the repo (Node.js). Without the clone, use the skill to draft and review posts directly.
  - **`x-analytics`:** querying post metrics, twins, ladder and corrections calls `xe` in `analytics/` of the repo (Python engine `analytics/lib/stats.py`, optional MCP server `analytics/mcp_server.py`). Without `config.json`, `xe` reads a demo account. Setup is in `analytics/README.md` in the upstream repo.

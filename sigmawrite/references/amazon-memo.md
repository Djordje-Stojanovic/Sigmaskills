# Amazon Memo

Design a self-contained offline HTML decision memo for a tough project, architecture, product, or strategy choice. Read this when asked for `/sigmawrite amazon memo`, `amazonmemo`, `amazon style memo`, `amazon decision`, `bezos memo`, `6-pager`, `4-pager`, or a decision memo.

## Co-design philosophy

1. **Bezos — narrative clarity.** Write complete prose with clear topic sentences so a sharp outsider can decide cold; state baselines, failures, and trade-offs bluntly.
2. **Musk — five-step anti-bloat.** Question the premise, delete filler, and scale length strictly to the choice — never pad to six pages:
   - **1 page (~400–600 words):** simple, focused decision.
   - **2–4 pages (~900–2,000 words):** complex choice with real trade-offs.
   - **5 pages (~2,100–2,600 words):** only for 10–20 tightly coupled items that cannot be decided separately.
   - **Hard split rule:** if a task holds **more than 10 independent decisions**, split it into two separate memos or tickets unless the user explicitly asks for all of them in one file.
3. **Jensen — top-5 signal density + executive framing.** Lead with the bottom line, decision ask, and top 3–5 deciding facts. Pair with [questioning.md](questioning.md) (BLUF, Minto SCQA, 1-3-1).

Clarity hygiene: `"you"` = reader, `"I"` = author (zero swapped pronouns); drop unexplained internal filenames or jargon; separate verified facts from estimates and omit internal troubleshooting notes.

## The four required sections

1. **Executive BLUF & Decision Ask** — exact decision needed now, `#1` pick, why it matters, cost of delay, and top 3–5 deciding signals.
2. **Current State & Hard Facts** — honest narrative baseline, hard constraints (budget, latency, time, dependencies), what worked, and what failed.
3. **Visual Option Comparison & Trade-Offs** — at least one inline SVG visual tailored to the actual trade-off (comparison chart, architecture diagram, timeline, or matrix) plus side-by-side Pros & Cons.
4. **4 Proposed Best Ways + 5th Custom Input** — rank **4 concrete solutions** (`#1` Recommended through `#4`), each stating a sharp thesis, concrete **Pros** and **Cons**, **Effort**, **Cost** (state both), and **Reversibility** (`Two-way door`, `Partial`, or `One-way door`), followed by a **5th Custom Input Box** with **Copy Formatted Decision**.

## Standalone HTML deliverable (designed on demand)

Deliver one self-contained HTML file with zero external assets (stylesheets, scripts, fonts, images; normal links are fine):

- **Ephemeral output path** (keep out of tracked repo folders; no personal paths):
  - `$TMPDIR/sigma-memos/<slug>-memo.html` (macOS/Linux; fall back to `/tmp/sigma-memos/`) or `%TEMP%\sigma-memos\<slug>-memo.html` (Windows), **or**
  - The project's gitignored `.scratch/memos/<slug>-memo.html` when `.scratch/` is ignored.
- **Design from the content:** design layout, typography (`~16px / 1.65`, `<= 68ch` prose measure, tabular numbers), palette, and inline SVG visuals to fit the decision and the project's `DESIGN.md` when present — never reuse one fixed template. Support automatic light/dark (`prefers-color-scheme`), `@media print`, `1440 px` and `390 px` layouts, and `>= 44 px` touch targets on mobile.
- **Behavior runtime:** inline [scripts/page-runtime.js](../scripts/page-runtime.js) (zero CSS, zero layout) and call `SigmaPage.memo({ title })`. Wire your markup with `data-sw-option="<1..5>"`, `data-sw-title="<label>"`, `data-sw-rec` (on `#1`), radio `name="memo-choice"` `value="1".."5"`, `data-sw-notes` (custom/tweaks textarea), `data-sw-readout` (live selection readout), `data-sw-status` (save state / warning), `data-sw-copy` (`Copy Formatted Decision`), `data-sw-fallback` (manual-copy textarea), `data-sw-print` (Print / PDF button), and `data-sw-theme` + `data-sw-theme-label` (remembered light/dark toggle).
- The runtime handles card-click selection, live readout, keys `1`–`5` (`5` focuses notes) and `Ctrl/Cmd+Enter`, Print/PDF, remembered theme (`sigmamemo:theme`), verified drafts under `sigmamemo:<title>` (`{choice, notes}`, warning `"Draft not saved in this frame — copy before closing"` if storage fails), `#5` empty-note guard, and clipboard fallback. Without the script (for example a pasted chat dump), implement the same contract and storage keys. Escape untrusted HTML and `<` as `\u003c` in inline `<script>`.
- **Verify rendered:** when a browser tool is available, open the built memo at `1440 px` and `390 px` in light and dark mode, test selection, draft reload, and **Copy Formatted Decision**, and run `SigmaPage.check()` at both widths until it returns `[]` (it names clipped and overlapping chart labels).
- **Non-HTML fallback:** if local HTML cannot be delivered, output the standalone HTML as an artifact/canvas or emit the four sections in Markdown with `#1`–`#4` and `#5 Custom`.

## Chat handoff and reading replies

Send the clickable path/link plus 2–4 crisp lines naming the decision ask, your `#1` pick, and how to reply.

```text
MEMO DECISION: Storage backend for offline sync
Choice: #1 — Local SQLite with batched upload (Recommended)
Notes / Tweaks: Cap batch size at 5 MB and add a manual retry button.
```

Custom direction:

```text
MEMO DECISION: Storage backend for offline sync
Choice: #5 — Custom Decision
Notes / Tweaks: Keep IndexedDB for v1, revisit SQLite only if sync errors exceed 1%.
```

Act on the chosen option and every note/tweak verbatim; if an open detail blocks implementation, ask one tight follow-up using [questioning.md](questioning.md).

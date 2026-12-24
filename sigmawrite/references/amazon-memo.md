# Amazon Memo

Design a self-contained offline HTML decision memo for a tough project, architecture, product, or strategy choice. Read this when asked for `/sigmawrite amazon memo`, `amazonmemo`, `amazon style memo`, `amazon decision`, `bezos memo`, `6-pager`, `4-pager`, or a decision memo.

## Co-design philosophy

Combine three disciplines:

1. **Bezos — narrative clarity.** Write complete prose with clear topic sentences; full sentences expose weak logic that slide bullets hide. Make the memo self-sufficient so a sharp outsider can decide cold, and state baselines, failures, and trade-offs bluntly.
2. **Musk — five-step anti-bloat.** Question the premise, delete filler, and simplify. Scale length strictly to the weight of the choice — never pad to six pages:
   - **1 page (~400–600 words):** simple, focused decision.
   - **2–4 pages (~900–2,000 words):** complex choice with real trade-offs.
   - **5 pages (~2,100–2,600 words):** only for 10–20 tightly coupled items that cannot be decided separately.
   - **Hard split rule:** if a task holds **more than 10 independent decisions**, split it into two separate memos or tickets unless the user explicitly asks for all of them in one file.
3. **Jensen — top-5 signal density + executive framing.** Lead with the bottom line, the decision ask, and the top 3–5 deciding facts. Pair with [questioning.md](questioning.md) (BLUF, Minto SCQA, 1-3-1) so the ask lands in 30 seconds.

### Clarity hygiene

- **Zero swapped pronouns:** `"you"` means the reader/decision-maker; `"I"` means the author/agent.
- **Zero unexplained internal jargon:** drop internal filenames, ticket codes, and abbreviations unless they change the decision; explain any real term in plain words on first mention.
- **Verified facts only:** separate measured facts from estimates and open unknowns, and keep internal troubleshooting notes out of the memo.

## The four required sections

1. **Executive BLUF & Decision Ask** — the exact decision needed now, your `#1` pick, why it matters, cost of delay, and the top 3–5 deciding signals.
2. **Current State & Hard Facts** — honest narrative baseline: what exists today, hard constraints (budget, latency, time, dependencies), what worked, and what failed, with measured figures separated from estimates.
3. **Visual Option Comparison & Trade-Offs** — at least one inline SVG visual tailored to the actual trade-off (comparison chart, architecture diagram, timeline, or scored matrix) plus side-by-side Pros & Cons. Every visual must clarify a real trade-off.
4. **4 Proposed Best Ways to Solve the Problem + 5th Custom Input** — rank **4 concrete solutions** from `#1` (Recommended) through `#4`, each with a sharp thesis, concrete **Pros** and **Cons**, **Cost / Effort**, and **Reversibility** (`Two-way door`, `Partial`, or `One-way door`), followed by a **5th Custom Input Box** where the reader can write their own direction or add tweaks to a ranked pick and click **Copy Formatted Decision**.

## Standalone HTML deliverable (designed on demand)

Deliver **one self-contained HTML file** with zero external URLs, CDNs, or required servers:

- **Ephemeral output path** (keep memos out of tracked repo folders and avoid personal paths):
  - OS temp directory: `$TMPDIR/sigma-memos/<slug>-memo.html` (macOS/Linux; fall back to `/tmp/sigma-memos/`) or `%TEMP%\sigma-memos\<slug>-memo.html` (Windows), **or**
  - The project's gitignored `.scratch/memos/<slug>-memo.html` when `.scratch/` is ignored.
- **Design from the content:** design layout, typography (`~16px / 1.65`, `<= 68ch` reading measure, tabular numbers on metrics), spacing, and inline SVG visuals to suit this decision rather than reusing one fixed template. Follow the project's `DESIGN.md` or brand tokens when present.
- **Technical & interactive contract:**
  - Automatic light/dark theme (`prefers-color-scheme`) plus a manual toggle, print-ready `@media print` styling, responsive layout at `1440 px` and `390 px`, and `>= 44 px` touch targets on touch/small screens.
  - Default selection on `#1` (Recommended); choosing `#5 — Custom Decision` requires non-empty custom text before copying.
  - Save selection and notes to `localStorage` under a key unique to the memo's title, and provide a visible selectable fallback textarea if clipboard copy is blocked.
  - Escape untrusted HTML and escape `<` as `\u003c` inside inline `<script>` data.
- **Verify rendered:** when a browser tool is available, open the built memo at `1440 px` and `390 px` in light and dark mode, test option selection and **Copy Formatted Decision**, and fix any overflow, overlap, or clipped label before delivering.
- **Non-HTML fallback:** if the host cannot deliver local HTML files, output the standalone HTML as an artifact/canvas or emit the four sections cleanly in Markdown with `#1`–`#4` and a prompt for `#5 Custom`.

## Chat handoff and reading replies

Send the clickable path/link plus 2–4 crisp lines in chat naming the decision ask, your `#1` pick, and how to reply.

The copied reply format is:

```text
MEMO DECISION: Storage backend for offline sync
Choice: #1 — Local SQLite with batched upload (Recommended)
Notes / Tweaks: Cap batch size at 5 MB and add a manual retry button.
```

Or for a custom direction:

```text
MEMO DECISION: Storage backend for offline sync
Choice: #5 — Custom Decision
Notes / Tweaks: Keep IndexedDB for v1, revisit SQLite only if sync errors exceed 1%.
```

Act on the chosen option and every note/tweak verbatim. If a note leaves an open detail that changes implementation, ask one tight follow-up using [questioning.md](questioning.md).

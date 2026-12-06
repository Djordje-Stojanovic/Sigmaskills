# Amazon Memo

Build a self-contained HTML decision memo for a tough project, architecture, product, or strategy choice. Read this when asked for `/sigmawrite amazon memo`, `amazonmemo`, `amazon style memo`, `amazon decision`, `bezos memo`, `6-pager`, `4-pager`, or a decision memo.

## Co-design philosophy

Every memo combines three disciplines:

1. **Bezos — narrative clarity.** Write complete narrative prose with clear topic sentences in each paragraph. Full sentences expose weak logic that slide bullets hide. Make the memo self-sufficient so a sharp reader outside the thread can decide cold. Be brutally honest about baselines, failures, and trade-offs: seek truth, not salesmanship.
2. **Musk — five-step anti-bloat.** Question the premise, delete filler ruthlessly, and simplify. **Never pad to six pages.** Scale length strictly to the weight of the choice:
   - **1 page (~400–600 words):** simple, focused decision.
   - **2–4 pages (~900–2,000 words):** complex choice with meaningful trade-offs.
   - **5 pages (~2,100–2,600 words):** only for 10–20 tightly coupled items that cannot be decided separately.
   - **Hard split rule:** if a task holds **more than 10 independent decisions**, split it into two separate memos or tickets unless the user explicitly asks for all of them in one file.
3. **Jensen — top-5 signal density + executive framing.** Lead with the bottom line, the decision ask, and the top 3–5 facts that swing the verdict. Pair with [questioning.md](questioning.md) (BLUF, Minto SCQA, 1-3-1) so the ask lands in the first 30 seconds.

### Clarity hygiene

- **Zero swapped pronouns:** `"you"` always means the reader/decision-maker; `"I"` always means the author/agent.
- **Zero unexplained internal jargon:** drop internal filenames, ticket codes, and abbreviations unless they change the decision; when a real term or file matters, explain its role in plain words on first mention.
- **Facts from verified sources only:** separate measured facts from estimates and open unknowns.

## The four required sections

Adapt the Bezos six-pager into four tight sections (1–4 pages total; 5 pages only under the coupled-items rule above):

1. **Executive BLUF & Decision Ask**
   - State the exact decision required right now, your `#1` recommendation, why it matters, and the cost of delaying.
   - Surface the top 3–5 deciding signals at the top so the reader grasps the stakes immediately.
2. **Current State & Hard Facts**
   - Give an honest narrative baseline: what exists today, hard constraints (budget, latency, time, dependencies), what already worked, and what failed or broke.
   - Back claims with concrete figures; label any estimate or gap clearly.
3. **Visual Option Comparison & Trade-Offs**
   - Include at least one decision-supporting inline visual: a visual comparison matrix with scored trade-off bars, a horizontal SVG comparison chart, a milestone timeline, or a clean inline SVG architecture diagram. Every visual must clarify a real trade-off; skip decorative filler.
   - Present clear **Pros & Cons** for each path side by side so no option gets a soft pitch.
4. **4 Proposed Best Ways to Solve the Problem + 5th Custom Input**
   - Rank **4 concrete solutions** from `#1` (Recommended) through `#4`. Every option includes:
     - a sharp thesis explaining the approach;
     - concrete **Pros** and **Cons**;
     - **Cost / Effort** (time, money, complexity);
     - **Reversibility** (`Two-way door`, `Partial`, or `One-way door`).
   - Provide a **5th Custom Input Box** where the reader can type their own direction, blend options, or add conditions to a ranked pick, then click **Copy Formatted Decision** to copy a clean reply back to chat.

## Visual standalone HTML deliverable

Deliver **one self-contained HTML file** with zero external CDN requests, zero required servers, and full offline readability:

- **Universal ephemeral output path:** write the file to a trashable/ephemeral folder:
  - OS temp directory: `$TMPDIR/sigma-memos/<slug>-memo.html` (macOS/Linux; fall back to `/tmp/sigma-memos/`) or `%TEMP%\sigma-memos\<slug>-memo.html` (Windows), **or**
  - The project's gitignored `.scratch/memos/<slug>-memo.html` when working inside a repo that ignores `.scratch/`.
  - Keep memos out of permanent tracked repo folders and avoid hardcoded personal paths.
- **Editorial craft:** readable modern sans typography (`16px / 1.7` body, `<= 68ch` prose measure, tabular numbers on metrics), balanced spacing, subtle 1px hairlines, restrained emerald accent (`#047857` light / `#34d399` dark) with semantic status badges, automatic light/dark palette (`prefers-color-scheme`) plus a manual toggle, print-ready `@media print` styling, and `>= 44px` touch targets.
- **Template:** resolve [memo-template.html](../memo-template.html) relative to this installed skill's directory (keep the installed template untouched). Copy it to the ephemeral path and replace only the `MEMO` object at the top of the file.
  - Escape quotes, backslashes, line breaks, and `<` as `\u003c` inside JS string literals so content cannot break the script block.
  - Give each memo a unique `title` so browser draft storage (`localStorage`) stays isolated per decision.
  - Use `comparison.bars` for the auto-rendered inline SVG trade-off chart (keep `comparison.metrics` at 6 or fewer and `bars[].name` at 24 characters or fewer so labels stay crisp; longer names truncate with a tooltip), and optionally `comparison.diagramSvg` for a bespoke agent-authored inline SVG diagram (timeline, architecture, or flow).
  - Set `recommended: true` on the single recommended entry in `options` (always `#1`); the template derives chart highlights, matrix row shading, and the default selection from that one flag. Include both `effort` and `cost` on every option card.
  - If the host environment cannot deliver local HTML files (for example a web chat using `dump/sigmawrite.md`), output the same standalone HTML document as an HTML artifact/canvas or emit the four structured sections cleanly in Markdown with the ranked `#1`–`#4` options and a prompt for `#5 Custom`.

### Chat handoff and reading replies

When delivering the HTML file, send its clickable path/link plus 2–4 crisp lines in chat stating the decision ask, your `#1` pick, and how to reply.

When the reader clicks **Copy Formatted Decision** and pastes the block back, it looks like:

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

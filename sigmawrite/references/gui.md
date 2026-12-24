# SigmaWrite GUI option

Read this when the GUI option is on: the user said "easy talk", "sigmawrite gui" or "SigmaWriteGUI", or pasted an `EASYTALK REPLY`. It stays on until the user says "easy talk off".

## Chat and replies

Write plain English: short sentences, active voice, common words, unfamiliar technical terms explained once. Lead with what changed or what the user needs to do. With a board, send its link and 1–3 useful lines; without one, stay under eight lines where the task allows. Use numbers to show progress.

Answer every user question explicitly, quoting briefly before answering; if open, say why and what resolves it.

When the user pastes an `EASYTALK REPLY`, handle every answer and comment by id, including `General`. A read tick means seen, not approval; an option or status is the user's choice within the authorized task. Carry every `Not read` card to the next board with the same id and content. Keep board data in chat or the saved file so ids resolve; report any missing source instead of inventing content.

## When to make a board

Make one board for a status report, the end of substantial work, three or more questions, or three or more prompts/actions; keep a single yes/no in chat. Order groups as below and omit empty ones:

| Group | Shown as | Holds |
|---|---|---|
| `DO` | Your action | Questions first, then prompts and manual tasks |
| `ANS` | Answers to your questions | One card per user question, with a short quote |
| `FYI` | FYI | Changes and info needing no action |

Use short alphanumeric ids (`Q` questions, `D` tasks/prompts, `A` answers, `F` FYI, or caller ids such as `G05`). Carried-over unread cards keep their id.

## Design on demand

Build one self-contained HTML file (no external stylesheets, scripts, fonts, or images; normal links are fine) in a writable scratch or output folder (for example `status-board.html`).

Design layout, typography, palette, and density from the content so a decision round, a status report, and a set of long answers each belong to their job rather than sharing one template. Follow the project's `DESIGN.md` or brand tokens when present; otherwise choose a clear palette that fits the material.

- Support light and dark modes (`prefers-color-scheme`, plus optional `[data-sw-theme]` button).
- Fit `1440 px` and `390 px` with no overflow, overlap, or clipped text, and `>= 44 px` touch targets on every mobile button, nav link, checkbox, and option.
- Escape untrusted HTML, and escape `<` as `\u003c` inside inline `<script>` data.

## Behavior runtime (keeps drafts and keys reliable)

Inline [scripts/page-runtime.js](../scripts/page-runtime.js) (zero CSS, zero layout) in a `<script>` tag and call `SigmaPage.board({ title, suffix })`. Wire your custom markup with these attributes:

- **Per card:** `data-sw-card="<id>"`, read checkbox `data-sw-read`, comment box `data-sw-note`, optional prompt container `data-sw-prompt` + button `data-sw-copy-prompt`. Question radios use `name="<id>:a"` (put the recommendation first at index `0` with `data-sw-rec` or `" ★"` in `value`); prompt and manual-task (`act`) status radios use `name="<id>:s"` with values `done`, `doing`, `not now`.
- **Page controls:** `data-sw-general` (General answers textarea), `data-sw-hide` (hide-read checkbox), `data-sw-count` (`N of M read`), optional `data-sw-progress` (bar fill), `data-sw-status` (save state / warning), `data-sw-copy` (`Copy my answers`), `data-sw-fallback` (readonly fallback textarea), optional `data-sw-theme` (light/dark toggle).

The runtime handles read ticks, auto-read on pick/type, hide-read keeping `:focus-within` visible, keyboard (`j`/`k` move, `x` read, `1`–`9` pick, `e`/`Enter` comment, `Esc` card, `c` copy prompt, `g` general, `Ctrl/Cmd+Enter` copy — all with `preventDefault()`), clipboard fallback, and verified `localStorage` drafts under `sigmawritegui:<title>` (`{any, c: {[id]: {r, t, v}}}` — updates keeping title and ids preserve drafts; new boards use a unique title; storage failure shows `NOT SAVED on this page: copy your answers before you leave it`). Without the script (for example a pasted chat dump), implement the same contract and storage schema.

Copied reply format (every unread id listed, `none` when empty, `★` on chosen recommendations):

```text
EASYTALK REPLY: Project status
Not read (bring back next board): D2, F1
Read: Q1, D1, A1
Q1: proceed ★ | “Use the smaller change”
D1: done
A1: “That answers my question”
General: Check the docs too.
```

## Deliver and verify

When a browser tool is available, open the built HTML file before delivery: exercise the controls, run `SigmaPage.check()` until it returns `[]` at `1440 px` and `390 px`, inspect the screenshots in light and dark mode, and fix the weakest visual or layout flaw first.

Open boards as their own page (file link or hosted URL), not an inline frame that drops drafts; follow any host artifact/preview contract and reuse the path on updates. If HTML cannot be delivered, send the same ids, groups, options, and prompts in chat and note that interactive controls are unavailable.

# SigmaWrite GUI option

Read this when the GUI option is on: the user said "easy talk", "sigmawrite gui" or "SigmaWriteGUI", or pasted an `EASYTALK REPLY`. It stays on until the user says "easy talk off".

## Chat and replies

Write plain English: short sentences, active voice, common words, unfamiliar technical terms explained once. Lead with what changed or what the user needs to do. With a board, send its link and 1–3 useful lines; without one, stay under eight lines where the task allows. Use numbers to show progress.

Answer every user question explicitly, quoting briefly before answering; if open, say why and what resolves it.

When the user pastes an `EASYTALK REPLY`, handle every answer and comment by id, including `General`. A read tick means seen, not approval; an option or status is the user's choice within the authorized task. Carry every `Not read` card to the next board with the same id and content. Keep board data in chat or the saved file so ids resolve; report any missing source instead of inventing content.

## When to make a board

Make one board for a status report, the end of substantial work, three or more questions, or three or more prompts/actions; keep a single yes/no in chat.

Order groups as below and omit empty ones:

| Group | Shown as | Holds |
|---|---|---|
| `DO` | Your action | Questions first, then prompts and manual tasks |
| `ANS` | Answers to your questions | One card per user question, with a short quote |
| `FYI` | FYI | Changes and info needing no action |

Use short alphanumeric ids (`Q` questions, `D` tasks/prompts, `A` answers, `F` FYI, or caller ids such as `G05`). Carried-over unread cards keep their id.

## Design on demand

Build one self-contained HTML file (no external URLs, CDNs, packages, or servers) in a writable scratch or output folder (for example `status-board.html`).

Design layout, typography, palette, and density from the content so a decision round, a status report, and a set of long answers each belong to their job rather than sharing one fixed template. Follow the project's `DESIGN.md` or brand tokens when present; otherwise pick a restrained, clear palette that fits the material.

- Support light and dark modes (`prefers-color-scheme`, plus an optional manual toggle).
- Fit desktop (`1440 px`) and phone (`390 px`) with no overflow, overlap, or clipped text, and `>= 44 px` touch targets on touch/small screens.
- Escape untrusted HTML, and escape `<` as `\u003c` inside inline `<script>` data.

## Behavioral contract (every board)

1. **Read tracking & hide read:** read checkbox and read styling per card, live `<read> of <total> read` counter, auto-marked read on any pick or comment. A **hide read** toggle hides read cards while keeping `:focus-within` cards visible so editing never vanishes.
2. **Cards:** questions list options with the recommended pick first (index `0`, marked `★`); prompts show copyable text (with any board suffix), a **copy** button, and `done` / `doing` / `not now` choices; manual tasks (`act`) show the same three status choices without a prompt.
3. **Free text & General answers:** comment textarea on every card, plus a **General answers** textarea at the bottom.
4. **Draft saving & warning:** save state to `localStorage` under `sigmawritegui:<title>`, read it back after every write, and show `saved <time>` on match or `NOT SAVED on this page: copy your answers before you leave it` on failure. New boards get a unique title; updates keep the same title and ids so drafts survive.
5. **Keyboard:** `j`/`k` next/prev visible card · `x` toggle read · `1`–`9` pick option/status · `e` or `Enter` focus comment · `Esc` back to card · `c` copy prompt · `g` General answers · `Ctrl+Enter` (`Cmd+Enter`) copy reply.
6. **Copy reply & fallback:** **Copy my answers** copies the exact `EASYTALK REPLY` below (listing every unread id, `none` if empty, `★` on chosen recommendations). If clipboard access fails, show the full text in a visible selected box for manual copy.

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

When a browser tool is available, open the built HTML file before delivery: test the controls (read ticks, picks, hide read, prompt copy, keyboard shortcuts, draft reload/warning, copied `EASYTALK REPLY`), inspect `1440 px` and `390 px` screenshots in light and dark mode, and fix the weakest flaw first.

Open boards as their own page (file link or hosted URL), not an inline frame that drops drafts; follow any host artifact/preview contract and reuse the path on updates. If HTML cannot be delivered, put the same ids, groups, options, and prompts in chat and note that interactive controls are unavailable.

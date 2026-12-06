# Crisp Questions and Executive Framing

Use these rules whenever asking the user for a decision, framing a brief, or resolving ambiguity in chat. For heavy multi-option decisions that need narrative context and visuals, escalate to [amazon-memo.md](amazon-memo.md).

## Executive structure

### BLUF — Bottom Line Up Front

Put the answer, recommendation, or exact decision ask in sentence 1. Follow with only the reasoning that would change whether the reader agrees. Put supporting detail last so a busy reader can stop early and still act.

### Minto SCQA — Situation, Complication, Question, Answer

Use SCQA to frame why a choice exists without meandering background:

- **Situation:** the agreed, uncontroversial current fact (1–2 sentences).
- **Complication:** what changed, broke, or created tension.
- **Question:** the specific decision that tension forces right now.
- **Answer:** your recommended move.

For time-pressed readers, lead with **Answer**, then compress **Situation → Complication → Options** underneath.

### 1-3-1 Rule

Bring solutions, not bare problems:

- **1 problem:** one sharp sentence naming what is blocked or needs a call.
- **3 viable options:** distinct paths, each with its concrete trade-off, cost, and reversibility.
- **1 recommendation:** your pick up front, with the single decisive reason why.

### Decision Card (quick format, ~120 words)

When asking a busy decision-maker to sign off or pick a direction on a single topic, present one scannable card in this exact order:

1. **Question:** one plain, direct question ending in `?` (up front — never buried under history).
2. **My recommendation:** your single pick (`A`) and the decisive reason why in 1–2 sentences.
3. **Context:** 1–2 short sentences of plain status (what exists now, what changed, what matters).
4. **History** *(folded / optional)*: earlier quotes, dates, or prior steps tucked out of the way.
5. **Media** *(whenever showing beats telling)*: attach a screenshot, chart, or video clip directly on the card.
6. **Choices:** 3 tailored options — **A (Recommended)**, **B**, **C** — each stating its trade-off, cost, and reversibility, plus **D: Other** (free-text box for their own answer).

Keep quick cards under ~120 words. For complex choices with heavy trade-offs, multiple dimensions, or visual comparisons, escalate to [amazon-memo.md](amazon-memo.md) (`/sigmawrite amazon memo`, 1–4 page visual standalone HTML with 4 ranked solutions + 5th custom box).

## Questioning craft

Ask only questions whose answer materially changes what gets built or decided. Pick the questioning lens that matches the gap:

- **GROW** *(Goal, Reality, Options, Will / Way Forward)*: use when scoping fuzzy work. Clarify the end outcome (**Goal**), verify what exists and constrains it (**Reality**), lay out concrete paths (**Options**), and lock the next commitment (**Will**).
- **TED** *("Tell me…", "Explain…", "Describe…")*: use open prompts when you need unvarnished context rather than a yes/no confirmation that leads the witness.
  - Weak: *"Do you want caching on this endpoint?"*
  - Strong: *"Tell me what breaks when this endpoint takes 3 seconds under peak load."*
- **The Mom Test**: ask about concrete past behavior, real numbers, and actual stakes instead of hypothetical opinions or compliments.
  - Weak: *"Would you find a weekly digest useful?"*
  - Strong: *"How did you catch last week's failures, and how much time did that take?"*

## Clarity hygiene

- **Zero swapped pronouns:** `"you"` always means the reader; `"I"` always means the author/agent.
- **Zero unexplained internal filenames or jargon:** translate internal paths, config keys, and acronyms into plain roles on first mention, or omit them when they do not change the choice.
- **Batch and cap:** group related questions into one crisp round with defaults marked. If more than 10 independent decisions pile up, split them into two separate memos or tickets unless the user explicitly asks for all of them together.

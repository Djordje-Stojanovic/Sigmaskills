## 7. Write and humanize

### 7.1 Drafting rules

- Read STYLE.md, the reference page, the facts record (4.5) and PAGEMAP before each unit. Write to the unit's page or word budget.
- Beats per unit (non-fiction default): a person, a date, a surprise, a consequence; open on a scene; end on a hand-off line. Lead with the surprise or the person, not the date (T3 measures it when on).
- Facts as the policy says (4.5): in strict work every fact comes from the ledger or is labelled estimate or owner's claim, with one hero number per paragraph under the diet.
- Labels exactly as STYLE.md lists. Quotes within its limit. Jokes never in a number, axis or source line.
- Gloss a term at first use, never twice. Teasers and devices at their set rate (T4).
- Never cut a protected line (LOOP.md) to make room.
- Explicit length per section; a reply or file cut off by `max_tokens` is a failed write: redo at half size.

### 7.2 The humanize pass (the one hardcode)

**When:** every draft of every unit, after the writer's own fact pass and before any review; again after any round that rewrites prose; last before a unit ships. Prose only: code, commands, paths, URLs, data, markup, figure ids and quoted phrases stay byte for byte.

**Lane** (from STYLE.md; a mixed unit runs each part in its own lane in one pass):

| Form | Lane |
|---|---|
| book, fiction, long essay | book |
| article, newsletter, post, titles | post |
| speaker notes, script, toast | ear |
| guide, manual, technical paper, docs | docs |
| emails or messages inside the work | chat |
| lyrics or verse | song |

**Call:**
```text
Run sigmawrite's humanize lane (sigmahuman) on chapters/03_*.md, lane: book, pipeline mode.
Voice sample: <reference page or persona answers>. Voice sheet: STYLE.md Voice, Person, Register, Rhythm band, Humour.
Keep every fact, number, date, name, quote and source exactly, and keep these labels:
"our estimate", "our guess", "our take", "claimed", "the company said".
Add no fact. Change prose only. Return files changed, tells fixed, and the factcheck.py result.
```

**Fallback chain:** sigmawrite's humanize lane (sigmahuman; either name, same core) → github.com/blader/humanizer (MIT; install with `npx @djordje-stojanovic/sigmaskills https://github.com/blader/humanizer/blob/main/SKILL.md`, or load its `SKILL.md` as the prompt where the harness has no skills; 26 patterns, strongest first; pass the reference page as voice sample; override one upstream move: it may add specific details, but this skill adds no fact the source lacks, so say so in the call) → by hand: the five strongest tells (not-X-but-Y, one-line closers, deep-sounding sayings, staged run-ups, arguing with no one). A by-hand pass is logged `humanize: manual` (unverified). Prose returned before any pass is a draft marked `humanize: pending`; the caller can run the pass and send back the evidence before release.

**Verify every fact survived** (always; a unit ships only when 1–4 pass):
1. Save each unit's before text.
2. `python <sigmawrite>/scripts/factcheck.py before.md after.md` (it ships with sigmawrite and sigmahuman, not with this skill; without it, diff every number, date, quote and name by hand): numbers by value, dates, quotes, inline code, links, names, both sentence bands. Exit 0 clean; 1 fix the list (an addition is always an error; a loss is an error unless it cut a pure repeat, and quoted words always stay, even when repeated); 2 bad input.
3. Count each label and hedge ("our estimate", "claimed", "reported", "could not be confirmed") before and after; counts must match. A dropped "claimed" turns a vendor's number into our fact.
4. Check by eye what scripts miss: lost rankings ("second-largest"), lost simultaneity ("the same day"), a claim made softer or harder, a changed meaning. Merged triads and cut closers lose these most. Recover any lost claim.
5. Only if STYLE enables calibration: re-run `measure_voice.py` against the rhythm band; redo the worst paragraphs if it drifted.
6. Only if fill or floor gates are on: rebuild fixed-page work; page count, fill and the floor match the before build.
Without Python: compare before and after by hand in two columns.

---

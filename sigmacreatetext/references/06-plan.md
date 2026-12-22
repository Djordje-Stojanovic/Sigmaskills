## 6. Plan

### 6.1 Page map and budgets

- Write `PAGEMAP.md` before drafting: every page (or slide, screen, tab) gets its job: story, guide, set piece, opener, data, back matter. Book and long-deck maps go through the pick tree (2.11) for the user's ruling. Printed page counts and cross-references are read from it, never typed.
- Budget and tolerance come from BRIEF (G05). Defaults: exact pages for fixed-page work; words ±5% for short screen forms; slide count for decks; a one-pager is one page plus its item count. Default fit policy: room comes from cuts, never smaller type. Cut order: repeats, tables that restate prose, captions, then sentences.
- Each part with a time range has its dates in the map (for gate I4).
- Record in LOOP.md the full-build command, each output path and the open check per format (9.2).

### 6.2 Structure that makes people keep reading

Choose a structure that serves the reader's job (G04, G11): a decision memo opens on the verdict, a reported feature on a person in a place, a technical guide on the first task. These are defaults to offer, used as the owner's choices allow:
1. The title is the finding: a sentence with a number.
2. One fixed template per recurring unit (holding, chapter, case).
3. A master diagram that returns and grows labels (same geometry, new labels).
4. Short units with named stops at the G12 cadence; readers always see the next stop.
5. People with the object: a person in a place, holding the thing the story is about; then widen.
6. Candour boxes ("Wrong at the time", "What we haven't solved") raise trust in every number around them.
7. History pinned onto data: an annotated chart with 6–10 dated callouts.
8. Method where G35 put it, so the body stays clean.

**Openers** (when G25 picks them). Full-bleed part openers carrying one recurring illustration that changes per part; run-in chapter openers mid-page (kicker, condensed headline, italic dek, drop cap) with the rail beside them never empty; the previous chapter ends on its strongest chart and a one-line hook. **Recurring devices** (pick 4–6 per G25): By the numbers, On the record, Wrong at the time, a rung or unlock card, How we know, a cliffhanger kicker, Key figures, What we haven't solved; each at least once per part, never twice on a page.

Defaults for G14–G17: **Fiction plan.** Fragments → beats → shape (writing-fragments, writing-beats, writing-shape; fallback: an outline of beats per chapter). Each chapter has a want, an obstacle, a turn and a hook. A continuity sheet (names, ages, dates, places, objects) is the fiction ledger.
**Deck plan.** One finding per slide as a full-sentence title, evidence below, verdict bar; an ask slide; numbers live in an XLSX the deck reads. **Sheet plan.** Inputs → drivers → outputs → scenarios → chart tab; every input row has a source.

**Forecast plan.** Freeze one file of numbers, then one repeating unit per month, quarter or year: story, dials, visual, sum, dated calls (16.1).

### 6.3 The visual plan

DESIGN.md `visuals:` holds the G24–G26 choice as numbers. Only the keys the owner chose are checked; a key left out is off, and a novel with no figures skips the visual rules. The high ladder (G25 A★) for a book:

```yaml
visuals:
  objects_per_10_pages: 10
  pages_with_object_min: 0.85
  distinct_graphic_types_min: 26
  types_per_10_page_window_min: 8
  max_share_one_type: 0.18
  max_share_bar_line_table: 0.40
  new_type_every_pages_max: 20
  set_piece_every_pages: [18, 22]   # the plan's aim; gate L7 fails only outside 6-25
  full_bleed_gap_pages: [6, 15]
  toolchains_min: 5
  placement_wide_rail_full: [70, 22, 8]
  no_twins: true                    # no same type on facing pages; prose between wide figures
```

Short forms scale: objects: one-pager 2–3 (or G18's `{items}`), three-pager 4–6, 2,400-word post 5–7. Distinct types: one-pager 3, three-pager 5, post 6–8, 20-page report 12, 60-page report 18, book 26+. A report over 15 pages gets one set piece; a post gets one hero figure. Tag every planned visual in the page map with its type (8.2) and first appearance; hold some rare types back for the second half.

### 6.4 Technical gradient and teaching layer (optional, G13)

Default shape: rising (the last third at least as technical as the first). Mechanism goes in story pages too, not only in boxes; make the best late explainer page the house style; move from-zero lessons early. **Guide pages** (if chosen): one page each, labelled skippable, placed where the story raises the question, about one per 5–6 pages, fixed template: badge, a "before this" line, one worked example, one figure. Set the term list in `gates.json` `tech_terms` so gate T7 measures mechanism, not dollars and dates. For guides, manuals and courses, use sigmacourse (outcomes first: what the reader can do at the end) → fallback course-architect → an outcomes list by hand.

### 6.5 First sample

Build the sample named on the confirmation's First line (default: a 3-page spread, the one-pager, three slides or one sheet tab) before the rest; then 2.5's "What is off?".

---

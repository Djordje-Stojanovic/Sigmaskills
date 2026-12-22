## 3. Style and voice

No style is hardcoded. G19 picks one of four routes (interview, sample, presets, skills), recorded as DESIGN `route: interview | sample | preset:<A–F> | skills`. Every later step reads only DESIGN.md (look, Stitch-compatible token format) and STYLE.md (voice). Every `FILL` in the templates (14.3, 14.4) is replaced or its line deleted; a `FILL` left behind fails gate I1. Keep the user's own words beside each value. Headless: take the fitted route and preset and record them.

### 3.1 Interview route

Ask only the G20–G32 decisions the grill left open, within the cap, at the user's level. Fill 14.3 (or seed tokens from an installed `design-md` or `impeccable` skill), add the print tokens (`page:`, `floor`), and check contrast with any WCAG tool against the V2 values in gates.json.

### 3.2 Sample route

The sample teaches style only. Its words, images and figures never enter the work. A font the user does not have → the nearest free face, logged.
1. **Get text and a render.** PDF: spans via PyMuPDF and page images. Web page: text plus `getComputedStyle` on body, h1–h3, p, figcaption, code from a headless browser (line length = width ÷ half the font size). Plain text gives voice only: for the look, G21 and G23 join the next batch (they count), or use the presets. A scanned PDF with no text layer: read the look by eye.
2. **Measure:** `python <skill>/scripts/measure_voice.py sample.txt` (sentence band, grade, rates, openers) and `python <skill>/scripts/measure_look.py sample.pdf` (trim, body size, scale, margins, fonts, palette by area: largest area = ground, darkest frequent = ink, saturated under 5% of area = accent).
3. **Read it once as a person** for what numbers miss: paragraph openings, transitions, pet words, joke rate, endings.
4. **Write both files**, each measured value tagged `# measured from <sample>`.
5. **Calibrate:** write 300 words on the user's topic and measure them. Default pass (STYLE records it; the owner can loosen or drop it): mean sentence length within 15% of the sample, spread within 20%, dash, semicolon and question rates within half (|draft − sample| ≤ half the sample's rate; a rate the sample never uses stays under 1 per 1,000 words). Show both side by side; ask what is off.
Without a shell: count 40 sentences by hand for mean and spread; read the palette by eye.

### 3.3 Presets route and the contact sheet

Each preset fills the look and voice decisions G20–G27 and G29–G31; persona (G28) and humanize (G32) stay as the grill set them. All fonts are free.

| | A Lab Report | B Investor Letter | C Magazine Long-Read | D Narrative Non-fiction | E Playful Explainer | F Brutalist Data Zine |
|---|---|---|---|---|---|---|
| Voice | impersonal "we"; every claim with its number and table; no adjective a number could replace; limits in their own section | "I", candid, numbers inside sentences, mistakes named with their year, a lesson per section | close-third reporter; scene, then nut paragraph, then scene and explanation in turn | storyteller with one spine question; person, date, surprise, consequence, hand-off per chapter | "you"; the reader's own questions ("wait, why?"); an analogy before each real term; jokes never on a number | a number first, one line on what it means; no hedges, caveats in a footer list; deadpan |
| Look | LaTeX-article page: abstract, numbered sections, numbered figures and tables cited in text | dated letter, salutation and signature, wide one column, one key-figures table up top | big headline, standfirst, byline, drop cap, full-width image, two print columns, pull quote ~every 800 words | trade page 6×9 or 7×10, running heads, chapter openers on a new page | big annotated drawings beside short text, numbered steps, boxed worked examples, white space | visible grid, thick rules, numerals filling half a page, cut-up charts, photocopy feel |
| Type | STIX Two Text or Latin Modern 10 pt; Source Sans 3 in figures; a mono | EB Garamond, true small-cap heads; Source Sans 3 tabular in tables | Fraunces display, Source Serif 4 body, Libre Franklin captions | Literata body and italic deks, small caps on first lines, Barlow Condensed labels | Atkinson Hyperlegible Next, large; Caveat for hand notes | Archivo Black numerals and heads; IBM Plex Mono for the rest |
| Colour | black on white; one blue for links and "ours"; rivals grey | ink on warm white; oxblood or bottle green on heads and signature only | sampled from the lead image; one accent on drop cap, quotes, ornaments | ink on warm paper; one spot colour on chapter numbers and the one detail per page | white; three saturated hues, each one concept for the whole work (V5 = 3) | black on off-white; one signal colour (safety yellow or red) for the one figure per spread |
| Grammar | benchmark tables with the best in bold, numbered equations, caveats in footnotes, flat-box diagrams | short headed sections, at most one simple line chart, sign-off | ornament breaks, captions that add a fact, one edge-to-edge spread | epigraphs, glyph scene breaks, rail notes, charts only where a number carries the story, full-bleed part openers | labelled diagrams, before/after pairs, a margin character who asks, a three-point recap box | one stat per page, charts reduced to marks and direct labels, caps labels, huge folios, mono source footer |
| Mean words / grade | 18–22 / 13–15 | 15–19 / 9–11 | 14–18 / 9–11 | 13–17 / 8–10 | 10–13 / 6–8 | 7–10 / 7–9 |
| Humour, person | none, we | dry, I | dry, impersonal | dry, we | loud, you | deadpan, impersonal |

**Six samples, after the yes.**
1. **One content pack, fixed:** non-fiction takes 5–8 facts from the approved brief, the folder or the first research (each with its source), plus a title and one opinion the user holds; fiction takes one scene from the approved premise. All six use it, so only style varies.
2. **The actual medium:** a deck preset is three slides, an article a first screen, a book a spread, a one-pager the page; 250–350 words plus one visual made from the pack.
3. **Write in parallel** (one sub-agent per preset) or in sequence: `style/presets/<A–F>.html`, one HTML file each, inline CSS from the preset's tokens.
4. **Humanize** each in its lane and fact-check against the pack (7.2). A page that adds a fact is redone.
5. **Render** with headless Chrome or Edge (or Playwright `page.pdf()` / `page.screenshot()`): `chrome --headless=new --no-pdf-header-footer --print-to-pdf=style/presets/A.pdf style/presets/A.html` and `chrome --headless=new --hide-scrollbars --window-size=1240,1754 --screenshot=style/presets/A.png style/presets/A.html`.
6. **Sheet:** `python <skill>/scripts/contact_sheet.py presets style/presets` → `contact_sheet.png` (3×2, labelled; it warns when fewer than six exist).
7. **Look before you show:** open the sheet and each page full size. Fix clipping, spill onto a second page, and any two presets that look alike. Then show the sheet and the six samples.
8. **One pick** (not counted): A★ the preset you recommend · B the runner-up · C a named mix ("D's voice with F's numbers") · D a sample of the user's own (3.2) · or their own words; plus what is off in the favourite. Write the pick into both files, each override as a `Ruling:`. The chosen page becomes the **reference page** every later unit is compared with.
No shell or renderer: show the six samples as HTML or Markdown in chat, one after another, and ask the same.

### 3.4 Skills route

Find what is installed (the harness's skill list, or folders in `.agents/skills/`, `.claude/skills/`, `.dsh/skills/`, `.opencode/skills/`, `.cursor/skills/`, `.grok/skills/`, `.pi/skills/`, and their home equivalents including `~/.gemini/config/skills/` and `~/.config/opencode/skills/`). Read each before calling it. Give each skill one layer and one file; log every change in one design log; no two skills own one rule.

| Step | First choice | If missing | Last resort |
|---|---|---|---|
| Point of view: one idea from the subject's world, a two-word name, spent defaults to avoid | frontend-design | frontend | write it yourself; test with sigmataste's swap test |
| Tokens: DESIGN.md from one accent, contrast in every theme, `tokens.css`, sample page; add `page:` and `floor` by hand for print | impeccable or `design-md` pack | design:design-system | fill 14.3; check contrast with any WCAG tool |
| Charts: colour formula and validator, marks, stat tiles → DESIGN Charts | dataviz | lieflat-charts | grey data, one accent mark, direct labels, finding as title |
| Polish: type, spacing, system audit on the sample page | impeccable | design:design-critique | sigmataste's type, colour, rhythm lenses by hand |
| Web pages only (skip for print and slides) | design-taste-frontend | frontend-design | impeccable |
| Taste pass on the first rendered unit, if chosen (type, colour, rhythm, prose, one-bold-place, only-this-one lenses); apply top changes into DESIGN.md | sigmataste | design:design-critique | sigmataste's 14 lens questions on a contact sheet |
| Voice | this skill: G27–G32 | | |

Log every skipped or replaced skill in STYLE.md → Rulings with the reason.

---

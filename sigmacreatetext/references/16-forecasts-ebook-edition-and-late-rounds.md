## 16. Forecasts, the ebook edition and late rounds

Open this when a work predicts the future, needs a designed book as a reflowable ebook, or gets new content after a "final" version. Values are defaults the grill or the owner can change.

### 16.1 A forecast people argue about

A list of expert predictions with ranges reads timid. The owner of one book called it "trash": it repeated experts and had no estimates of its own. What replaced it:

**The spine first.** One file holds every forecast number: 8–10 dials (power, price, size, jobs and so on), each with a sourced start value, anchor values every 6–12 months, and an interpolation (geometric by default, linear for rates and scores). One list holds the big dated calls. Write the reasoning for each anchor beside it. Freeze the spine before any writer starts; after that a number changes there and nowhere else. `<skill>/scripts/forecast_spine.py` reads a `spine.json`, fills the months between anchors, prints any month and writes its dial band as HTML.

**The unit is a month** (or a quarter, or a year: the owner's choice). Each unit has:
1. a story of 1–3 dense paragraphs: a person in a place, one thing that changed, one consequence;
2. the dial band for that date, printed by the build from the spine, never typed;
3. one visual that belongs to this unit only;
4. one bold back-of-envelope sum, shown in full: inputs, multiplication, answer, unit. A stranger can redo it;
5. three dated calls a reader can mark right or wrong later.

**Bold and honest.** State one number, not a range, and show how it was built. Forecast numbers get their own colour, used for nothing else, and the words "our forecast" or "our estimate". Past facts keep their sources. Real people never do invented bad things; an accident happens at "one of the labs". Another author's scenario may inspire the form only: no names, plot or wording.

**Checks before release:**
- Every sum adds up. Recompute each one; two of the first drafts did not.
- The start value agrees with the sourced past value the book prints elsewhere, or the text says why it differs.
- A quantity computed in two chapters gives one answer.
- Units read well at 1 ("1 year", not "1 years").
- The calls count matches the promise (36 months × 3 = 108).

**A replaced chapter:** before deleting it, list its sourced figures and tick each one off: reused, moved to an appendix, or dropped with a reason. Do not report "nothing was lost" until every line is ticked.

### 16.2 One narrator

Pick who speaks and keep it. When the owner says the writer gives its own opinion, the book says "we" throughout, gives its best judgment plainly, and labels its own estimates. The owner is then a source like any other, named only in source lines. No backstage remarks in the text: nothing about drafts, checks, sources not found or pages that would not load. A single-source fact is marked "(one source)"; a fact with no source is not printed.

### 16.3 The ebook edition of a designed book

A print PDF on an e-reader is unreadable, and a generic converter loses the design. Build a second edition from the same chapters:

| In print | In the ebook |
|---|---|
| Cover, part openers, dark full-bleed pages | one picture per screen, rendered with the print CSS; the heading goes into the contents and the alt text |
| "page 112" | a link with the heading's name |
| Contents page with page numbers | dropped; the reader's own contents replaces it |
| Rails and side notes | boxed asides in the text flow |
| Dial bands and grids | two-column tables |
| SVG charts | PNG about 1,400 px wide, drawn by the same browser, so the fonts match |
| Photos | JPEG about 1,200 px wide |
| Fixed font sizes and widths | dropped; the reader chooses |

`<skill>/scripts/epub_edition.py` does this for a project whose build folder has the two modules named in its docstring; `<skill>/scripts/epub_edition.css` is the starting stylesheet. For plain manuscripts Pandoc is enough (9.1).

**Done when:** EPUBCheck shows 0 errors · 0 unresolved page links · every chart was looked at on a phone-sized screen · the file is under the delivery limit (check the store's current one). Look for a local EPUBCheck before saying it could not run.

### 16.4 New content after "final"

- News since the cut-off date gets its own dated chapter. Then update the cover date, colophon, contents, any bars or counts drawn from page totals, and every "today" in the text.
- Read a relative or odd date in the owner's message against the book's own timeline, act on the likeliest reading and say which one you took.
- Raise the page budget in the one plan file before the build, not after, or the report says OVER for a good build.
- Run every scan again on the last build. A clean scan of the version before proves nothing about this one.
- Isolated builds print empty page links to other chapters; that is normal. Only the full build proves links.

### 16.5 Writers in parallel on one forecast

One writer per year works when the spine is frozen. The shared brief carries the owner's words, the spine, the voice ruling and the markup; each writer owns one chapter file, one chart module with its own id prefix and one research file. The research file has two fixed headings: **Numbers for the lead** (sourced figures that found no place) and **Spine objections** (why a dial looks wrong). The lead reads and settles both lists before release. Handoff points between years (the state at each year end) come from the spine, so no writer waits for another.

### 16.6 Delivery

Keep the numbered full-quality PDF. For mail or chat, make a smaller copy with images resampled to about 130 dpi and check that it still reads. Send only on the owner's word, to the address they give. Say plainly what was not checked.

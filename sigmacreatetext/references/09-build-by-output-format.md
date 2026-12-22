## 9. Build, by output format

### 9.1 Engine per format

| Format | First choice | Fallback | Default check (G42 decides) |
|---|---|---|---|
| Designed print PDF (book, report, one-pager) | HTML+CSS → Chrome `page.pdf()` via Playwright; Paged.js for footnotes or running heads | Typst | checker on the PDF; `qpdf --check`; fonts embedded |
| Maths-heavy PDF, paper | Typst, or the venue's LaTeX template | Tectonic | venue rules beat taste; fonts embedded |
| EPUB (a designed print book: 16.3) | Markdown → Pandoc EPUB3 (`--epub-cover-image`, `--css`, `--split-level=1`; SVG with PNG fallback) | Calibre `ebook-convert` | EPUBCheck 0 errors; Ace; reflow at three sizes |
| DOCX | Pandoc `--reference-doc` from the client template | python-docx or docxtpl | named styles only; LibreOffice PDF preview |
| Google Docs | DOCX uploaded with conversion, or the Docs API (google-workspace skill) | the `docs` skill | headings and images after conversion |
| Excel | XlsxWriter (new) or openpyxl (edit) | the `xlsx` skill | LibreOffice headless recalculation; formulas live, no hardcoded results |
| Google Sheets | gspread or Sheets API | google-workspace skill | values plus native Sheets charts |
| Slides | python-pptx on the client template; Google Slides API; Touying for PDF decks | PptxGenJS, reveal.js | editable native charts; PDF via LibreOffice; contact sheet of 16 slides |
| Markdown | plain CommonMark, images as SVG/PNG beside it | none | Mermaid only if the target renders it |
| HTML (may animate) | one static page: CSS, SVG, three.js or GSAP, KaTeX pre-rendered, fonts self-hosted, no runtime fetches | Quarto HTML | checker text gates on the HTML; print-to-PDF for layout gates; four widths |

### 9.2 Build rules

- **One source, one build.** Markdown (or the form's source) renders every output. Checks run on the rendered output, never on the source alone.
- **The first runnable build.** Before drafting, pick an engine per output (9.1). Record in LOOP.md one full-build command, each output path and an open check per format (a PDF, EPUB or DOCX opens and shows its first heading; a deck has its slide count and first title; a sheet recalculates and shows an expected cell or chart). Cloud outputs (Google Docs, Sheets, Slides) need a connector, account and destination named in the grill: create, then read back. A missing renderer or connector: record the nearest format the owner accepts and deliver the editable source with its build steps. Isolated per-writer builds run only where the project defines one.
- **One style module** for charts and one stylesheet or template for pages. Shared layers freeze before final page fitting; overrides load last from the owner's own module.
- **Chart registry:** each figure by id, `<id>.svg` + `<id>.json` `{id, kind, page, title, dek, caption, source}`; the build wraps each with title, dek, caption and `Source:`. A figure wider than the column warns (its labels would print under the floor).
- **Cross-references** are build links (`{{p:<anchor>}}`); page counts come from PAGEMAP; grep for bare page numbers before each full build.
- **Strip build markers** after use (never leave invisible text in the output; gate I3). No repo path or tool name in captions or source lines.
- **Full bleed:** render night pages at zero margin and merge them over placeholder pages with PyMuPDF.
- **Output names:** `out/<Slug>_v<size>_r<n>.<ext>`, where size is pages, or `w<words>` for reflowable output (`out/Post_vw2400_r3.html`). Never overwrite a numbered copy; only `out/<Slug>.<ext>` changes.
- **Without a shell** (chat): deliver the source (Markdown, HTML, chart code) and the exact build commands for the user to run; say once that nothing was rendered or checked.

### 9.3 Hand-off to a local store-book engine

Where the workspace has a local book-packaging skill or engine (for example, a repo's own `tools/book.py` with store specifications for KDP, IngramSpark, or similar storefronts) and the work is a book for a store, the two split the job:
- **This skill owns the words and craft:** grill, STYLE.md, research, chapters, humanize, figures from code, and review rounds. Chapters land where the local book engine reads them (e.g. `manuscript/`, one chapter per file), inside the folder its scaffold made (reuse it; never scaffold twice). Map STYLE.md and the page map to the paths the engine expects (such as `manuscript/style.md` and `manuscript/outline.md`); BRIEF, AGENTS, LOOP and SOURCES sit in the folder root. The grill skips what the repo's orchestrator already recorded, and this skill's review rounds serve as the blind read.
- **The local book engine owns the store files:** EPUB, print PDF, trim, bleed, spine, cover at store size, and store-spec numbers from its own data file. An audiobook hand-off uses the repo's audio pipeline if one exists.
- **Look:** the work's DESIGN.md sits in its folder. Where the local engine takes its look from a brand or channel DESIGN.md instead, G19 asks which one wins. Cover art follows section 8.1 (typography or a figure from code); another cover route is the owner's ruling in the grill.
- **Titles are the owner's:** use the owner's title; if there is none, ask. Offer title ideas only when asked.
- **Done:** this skill's enabled gates pass, and the local book engine's store validator passes when the owner chose a store target (say so when G06 offers it).
Without a local book engine, 9.1 (and 16.3 for a designed reflowable EPUB) builds the book.

---

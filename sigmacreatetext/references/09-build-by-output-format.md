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

### 9.3 A book for a store (Amazon KDP)

For a printed book, settle trim, paper and bleed in the grill (G06), before any page is designed: they set the page size and the margins. `<skill>/scripts/store_book.py` holds the store's rules; its numbers sit in `store_book.json`, each with its help page and the date it was read. Read those pages again before an upload.

1. **Before the design:** `store_book.py spec <pages> --trim 7x10 --paper premium_color --bleed` prints the page size, the smallest margins, the page CSS, the spine and the allowed page counts. Any colour or picture that reaches the paper edge, a tinted page included, needs `--bleed`, and then every page has it. The inside margin grows at 151, 301, 501 and 701 pages: design for the final count.
2. **After the last build:** `store_book.py check <Book>.pdf --trim ... --paper ...`. Fix each FAIL in the source and build again. A WARN is the owner's call, but the store may still refuse it.
3. **The cover, last:** copy `store_book.example.json` to `book.json`, fill it in, then `store_book.py cover book.json --interior <Book>.pdf --out out/`. It writes the print cover (back, spine and front as one page), a proof picture with guide lines, and the ebook cover JPG. `front` takes the book's own cover, for example `Book.pdf#1`; empty, it is set in type from the title. `css` brings the book's fonts. A new page count means a new cover.
4. **Look at the proof picture.** The script measures sizes and live text; it cannot see text inside a picture or judge taste. Nothing that matters crosses the blue lines, and the yellow barcode box stays empty.

**The ebook** is a separate upload: the EPUB (Pandoc, or 16.3 for a designed book) with its cover inside, and the ebook cover JPG beside it.

**The owner's steps:** the store account, the title form, every upload and the publish click. Give the trim, paper and bleed to pick there: they must match the files. Ask the owner to read the store's own previewer to the end and to order a proof copy.

- **Titles are the owner's:** use the owner's title; if there is none, ask. Offer title ideas only when asked. The cover must carry the title and author exactly as the store form does.
- **A local book engine** (a repo's own packaging tool with its own store data) may do steps 1 to 3 instead when the owner prefers it. Then the chapters land where that engine reads them, inside the folder its scaffold made, and this skill keeps the words, the figures and the review rounds.

**Done when:** `check <Book>.pdf --cover <Book>-cover.pdf` ends with 0 FAIL · EPUBCheck shows 0 errors · the proof picture and the ebook cover were looked at.

---

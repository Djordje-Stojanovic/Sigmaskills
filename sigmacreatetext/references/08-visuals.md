## 8. Visuals

### 8.1 Rules

- **Scope: visuals come from code** (matplotlib, SVG, D3, three.js, Blender Python and the like), as stills or as animation inside HTML. Photos and screenshots fit when they are the owner's own or licensed, placed and treated by code, with credit and licence logged. Every made visual is scripted and re-runnable: seeded randomness, pinned versions, embedded fonts, stable SVG ids. Stills from video-capable tools fit (Manim `-s`, Blender stills, three.js frames).
- **Outside the scope:** video files; image and video models (Stable Diffusion, Flux, DALL-E, gpt-image, Midjourney, Gemini image, a harness's `generate_image` or `$imagegen`) and the skills built on them (13).
- **Image readers** (models that read pictures and draw nothing) are the owner's call, asked once (not counted after the yes). Default: MediaPipe pose keypoints in; rembg out.
- **Optics first:** a tool earns its place by how it looks at print size, not by speed.
- **Every figure** carries the furniture DESIGN Charts records. Default: finding title, a one-line dek (what, unit, scope), direct labels (no legend), a source line or "our computation", tabular figures, one accent object (the one thing it is about; grey for context). No label under DESIGN `floor`.
- **Others' charts are redrawn** from their published numbers, keynote slides too.
- **Look at every render** (default: at 100%, in greyscale, and on a phone for HTML twins; G42 can narrow it).

### 8.2 The visual grammar (45 types)

37 graphic types and 8 layout devices; the high ladder plans 26+ in a book. Each declares its type in metadata (`"kind": "dumbbell"`) so the build counts, never guesses. The quality bar says what a chart must show; its treatment is a default DESIGN may change. Floors, colours and contrast come from DESIGN and gates.json, never from this table.

| Type | Use when | Default tool | Quality bar |
|---|---|---|---|
| Column bar | 3–12 values, one point | matplotlib | zero baseline; values on bars; accent on the one bar |
| Ranked horizontal bar | 6–25 items, long names | matplotlib | sorted; labels left, values right; subject in accent |
| Stacked / 100% bar | 2–5 parts, total matters | matplotlib | fixed order; labels inside; ≤ 5 segments |
| Small-multiple bars | 2–6 panels | matplotlib `sharey` | shared axes stated; one panel carries the accent |
| Waterfall / bridge | A became B via 3–8 causes | matplotlib or SVG | full bars at both ends; signed step labels; reconciles to the cent |
| Dot plot, dumbbell, lollipop | before/after per row | matplotlib | sorted by gap; both ends labelled; thin grey connector |
| Line | 1–4 continuous series | matplotlib | direct labels at line ends; accent line drawn last |
| Log-scale long curve | range over 2 orders of magnitude | matplotlib | "log scale" in the dek; gridlines at powers of ten |
| Annotated event chart | a metric moved on named events | matplotlib; D3 on screen | 5–10 dated callouts; leaders never cross; dashed baseline |
| Slope | 2 dates, 5–15 items | matplotlib or SVG | labels both ends; risers in accent only if they are the point |
| Area / stacked area | total and mix both matter | matplotlib `stackplot` | ≤ 5 layers; the layer that matters on the baseline |
| Event strip / swimlane | many dated events by actor | matplotlib scatter on lanes | one lane per actor; labels never collide; a "today" rule |
| Rail timeline | 4–8 dated steps beside text | SVG or matplotlib | spacing to scale, said in the dek; final step in accent |
| Sparkline | a trend in a sentence or cell | tiny matplotlib or SVG | no axes; end value printed; same height across a table |
| Scatter / bubble | 10–500 points | matplotlib | label notable points only; area, not radius, scales |
| Pareto frontier | cost vs quality | matplotlib | frontier as step line; dominated points grey; dates on frontier |
| Histogram / distribution | spread, not just average | matplotlib | bin width stated; mean or median marked |
| Range / interval bar | low and high per value | matplotlib | bound sources in caption; point estimate marked |
| Heatmap / heat table | 20–400 cells, two categorical axes | `imshow` or CSS table | values in cells under 150; sequential scale; accent on one cell |
| Network | 10–80 nodes, real links | D3 force, Graphviz static | positions fixed; edge meaning in dek |
| Schematic / flow / computation graph | a 4–12-step mechanism or one worked example | hand SVG (`.mjs`); Mermaid drafts only | reads one direction; every box a real step; worked values add up |
| Master diagram | the work's central framework | hand SVG, versioned | same geometry each time; new labels only |
| Isometric drawing | hardware, rooms, machines | anatomy skill (SVG) | painter's order; four-tone shading; rough scale; callouts at the floor |
| 3D render | heights or volumes carry the number | three.js via Playwright at 300 dpi | true scale; caption says what perspective distorts |
| Tree | lineages, word trees, decisions | D3 tree or SVG | chosen path in accent; branch widths explained |
| Map | place drives the story | GeoPandas/Cartopy + Natural Earth; d3-geo on screen | one cartographic style; callouts for values; locator inset if obscure |
| Sankey / flow | where a total goes | plotly or d3-sankey → SVG | flows conserve; stage labels outside |
| Treemap / marimekko | parts of one total | squarify + matplotlib, d3-hierarchy | labels only where they fit at the floor; rest as "other" |
| Fermi / math tree | an estimate built from guesses | matplotlib or SVG | each factor has a range and source; product's range printed; "our estimate" |
| Tally sheet / specimen grid | the data itself, small counts | matplotlib cells, Typst/HTML table | every count real; shading by size; worked sum beside the key cell |
| Waffle / unit chart | under 200 meaningful units | matplotlib or SVG | one square per unit; subset in accent; count printed |
| Type specimen | text as an object: outputs, before/after | HTML or Typst, mono | real samples; fixed grid; row differences highlighted |
| Data table | exact lookup | Markdown/Typst/HTML, great_tables | tabular right-aligned numbers; light rules; tinted total row; >10 rows to the back |
| Dashboard / scorecard | forecasts or KPIs that recur | HTML or Typst table | same columns every time; final edition scored |
| Code window | real prompt, code or command | Shiki or Pygments, framed | real or runnable; comments as captions; one per part in technical works |
| Display equation | a formula is clearest | KaTeX (HTML), Typst math (print) | every symbol defined; worked example below |
| Photo | a person or thing matters | Pillow crop, duotone, resize | licence and credit in caption; people with the artefact; one treatment |
| *Full-bleed night page* | reset the eye; mark the beat | zero-margin HTML page merged in | no white hairline; contrast as V2 is set; no running head |
| *Set piece* | the page people photograph | any toolchain, not the last one's | finding headline with a number; one accent object; dense source caption |
| *Part opener* | open a part with one image and promise | the master illustration per part | same composition, new content; number, title, dek, one-line promise |
| *Hinge opener* | start a chapter mid-page | CSS kicker, title, dek, drop cap | rail beside it carries data; previous last line is a hook |
| *Pull quote / On the record* | a line that turns the story | CSS box | within STYLE's quote limit; attribution and date; never quoting the same page |
| *By the numbers / big number* | numbers at a glance | CSS grid of 3–4 cells | big number, short label, source in caption; not repeated in text |
| *Rail card (rung, unlock, note)* | a numbered thread through the work | CSS | numbered, fixed format; never two on one rail |
| *Candour box* | someone famous was wrong, or a gap | CSS | dated quote and source; correction in one line |

### 8.3 Visual rules, as DESIGN records them

Read DESIGN `visuals:` before laying out pages. Each rule runs only with the key the owner chose.

| Rule | Key | Gate |
|---|---|---|
| Rate; longest run with no figure | `objects_per_10_pages`; `pages_with_object_min` | L6; build scoreboard |
| Variety, share, freshness | `types_per_10_page_window_min`, `max_share_one_type`, `max_share_bar_line_table`, `new_type_every_pages_max` | build scoreboard |
| No twins; prose between wide figures | `no_twins` (types from `<id>.json`); gates.json `fig_gap_chars` | build scoreboard; L5; L9 checks only dark, full-figure and grey pairs |
| Set pieces; dark pages | `set_piece_every_pages`; `full_bleed_gap_pages` → gates.json `dark_gap` | L7; L8 counts dark pages, the scoreboard counts light bleeds |
| Floor; page fill | DESIGN `floor`; gates.json `fill_min` | L2, L3 |
| Furniture; accents | DESIGN Charts; gates.json `accent_hues_max` | T10, I5, V5 |

A **dark page** has over 50% of its pixels below 24% brightness. A **full bleed** runs art to the trim edge. They differ: a night page is usually both; a photo bleed may be light. Each `<id>.json` carries `kind` and `page`, so the build counts types from metadata; the checker counts figures, not kinds. The build prints the scoreboard for the enabled keys: types per 10 pages, longest run without a new type, share by type, bleed gaps.

### 8.4 Picking tools and skills

Inputs: the grill answers, the register policy, the build machine (Windows x64, Linux x64, Linux ARM64). Output: `TOOLS.md`, one line per tool: tool, pinned version, job, visual types, fallback.
1. **Fix output formats first**; they decide the layout engine (9.1).
2. **List visual jobs:** tag every planned visual with its type (8.2) and count; the top three types decide the main tools. A type used once may be hand SVG.
3. **Map type to tool** with the table below (a default, not a law).
4. **Fit, in order:** in scope (8.1); runs on the build machine (Blender has no official Linux ARM64 build; on Linux ARM64 use Playwright's bundled Chromium); deterministic.
5. **Fewest tools:** one chart library, one diagram tool, one 3D tool, one layout engine, one font pair. A second tool in a slot names the visual the first cannot make.
6. **Spike:** render one real visual into the real layout at print size; look at 100%, greyscale, phone; a taste pass if chosen; swap in the fallback now, not in round 5.
7. **Record and pin** in TOOLS.md; shared styling in one module that every chart script runs first.
8. **Name skills per phase** in AGENTS.md (13), so every harness calls the same ones.

| Visual type | First choice | Fallback |
|---|---|---|
| Bar, line, area, small multiples, slope, dot | matplotlib + shared style module | Vega-Lite via vl-convert |
| Statistical | seaborn, restyled | plotnine |
| Interactive (HTML only) | ECharts or Observable Plot + a matplotlib twin for print | Plotly |
| Exact table | Typst/HTML table or great_tables | Pandoc pipe table |
| Flow, process, architecture | D2 `--layout=elk` | Mermaid, restyled |
| Tree, family, org chart | Graphviz | D2 |
| Maths diagram | TikZ or Penrose | matplotlib patches |
| Formula | Typst math (print), KaTeX (HTML) | MathJax SVG |
| Mechanism, cutaway | anatomy skill (isometric SVG) | three.js orthographic |
| 3D object, data in 3D | three.js via Playwright | Blender `bpy` |
| Human motion | rigged mannequin (three.js or Blender) posed from reference keypoints, 8-frame strip | line-art-animation SVG figures |
| Static map / interactive map | Cartopy or GeoPandas + Natural Earth; prettymaps for cities / MapLibre + PMTiles | QGIS / Leaflet |
| Web UI screenshot / desktop app | Playwright / pywinauto + ShareX (Windows), Flameshot (Linux) | shot-scraper / manual capture with a state checklist |
| Photo | licensed source + Pillow/pyvips, credits logged | the author's own photos via darktable |
| Comic panel | posed 3D rig + toon or Grease Pencil render, SVG balloons | Paper.js or Rough.js drawing |
| Code window | Shiki (HTML), Pygments (LaTeX) | freeze |
| Ornament, cover | canvas-sketch or p5.js pattern, or a Blender still | pure typography |

### 8.5 Genre picks (one line each; the trap last)

1. **Boxing manual** (PDF + HTML): sigmadeeplook keyframes of reference footage (MediaPipe keypoints if the owner allows) → a mannequin posed in Blender → glTF in three.js, an 8-frame strip of one move; orthographic 3/4 camera, the previous frame ghosted at 15%, accent on fist and target; the HTML twin scrubs with GSAP. Trap: perspective drift; lock camera, scale and floor line.
2. **Photoshop guide**: the owner's app driven into exact states (pywinauto or its scripting), captures at fixed scaling at 2×, SVG callouts as overlays, labels exactly as the UI shows. Trap: mixed themes and scaling.
3. **Webtoon** (vertical HTML + PNG slices): rigged characters posed per panel, toon render, SVG balloons, Rough.js texture. Trap: off-model faces; pose the rig, never redraw.
4. **Novel** (EPUB + print PDF): text first; ornaments, a town map in SVG, letter inserts in CSS, a typographic cover; EPUBCheck + Ace. Trap: widows and runts at chapter ends.
5. **Investor letter** (PDF + DOCX): returns vs benchmark, drawdown, positions in great_tables. Trap: performance disclosures and fee basis; ask what compliance requires.
6. **Industry report**: SEC XBRL + IR data, small multiples, a site map, an isometric cross-section. Trap: fiscal years not ending in December.
7. **History book**: Cartopy + hand-made historical GeoJSON, old maps georeferenced in QGIS, Graphviz family trees, archival photos in one duotone. Trap: modern borders on old maps.
8. **Physics explainer** (HTML + PDF): Typst/KaTeX, SymPy-checked formulas, PyVista fields, Manim stills, D3 sliders. Trap: units; SI on every axis.
9. **Kids' book** (square PDF + fixed-layout EPUB): reusable SVG character rigs, Rough.js crayon texture, Atkinson Hyperlegible 16–24 pt, 0.125 in bleed. Trap: text in the gutter; 0.5 in safe area.
10. **Board deck** (PPTX or Google Slides + PDF): python-pptx on the company template, native charts fed from an XLSX. Trap: picture-only charts; boards edit decks.
11. **Newspaper one-pager** (A3/A4 + HTML): CSS grid and columns, Newsreader + Inter, a hero chart, small multiples, a locator map. Trap: ragged column bottoms.
12. **Research paper**: the venue's LaTeX or a Typst template; figures drawn at column width (check the venue) so fonts print at body size. Trap: `width=\linewidth` on a figure drawn at another width.

Name each genre's skills in AGENTS.md from section 13.

### 8.6 Tools atlas

The best ~80: tool (licence; W/L/A = Windows x64 / Linux x64 / Linux ARM64 where it matters) — job; tip. Check current flags with context7 or the official docs first.

**Charts.** matplotlib (PSF-style; Y/Y/Y) — print charts, the default; `svg.fonttype: none`, `svg.hashsalt` · seaborn (BSD-3) — statistics, restyled · plotnine (MIT) — small multiples · Vega-Lite + Altair (BSD-3) — one spec for print and HTML; vl-convert · Plotly (MIT) — interactive HTML; Kaleido for static · D3 (ISC) — bespoke layouts, scrollytelling · Observable Plot (ISC) — quick editorial charts · ECharts (Apache-2.0) — dashboards, Sankey; `ssr: true` · great_tables (MIT) — publication tables · adjustText (MIT) — de-collide labels, run last.
**Diagrams.** D2 (MPL-2.0) — flow, architecture; `--layout=elk` · Graphviz (EPL) — trees, org charts · Mermaid (MIT) — drafts; restyle for print · PlantUML (LGPL) — UML, Gantt · Kroki (MIT) — one API over ~20 diagram languages; self-host for unpublished text · Penrose (MIT) — maths diagrams; pin the seed · TikZ (LPPL) — exact geometry.
**3D and code art.** three.js (MIT; Y/Y/Y) — stills and HTML 3D; Playwright `deviceScaleFactor: 3`, orthographic camera for diagrams, `--enable-unsafe-swiftshader` on headless ARM64 · Blender `bpy` (GPL; Y/Y/N) — photoreal, toon, Grease Pencil, rigged poses · Mitsuba 3 (BSD-3) — exact optics · PyVista (MIT) — fields, meshes; `off_screen=True` · CadQuery (Apache) — parametric parts · p5.js (LGPL), canvas-sketch (MIT) — generative art; seed every random call · Manim (MIT) — maths stills with `-s` · MediaPipe (Apache) — pose keypoints · MakeHuman (AGPL code, CC0 exports) — base mesh with skeleton · GSAP (no-charge licence) — HTML timelines; honour `prefers-reduced-motion`. Assets: Poly Haven (CC0), Khronos glTF samples.
**Maps.** Cartopy (BSD-3) + Natural Earth (public domain) — print maps; state the disputed-border view · GeoPandas (BSD-3) — choropleths; equal-area projection first · OSMnx (MIT) — street networks · prettymaps (AGPL) — poster city maps · MapLibre GL JS + PMTiles (BSD-3) — own-style web maps · Leaflet (BSD-2) — simple web maps; OSM attribution (ODbL) · QGIS (GPL) — georeference old maps: 6+ control points, thin-plate spline.
**Maths and code.** Typst math (Apache) · KaTeX (MIT) — pre-render with `renderToString` · MathJax (Apache) — SVG for EPUB · Tectonic (MIT) — one-binary LaTeX · SymPy (BSD-3) — derive, then `sympy.latex()` · Shiki (MIT) — highlighting · freeze (MIT) — real terminal output · Pygments (BSD-2) — LaTeX pipelines.
**Comic and vector.** three.js toon (`MeshToonMaterial` + outline) · Inkscape (GPL) — cleanup, lettering; `--export-text-to-path` · Paper.js (MIT) — ink paths · Rough.js (MIT) — hand-drawn strokes; fixed `seed` per shape · vtracer (MIT) — trace the author's sketches.
**Screens and photos.** Playwright (Apache) — screenshots and HTML→PDF; one viewport and `deviceScaleFactor` per work · shot-scraper (Apache) — many pages from YAML · pywinauto (BSD-3; Windows) — drive an app into an exact state · ShareX (GPL; Windows), Flameshot (GPL; Linux) — capture at fixed scaling · ImageMagick (Apache) — batch crop and pad · Pillow (HPND) — crop, duotone, 300 dpi · pyvips (LGPL) — huge images · darktable (GPL) — RAW, one saved style · ExifTool — rights and credit into XMP · oxipng (MIT). **Image sources** (licence per file, logged in `credits.json`): Wikimedia Commons, Smithsonian Open Access (CC0 items), The Met (CC0), Rijksmuseum, Library of Congress, NASA, Europeana, Flickr Commons, Unsplash, Pexels, Internet Archive, Openverse (search; confirm at the origin).
**Typesetting.** Chrome via Playwright `page.pdf()` — designed books and reports; `prefer_css_page_size=True`, `print_background=True`, `outline=True` · Paged.js (MIT) — running heads, footnotes, `target-counter` · WeasyPrint (BSD-3) — HTML→PDF without a browser, PDF/A, PDF/UA · Typst (Apache) — fast scriptable long documents · Pandoc (GPL) — Markdown to EPUB, DOCX, PDF, HTML; `--reference-doc`, Lua filters · Quarto (MIT) — code inside docs · PyMuPDF (AGPL) — merge, bleed, measure, QA · qpdf (Apache) — `qpdf --check` every build · Ghostscript (AGPL) — PDF/X and CMYK with the printer's ICC profile · veraPDF — PDF/A, PDF/UA validation.
**EPUB, Office, Google, slides.** EPUBCheck (BSD-3) · DAISY Ace (MIT) — alt text, reading order · Calibre (GPL) — `ebook-convert` · python-docx (MIT), docxtpl (LGPL) — the client template, named styles only · openpyxl (MIT) — edit XLSX, formulas kept · XlsxWriter (BSD-2) — new XLSX, native charts · LibreOffice headless (MPL) — `soffice --headless --convert-to pdf`, recalculation · google-api-python-client (Apache) — Docs, Sheets, Slides, Drive · gspread (MIT) — one `update()` per range · python-pptx (MIT) — template layouts, native charts · PptxGenJS (MIT) · reveal.js (MIT) — HTML talks · Marp CLI (MIT) — Markdown decks · Touying (MIT) — Typst slides.
**Fonts.** Google Fonts repo (files for print and embedding) · Fontsource (self-hosted web fonts) · fontTools `pyftsubset` (subset EPUB fonts; keep the OFL file).

---

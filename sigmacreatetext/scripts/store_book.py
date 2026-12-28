#!/usr/bin/env python3
"""store_book.py: the print cover, the ebook cover and the store checks for a finished book PDF (section 9.3).

  python store_book.py spec 240 --trim 6x9 --paper cream [--bleed]     sizes and margins to design to, with the page CSS
  python store_book.py cover book.json --interior Book.pdf --out out/  the cover files, sized from the PDF's page count
  python store_book.py check Book.pdf --trim 6x9 --paper cream [--cover Book-cover.pdf]   PASS / WARN / FAIL lines
  python store_book.py --selftest

`cover` writes <interior name>-cover.pdf (back + spine + front, one page), -cover-guides.png (the same with trim, fold, text-safe
and barcode lines) and -ebook-cover.jpg. book.json: see store_book.example.json. Paths in it start at its own folder.
  front  the finished front cover: a picture, a PDF, or "Book.pdf#1" for one page of a PDF. Empty = title, subtitle and author are set
         in type. A PDF front becomes one flat 450 dpi picture. A front without bleed is enlarged a little until it fills the bleed; keep its text away from the edges.
  css    a stylesheet with the book's own @font-face and rules (#back, #spine, #front, h1, h2, .author, .rule).
Store numbers live in store_book.json beside this file, each with its help page and the date it was read.
Exit 0 = no FAIL. Needs: `spec` nothing; `check` pymupdf; `cover` pymupdf, pillow, playwright and Chrome (or Playwright's Chromium).
"""
import argparse, contextlib, html, io, json, pathlib, re, sys, tempfile

HERE = pathlib.Path(__file__).resolve().parent
PT = 72
FRONT_DPI = 450      # a front taken from a PDF becomes a picture at this resolution


def die(msg):
    sys.exit("FAIL " + msg)


def store(name):
    data = json.loads((HERE / "store_book.json").read_text(encoding="utf-8"))
    if name.startswith("_") or name not in data:
        die(f"store '{name}' is not in store_book.json ({', '.join(k for k in data if k[0] != '_')})")
    return data[name]


def parse_trim(s, st):
    m = re.fullmatch(r"\s*(\d+(?:\.\d+)?)\s*[xX]\s*(\d+(?:\.\d+)?)\s*", str(s))
    if not m:
        die(f"trim '{s}' is not width x height in inches, like 6x9")
    w, h = float(m[1]), float(m[2])
    (w0, w1), (h0, h1) = st["trim_in"]["w"], st["trim_in"]["h"]
    if not (w0 <= w <= w1 and h0 <= h <= h1):
        die(f"trim {w:g}x{h:g} in is outside the store's range: {w0:g}-{w1:g} wide, {h0:g}-{h1:g} high")
    return w, h


def page_range(st, trim, paper):
    """(lowest, highest, is this trim in the store's own table)."""
    if paper not in st["paper"]:
        die(f"paper '{paper}' is not one of {', '.join(st['paper'])}")
    key = f"{trim[0]:g}x{trim[1]:g}"
    rng = st["pages_by_trim"].get(key, {}).get(paper, st["paper"][paper]["pages"])
    if rng is None:
        die(f"the store does not print {key} on {paper}")
    return rng[0], rng[1], key in st["listed_trims"]


def inside_margin(st, pages):
    return next((m for top, m in st["inside_margin_in"] if pages <= top), st["inside_margin_in"][-1][1])


def cover_size(st, trim, paper, pages):
    """(width, height, spine) in inches. The store rounds an odd page count up."""
    spine = (pages + pages % 2) * st["paper"][paper]["spine_in_per_page"]
    b = st["bleed_in"]
    return 2 * b + 2 * trim[0] + spine, 2 * b + trim[1], spine


# ---------------------------------------------------------------- spec
def spec(a):
    st = store(a.store)
    trim = parse_trim(a.trim, st)
    lo, hi, listed = page_range(st, trim, a.paper)
    w, h, spine = cover_size(st, trim, a.paper, a.pages)
    b = st["bleed_in"] if a.bleed else 0
    inside = inside_margin(st, a.pages)
    outside = st["outside_margin_in"]["bleed" if a.bleed else "no_bleed"]
    size = "large" if trim[0] > st["large_trim_over_in"][0] or trim[1] > st["large_trim_over_in"][1] else "regular"
    print(f"{st['name']}, rules read {st['read']}")
    print(f"book      {a.pages} pages, {trim[0]:g} x {trim[1]:g} in ({size} trim), {a.paper}")
    print(f"pages     {lo}-{hi} allowed" + ("" if listed else " (custom trim: the title setup shows the real range)"))
    print(f"interior  page {trim[0] + b:g} x {trim[1] + 2 * b:g} in; smallest margins from the trim line: inside {inside:g}, others {outside:g} in")
    # With bleed the sheet is larger: the outside, top and bottom margins grow by the bleed, the inside does not.
    print(f"page CSS  @page{{size:{trim[0] + b:g}in {trim[1] + 2 * b:g}in;margin:{outside + b:g}in {outside + b:g}in {outside + b:g}in {inside:g}in}}"
          f" @page:left{{margin-left:{outside + b:g}in;margin-right:{inside:g}in}}")
    print(f"cover     {w:.4f} x {h:.4f} in, spine {spine:.4f} in")
    print("spine     " + ("text allowed" if a.pages >= st["spine_text_min_pages"] else f"no text under {st['spine_text_min_pages']} pages"))
    if not lo <= a.pages <= hi:
        print(f"FAIL {a.pages} pages is outside {lo}-{hi}")
        return 1
    return 0


# ---------------------------------------------------------------- cover
CSS = """
*{box-sizing:border-box;margin:0;padding:0}
body{position:relative;background:var(--bg);color:var(--fg);font-family:var(--font);-webkit-print-color-adjust:exact}
#back,#spine,#front{position:absolute;overflow:hidden}
#back p{font-size:11.5pt;line-height:1.5;margin-bottom:.8em}
#spine{display:flex;align-items:center;justify-content:center}
#spine div{writing-mode:vertical-rl;white-space:nowrap;line-height:1}
#spine b{margin-bottom:1.4em}
#front{text-align:center}
#front h1{font-size:44pt;line-height:1.08;margin-top:1.4in;overflow-wrap:break-word}
#front h2{font-size:17pt;line-height:1.3;font-weight:400;font-style:italic;margin-top:.8em}
#front .rule{width:35%;height:2pt;background:var(--accent);margin:.35in auto 0}
#front .author{position:absolute;left:0;right:0;bottom:.15in;font-size:16pt;letter-spacing:.06em}
"""

# Shrinks type until it fits its box; returns what still does not fit.
FIT = """(o) => {
  const bad = [], px = 96 / 72, q = s => document.querySelector(s);
  const size = e => parseFloat(getComputedStyle(e).fontSize);
  const h1 = q('#front h1'), f = q('#front');
  if (h1) {
    const low = () => { const r = q('.rule').getBoundingClientRect(), a = q('.author').getBoundingClientRect(); return h1.scrollWidth > f.clientWidth + 1 || r.bottom > a.top - 12; };
    while (low() && size(h1) > 18 * px) h1.style.fontSize = size(h1) * .95 + 'px';
    if (low()) bad.push('the title and subtitle do not fit the front: shorten them or bring your own front');
  }
  const back = q('#back'), end = back.lastElementChild;
  if (end) {
    const over = () => end.getBoundingClientRect().bottom > o.barcodeTop;
    while (over() && size(back.firstElementChild) > 9 * px) for (const p of back.children) p.style.fontSize = size(p) * .97 + 'px';
    if (over()) bad.push('the blurb runs into the barcode box: shorten it');
  }
  let spine = 0; const s = q('#spine div');
  if (s) {
    let pt = Math.min(16, o.spineRoom);
    const set = () => { s.style.fontSize = pt + 'pt'; const r = s.getBoundingClientRect(); return r.height <= o.spineLen && r.width <= o.spineRoom * px; };
    while (!set() && pt >= o.fontMin) pt -= .25;
    if (pt < o.fontMin) s.remove(); else spine = pt;
  }
  return {bad, spine};
}"""


def need_pymupdf():
    try:
        import pymupdf
    except ImportError:
        die("needs pymupdf: pip install pymupdf")
    return pymupdf


def load(pymupdf, path):
    """Open from memory, so the file stays free to be written again."""
    path = pathlib.Path(path)
    if not path.is_file():
        die(f"{path} does not exist")
    return pymupdf.open(stream=path.read_bytes(), filetype=path.suffix.lstrip(".").lower() or "pdf")


def open_browser(p):
    for kw in ({"channel": "chrome"}, {}):
        try:
            return p.chromium.launch(**kw)
        except Exception as e:
            err = e
    die(f"no browser: install Chrome or run `playwright install chromium` ({str(err).splitlines()[0]})")


def front_source(pymupdf, base, ref):
    """The finished front as a one-page PDF document. '#n' picks a page of a PDF."""
    name, _, page = ref.partition("#")
    f = base / name
    if not f.is_file():
        die(f"front '{name}' does not exist (paths start at the config file's folder)")
    src = load(pymupdf, f)
    if not src.is_pdf:
        px = pymupdf.Pixmap(str(f))
        doc = pymupdf.open()
        doc.new_page(width=px.width, height=px.height).insert_image((0, 0, px.width, px.height), filename=str(f))
        return doc, 0
    n = int(page or 1) - 1
    if not 0 <= n < len(src):
        die(f"front '{ref}': the PDF has {len(src)} pages")
    return src, n


def cover(a, browser=None):
    pymupdf = need_pymupdf()
    from PIL import Image
    from playwright.sync_api import sync_playwright
    cfg_path = pathlib.Path(a.config).resolve()
    c = json.loads(cfg_path.read_text(encoding="utf-8"))
    for k in ("title", "author", "trim", "paper"):
        if not c.get(k):
            die(f"{cfg_path.name}: '{k}' is missing")
    st = store(c.get("store", "kdp"))
    trim = parse_trim(c["trim"], st)
    page_range(st, trim, c["paper"])
    pages = len(load(pymupdf, a.interior))
    W, H, spine = cover_size(st, trim, c["paper"], pages)
    b, inset, bc, edge = st["bleed_in"], st["cover_text_inset_in"], st["barcode_in"], st["spine_text_edge_in"]
    fold1, fold2 = b + trim[0], b + trim[0] + spine
    front = c.get("front")
    src = front_source(pymupdf, cfg_path.parent, front) if front else None
    esc = lambda k: html.escape(c.get(k) or "")
    user_css = (cfg_path.parent / c["css"]).read_text(encoding="utf-8") if c.get("css") else ""
    pad = inset + 0.15
    barcode_top = H - b - bc["from_edges"] - bc["h"]

    def box(x, y, w, h):
        return f"left:{x}in;top:{y}in;width:{w}in;height:{h}in"
    front_html = "" if front else (f'<div id="front" style="{box(fold2 + pad, b + pad, trim[0] - 2 * pad, trim[1] - 2 * pad)}"><h1>{esc("title")}</h1>'
                                   f'<h2>{esc("subtitle")}</h2><div class="rule"></div><div class="author">{esc("author")}</div></div>')
    blurb = "".join(f"<p>{html.escape(p)}</p>" for p in re.split(r"\n\s*\n", c.get("blurb") or "") if p.strip())
    spine_html = f'<div><b>{esc("title")}</b>{esc("author")}</div>' if pages >= st["spine_text_min_pages"] else ""
    base_href = cfg_path.parent.as_uri() + "/"
    doc = (f'<!doctype html><html lang="{c.get("language", "en")}"><head><meta charset="utf-8"><base href="{base_href}"><style>'
           f':root{{--bg:{c.get("bg", "#1b2a41")};--fg:{c.get("fg", "#f5f1e8")};--accent:{c.get("accent", "#d9a441")};--font:{c.get("font") or "Georgia, serif"}}}'
           f'{CSS}body{{width:{W}in;height:{H}in}}{user_css}@page{{size:{W}in {H}in;margin:0}}</style></head><body>'
           f'<div id="back" style="{box(b + pad, b + pad + 0.3, trim[0] - 2 * pad, trim[1] - 2 * pad - 0.3)}">{blurb}</div>'
           f'<div id="spine" style="{box(fold1, 0, spine, H)}">{spine_html}</div>{front_html}</body></html>')
    with tempfile.TemporaryDirectory() as td, (contextlib.nullcontext() if browser else sync_playwright()) as p:
        page_file = pathlib.Path(td) / "cover.html"
        page_file.write_text(doc, encoding="utf-8")
        br = browser or open_browser(p)
        pg = br.new_page(viewport={"width": int(W * 96) + 1, "height": int(H * 96) + 1})
        pg.goto(page_file.as_uri(), wait_until="networkidle")
        pg.evaluate("document.fonts.ready.then(() => 1)")
        fit = pg.evaluate(FIT, {"barcodeTop": (barcode_top - 0.1) * 96, "spineLen": (trim[1] - 2 * inset) * 96,
                                "spineRoom": (spine - 2 * edge) * PT, "fontMin": st["font_min_pt"]})
        sheet = pg.pdf(prefer_css_page_size=True, print_background=True)
        (pg if browser else br).close()
    if fit["bad"]:
        die("; ".join(fit["bad"]))
    # Set on a page of the exact size: a browser rounds page sizes, the store measures them.
    out = pymupdf.open()
    page = out.new_page(width=W * PT, height=H * PT)
    base = pymupdf.open(stream=sheet, filetype="pdf")
    page.show_pdf_page(page.rect, base, 0, keep_proportion=False)
    panel = pymupdf.Rect(fold2 * PT, 0, W * PT, H * PT)
    if src:
        d, n = src
        r = d[n].rect
        k = min(r.width / panel.width, r.height / panel.height)     # fill the panel, crop the longer side evenly
        cw, ch = panel.width * k, panel.height * k
        clip = pymupdf.Rect(r.x0 + (r.width - cw) / 2, r.y0 + (r.height - ch) / 2, r.x0 + (r.width + cw) / 2, r.y0 + (r.height + ch) / 2)
        if front.lower().partition("#")[0].endswith(".pdf"):
            # One flat picture: a book page can hide a page number or see-through layers, and the store refuses both.
            z = FRONT_DPI / PT / k
            page.insert_image(panel, stream=d[n].get_pixmap(matrix=pymupdf.Matrix(z, z), clip=clip, alpha=False).tobytes("png"), keep_proportion=False)
        else:
            page.show_pdf_page(panel, d, n, clip=clip)
    outdir = pathlib.Path(a.out)
    outdir.mkdir(parents=True, exist_ok=True)
    stem = outdir / pathlib.Path(a.interior).stem
    pdf = pathlib.Path(f"{stem}-cover.pdf")
    out.set_metadata({})
    out.save(pdf, garbage=4, deflate=True)
    # Ebook cover: the front at its own shape, 2,560 px high; nothing cropped.
    if src:
        d, n = src
        view, clip = d[n], d[n].rect
    else:
        view, clip = page, pymupdf.Rect(fold2 * PT, b * PT, (W - b) * PT, (H - b) * PT)
    z = st["ebook_cover_px"]["h"] / clip.height
    im = Image.open(io.BytesIO(view.get_pixmap(matrix=pymupdf.Matrix(z, z), clip=clip, alpha=False).tobytes("png"))).convert("RGB")
    jpg = pathlib.Path(f"{stem}-ebook-cover.jpg")
    im.save(jpg, quality=92, dpi=(300, 300))
    # The proof picture: guide lines on a copy, never on the file to upload.
    def guide(x0, y0, x1, y1, colour, dash=None):
        page.draw_rect(pymupdf.Rect(x0 * PT, y0 * PT, x1 * PT, y1 * PT), color=colour, width=1, dashes=dash)
    red, blue, yellow = (1, .18, .33), (0, .76, 1), (1, .84, .04)
    guide(b, b, W - b, H - b, red)
    guide(fold1, 0, fold2, H, red)
    for x in (b, fold2):
        guide(x + inset, b + inset, x + trim[0] - inset, H - b - inset, blue, "[4 3]")
    right = fold1 - bc["from_edges"]
    guide(right - bc["w"], barcode_top, right, barcode_top + bc["h"], yellow, "[2 2]")
    proof = pathlib.Path(f"{stem}-cover-guides.png")
    page.get_pixmap(dpi=150, alpha=False).save(proof)
    print(f"cover {W:.4f} x {H:.4f} in, spine {spine:.4f} in, from {pages} pages on {c['paper']}")
    if pages < st["spine_text_min_pages"]:
        print(f"INFO no spine text: the store wants {st['spine_text_min_pages']}+ pages")
    elif not fit["spine"]:
        print(f"INFO no spine text: at {st['font_min_pt']} pt it does not fit a {spine:.3f} in spine")
    if not c.get("blurb"):
        print("WARN no blurb: the back cover is empty")
    for f in (pdf, proof, jpg):
        print(f"wrote {f}")
    rows = check_cover(pymupdf, st, pdf, trim, c["paper"], pages)
    return report(rows)


# ---------------------------------------------------------------- check
def some(pages):
    pages = sorted(set(pages))
    return ", ".join(map(str, pages[:8])) + (f" and {len(pages) - 8} more" if len(pages) > 8 else "")


def report(rows):
    for lvl, msg in rows:
        print(f"{lvl} {msg}")
    fails = sum(l == "FAIL" for l, _ in rows)
    print(f"{'FAIL' if fails else 'PASS'} store check: {fails} FAIL, {sum(l == 'WARN' for l, _ in rows)} WARN")
    return 1 if fails else 0


def file_rows(st, path, doc, what):
    """Checks that hold for the interior and the cover: lock, size, fonts, type size, pictures, transparency, notes."""
    rows, mb = [], pathlib.Path(path).stat().st_size / 1e6
    if mb > st["file_max_mb"]:
        rows.append(("FAIL", f"{what}: {mb:.0f} MB, the store takes {st['file_max_mb']} MB"))
    loose, small, soft, notes = {}, [], {}, []
    for i, p in enumerate(doc, 1):
        for _, ext, kind, name, *_ in p.get_fonts():
            if ext == "n/a" and kind != "Type3":
                loose.setdefault(name, i)
        for sp in spans(p):
            if sp["size"] < st["font_min_pt"] - 0.05:
                small.append(i)
        for im in p.get_image_info():
            r = im["bbox"]
            w, h = (r[2] - r[0]) / PT, (r[3] - r[1]) / PT
            if w > 0.2 and h > 0.2:
                dpi = min(im["width"] / w, im["height"] / h)
                if dpi < st["picture_min_dpi"] - 1:
                    soft[i] = min(dpi, soft.get(i, 1e9))
        if p.first_link or p.first_annot:
            notes.append(i)
    rows.append(("FAIL", f"{what}: fonts not embedded: {', '.join(sorted(loose))}") if loose else ("PASS", f"{what}: every font is embedded"))
    if small:
        rows.append(("WARN", f"{what}: type under {st['font_min_pt']} pt on page {some(small)}"))
    if soft:
        rows.append(("WARN", f"{what}: pictures under {st['picture_min_dpi']} dpi on page {some(soft)} (lowest {min(soft.values()):.0f})"))
    if notes or doc.get_toc():
        rows.append(("WARN", f"{what}: links, notes or bookmarks inside; the store wants none in a print file (`doc.set_toc([])`, drop links)"))
    clear = any(re.search(r"/(?:ca|CA)\s+0?\.\d|/SMask\s+\d+ 0 R|/SMask\s*<<", doc.xref_object(x, compressed=True) or "") for x in range(1, doc.xref_length()))
    if clear:
        rows.append(("WARN", f"{what}: see-through layers inside; the store asks for flattened files. Use solid colours, or flatten on export"))
    return rows


def spans(page):
    for blk in page.get_text("dict", flags=0)["blocks"]:
        for ln in blk.get("lines", []):
            for sp in ln["spans"]:
                if sp["text"].strip() and sp.get("alpha", 255):
                    yield {**sp, "dir": ln["dir"]}


def check_cover(pymupdf, st, path, trim, paper, pages):
    doc = load(pymupdf, path)
    W, H, spine = cover_size(st, trim, paper, pages)
    r = doc[0].rect
    w, h = r.width / PT, r.height / PT
    rows = []
    if len(doc) != 1:
        rows.append(("FAIL", f"cover: {len(doc)} pages, the store wants back, spine and front as one page"))
    ok = abs(w - W) < 0.01 and abs(h - H) < 0.01
    rows.append(("PASS" if ok else "FAIL", f"cover: {w:.3f} x {h:.3f} in, needed {W:.3f} x {H:.3f} for {pages} pages"))
    if ok:
        b, bc = st["bleed_in"], st["barcode_in"]
        fold1 = (b + trim[0]) * PT
        fold2 = fold1 + spine * PT
        words = [pymupdf.Rect(x[:4]) for x in doc[0].get_text("words")]
        on_spine = [x for x in words if x.x0 < fold2 and x.x1 > fold1]
        if on_spine and pages < st["spine_text_min_pages"]:
            rows.append(("FAIL", f"cover: spine text on {pages} pages, the store wants {st['spine_text_min_pages']}+"))
        right, bottom = fold1 - bc["from_edges"] * PT, (H - b - bc["from_edges"]) * PT
        zone = pymupdf.Rect(right - bc["w"] * PT, bottom - bc["h"] * PT, right, bottom)
        if any(x.intersects(zone) for x in words):
            rows.append(("FAIL", "cover: text in the barcode box, lower right of the back"))
        m = 0.125 * PT
        safe = pymupdf.Rect(b * PT + m, b * PT + m, (W - b) * PT - m, (H - b) * PT - m)
        if any(x not in safe for x in words):
            rows.append(("FAIL", "cover: text closer than 0.125 in to the trim line"))
    return rows + file_rows(st, path, doc, "cover")


def check(a):
    pymupdf = need_pymupdf()
    st = store(a.store)
    trim = parse_trim(a.trim, st)
    doc = load(pymupdf, a.pdf)
    if doc.needs_pass or doc.is_encrypted:
        return report([("FAIL", "interior: the file is locked")])
    n, rows, b = len(doc), [], st["bleed_in"]
    lo, hi, listed = page_range(st, trim, a.paper)
    note = "" if listed else " (custom trim: the title setup shows the real range)"
    rows.append(("PASS" if lo <= n <= hi else "FAIL", f"interior: {n} pages, {lo}-{hi} allowed{note}"))
    if n % 2:
        rows.append(("WARN", "interior: odd page count; the store adds a blank page at the end"))
    sizes = {(round(p.rect.width / PT, 2), round(p.rect.height / PT, 2)) for p in doc}
    near = lambda s, w, h: abs(s[0] - w) < 0.02 and abs(s[1] - h) < 0.02
    plain, bled = all(near(s, *trim) for s in sizes), all(near(s, trim[0] + b, trim[1] + 2 * b) for s in sizes)
    if not (plain or bled):
        rows.append(("FAIL", f"interior: page size {', '.join(f'{w:g} x {h:g}' for w, h in sorted(sizes)[:4])} in; needed {trim[0]:g} x {trim[1]:g}, "
                             f"or {trim[0] + b:g} x {trim[1] + 2 * b:g} on every page with bleed"))
    else:
        rows.append(("PASS", f"interior: every page is {trim[0]:g} x {trim[1]:g} in" + (" plus bleed" if bled else ", no bleed")))
        inside, outside = inside_margin(st, n), st["outside_margin_in"]["bleed" if bled else "no_bleed"]
        off = b if bled else 0
        tight, edge, tol = {}, [], 1.0
        for i, p in enumerate(doc, 1):
            W, H = p.rect.width, p.rect.height
            odd = i % 2 == 1                                          # odd pages sit on the right: the spine is on their left
            left, right = (inside, outside + off) if odd else (outside + off, inside)
            for sp in spans(p):
                x0, _, x1, _ = sp["bbox"]
                base = sp["origin"][1]                                # letters, not the empty line box, decide top and bottom
                top, bot = base - 0.72 * sp["size"], base + 0.2 * sp["size"]
                if abs(sp["dir"][1]) > 0.5:                           # turned text: its box is the best we have
                    top, bot = sp["bbox"][1], sp["bbox"][3]
                gaps = {"left": x0 - left * PT, "right": W - right * PT - x1,
                        "top": top - (outside + off) * PT, "bottom": H - (outside + off) * PT - bot}
                for side, g in gaps.items():
                    if g < -tol:
                        name = side if side in ("top", "bottom") else ("inside" if (side == "left") == odd else "outside")
                        tight.setdefault(name, []).append(i)
            if plain:
                marks = [d["rect"] for d in p.get_drawings() if (d.get("fill") or d.get("color")) not in (None, (1.0, 1.0, 1.0))]
                marks += [pymupdf.Rect(im["bbox"]) for im in p.get_image_info()]
                if any(r.x0 <= 1 or r.y0 <= 1 or r.x1 >= W - 1 or r.y1 >= H - 1 for r in marks if r.width > 1 or r.height > 1):
                    edge.append(i)
        for side in ("inside", "outside", "top", "bottom"):
            if side in tight:
                need = inside if side == "inside" else outside
                rows.append(("FAIL", f"interior: text inside the {side} margin ({need:g} in for {n} pages) on page {some(tight[side])}"))
        if not tight:
            rows.append(("PASS", f"interior: text keeps the margins (inside {inside:g} in, others {outside:g} in)"))
        if edge:
            rows.append(("FAIL", f"interior: colour or pictures reach the paper edge on page {some(edge)}, but the file has no bleed. "
                                 f"Build every page at {trim[0] + b:g} x {trim[1] + 2 * b:g} in"))
    rows += file_rows(st, a.pdf, doc, "interior")
    if a.cover:
        rows += check_cover(pymupdf, st, a.cover, trim, a.paper, n)
    return report(rows)


# ---------------------------------------------------------------- selftest
def selftest():
    with contextlib.ExitStack() as late:
        return run_selftest(late)


def run_selftest(late):
    from argparse import Namespace as N
    pymupdf = need_pymupdf()
    st, bad = store("kdp"), []

    def expect(name, ok):
        print(("ok   " if ok else "BAD  ") + name)
        if not ok:
            bad.append(name)

    def run(fn, *ns):
        buf = io.StringIO()
        with contextlib.redirect_stdout(buf):
            try:
                code = fn(*ns)
            except SystemExit as e:
                code = 1
                print(e)
        return code, buf.getvalue()
    w, h, s = cover_size(st, (6, 9), "white", 100)
    expect("cover formula, 100 pages white 6x9", (round(w, 4), round(h, 4), round(s, 4)) == (12.4752, 9.25, 0.2252))
    expect("inside margin steps at 150 and 151", (inside_margin(st, 150), inside_margin(st, 151)) == (0.375, 0.5))
    expect("8.5x11 stops at 590 pages", page_range(st, (8.5, 11), "white")[1] == 590)
    with tempfile.TemporaryDirectory() as td:
        td = pathlib.Path(td)
        font = pymupdf.Font("tiro").buffer

        def book(name, pages, x=60, bleed=False, fill=False):
            d, extra = pymupdf.open(), 9 if bleed else 0
            for i in range(pages):
                p = d.new_page(width=432 + extra, height=648 + 2 * extra)
                if fill:
                    p.draw_rect(p.rect, fill=(0.1, 0.1, 0.2), color=None)
                p.insert_font(fontname="F0", fontbuffer=font)
                p.insert_text((x, 100), "A line of text", fontname="F0", fontsize=11)
            d.save(td / name)
            return str(td / name)
        chk = lambda f, **k: run(check, N(pdf=f, trim="6x9", paper="white", store="kdp", cover=k.get("cover")))
        good = book("good.pdf", 120)
        expect("a sound interior passes", chk(good)[0] == 0)
        expect("text in the inside margin fails", "inside margin" in chk(book("tight.pdf", 120, x=10))[1])
        expect("colour to the edge without bleed fails", "no bleed" in chk(book("edge.pdf", 120, fill=True))[1])
        expect("the same with bleed passes", chk(book("bleed.pdf", 120, bleed=True, fill=True))[0] == 0)
        expect("20 pages fail", chk(book("short.pdf", 20))[0] == 1)
        try:
            import PIL  # noqa: F401
            from playwright.sync_api import sync_playwright
        except ImportError:
            print("skip cover: needs pillow and playwright")
        else:
            cfg = json.loads((HERE / "store_book.example.json").read_text(encoding="utf-8"))

            def make(interior, **over):
                (td / "book.json").write_text(json.dumps({**cfg, **over}), encoding="utf-8")
                return run(cover, N(config=str(td / "book.json"), interior=interior, out=str(td / "o")), browser)
            # One browser for every cover, closed after the result is printed: on a busy Windows PC, Chrome can take 30 s to close.
            p = late.enter_context(sync_playwright())
            try:
                browser = open_browser(p)
            except SystemExit:
                print("skip cover: no browser")
                browser = None
            if browser:
                expect("the cover builds and passes", make(good)[0] == 0)
                expect("interior and cover pass together", chk(good, cover=str(td / "o" / "good-cover.pdf"))[0] == 0)
                expect("a cover for another page count fails", chk(book("long.pdf", 300), cover=str(td / "o" / "good-cover.pdf"))[0] == 1)
                expect("a finished front from a PDF page works", make(good, front="good.pdf#1")[0] == 0)
                expect("a blurb that hits the barcode fails", "barcode" in make(good, blurb="Too many words. " * 400)[1])
                expect("90 thin pages get no spine text", "no spine text" in make(book("thin.pdf", 90))[1])
    print("selftest " + (f"FAIL: {len(bad)}" if bad else "PASS"), flush=True)
    return 1 if bad else 0


def main():
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--selftest", action="store_true")
    sub = ap.add_subparsers(dest="cmd")
    s, c, k = sub.add_parser("spec"), sub.add_parser("cover"), sub.add_parser("check")
    s.add_argument("pages", type=int)
    s.add_argument("--bleed", action="store_true")
    c.add_argument("config")
    c.add_argument("--interior", required=True)
    c.add_argument("--out", default="out")
    k.add_argument("pdf")
    k.add_argument("--cover")
    for p in (s, k):
        p.add_argument("--trim", default="6x9")
        p.add_argument("--paper", default="white")
        p.add_argument("--store", default="kdp")
    a = ap.parse_args()
    if a.selftest:
        return selftest()
    if not a.cmd:
        ap.print_help()
        return 2
    return {"spec": spec, "cover": cover, "check": check}[a.cmd](a)


if __name__ == "__main__":
    sys.exit(main())

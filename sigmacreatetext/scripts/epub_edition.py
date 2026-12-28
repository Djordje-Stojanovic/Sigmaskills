"""A designed print book -> a reflowable EPUB 3 for Kindle and other readers (section 16.3).

    python epub_edition.py --project <build folder> --meta epub.json --out out/Book.epub [--css epub.css]

Needs: beautifulsoup4, lxml, pillow, pymupdf, playwright, and Chrome.

The build folder holds two modules, the same ones the print build uses:
- plan.py: FILES, a list whose items start with a chapter file name, in reading order;
- build.py: ROOT, CH (chapters folder), CHARTS (figures folder), md(text, fname) -> HTML with figures and dial bands
  expanded, book_css() -> the print CSS, pkey(heading) -> key for page references, MARK_RE (build markers to strip).
Chapters mark full-bleed pages with <!--BLEED-->...<!--/BLEED--> and page references with {{p:Heading}}. The first
full-bleed block is the cover.

epub.json: {"title", "subtitle", "author", "language": "en", "date": "YYYY-MM-DD",
"front_file": the chapter file with the front matter, "toc_h3_prefixes": [file prefixes whose h3 enter the contents]}
"""
import io, re, sys, json, uuid, zipfile, pathlib, datetime, hashlib, html as _html
from urllib.request import url2pathname
from bs4 import BeautifulSoup, NavigableString
from PIL import Image
import pymupdf
from playwright.sync_api import sync_playwright



def arg(name, default=None):
    if name in sys.argv:
        return sys.argv[sys.argv.index(name) + 1]
    if default is None:
        sys.exit(f"FAIL {name} is missing\n\n{__doc__}")
    return default


if "-h" in sys.argv or "--help" in sys.argv:
    sys.exit(__doc__)
sys.path.insert(0, str(pathlib.Path(arg("--project")).resolve()))
import plan, build

ROOT, CH, CHARTS = build.ROOT, build.CH, build.CHARTS
META = json.loads(pathlib.Path(arg("--meta")).read_text(encoding="utf-8"))
OUT = pathlib.Path(arg("--out")).resolve()
CSS = pathlib.Path(arg("--css", str(pathlib.Path(__file__).with_name("epub_edition.css"))))
WORK = OUT.parent / "epub_work"
BLEED_RE = re.compile(r"<!--BLEED-->(.*?)<!--/BLEED-->", re.S)
CHART_URI = CHARTS.as_uri() + "/"
MAXW = 1400       # chart pixel width (Kindle Scribe/Colorsoft screens are about 1240-1860 px wide)
PHOTO_W = 1200
TITLE = META["title"]
SUBTITLE = META.get("subtitle", "")
AUTHOR = META["author"]
LANG = META.get("language", "en")
FRONT = META.get("front_file", "")
H3_FILES = tuple(META.get("toc_h3_prefixes", []))


def slug(s):
    s = re.sub(r"<[^>]+>", "", s)
    s = re.sub(r"[^A-Za-z0-9]+", "-", _html.unescape(s)).strip("-").lower()
    s = s[:48] or "s"
    return s if s[0].isalpha() else "h-" + s  # an XML id may not start with a digit


# ---------------------------------------------------------------- images
class Images:
    def __init__(self):
        self.items = {}   # epub path -> (bytes, media type)
        self.svgs = []    # pending svg rasterisations: (src path, epub path)

    def add_chart(self, src_uri):
        if src_uri.startswith("file:///"):
            p = pathlib.Path(url2pathname(src_uri[len("file://"):]))   # keeps the root slash on POSIX, drops it before a Windows drive
        else:
            p = pathlib.Path(src_uri.replace("%20", " "))
        if p.suffix == ".svg":
            name = f"images/{p.stem}.png"
            if name not in self.items:
                self.items[name] = None
                self.svgs.append((p, name))
            return name
        im = Image.open(p)
        if p.stem.startswith("photo_"):
            name = f"images/{p.stem}.jpg"
            if name not in self.items:
                im = im.convert("RGB")
                if im.width > PHOTO_W:
                    im = im.resize((PHOTO_W, round(im.height * PHOTO_W / im.width)), Image.LANCZOS)
                b = io.BytesIO(); im.save(b, "JPEG", quality=82, optimize=True, progressive=True)
                self.items[name] = (b.getvalue(), "image/jpeg")
            return name
        name = f"images/{p.stem}.png"
        if name not in self.items:
            self.items[name] = (self.png_bytes(im), "image/png")
        return name

    @staticmethod
    def png_bytes(im, maxw=MAXW):
        im = im.convert("RGB")
        if im.width > maxw:
            im = im.resize((maxw, round(im.height * maxw / im.width)), Image.LANCZOS)
        q = im.quantize(colors=128, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
        b = io.BytesIO(); q.save(b, "PNG", optimize=True)
        return b.getvalue()

    def rasterise(self, browser):
        for p, name in self.svgs:
            pg = browser.new_page(device_scale_factor=1)
            pg.goto(p.resolve().as_uri())
            w, h = pg.evaluate("() => { const r = document.documentElement.getBoundingClientRect(); return [r.width, r.height]; }")
            pg.close()
            scale = MAXW / w
            pg = browser.new_page(device_scale_factor=scale, viewport={"width": int(w) + 1, "height": int(h) + 1})
            pg.goto(p.resolve().as_uri())
            png = pg.screenshot(clip={"x": 0, "y": 0, "width": w, "height": h})
            pg.close()
            self.items[name] = (self.png_bytes(Image.open(io.BytesIO(png))), "image/png")


def render_bleeds(blocks, browser, css):
    """Each full-bleed block -> one JPEG page picture, rendered exactly as in print."""
    out = []
    pg = browser.new_page()
    for i, blk in enumerate(blocks):
        hp = WORK / f"_bleed{i}.html"
        hp.write_text(f"<!DOCTYPE html><html><head><meta charset='utf-8'><style>{css} @page{{margin:0}}</style></head>"
                      f"<body>{re.sub(build.MARK_RE, '', blk)}</body></html>", encoding="utf-8")
        pg.goto(hp.as_uri(), wait_until="networkidle")
        pdf = pg.pdf(prefer_css_page_size=True, print_background=True)
        d = pymupdf.open(stream=pdf, filetype="pdf")
        pix = d[0].get_pixmap(dpi=190)  # 7 x 10 in -> 1330 x 1900 px
        im = Image.open(io.BytesIO(pix.tobytes("png"))).convert("RGB")
        b = io.BytesIO(); im.save(b, "JPEG", quality=84, optimize=True, progressive=True)
        out.append(b.getvalue())
        d.close()
    pg.close()
    return out


# ---------------------------------------------------------------- text
def refs_to_tokens(t):
    t = re.sub(r'<span class="pp">\{\{p:[^}]+\}\}</span>', "", t)
    t = re.sub(r"(?:on |in )?page(?:&nbsp;|\s)+\{\{p:([^}]+)\}\}", r"in @@REF{\1}@@", t)
    t = re.sub(r"pp?\.(?:&nbsp;|\s)*\{\{p:([^}]+)\}\}", r"see @@REF{\1}@@", t)
    t = re.sub(r"\{\{p:([^}]+)\}\}", r"@@REF{\1}@@", t)
    return t


def dials_table(div, soup):
    t = soup.new_tag("table", attrs={"class": "dials"})
    cap = div.find(class_="dh")
    if cap:
        c = soup.new_tag("caption"); c.string = cap.get_text(" ", strip=True); t.append(c)
    tb = soup.new_tag("tbody"); t.append(tb)
    for d in div.find_all(class_="dial"):
        tr = soup.new_tag("tr")
        th = soup.new_tag("th"); th.string = d.find(class_="dl").get_text(" ", strip=True)
        td = soup.new_tag("td"); td.extend(list(d.find(class_="dv").contents))
        tr.append(th); tr.append(td); tb.append(tr)
    div.replace_with(t)


def clean(soup, images, alt_for):
    for s in soup.find_all("style"):
        s.decompose()
    for a in soup.find_all("a", class_="fmark"):
        a.decompose()
    for c in soup.find_all(["col", "colgroup"]):
        c.decompose()
    for tag in soup.find_all(True):
        for att in list(tag.attrs):
            if att == "style" or att.startswith("data-") or att in ("markdown", "width", "height", "aria-hidden"):
                del tag[att]
        if tag.name == "img":
            src = tag.get("src", "")
            if src.startswith("file:"):
                tag["src"] = "../" + images.add_chart(src)
            if not tag.get("alt"):
                tag["alt"] = alt_for(tag)
    for d in soup.find_all("div", class_="dials"):
        dials_table(d, soup)
    # empty paragraphs and the print-only cursor
    for s in soup.find_all("span", class_="cur"):
        s.decompose()
    for p in soup.find_all("p"):
        if not p.get_text(strip=True) and not p.find("img"):
            p.decompose()


def fig_alt(img):
    f = img.find_parent("figure")
    if f:
        t = f.find(class_="figtitle")
        if t:
            return t.get_text(" ", strip=True)
        c = f.find("figcaption")
        if c:
            return c.get_text(" ", strip=True)[:200]
    return "Illustration"


XHTML_HEAD = ('<?xml version="1.0" encoding="utf-8"?>\n<!DOCTYPE html>\n'
              '<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" lang="' + LANG + '" xml:lang="' + LANG + '">\n'
              '<head><meta charset="utf-8"/><title>{title}</title><link rel="stylesheet" type="text/css" href="../css/book.css"/></head>\n'
              '<body{bodyattr}>\n')


def serialize(soup):
    s = soup.decode(formatter="minimal")
    # void elements as XML
    s = re.sub(r"<(br|hr|img|col|meta|link|wbr)\b([^>]*?)\s*/?>", r"<\1\2/>", s)
    return s


# ---------------------------------------------------------------- main
def main():
    out = OUT
    WORK.mkdir(parents=True, exist_ok=True)
    css_print = build.book_css()
    images = Images()

    # pass 1: per file, split full-bleed blocks out, convert the rest to HTML
    files, bleed_blocks = [], []
    for fname, *_ in plan.FILES:
        if not (CH / fname).exists():
            print(f"  skip missing {fname}"); continue
        raw = (CH / fname).read_text(encoding="utf-8")
        parts, last = [], 0
        for m in BLEED_RE.finditer(raw):
            parts.append(("text", raw[last:m.start()]))
            parts.append(("bleed", m.group(1)))
            last = m.end()
        parts.append(("text", raw[last:]))
        segs = []
        for kind, body in parts:
            if kind == "bleed":
                html_blk = build.md(body, fname)
                h = re.search(r"<h[12][^>]*>(.*?)</h[12]>", html_blk, re.S)
                kick = re.search(r'class="k"[^>]*>(.*?)</div>', html_blk, re.S)
                title = re.sub(r"<[^>]+>", " ", h.group(1)) if h else ""
                title = re.sub(r"\s+", " ", _html.unescape(title)).strip()
                pn = re.search(r'class="pn"[^>]*>(.*?)</div>', html_blk, re.S)
                if pn and title:
                    part = _html.unescape(re.sub(r"<[^>]+>", "", pn.group(1))).split("·")[0].strip()
                    part = " ".join(w.capitalize() if w.isalpha() and not set(w) <= set("IVX") else w for w in part.split())
                    title = f"{part}: {title}"
                segs.append(("bleed", len(bleed_blocks), title, html_blk))
                bleed_blocks.append(html_blk)
            elif body.strip():
                segs.append(("html", build.md(refs_to_tokens(body), fname)))
        files.append((fname, segs))

    # headings -> ids (for the nav and for page references)
    toc, refmap, used = [], {}, set()
    docs = []
    for n, (fname, segs) in enumerate(files):
        xname = f"text/{n:02d}_{pathlib.Path(fname).stem}.xhtml"
        chunks = []
        for seg in segs:
            if seg[0] == "bleed":
                _, k, title, _ = seg
                bid = f"bleed{k}"
                level = 1 if ('class="pt"' in seg[3] or k == 0) else 2
                if title and k > 0:
                    toc.append((level, title, f"{xname}#{bid}"))
                    refmap[build.pkey(title)] = (xname, bid, title)
                    hh = re.search(r"<h[12][^>]*>(.*?)</h[12]>", seg[3], re.S)
                    if hh:
                        raw = re.sub(r"\s+", " ", _html.unescape(re.sub(r"<[^>]+>", " ", hh.group(1)))).strip()
                        refmap.setdefault(build.pkey(raw), (xname, bid, raw))
                        refmap.setdefault(build.pkey(_html.unescape(re.sub(r"<[^>]+>", "", hh.group(1)))), (xname, bid, raw))
                chunks.append(("bleed", k, bid, title))
            else:
                soup = BeautifulSoup(seg[1], "html.parser")
                for sec in soup.find_all("section", class_="toc"):
                    sec.decompose()  # the print contents page; the reader's own contents replace it
                clean(soup, images, fig_alt)
                for h in soup.find_all(["h1", "h2", "h3", "h4"]):
                    text = re.sub(r"\s+", " ", h.get_text(" ", strip=True))
                    if not text:
                        continue
                    hid = h.get("id") or slug(text)
                    base, i = hid, 2
                    while hid in used:
                        hid = f"{base}-{i}"; i += 1
                    used.add(hid); h["id"] = hid
                    refmap.setdefault(build.pkey(h.get_text("", strip=False)), (xname, hid, text))
                    refmap.setdefault(build.pkey(text), (xname, hid, text))
                    when = h.find(class_="when")
                    lvl = {"h1": 1, "h2": 2, "h3": 3, "h4": 4}[h.name]
                    if lvl <= 2 or (lvl == 3 and fname.startswith(H3_FILES)):
                        label = text
                        if when:
                            label = when.get_text(" ", strip=True) + ": " + text[len(when.get_text(" ", strip=True)):].strip()
                        toc.append((max(lvl, 2) if fname != FRONT else 2, label, f"{xname}#{hid}"))
                chunks.append(("soup", soup))
        docs.append((fname, xname, chunks))

    # pass 2: write XHTML
    manifest, spine = [], []
    unresolved = []

    def ref_link(m, cur):
        key = build.pkey(m.group(1))
        hit = refmap.get(key)
        if not hit:
            unresolved.append(m.group(1))
            return f"&#8220;{m.group(1)}&#8221;"
        x, i, t = hit
        href = (pathlib.Path(x).name if x != cur else "") + f"#{i}"
        return f'<a href="{href}">{_html.escape(t, quote=False)}</a>'

    xhtml = {}
    for fname, xname, chunks in docs:
        body = []
        for c in chunks:
            if c[0] == "bleed":
                _, k, bid, title = c
                alt = _html.escape(title or ("Cover: " + TITLE), quote=True)
                cls = "bleed cover" if k == 0 else "bleed"
                body.append(f'<div class="{cls}" id="{bid}"><img src="../images/bleed{k:02d}.jpg" alt="{alt}"/></div>\n')
            else:
                s = serialize(c[1])
                s = re.sub(r"@@REF\{([^}]+)\}@@", lambda m: ref_link(m, xname), s)
                body.append(s)
        is_front = fname == FRONT
        doc = XHTML_HEAD.format(title=_html.escape(TITLE), bodyattr=' epub:type="frontmatter"' if is_front else ' epub:type="bodymatter"') + "".join(body) + "\n</body>\n</html>\n"
        doc = re.sub(r"&nbsp;", "&#160;", doc)
        xhtml[xname] = doc

    # images: bleeds + svgs
    with sync_playwright() as p:
        br = p.chromium.launch(channel="chrome")
        bl = render_bleeds(bleed_blocks, br, css_print)
        images.rasterise(br)
        br.close()
    for k, b in enumerate(bl):
        images.items[f"images/bleed{k:02d}.jpg"] = (b, "image/jpeg")

    # nav + ncx
    def nav_html():
        ents, prev = [], 0
        for lvl, label, href in toc:
            lvl = min(lvl, 3)
            lvl = 1 if prev == 0 else min(lvl, prev + 1)
            ents.append((lvl, label, href)); prev = lvl
        h, depth = ['<nav epub:type="toc" id="toc"><h1>Contents</h1>', "<ol>"], 1
        for n, (lvl, label, href) in enumerate(ents):
            if n:
                if lvl > depth:
                    h.append("<ol>"); depth += 1
                else:
                    h.append("</li>")
                    while depth > lvl:
                        h.append("</ol></li>"); depth -= 1
            h.append(f'<li><a href="{href}">{_html.escape(label, quote=False)}</a>')
        h.append("</li>")
        while depth > 1:
            h.append("</ol></li>"); depth -= 1
        h.append("</ol></nav>")
        lm = (f'<nav epub:type="landmarks" id="landmarks" hidden="hidden"><ol>'
              f'<li><a epub:type="cover" href="{docs[0][1]}#bleed0">Cover</a></li>'
              f'<li><a epub:type="toc" href="nav.xhtml#toc">Contents</a></li>'
              f'<li><a epub:type="bodymatter" href="{docs[1][1]}">Start</a></li></ol></nav>')
        return XHTML_HEAD.format(title="Contents", bodyattr="") + "\n".join(h) + lm + "\n</body>\n</html>\n"

    nav = nav_html()

    uid = "urn:uuid:" + str(uuid.uuid5(uuid.NAMESPACE_URL, f"{TITLE}|{AUTHOR}"))
    ncx_pts = "".join(f'<navPoint id="n{i}" playOrder="{i+1}"><navLabel><text>{_html.escape(l, quote=False)}</text></navLabel><content src="{h}"/></navPoint>'
                      for i, (lv, l, h) in enumerate([t for t in toc if t[0] <= 2]))
    ncx = (f'<?xml version="1.0" encoding="utf-8"?><ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1">'
           f'<head><meta name="dtb:uid" content="{uid}"/></head><docTitle><text>{_html.escape(TITLE)}</text></docTitle><navMap>{ncx_pts}</navMap></ncx>')

    css = CSS.read_text(encoding="utf-8")
    now = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    items = []
    for i, x in enumerate(xhtml):
        items.append(f'<item id="x{i}" href="{x}" media-type="application/xhtml+xml"/>')
    for i, (name, (b, mt)) in enumerate(images.items.items()):
        prop = ' properties="cover-image"' if name == "images/bleed00.jpg" else ""
        items.append(f'<item id="i{i}" href="{name}" media-type="{mt}"{prop}/>')
    cover_id = next(f"i{i}" for i, n in enumerate(images.items) if n == "images/bleed00.jpg")
    spine_x = [f'<itemref idref="x0"/>', '<itemref idref="nav"/>'] + [f'<itemref idref="x{i}"/>' for i in range(1, len(xhtml))]
    opf = f'''<?xml version="1.0" encoding="utf-8"?>
<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="bookid" xml:lang="{LANG}">
<metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
<dc:identifier id="bookid">{uid}</dc:identifier>
<dc:title>{_html.escape(TITLE)}</dc:title>
<dc:creator>{_html.escape(AUTHOR)}</dc:creator>
<dc:language>{LANG}</dc:language>
<dc:description>{_html.escape(SUBTITLE or TITLE)}</dc:description>
<dc:date>{META["date"]}</dc:date>
<meta property="dcterms:modified">{now}</meta>
<meta name="cover" content="{cover_id}"/>
</metadata>
<manifest>
<item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>
<item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/>
<item id="css" href="css/book.css" media-type="text/css"/>
{chr(10).join(items)}
</manifest>
<spine toc="ncx">
{chr(10).join(spine_x)}
</spine>
</package>'''
    container = ('<?xml version="1.0" encoding="utf-8"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">'
                 '<rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>')

    # nav.xhtml sits in OEBPS/, the text in OEBPS/text/: fix its stylesheet and hrefs
    nav = nav.replace('href="../css/book.css"', 'href="css/book.css"')

    # well-formedness check of every document
    from lxml import etree
    bad = []
    for name, doc in list(xhtml.items()) + [("nav.xhtml", nav)]:
        try:
            etree.fromstring(doc.encode("utf-8"))
        except etree.XMLSyntaxError as e:
            bad.append(f"{name}: {e}")
    if bad:
        (WORK / "xml_errors.txt").write_text("\n".join(bad), encoding="utf-8")
        sys.exit("FAIL XML errors:\n  " + "\n  ".join(bad[:20]))

    out.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(out, "w") as z:
        z.writestr(zipfile.ZipInfo("mimetype"), "application/epub+zip", compress_type=zipfile.ZIP_STORED)
        z.writestr("META-INF/container.xml", container, compress_type=zipfile.ZIP_DEFLATED)
        z.writestr("OEBPS/content.opf", opf, compress_type=zipfile.ZIP_DEFLATED)
        z.writestr("OEBPS/nav.xhtml", nav, compress_type=zipfile.ZIP_DEFLATED)
        z.writestr("OEBPS/toc.ncx", ncx, compress_type=zipfile.ZIP_DEFLATED)
        z.writestr("OEBPS/css/book.css", css, compress_type=zipfile.ZIP_DEFLATED)
        for name, doc in xhtml.items():
            z.writestr(f"OEBPS/{name}", doc, compress_type=zipfile.ZIP_DEFLATED)
        for name, (b, mt) in images.items.items():
            z.writestr(f"OEBPS/{name}", b, compress_type=zipfile.ZIP_STORED)
    mb = out.stat().st_size / 1e6
    print(f"EPUB {out} {mb:.1f} MB · {len(xhtml)} documents · {len(images.items)} images · {len(bl)} full-page pictures · "
          f"{len(toc)} contents entries · {len(unresolved)} unresolved page refs {sorted(set(unresolved))[:8]}")


if __name__ == "__main__":
    main()

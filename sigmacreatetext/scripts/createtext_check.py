#!/usr/bin/env python3
"""createtext_check.py: run the automatable quality gates on a PDF or HTML output and write report.md.

Usage:
  python createtext_check.py OUT.pdf                      all gates, default thresholds, report.md beside OUT.pdf
  python createtext_check.py OUT.html                     text and integrity gates (render to PDF for layout and visual)
  python createtext_check.py OUT.pdf --config gates.json  thresholds and switches chosen in the grill
  python createtext_check.py OUT.pdf --src chapters/      also scan the Markdown sources (typed page numbers, TODO, FILL, tags)
  python createtext_check.py OUT.pdf --bench BOOK.epub    R1: the same counts on a benchmark book (.txt .pdf .html .epub)
  python createtext_check.py OUT.pdf --sheets 2 --seed 7  also write 2 contact sheets of 16 random pages (4x4 PNG)
  python createtext_check.py --init gates.json --form book  write a starter pack for the form (refuses to overwrite; add --force;
                                                          add --html for an HTML-only output: PDF-only gates off)
Needs Python 3.9+ and pymupdf (pip install pymupdf). Nothing else.
Each gate has an action in gates.json "actions": block (default), warn (advisory: reported, never blocks) or off
("skip" still works as a list of gates set to off). Results: PASS, FAIL, WARN, INFO, WAIVED, UNVERIFIED, OFF.
UNVERIFIED = the check could not run here: a PDF-only gate on HTML, a manual gate with no recorded result, a
missing input or a gate error; the report says what evidence is still needed. A person's verdict goes in
"manual": {"R2": {"result": "PASS", "by": "owner", "date": "YYYY-MM-DD"}}; it settles a MANUAL or UNVERIFIED
gate. A waiver goes in "waivers": {"T1": {"reason": "...", "by": "owner", "output": "<file name>" and/or
"until": "YYYY-MM-DD"}}; it covers only that output or until that date. "warn_as_fail": true makes a WARN
from a blocking gate block. Exit 0 when every blocking gate passed or is waived, 1 when one failed or is
unverified, 2 bad input. Gate ids match section 10.2 (references/10-quality-gates-and-reviewers.md). Counts are regex and geometry heuristics:
a FAIL is a lead, a person rules."""
import argparse, collections, colorsys, csv, datetime, html, json, pathlib, random, re, statistics, sys, zipfile
from html.parser import HTMLParser


def round_status(line):
    """Both runners require a single, unambiguous top-level JSON status."""
    def reject_constant(value):
        raise ValueError(value)

    def unique_keys(pairs):
        obj = dict(pairs)
        if len(obj) != len(pairs):
            raise ValueError("duplicate key")
        return obj

    try:
        result = json.loads(line, object_pairs_hook=unique_keys, parse_constant=reject_constant)
    except (ValueError, RecursionError):
        return ""
    status = result.get("status") if isinstance(result, dict) else None
    return status.split("_")[0] if status in ("OK", "PARKED", "NEEDS_OWNER", "BLOCKED") else ""


if __name__ == "__main__" and sys.argv[1:] == ["--round-status"]:
    sys.stdout.write(round_status(sys.stdin.buffer.read()))
    sys.exit(0)


try:
    import pymupdf
except ImportError:  # older installs
    try:
        import fitz as pymupdf
    except ImportError:
        pymupdf = None

DEFAULTS = {
    "actions": {"R1": "warn", "R2": "warn"},  # per gate: block (default) | warn | off
    "skip": [],                     # gate ids to switch off, e.g. ["V2", "T7"] (same as action off)
    "manual": {},                   # a person's verdict per gate: {"R2": {"result": "PASS", "by": "...", "date": "..."}}
    "waivers": {},                  # {"T1": {"reason": "...", "by": "owner", "output": "file name", "until": "YYYY-MM-DD"}}
    "warn_as_fail": False,          # strict pack: a WARN from a blocking gate blocks too
    "band": 0.06,                   # header and footer band, share of page height; ignored by text gates
    "body_size": None,              # auto: the most common size and family of running text
    "body_family": None,
    "screen_page_words": 400,       # HTML: one "page" = 400 words of running text
    "detail_lines": 12,             # lines of evidence per gate in the report
    # layout
    "pages_max": None, "pages_exact": None,
    "words_target": None, "words_tolerance": 0.05,
    "min_type_pt": 8.0,
    "fill_min": 0.70, "fill_min_chapter_end": 0.40,
    "widows_orphans_max": 0,
    "fig_gap_chars": 250, "wide_fig_share": 0.5,
    "max_pages_without_figure": 3, "figures_per_10_pages": 10,
    "set_piece_cover": 0.5, "set_piece_gap": [6, 25],
    "dark_level": 0.24, "dark_share": 0.5, "dark_gap": [6, 15],
    "first_page_side": "right", "grey_spread_words": 750,
    # text
    "numerals_per_100w": 3.0, "paragraph_factor": 2.0,
    "repeat_min_pages": 3, "repeat_min_spread": 8,
    "date_first_share_max": 0.10, "skeleton_max": 4,
    "device_min_gap_pages": 6, "device_min_count": 10, "device_allow": [],
    "acronym_skip": ["AI", "US", "USA", "UK", "EU", "UN", "CEO", "CFO", "CTO", "COO", "TV", "PC", "OK", "PDF",
                     "BBC", "NASA", "FBI", "CIA", "DNA", "IT", "NYSE", "IPO", "PhD", "LLC", "INC", "II", "III",
                     "IV", "VI", "VII", "VIII", "IX", "XI", "XII", "AM", "PM", "GDP", "MIT", "UCLA", "NYU"],
    "terms": [],                    # jargon words to check for a definition at first use
    "grade_max": 10.0, "grade_window_slack": 2.0, "sentence_drift_max": 3.0,
    "gradient": "rising",           # rising | flat | any
    "tech_terms": [],               # regex alternatives; empty = units, equation marks and acronyms
    "window": 10,
    "said_per_1000w_min": 3.0,
    "banned": [r"\bdelve\w*", r"\btapestry\b", r"\btestament to\b", r"\bin today's\b", r"\bit's worth noting\b",
               r"\bnavigat\w+ the (complex|ever)", r"\bseamless\w*", r"\bgame[- ]changer\b", r"\bunlock\w* the power",
               r"\brich (history|tapestry)\b", r"\bnot just\b.{1,40}\bbut\b", r"\bin conclusion\b"],
    "caption_lines_max": 3,
    # integrity
    "ranges": [],                   # [{"pages": "93-115", "start": "2026-01-01", "end": "2026-06-24", "label": "Part VI"}]
    "quote_words_max": 14,
    "sources_section": True,        # I5 also wants a sources or notes section (off for fiction or source-free work)
    "repo_dirs": ["research", "drafts", "chapters", "build", "out", "src", "tmp", "scratchpad", "prompts", "assets"],
    "back_matter": r"^(sources|notes|references|bibliography|data and sources|endnotes|further reading)\b",
    # visual
    "contrast_min": 4.5, "contrast_min_large": 3.0, "contrast_dpi": 60,  # large = 18 pt, or 14 pt bold (WCAG)
    "overlap_share": 0.3,
    "min_ppi": 300, "min_ppi_hard": 150,
    "accent_hues_max": 2,
    # reader
    "bench_numeral_factor": 2.0,
}

# Starter packs for --init --form: the 10.5 defaults the grill offers. Every value stays editable.
PACKS = {
    "one-pager": {"pages_exact": 1, "skip": ["L3", "L5", "L6", "L7", "L8", "L9", "T2", "T3", "T4", "T7", "T8", "I2", "I4", "R1"]},
    "article": {"skip": ["L3", "L4", "L7", "L8", "L9", "T3", "T4", "T7", "T8", "I2", "I4", "I7", "V4", "R1"]},
    "slides": {"min_type_pt": 18.0, "contrast_min": 7.0, "contrast_min_large": 7.0,
               "skip": ["L3", "L4", "L5", "L6", "L7", "L8", "L9", "T2", "T3", "T4", "T6", "T7", "T8", "I2", "I4", "V4", "R1"]},
    "report": {"skip": ["L8", "L9", "T4", "T7", "T8", "I4", "R1"]},
    "book": {},
}

MONTHS = {m: i + 1 for i, m in enumerate(["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"])}
MON = r"(Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|June?|July?|Aug(?:ust)?|Sept?(?:ember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)"
WORD = re.compile(r"[A-Za-z][A-Za-z'’\-]*")
NUMERAL = re.compile(r"\d[\d,.]*")
SAID = re.compile(r"\b(said|says|told|tells|asked|asks|wrote|writes|recalled|replied|warned|argued|shouted|whispered|laughed)\b", re.I)
LABEL = re.compile(r"^[^A-Za-z]*((?:[A-Z][A-Z'’&:]*\s+(?:·\s+)?){1,40}[A-Z][A-Z'’]*)(?![A-Za-z])")  # \s also matches the no-break space
STOP = set("on in the of a and to it is at by or as an no so up we us me he be do go if my of off out all new one two now how why who".split())
SENT_SPLIT = re.compile(r"(?<=[.!?])[\"”’)]?\s+(?=[A-Z0-9“\"(‘])")


class Item:
    """One thing on a page, in reading order: h heading, p running text, o other text, f figure."""
    __slots__ = ("kind", "text", "x0", "y0", "x1", "y1", "size", "nlines")

    def __init__(self, kind, text="", bbox=(0, 0, 0, 0), size=0.0, nlines=0):
        self.kind, self.text, self.size, self.nlines = kind, text, size, nlines
        self.x0, self.y0, self.x1, self.y1 = bbox


class Page:
    def __init__(self, n):
        self.n = n
        self.items = []
        self.text = ""             # all visible text outside the bands, figure text included
        self.hidden = []           # invisible text runs
        self.dark = None
        self.fill = None
        self.fig_cover = 0.0
        self.figs = []             # (x0, y0, x1, y1, kind)
        self.spans = []            # visible spans: (text, size, family, color, bbox, line_id, cls)
        self.links = []
        self.images = []
        self.accents = 0
        self.lowc = []             # low-contrast spans
        self.labels = set()        # recurring device labels (all-caps line starts: kickers, teasers, box names)
        self.chapter_end = False
        self.text_page = False
        self.top = self.bottom = None

    @property
    def body(self):
        return [it.text for it in self.items if it.kind == "p"]

    @property
    def body_text(self):
        return " ".join(self.body)

    @property
    def body_words(self):
        return len(WORD.findall(self.body_text))


class Doc:
    def __init__(self, path, kind):
        self.path, self.kind = path, kind
        self.pages = []
        self.body_size = self.body_family = None
        self.toc = []
        self.fonts = {}
        self.notes = []
        self.back_start = None     # first page of the back matter (sources, notes)
        self.back_heading_page = None


# ---------------------------------------------------------------- loading

def family(font):
    if font.startswith("Type3"):  # Chrome prints variable fonts as unnamed Type3 fonts, one per style
        return "Type3"
    f = font.split("+")[-1]
    f = re.split(r"[-,]", f)[0]
    return re.sub(r"(MT|PS|Std|Pro)$", "", f) or font


def join_lines(lines):
    out = ""
    for t in lines:
        t = t.strip()
        if not t:
            continue
        if out.endswith("-") and len(out) > 1 and out[-2].isalpha() and t[:1].islower():
            out = out[:-1] + t
        elif out:
            out += " " + t
        else:
            out = t
    return out


def inside(pt, r, pad=1.0):
    return r[0] - pad <= pt[0] <= r[2] + pad and r[1] - pad <= pt[1] <= r[3] + pad


def area(r):
    return max(0.0, r[2] - r[0]) * max(0.0, r[3] - r[1])


def merge_rects(rects):
    rects = [list(r) for r in rects]
    changed = True
    while changed:
        changed = False
        out = []
        while rects:
            a = rects.pop()
            for b in rects[:]:
                if a[0] <= b[2] and b[0] <= a[2] and a[1] <= b[3] and b[1] <= a[3]:
                    a = [min(a[0], b[0]), min(a[1], b[1]), max(a[2], b[2]), max(a[3], b[3]), a[4] if a[4] == "img" else b[4]]
                    rects.remove(b)
                    changed = True
            out.append(a)
        rects = out
    return [tuple(r) for r in rects]


def luminance(rgb):
    def ch(c):
        c = c / 255
        return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
    r, g, b = rgb
    return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b)


def contrast(a, b):
    la, lb = sorted((luminance(a), luminance(b)), reverse=True)
    return (la + 0.05) / (lb + 0.05)


def bg_colour(pix, bbox, scale):
    x0, y0 = max(0, int(bbox[0] * scale)), max(0, int(bbox[1] * scale))
    x1, y1 = min(pix.width - 1, int(bbox[2] * scale)), min(pix.height - 1, int(bbox[3] * scale))
    if x1 <= x0 or y1 <= y0:
        return None
    s, n, st = pix.samples, pix.n, pix.stride
    bins = collections.Counter()
    acc = collections.defaultdict(lambda: [0, 0, 0, 0])
    for yy in range(y0, y1 + 1, max(1, (y1 - y0) // 5)):
        for xx in range(x0, x1 + 1, max(1, (x1 - x0) // 10)):
            o = yy * st + xx * n
            rgb = (s[o], s[o + 1], s[o + 2])
            k = (rgb[0] >> 4, rgb[1] >> 4, rgb[2] >> 4)
            bins[k] += 1
            a = acc[k]
            a[0] += rgb[0]; a[1] += rgb[1]; a[2] += rgb[2]; a[3] += 1
    if not bins:
        return None
    a = acc[bins.most_common(1)[0][0]]
    return (a[0] / a[3], a[1] / a[3], a[2] / a[3])


def load_pdf(path, cfg):
    if pymupdf is None:
        print("pymupdf is missing: pip install pymupdf", file=sys.stderr)
        sys.exit(2)
    try:
        pdf = pymupdf.open(path)
    except Exception as e:  # corrupt or not a PDF
        print(f"cannot open {path}: {e}", file=sys.stderr)
        sys.exit(2)
    D = Doc(path, "pdf")
    D.toc = pdf.get_toc(simple=True)
    fontc = collections.Counter()
    raw = []
    for i, page in enumerate(pdf):
        W, H = page.rect.width, page.rect.height
        band = cfg["band"] * H
        inv, hidden = [], []
        try:
            for t in page.get_texttrace():
                if t.get("type") == 3 or t.get("opacity", 1.0) == 0:
                    inv.append(t["bbox"])
                    hidden.append("".join(chr(c[0]) for c in t["chars"]))
        except Exception:
            pass
        spans = []
        for bi, b in enumerate(page.get_text("dict", sort=True)["blocks"]):
            if b.get("type") != 0:
                continue
            for li, l in enumerate(b["lines"]):
                for s in l["spans"]:
                    t = s["text"]
                    if not t.strip():
                        continue
                    bb = s["bbox"]
                    c = ((bb[0] + bb[2]) / 2, (bb[1] + bb[3]) / 2)
                    if any(inside(c, r) for r in inv):
                        continue
                    inband = bb[3] < band or bb[1] > H - band
                    horiz = abs(l.get("dir", (1, 0))[1]) < 0.01
                    bold = bool(s.get("flags", 0) & 16) or "bold" in s["font"].lower()
                    spans.append([t, s["size"], family(s["font"]), s["color"], bb, (bi, li), "band" if inband else None, horiz, bold])
                    if not inband:
                        fontc[(round(s["size"] * 2) / 2, family(s["font"]))] += len(t)
        draws = page.get_drawings()
        big = [d for d in draws if area(tuple(d["rect"])) >= 0.8 * W * H and d.get("fill")]
        ground = big[0]["fill"] if big else (1.0, 1.0, 1.0)

        def invisible_fill(d):  # a rect painted in the page colour is ground, not a figure
            f = d.get("fill")
            return f is not None and d.get("color") is None and len(f) == 3 and max(abs(a - b) for a, b in zip(f, ground)) < 0.02
        keep = [d for d in draws if area(tuple(d["rect"])) < 0.8 * W * H and not invisible_fill(d)
                and not ((d["rect"].height <= 2.5 and d["rect"].width >= 0.3 * W) or (d["rect"].width <= 2.5 and d["rect"].height >= 0.3 * H))]
        try:
            clusters = [tuple(r) for r in page.cluster_drawings(drawings=keep)] if keep else []
        except Exception:
            clusters = [tuple(d["rect"]) for d in keep]
        clusters = [r + (sum(1 for d in keep if inside(((d["rect"].x0 + d["rect"].x1) / 2, (d["rect"].y0 + d["rect"].y1) / 2), r, 1)),)
                    for r in clusters]
        imgs = page.get_image_info(xrefs=True)
        hues = set()
        for d in keep:
            for key in ("fill", "color"):
                c = d.get(key)
                if c and len(c) == 3:
                    h, s_, v = colorsys.rgb_to_hsv(*c)
                    if s_ >= 0.45 and v >= 0.35:
                        hues.add(int(h * 12) % 12)
        groups = 0
        for h in sorted(hues):  # adjacent hue buckets count as one hue
            if (h - 1) % 12 not in hues:
                groups += 1
        if hues and groups == 0:
            groups = 1
        raw.append(dict(W=W, H=H, band=band, spans=spans, hidden=hidden, clusters=clusters, imgs=imgs,
                        links=page.get_links(), accents=groups))
        for f in page.get_fonts():
            D.fonts.setdefault((f[3] or f[4], f[1], f[2]), []).append(i + 1)
    if not fontc:
        raise BadInput("no text layer (a scan or image-only PDF): OCR it, or check by hand and record each gate under \"manual\"")
    (bsize, bfam), _ = fontc.most_common(1)[0]
    D.body_size = cfg["body_size"] or bsize
    D.body_family = cfg["body_family"] or bfam
    bs = D.body_size
    want_contrast = cfg["_act"]("V2") != "off" or cfg["_act"]("I3") != "off"
    for i, page in enumerate(pdf):
        R = raw[i]
        W, H = R["W"], R["H"]
        P = Page(i + 1)
        P.hidden, P.links, P.accents = R["hidden"], R["links"], R["accents"]
        spans = R["spans"]

        def bodyish(s):
            return abs(s[1] - bs) <= 0.35 and s[2] == D.body_family
        figs = []
        for r in R["clusters"]:
            r, paths = r[:4], r[4]
            if area(r) < 0.02 * W * H:
                continue
            inner = [s for s in spans if inside(((s[4][0] + s[4][2]) / 2, (s[4][1] + s[4][3]) / 2), r, 0)]
            body_chars = sum(len(s[0]) for s in inner if bodyish(s))
            all_chars = sum(len(s[0]) for s in inner)
            # a chart has many paths and little running text; a tinted box or a ruled frame has few paths and words
            if body_chars <= 120 and (paths >= 6 or all_chars < 40):
                figs.append((max(0, r[0]), max(0, r[1]), min(W, r[2]), min(H, r[3]), "vec"))
        for im in R["imgs"]:
            r = im["bbox"]
            r = (max(0, r[0]), max(0, r[1]), min(W, r[2]), min(H, r[3]))
            if area(r) >= 0.01 * W * H:
                figs.append(r + ("img",))
                wpt = r[2] - r[0]
                # xref 0 = inline image: Chrome's own patterns, masks and hatching, not a placed picture
                if wpt >= 72 and im.get("width") and im.get("xref"):
                    P.images.append((im["width"] / (wpt / 72), r, im.get("xref")))
        P.figs = merge_rects(figs)
        P.figs.sort(key=lambda f: f[1])
        k = 0
        while k + 1 < len(P.figs):
            a, b = P.figs[k], P.figs[k + 1]
            gap = (a[3], b[1])
            between = [s for s in spans if bodyish(s) and gap[0] <= (s[4][1] + s[4][3]) / 2 <= gap[1] and s[4][0] < max(a[2], b[2]) and s[4][2] > min(a[0], b[0])]
            if b[1] - a[3] < 40 and a[0] < b[2] and b[0] < a[2] and not between:
                P.figs[k] = (min(a[0], b[0]), a[1], max(a[2], b[2]), max(a[3], b[3]), "img" if "img" in (a[4], b[4]) else "vec")
                del P.figs[k + 1]
            else:
                k += 1
        P.fig_cover = min(1.0, sum(area(f) for f in P.figs) / (W * H))
        for s in spans:
            if s[6] == "band":
                continue
            c = ((s[4][0] + s[4][2]) / 2, (s[4][1] + s[4][3]) / 2)
            if any(inside(c, f, 0) for f in P.figs):
                s[6] = "fig"
            elif s[1] >= bs * 1.35:
                s[6] = "head"
            elif bodyish(s):
                s[6] = "body"
            else:
                s[6] = "other"
        P.spans = spans
        # lines -> items
        lines = collections.OrderedDict()
        for s in spans:
            if s[6] in ("band",):
                continue
            lines.setdefault(s[5], []).append(s)
        items, cur = [], None
        for lid, ss in lines.items():
            if all(s[6] == "fig" for s in ss):
                continue
            ss = [s for s in ss if s[6] != "fig"] or ss
            cls = "head" if any(s[6] == "head" for s in ss) else ("body" if sum(len(s[0]) for s in ss if s[6] == "body") * 2 >= sum(len(s[0]) for s in ss) else "other")
            kind = {"head": "h", "body": "p", "other": "o"}[cls]
            text, prev = "", None
            for s in ss:  # blank spans are dropped at extraction, so a visible gap becomes a space
                dropcap = prev is not None and len(prev[0].strip()) == 1 and prev[1] > 1.5 * s[1]
                if prev is not None and not dropcap and s[4][0] - prev[4][2] > 0.15 * s[1] and not text.endswith(" ") and not s[0].startswith(" "):
                    text += " "
                text += s[0]
                prev = s
            bb = (min(s[4][0] for s in ss), min(s[4][1] for s in ss), max(s[4][2] for s in ss), max(s[4][3] for s in ss))
            size = max(s[1] for s in ss)
            if cur and cur[0] == kind and cur[1] == lid[0] and bb[1] - cur[3][3] < size * 1.2:
                cur[2].append(text)
                cur[3] = (min(cur[3][0], bb[0]), cur[3][1], max(cur[3][2], bb[2]), bb[3])
                cur[4] = max(cur[4], size)
            else:
                cur = [kind, lid[0], [text], bb, size]
                items.append(cur)
        P.items = [Item(k, join_lines(t), bb, sz, len(t)) for k, _, t, bb, sz in items]
        for it in P.items:
            lm = LABEL.match(it.text)
            if lm and 4 <= len(re.sub(r"[^A-Z]", "", lm.group(1))) <= 40:
                P.labels.add(re.sub(r"[^A-Z]", "", lm.group(1)))
        for k, it in enumerate(P.items):
            if it.kind == "h" and re.fullmatch(r"[A-Z]", it.text.strip()):
                for nx in P.items:
                    if nx is not it and nx.kind in ("p", "o") and nx.text[:1].islower() and nx.x1 > it.x1 and it.y0 - 5 <= nx.y0 < it.y1:
                        nx.text = it.text.strip() + nx.text
                        it.kind = "x"
                        break
        P.items = [it for it in P.items if it.kind != "x"]
        P.items += [Item("f", f[4], f[:4], 0, 0) for f in P.figs]
        P.items.sort(key=lambda it: (round(it.y0), it.x0))
        P.text = join_lines([it.text for it in P.items if it.kind != "f"] + [s[0] for s in spans if s[6] == "fig"])
        # geometry
        content = [s[4] for s in spans if s[6] != "band"] + [f[:4] for f in P.figs]
        if content:
            P.top = min(r[1] for r in content)
            P.bottom = max(r[3] for r in content)
        g = page.get_pixmap(dpi=20, colorspace=pymupdf.csGRAY)
        lvl = cfg["dark_level"] * 255
        P.dark = sum(map(lvl.__gt__, g.samples)) / max(1, len(g.samples)) >= cfg["dark_share"]
        if want_contrast:
            pix = page.get_pixmap(dpi=cfg["contrast_dpi"], colorspace=pymupdf.csRGB, alpha=False)
            sc = cfg["contrast_dpi"] / 72
            for s in spans:
                if s[6] == "band" or len(s[0].strip()) < 2:
                    continue
                bg = bg_colour(pix, s[4], sc)
                if bg is None:
                    continue
                fg = ((s[3] >> 16) & 255, (s[3] >> 8) & 255, s[3] & 255)
                cr = contrast(fg, bg)
                need = cfg["contrast_min_large"] if s[1] >= 18 or (s[1] >= 14 and s[8]) else cfg["contrast_min"]
                if cr < need:
                    P.lowc.append((round(cr, 2), s[0].strip()[:40], round(s[1], 1)))
        D.pages.append(P)
    # page-level derived facts
    tops = sorted(p.top for p in D.pages if p.top is not None and p.body_words > 60)
    bots = sorted(p.bottom for p in D.pages if p.bottom is not None and p.body_words > 60)
    if tops and bots:
        top, bot = tops[len(tops) // 10], bots[int(len(bots) * 0.95) - 1 if len(bots) > 1 else 0]
        for p in D.pages:
            if p.bottom is not None and bot > top:
                p.fill = max(0.0, min(1.0, (p.bottom - top) / (bot - top)))
        for k, p in enumerate(D.pages):
            p.text_page = (not p.dark) and p.body_words >= 60 and p.fig_cover < 0.5
            nxt = D.pages[k + 1] if k + 1 < len(D.pages) else None
            if nxt is not None:
                big = [it for it in nxt.items if it.kind == "h" and it.size >= bs * 1.6 and it.y0 < top + 0.35 * (bot - top)]
                p.chapter_end = bool(big) or bool(nxt.dark)
    find_back(D, cfg)
    pdf.close()
    return D


class _HTML(HTMLParser):
    BLOCK = {"p", "li", "blockquote", "dd", "dt", "td", "th", "div", "section", "article", "aside", "header",
             "footer", "main", "pre", "figcaption", "h1", "h2", "h3", "h4", "h5", "h6", "caption", "tr", "body", "nav"}
    FIG = {"img", "svg", "canvas", "video", "table", "picture", "iframe"}
    VOID = {"img", "br", "hr", "meta", "link", "input", "source", "wbr", "col", "area", "base", "embed", "track"}

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.blocks, self.buf, self.stack, self.hidden, self.ids, self.hrefs, self.imgs = [], [], [], [], set(), [], []
        self.skip = 0
        self.hide = 0
        self.in_fig = 0
        self.hbuf = []             # text inside a visually hidden subtree, kept out of the visible paragraph
        self.styled = False        # a stylesheet can hide text this parser cannot see

    def flush(self):
        t = " ".join("".join(self.buf).split())
        self.buf = []
        if not t:
            return
        tags = [s for s in self.stack if s in self.BLOCK]
        tag = tags[-1] if tags else "p"
        if tag[0] == "h" and tag[1:].isdigit():
            self.blocks.append(("h", t, 7 - int(tag[1])))
        elif "figcaption" in self.stack or "caption" in self.stack:
            self.blocks.append(("o", t, 0))
        elif "nav" in self.stack or any(x.split("#")[0] in ("td", "th") for x in self.stack):
            self.blocks.append(("o", t, 0))
        else:
            self.blocks.append(("p", t, 0))

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if a.get("id"):
            self.ids.add(a["id"])
        if tag in ("script", "style", "head", "template", "noscript"):
            self.skip += 1
        if tag == "a" and a.get("href"):
            self.hrefs.append(a["href"])
        st = (a.get("style") or "").replace(" ", "").lower()
        if tag == "style" or (tag == "link" and "stylesheet" in (a.get("rel") or "").lower()):
            self.styled = True
        hid = "hidden" in a or "display:none" in st or "visibility:hidden" in st or re.search(r"(?<![\w-])opacity:(?:0|0?\.0+)(?:;|!|$)", st) is not None
        if tag in self.BLOCK or tag in self.FIG or tag == "figure":
            self.flush()
        if tag == "figure" or (tag in self.FIG and not self.in_fig):
            if not self.skip and not self.hide:
                self.blocks.append(("f", tag, 0))
        if tag == "img":
            self.imgs.append(a)
        if tag in self.VOID:
            return
        self.stack.append(tag)
        if hid:
            self.hide += 1
            self.stack[-1] = tag + "#hidden"
        if tag == "figure" or (tag in ("svg", "table") and not self.in_fig):
            self.in_fig += 1
            self.stack[-1] = self.stack[-1] + "#fig"

    def handle_endtag(self, tag):
        if tag in self.VOID:
            return
        if tag in self.BLOCK or tag in self.FIG or tag == "figure":
            self.flush()
        if tag in ("script", "style", "head", "template", "noscript"):
            self.skip = max(0, self.skip - 1)
        for k in range(len(self.stack) - 1, -1, -1):
            if self.stack[k].split("#")[0] == tag:
                for s in self.stack[k:]:
                    if "#hidden" in s:
                        self.hide = max(0, self.hide - 1)
                        if not self.hide:
                            t = " ".join("".join(self.hbuf).split())
                            self.hbuf = []
                            if t:
                                self.hidden.append(t)
                    if "#fig" in s:
                        self.in_fig = max(0, self.in_fig - 1)
                del self.stack[k:]
                break

    def handle_data(self, data):
        if not self.skip:
            (self.hbuf if self.hide else self.buf).append(data)


def html_text(raw):
    p = _HTML()
    p.feed(raw)
    p.flush()
    return p


def load_html(path, cfg):
    raw = pathlib.Path(path).read_text(encoding="utf-8", errors="replace")
    hp = html_text(raw)
    D = Doc(path, "html")
    D.body_size = 1.0
    D.html = hp
    pages, P, words = [], Page(1), 0
    for kind, t, lvl in hp.blocks:
        if kind == "p" and words >= cfg["screen_page_words"]:
            pages.append(P)
            P, words = Page(len(pages) + 1), 0
        it = Item(kind, t, size=1.0 + 0.25 * lvl if kind == "h" else 1.0, nlines=max(1, len(t) // 80))
        P.items.append(it)
        lm = LABEL.match(t)
        if lm and 4 <= len(re.sub(r"[^A-Z]", "", lm.group(1))) <= 40:
            P.labels.add(re.sub(r"[^A-Z]", "", lm.group(1)))
        if kind == "p":
            words += len(WORD.findall(t))
    pages.append(P)
    for P in pages:
        P.text = " ".join(it.text for it in P.items if it.kind != "f")
        P.text_page = True
    if pages:
        pages[0].hidden = hp.hidden
    D.pages = pages
    D.styled = hp.styled
    D.toc = [(7 - int(round((it.size - 1) / 0.25)), it.text, P.n) for P in pages for it in P.items if it.kind == "h" and it.size >= 2.0]
    find_back(D, cfg)
    return D


def norm(t):
    return re.sub(r"[^a-z0-9]+", "", t.lower())


def main_run(D):
    """Pages of the main text: from the first page with 100 words of running text to the page before the back matter."""
    first = next((p.n for p in D.pages if p.body_words >= 100), 1)
    last = D.back_start - 1 if D.back_start else len(D.pages)
    return first, last


def section_heads(D):
    """(page, item index) of every section heading: from the PDF bookmarks when there are any, else from type size."""
    out = []
    if D.toc:
        for lvl, title, pg in D.toc:
            if not 1 <= pg <= len(D.pages):
                continue
            t = norm(title)[:24]
            P = D.pages[pg - 1]
            for k, it in enumerate(P.items):
                if it.kind in ("h", "o") and t and (norm(it.text).startswith(t) or (len(norm(it.text)) > 6 and t.startswith(norm(it.text)))):
                    out.append((pg, k, lvl, title))
                    break
    else:
        for P in D.pages:
            for k, it in enumerate(P.items):
                if it.kind == "h" and len(WORD.findall(it.text)) >= 2:
                    out.append((P.n, k, 1 if D.kind == "pdf" else int(round((it.size - 1) / 0.25)), it.text))
    return out


def find_back(D, cfg):
    """First page of the back matter. When the sources heading sits below running text on the same page,
    that page stays in the main text and only the items from the heading on count as back matter."""
    rx = re.compile(cfg["back_matter"], re.I)
    for p in D.pages[len(D.pages) // 2:]:
        k = next((k for k, it in enumerate(p.items) if it.kind == "h" and rx.search(it.text.strip())), None)
        if k is None:
            continue
        before = sum(len(WORD.findall(it.text)) for it in p.items[:k] if it.kind == "p")
        if before > 0:
            for it in p.items[k:]:
                if it.kind == "p":
                    it.kind = "o"
            D.back_start = p.n + 1 if p.n < len(D.pages) else None
            D.back_heading_page = p.n
        else:
            D.back_start = p.n
            D.back_heading_page = p.n
        return


def load_any_text(path):
    """Plain running text of a benchmark book: .txt, .md, .pdf, .html or .epub."""
    p = pathlib.Path(path)
    suf = p.suffix.lower()
    if suf in (".txt", ".md"):
        return p.read_text(encoding="utf-8", errors="replace")
    if suf in (".html", ".htm", ".xhtml"):
        return " ".join(t for k, t, _ in html_text(p.read_text(encoding="utf-8", errors="replace")).blocks if k == "p")
    if suf == ".epub":
        out = []
        with zipfile.ZipFile(p) as z:
            for n in sorted(z.namelist()):
                if n.lower().endswith((".xhtml", ".html", ".htm")):
                    out.append(" ".join(t for k, t, _ in html_text(z.read(n).decode("utf-8", "replace")).blocks if k == "p"))
        return "\n".join(out)
    if suf == ".pdf" and pymupdf:
        with pymupdf.open(p) as d:
            return "\n".join(pg.get_text() for pg in d)
    raise ValueError(f"cannot read benchmark {path}")


# ---------------------------------------------------------------- text measures

def sentences(text):
    return [s for s in SENT_SPLIT.split(" ".join(text.split())) if len(s.split()) >= 3]


def syllables(w):
    w = w.lower().strip("'’-")
    n = len(re.findall(r"[aeiouy]+", w))
    if w.endswith("e") and not w.endswith(("le", "ee", "ye")) and n > 1:
        n -= 1
    return max(1, n)


def metrics(text):
    ws = WORD.findall(text)
    ss = sentences(text)
    nw = max(1, len(ws))
    sl = statistics.mean(len(WORD.findall(s)) for s in ss) if ss else 0.0
    fk = 0.39 * (nw / max(1, len(ss))) + 11.8 * (sum(syllables(w) for w in ws) / nw) - 15.59 if ss else 0.0
    return {"words": len(ws), "numerals_per_100w": 100 * len(NUMERAL.findall(text)) / nw,
            "said_per_1000w": 1000 * len(SAID.findall(text)) / nw, "sentence_words": sl, "fk_grade": fk,
            "quotes_per_1000w": 1000 * (text.count("“") + text.count('"') // 2) / nw}


def windows(D, size):
    n = len(D.pages)
    last = D.back_start - 1 if D.back_start else n
    for a in range(1, last + 1, size):
        b = min(a + size - 1, last)
        yield a, b, [p for p in D.pages if a <= p.n <= b]


def parse_pages(spec, n):
    out = set()
    for part in str(spec).split(","):
        if "-" in part:
            a, b = part.split("-")
            out.update(range(int(a), int(b) + 1))
        elif part.strip():
            out.add(int(part))
    return {p for p in out if 1 <= p <= n}


def runs_text(nums):
    nums = sorted(nums)
    out, i = [], 0
    while i < len(nums):
        j = i
        while j + 1 < len(nums) and nums[j + 1] == nums[j] + 1:
            j += 1
        out.append(str(nums[i]) if i == j else f"{nums[i]}-{nums[j]}")
        i = j + 1
    return ", ".join(out)


# ---------------------------------------------------------------- gates
# each gate returns (status, measure, threshold, [evidence lines]); status PASS WARN FAIL INFO SKIP MANUAL

GATES = []


class BadInput(Exception):
    """Input the checker cannot use: exit 2 with the message."""


def gate(gid, name, pdf_only=False):
    def deco(fn):
        GATES.append((gid, name, pdf_only, fn))
        return fn
    return deco


@gate("L1", "Length budget")
def g_budget(D, c):
    if D.kind == "html":
        w = sum(p.body_words for p in D.pages)
        if not c["words_target"]:
            if c["pages_exact"] or c["pages_max"]:
                return "UNVERIFIED", f"{w} words", "a page target needs the rendered PDF (or set words_target)", []
            return "INFO", f"{w} words", "no target set", []
        lo, hi = c["words_target"] * (1 - c["words_tolerance"]), c["words_target"] * (1 + c["words_tolerance"])
        return ("PASS" if lo <= w <= hi else "FAIL"), f"{w} words", f"{c['words_target']} ±{c['words_tolerance']:.0%}", []
    n = len(D.pages)
    if c["pages_exact"]:
        return ("PASS" if n == c["pages_exact"] else "FAIL"), f"{n} pages", f"exactly {c['pages_exact']}", []
    if c["pages_max"]:
        return ("PASS" if n <= c["pages_max"] else "FAIL"), f"{n} pages", f"≤ {c['pages_max']}", []
    return "INFO", f"{n} pages", "no budget set", []


@gate("L2", "Type floor", pdf_only=True)
def g_floor(D, c):
    small = collections.Counter()
    ex = {}
    for p in D.pages:
        for s in p.spans:
            if s[1] < c["min_type_pt"] - 0.15:  # 7.9 pt is Chrome rounding an 8 pt label
                small[p.n] += len(s[0])
                ex.setdefault(p.n, (round(s[1], 1), s[0].strip()[:40]))
    ev = [f"p{n}: {small[n]} chars, e.g. {ex[n][0]} pt '{ex[n][1]}'" for n in sorted(small)]
    tot = sum(small.values())
    return ("PASS" if not tot else "FAIL"), f"{tot} chars under {c['min_type_pt']} pt on {len(small)} pages", \
        f"0 chars under {c['min_type_pt']} pt (text inside raster images not checked)", ev


@gate("L3", "Page fill", pdf_only=True)
def g_fill(D, c):
    low, low_end = [], []
    for p in D.pages[:-1]:
        if not p.text_page or p.fill is None or (D.back_start and p.n >= D.back_start):
            continue
        if p.chapter_end:
            if p.fill < c["fill_min_chapter_end"]:
                low_end.append(p)
        elif p.fill < c["fill_min"]:
            low.append(p)
    ev = [f"p{p.n}: {p.fill:.0%} full" for p in low] + [f"p{p.n}: {p.fill:.0%} full (chapter end)" for p in low_end]
    st = "PASS" if not low and not low_end else "FAIL"
    return st, f"{len(low)} text pages under {c['fill_min']:.0%}, {len(low_end)} chapter ends under {c['fill_min_chapter_end']:.0%}", \
        f"text pages ≥ {c['fill_min']:.0%}; chapter ends ≥ {c['fill_min_chapter_end']:.0%}", ev


@gate("L4", "Widows, orphans, stranded heads", pdf_only=True)
def g_widow(D, c):
    ev = []
    SH = section_heads(D)
    first, last_pg = main_run(D)
    for k, p in enumerate(D.pages):
        if p.top is None or p.bottom is None or not first <= p.n <= last_pg:
            continue
        body = [it for it in p.items if it.kind == "p"]
        h = (p.bottom - p.top) or 1
        nxt = D.pages[k + 1] if k + 1 < len(D.pages) else None
        nbody = [it for it in nxt.items if it.kind == "p"] if nxt else []
        if body and body[0].nlines == 1 and body[0].text[:1].islower() and body[0].y0 < p.top + 0.2 * h:
            ev.append(f"p{p.n}: widow at top '{body[0].text[:50]}'")
        if body and nbody and body[-1].nlines == 1 and nbody[0].text[:1].islower() and body[-1].y1 > p.bottom - 0.12 * h \
                and not body[-1].text.rstrip().endswith((".", "!", "?", ":", "”", '"')):
            ev.append(f"p{p.n}: orphan line at foot '{body[-1].text[:50]}'")
        heads = [p.items[k] for pg, k, lvl, t in SH if pg == p.n]
        if heads:
            last = heads[-1]
            after = [it for it in p.items if it.kind in ("p", "f") and it.y0 > last.y1 - 1]
            if not after and last.y1 > p.top + 0.75 * h and not p.dark:
                ev.append(f"p{p.n}: heading stranded at foot '{last.text[:50]}'")
    st = "PASS" if len(ev) <= c["widows_orphans_max"] else "FAIL"
    return st, f"{len(ev)} found", f"≤ {c['widows_orphans_max']}", ev


@gate("L5", "Figures back to back")
def g_b2b(D, c):
    seq = []
    if D.kind == "pdf":
        widths = sorted(it.x1 - it.x0 for p in D.pages for it in p.items if it.kind == "p")
        tw = widths[int(len(widths) * 0.9)] if widths else 300
    first, last_pg = main_run(D)
    for p in D.pages:
        if not first <= p.n <= last_pg or p.dark:
            continue
        for it in p.items:
            if it.kind == "f":
                wide = D.kind == "html" or (it.x1 - it.x0) >= c["wide_fig_share"] * tw
                if wide:
                    seq.append(("f", p.n))
            elif it.kind == "p":
                seq.append(("p", len(it.text)))
    ev, last, gap = [], None, 0
    for kind, v in seq:
        if kind == "f":
            if last is not None and gap < c["fig_gap_chars"]:
                ev.append(f"p{last} → p{v}: {gap} chars of running text between")
            last, gap = v, 0
        else:
            gap += v
    return ("PASS" if not ev else "FAIL"), f"{len(ev)} pairs", f"≥ {c['fig_gap_chars']} chars of running text between wide figures", ev


@gate("L6", "Figure rate and text-only runs")
def g_rate(D, c):
    first, last = main_run(D)
    nofig = [p.n for p in D.pages if first <= p.n <= last and not any(it.kind == "f" for it in p.items) and not p.dark]
    runs, cur = [], []
    for n in nofig:
        if cur and n == cur[-1] + 1:
            cur.append(n)
        else:
            if cur:
                runs.append(cur)
            cur = [n]
    if cur:
        runs.append(cur)
    bad = [r for r in runs if len(r) > c["max_pages_without_figure"]]
    nf = sum(1 for p in D.pages for it in p.items if it.kind == "f")
    rate = 10 * nf / max(1, len(D.pages))
    ev = [f"pp{r[0]}-{r[-1]}: {len(r)} pages without a figure" for r in bad]
    ev.append(f"{nf} figures detected, {rate:.1f} per 10 pages (target {c['figures_per_10_pages']})")
    st = "FAIL" if bad else ("WARN" if rate < c["figures_per_10_pages"] else "PASS")
    return st, f"longest run {max((len(r) for r in runs), default=0)}; {rate:.1f} figs/10 pp", \
        f"runs ≤ {c['max_pages_without_figure']}; ≥ {c['figures_per_10_pages']} figs/10 pp", ev


@gate("L7", "Set-piece rhythm", pdf_only=True)
def g_setpiece(D, c):
    first, last = main_run(D)
    sp = [p.n for p in D.pages if first <= p.n <= last and (p.fig_cover >= c["set_piece_cover"] or (p.dark and p.fig_cover >= 0.25))]
    gaps = [b - a for a, b in zip(sp, sp[1:])]
    lo, hi = c["set_piece_gap"]
    bad = [(a, b) for a, b in zip(sp, sp[1:]) if not lo <= b - a <= hi]
    ev = [f"set pieces: {runs_text(sp)}"] + [f"gap p{a} → p{b} = {b - a}" for a, b in bad]
    st = "PASS" if not bad and sp else "FAIL"
    return st, f"{len(sp)} set pieces, gaps {min(gaps, default=0)}-{max(gaps, default=0)}", f"gaps {lo}-{hi} pages", ev


@gate("L8", "Dark-page spacing", pdf_only=True)
def g_dark(D, c):
    dk = [p.n for p in D.pages if p.dark]
    lo, hi = c["dark_gap"]
    bad = [(a, b) for a, b in zip(dk, dk[1:]) if not lo <= b - a <= hi]
    gaps = [b - a for a, b in zip(dk, dk[1:])]
    ev = [f"dark pages: {dk}"] + [f"gap p{a} → p{b} = {b - a}" for a, b in bad]
    if not dk:
        return "INFO", "no dark pages", f"gaps {lo}-{hi} if any", []
    return ("PASS" if not bad else "FAIL"), f"{len(dk)} dark, gaps {min(gaps, default=0)}-{max(gaps, default=0)}", f"gaps {lo}-{hi} pages", ev


@gate("L9", "Spreads", pdf_only=True)
def g_spreads(D, c):
    start = 2 if c["first_page_side"] == "right" else 1
    first, last = main_run(D)
    ev = []
    for a in range(start, len(D.pages), 2):
        if a < first or a + 1 > last:
            continue
        L, R = D.pages[a - 1], D.pages[a]
        if L.dark and R.dark:
            ev.append(f"pp{L.n}-{R.n}: two dark pages face each other")
        elif L.fig_cover >= c["set_piece_cover"] and R.fig_cover >= c["set_piece_cover"]:
            ev.append(f"pp{L.n}-{R.n}: two full-figure pages face each other")
        elif L.text_page and R.text_page and not L.figs and not R.figs and L.body_words + R.body_words >= c["grey_spread_words"]:
            ev.append(f"pp{L.n}-{R.n}: grey spread, {L.body_words + R.body_words} words and no figure")
    return ("PASS" if not ev else "WARN"), f"{len(ev)} spreads to look at", "no twin or grey spreads", ev


@gate("T1", "Numerals per 100 words")
def g_numerals(D, c):
    lim = c["numerals_per_100w"]
    allbody = " ".join(p.body_text for p in D.pages if not (D.back_start and p.n >= D.back_start))
    tot = metrics(allbody)["numerals_per_100w"]
    paras = []
    for p in D.pages:
        if D.back_start and p.n >= D.back_start:
            continue
        for t in p.body:
            w = len(WORD.findall(t))
            if w >= 40:
                r = 100 * len(NUMERAL.findall(t)) / w
                if r > lim * c["paragraph_factor"]:
                    paras.append((r, p.n, t[:60]))
    paras.sort(reverse=True)
    ev = []
    for a, b, ps in windows(D, c["window"]):
        m = metrics(" ".join(p.body_text for p in ps))
        if m["words"] > 100:
            ev.append(f"pp{a}-{b}: {m['numerals_per_100w']:.1f}")
    ev = ["by window: " + "; ".join(ev)] + [f"p{n}: {r:.1f}/100w '{t}…'" for r, n, t in paras]
    st = "PASS" if tot <= lim and not paras else ("FAIL" if tot > lim else "WARN")
    return st, f"{tot:.1f} per 100 words; {len(paras)} paragraphs over {lim * c['paragraph_factor']:.0f}", \
        f"≤ {lim} overall; no paragraph over {c['paragraph_factor']:g}×", ev


@gate("T2", "Repeated facts and sentences")
def g_repeat(D, c):
    rx = re.compile(r"[$€£¥]\s?\d[\d,]*(?:\.\d+)?(?:\s?(?:billion|trillion|million|bn|[BMTK]\b))?"
                    r"|\d[\d,]*(?:\.\d+)?\s?(?:billion|trillion|million)\s+[a-z]+"
                    r"|\d+(?:\.\d+)?\s?(?:per cent|%|times|×)"
                    r"|\b\d{1,3}(?:,\d{3})+\b")
    unit = {"billion": "B", "bn": "B", "trillion": "T", "million": "M", "per cent": "%", "times": "×"}
    num = collections.defaultdict(set)
    sent = collections.defaultdict(set)
    for p in D.pages:
        if D.back_start and p.n >= D.back_start:
            continue
        for m in rx.finditer(p.text):
            k = m.group(0).rstrip(".,")
            for a, b in unit.items():
                k = re.sub(r"\s?" + a + r"\b", b, k)
            k = k.replace(" ", "")
            digits = re.sub(r"\D", "", k).strip("0")
            if len(digits) < 2:  # $1 billion, 50%, 1,000: too common to mean one fact
                continue
            num[k].add(p.n)
        for s in sentences(p.body_text):
            key = " ".join(WORD.findall(s.lower()))
            if len(key.split()) >= 6:
                sent[key].add(p.n)
    rows = sorted(((k, sorted(v)) for k, v in num.items() if len(v) >= c["repeat_min_pages"] and max(v) - min(v) >= c["repeat_min_spread"]),
                  key=lambda r: (-min(4, len(re.sub(r"\D", "", r[0]).strip("0"))) - (2 if re.search(r"[BMT$€£%×]", r[0]) else 0), -len(r[1])))
    dup = sorted(((k, sorted(v)) for k, v in sent.items() if len(v) >= 2), key=lambda r: r[1][0])
    ev = [f"{k}: pages {v}" for k, v in rows] + [f"same sentence on pages {v}: '{k[:60]}'" for k, v in dup]
    st = "PASS" if not rows and not dup else "WARN"
    return st, f"{len(rows)} numbers on ≥{c['repeat_min_pages']} pages; {len(dup)} repeated sentences", \
        "each repeat is a listed callback (person rules)", ev


@gate("T3", "Repeated openings and headings")
def g_openings(D, c):
    date_first = re.compile(rf"^(On|In|By|From|At|Early|Late|Since)?\s*(the\s+)?(\d{{1,2}}(st|nd|rd|th)?\s+)?{MON}\b|^(On|In|By)\s+\d{{1,2}}\s+{MON}|^(On|In)\s+(19|20)\d\d\b", re.I)
    opens = []
    heads = collections.defaultdict(list)
    first, last = main_run(D)
    for pg, k, lvl, title in section_heads(D):
        if not first <= pg <= last:
            continue
        heads[re.sub(r"\s+", " ", title.lower().strip())].append(pg)
        found = None
        for P in D.pages[pg - 1:pg + 1]:
            for it in (P.items[k + 1:] if P.n == pg else P.items):
                if it.kind == "h" and P.n != pg:
                    break
                if it.kind == "p" and len(WORD.findall(it.text)) >= 6:
                    found = it
                    break
            if found:
                break
        if found:
            ss = sentences(found.text) or [found.text]
            opens.append((pg, title, ss[0], lvl))
    df = [o for o in opens if date_first.search(o[2].strip())]
    bylvl = collections.Counter(o[3] for o in df)

    def skel(s):
        out = []
        for w in s.split()[:4]:
            w2 = w.strip(",.;:")
            if w2.lower() in ("on", "in", "the", "a", "an", "by", "at", "for", "when", "after", "by", "it", "this", "that"):
                out.append(w2.lower())
            elif re.fullmatch(MON + r"\.?", w2, re.I):
                out.append("MONTH")
            elif re.search(r"\d", w2):
                out.append("#")
            elif w2[:1].isupper():
                out.append("Name")
            else:
                out.append(w2.lower())
        return " ".join(out)
    sk = collections.Counter(skel(o[2]) for o in opens)
    common = [(k, v) for k, v in sk.most_common() if v > c["skeleton_max"] and k.split()[0] not in ("Name", "the", "a") and ("#" in k or "MONTH" in k)]
    allp = [it.text for P in D.pages if first <= P.n <= last for it in P.items if it.kind == "p" and len(WORD.findall(it.text)) >= 12]
    pshare = sum(1 for t in allp if date_first.search(t.strip())) / max(1, len(allp))
    dupe = {k: v for k, v in heads.items() if len(v) > 1 and len(k) > 3}
    lv = ", ".join(f"level {k}: {v}" for k, v in sorted(bylvl.items()))
    share = len(df) / max(1, len(opens))
    ev = [f"all paragraphs: {pshare:.0%} open with a date"] + ([f"date-first by heading level: {lv}"] if lv else []) + [f"date-first: p{o[0]} '{o[2][:70]}'" for o in df[:10]] + \
         [f"opening shape '{k}' × {v}" for k, v in common] + [f"heading '{k}' on pages {v}" for k, v in dupe.items()]
    st = "PASS" if share <= c["date_first_share_max"] and not dupe and not common else ("FAIL" if share > c["date_first_share_max"] else "WARN")
    return st, f"{len(df)} of {len(opens)} section openings date-first ({share:.0%}); {len(dupe)} duplicate headings", \
        f"≤ {c['date_first_share_max']:.0%} date-first; no shape over {c['skeleton_max']}; unique headings", ev


@gate("T4", "Device and teaser overuse")
def g_device(D, c):
    lab = collections.defaultdict(set)
    for p in D.pages:
        if D.back_start and p.n >= D.back_start:
            continue
        for k in p.labels:
            lab[k].add(p.n)
    allow = {re.sub(r"[^A-Za-z]", "", a).upper() for a in c["device_allow"]}
    rows, bad = [], []
    for k, v in sorted(lab.items(), key=lambda kv: -len(kv[1])):
        if len(v) < 4:
            continue
        gap = len(D.pages) / len(v)
        flag = len(v) >= c["device_min_count"] and gap < c["device_min_gap_pages"] and k not in allow
        rows.append(f"{k}: on {len(v)} pages, one every {gap:.1f}" + ("  ← over the limit" if flag else ""))
        if flag:
            bad.append(k)
    here = [p.n for p in D.pages for s in sentences(p.text) if re.match(r"(Here is|Here's|Here are|The next page|Turn the page|Next, )", s)]
    rows.append(f"hand-off sentences ('Here is…', 'The next page…'): {len(here)} on pages {runs_text(set(here))}")
    return ("PASS" if not bad else "FAIL"), f"{len(bad)} devices more often than every {c['device_min_gap_pages']} pages",         f"each recurring label ≥ {c['device_min_gap_pages']} pages apart, or allowed", rows[:30]


@gate("T5", "Jargon before definition")
def g_jargon(D, c):
    skip = set(c["acronym_skip"])
    first, count, defined = {}, collections.Counter(), {}
    acr = re.compile(r"\b[A-Z][A-Z0-9&]*[A-Z][A-Z0-9]*s?\b")
    terms = [t for t in c["terms"]]
    for p in D.pages:
        for s in sentences(p.body_text):
            found = {m.group(0).rstrip("s") if m.group(0).endswith("s") and m.group(0)[:-1].isupper() else m.group(0) for m in acr.finditer(s)}
            found = {a for a in found if sum(ch.isupper() for ch in a) >= 2 and a not in skip and len(a) <= 7 and a.lower() not in STOP}
            found |= {t for t in terms if re.search(r"\b" + re.escape(t) + r"\b", s, re.I)}
            for a in found:
                count[a] += 1
                e = re.escape(a)
                cue = re.search(rf"\(\s*{e}\b|\b{e}\s*\(|\b{e}\b,?\s+(is|are|was|means|stands for|short for|or|—|-)\s|(called|known as|named|dubbed)\s+(the\s+|an?\s+)?{e}\b|\b{e}\b[^.]{{0,40}}(meaning|which (is|means))", s, re.I)
                if a not in first:
                    first[a] = p.n
                if cue and a not in defined:
                    defined[a] = p.n
    bad = sorted((first[a], a) for a in first if count[a] >= 2 and (a not in defined or defined[a] > first[a]))
    ev = [f"{a}: first used p{n} ({count[a]} uses), " + (f"defined p{defined[a]}" if a in defined else "no definition found") for n, a in bad]
    return ("PASS" if not bad else "WARN"), f"{len(bad)} terms used before any definition", \
        "0 (acronyms auto; add words in 'terms'; a person confirms)", ev


@gate("T6", "Reading level and sentence drift")
def g_grade(D, c):
    allbody = " ".join(p.body_text for p in D.pages if not (D.back_start and p.n >= D.back_start))
    m = metrics(allbody)
    rows, hi = [], []
    for a, b, ps in windows(D, c["window"]):
        mm = metrics(" ".join(p.body_text for p in ps))
        if mm["words"] < 150:
            continue
        rows.append((a, b, mm))
        if mm["fk_grade"] > c["grade_max"] + c["grade_window_slack"]:
            hi.append(f"pp{a}-{b}: grade {mm['fk_grade']:.1f}")
    third = max(1, len(rows) // 3)
    s1 = statistics.mean(r[2]["sentence_words"] for r in rows[:third]) if rows else 0
    s3 = statistics.mean(r[2]["sentence_words"] for r in rows[-third:]) if rows else 0
    drift = s3 - s1
    ev = ["by window (grade / words per sentence): " + "; ".join(f"pp{a}-{b} {mm['fk_grade']:.1f}/{mm['sentence_words']:.1f}" for a, b, mm in rows)] + hi
    ev.append(f"sentence length first third {s1:.1f}, last third {s3:.1f}, drift {drift:+.1f}")
    bad = m["fk_grade"] > c["grade_max"] or hi or drift > c["sentence_drift_max"]
    return ("FAIL" if m["fk_grade"] > c["grade_max"] else ("WARN" if bad else "PASS")), \
        f"grade {m['fk_grade']:.1f}, {m['sentence_words']:.1f} words/sentence, drift {drift:+.1f}", \
        f"grade ≤ {c['grade_max']}; windows ≤ +{c['grade_window_slack']:g}; drift ≤ +{c['sentence_drift_max']:g}", ev


@gate("T7", "Technical gradient")
def g_gradient(D, c):
    if c["tech_terms"]:
        rx = re.compile(r"\b(" + "|".join(c["tech_terms"]) + r")\b", re.I)
        label = "listed terms"
    else:
        rx = re.compile(r"\d[\d,.]*\s?(%|per cent|bits?|bytes?|[KMGTP]B|ms|GHz|MHz|[kMG]W|nm|mm|kg|tokens?|parameters?|FLOPs?|×|x\b)|[=≈√Σ∝]|\b[A-Z]{2,6}s?\b")
        label = "units, equation marks, acronyms"
    rows = []
    for a, b, ps in windows(D, c["window"]):
        t = " ".join(p.body_text for p in ps)
        w = len(WORD.findall(t))
        if w >= 150:
            rows.append((a, b, 100 * len(rx.findall(t)) / w))
    if len(rows) < 3:
        return "SKIP", "too few pages", "", []
    xs = list(range(len(rows)))
    ys = [r[2] for r in rows]
    mx, my = statistics.mean(xs), statistics.mean(ys)
    slope = sum((x - mx) * (y - my) for x, y in zip(xs, ys)) / max(1e-9, sum((x - mx) ** 2 for x in xs))
    third = max(1, len(rows) // 3)
    first, last = statistics.mean(ys[:third]), statistics.mean(ys[-third:])
    peak = rows[ys.index(max(ys))]
    ev = ["per 100 words of running text (" + label + "): " + "; ".join(f"pp{a}-{b} {v:.2f}" for a, b, v in rows),
          f"first third {first:.2f}, last third {last:.2f}, slope {slope:+.3f} per window, peak pp{peak[0]}-{peak[1]}"]
    if c["gradient"] == "rising":
        st = "PASS" if last >= first and slope >= 0 else "FAIL"
    elif c["gradient"] == "flat":
        st = "PASS" if abs(last - first) <= 0.25 * max(first, 1e-9) else "WARN"
    else:
        st = "INFO"
    return st, f"first third {first:.2f} → last third {last:.2f}", f"shape: {c['gradient']}", ev


@gate("T8", "People on the page")
def g_people(D, c):
    rows, bad = [], []
    for a, b, ps in windows(D, c["window"] * 2):
        m = metrics(" ".join(p.body_text for p in ps))
        if m["words"] < 300:
            continue
        rows.append(f"pp{a}-{b} {m['said_per_1000w']:.1f}")
        if m["said_per_1000w"] < c["said_per_1000w_min"]:
            bad.append(f"pp{a}-{b}")
    ev = ["speech verbs per 1,000 words: " + "; ".join(rows)] + ([f"under {c['said_per_1000w_min']}: {', '.join(bad)}"] if bad else [])
    return ("PASS" if not bad else "WARN"), f"{len(bad)} of {len(rows)} 20-page windows thin on people", \
        f"≥ {c['said_per_1000w_min']} speech verbs per 1,000 words in every window", ev


@gate("T9", "Banned words and tells")
def g_banned(D, c):
    hits = collections.defaultdict(list)
    for p in D.pages:
        for b in c["banned"]:
            for m in re.finditer(b, p.text, re.I):
                hits[b].append(p.n)
    ev = [f"/{b}/: pages {sorted(set(v))}" for b, v in hits.items()]
    tot = sum(len(v) for v in hits.values())
    return ("PASS" if not tot else "WARN"), f"{tot} hits", "0", ev


@gate("T10", "Caption length", pdf_only=True)
def g_caption(D, c):
    ev = []
    for p in D.pages:
        for f in p.figs:
            for it in p.items:
                letters = sum(ch.isalpha() for ch in it.text) / max(1, len(it.text))
                if it.kind == "o" and f[3] - 2 <= it.y0 <= f[3] + 40 and it.x0 < f[2] and it.x1 > f[0] and it.nlines > c["caption_lines_max"] \
                        and len(it.text.split()) >= 8 and letters >= 0.6 and len(it.text) / it.nlines >= 30:
                    ev.append(f"p{p.n}: {it.nlines} lines '{it.text[:50]}…'")
    return ("PASS" if not ev else "WARN"), f"{len(ev)} captions over {c['caption_lines_max']} lines", \
        f"≤ {c['caption_lines_max']} lines: what to see, then the source", ev


@gate("I1", "Unresolved references and placeholders")
def g_placeholders(D, c):
    rx = re.compile(r"\?\?|\[\[|\]\]|\{\{|\}\}|\[missing|Error! Reference|\bTODO\b|\bFIXME\b|\bTK\b|\bXXX\b|lorem ipsum|\[object Object\]|\bNaN\b|\bundefined\b|\[citation needed\]|\[\d+\?\]|(?-i:\bFILL\b)", re.I)
    ev = []
    for p in D.pages:
        for m in rx.finditer(p.text):
            ev.append(f"p{p.n}: '{p.text[max(0, m.start() - 25):m.end() + 25]}'")
    for f, line, t in SRC_HITS.get("I1", []):
        ev.append(f"{f}:{line}: '{t}'")
    return ("PASS" if not ev else "FAIL"), f"{len(ev)} found", "0", ev


@gate("I2", "Hard-coded page numbers")
def g_pagerefs(D, c):
    rx = re.compile(r"\b(?:pp?\.\s?|[Pp]ages?\s)(\d{1,4})(?:\s?[-–]\s?(\d{1,4}))?\b(?![,.]?\d)")
    n = len(D.pages)
    out, unlinked, total = [], [], 0
    for p in D.pages:
        for m in rx.finditer(p.text):
            total += 1
            a = int(m.group(1))
            if 1900 <= a <= 2100 and not re.match(r"pp?\.", m.group(0)):
                continue
            b = int(m.group(2)) if m.group(2) else a
            if a > n or b > n or a < 1:
                out.append(f"p{p.n}: '{m.group(0)}' points past the last page ({n})")
            elif D.kind == "pdf" and not any(l.get("kind") in (1, 4) for l in p.links):
                unlinked.append(p.n)
            elif D.kind == "html":
                unlinked.append(p.n)
    src = SRC_HITS.get("I2", [])
    ev = out + [f"{f}:{line}: typed page number '{t}'" for f, line, t in src]
    if unlinked:
        ev.append(f"{len(unlinked)} page references with no link on their page (build-made or typed? check): pages {runs_text(set(unlinked))}")
    st = "FAIL" if out or src else ("WARN" if unlinked else "PASS")
    return st, f"{total} references; {len(out)} out of range; {len(src)} typed in sources", "every page number made by the build", ev


@gate("I3", "Leaked build tags, paths and hidden text")
def g_leaks(D, c):
    dirs = "|".join(map(re.escape, c["repo_dirs"]))
    hard = re.compile(r"[A-Za-z]:[\\/][\w .-]+[\\/]|file://|localhost:\d+|<!--|-->|</?(?:div|span|p|section|figure|img)\b|\{\{|\}\}|\[\[|\]\]"
                      r"|\b([A-Z]{3,})\S{2,}\1\b|(?:^|[\s(])(?:" + dirs + r")/[\w./-]+")
    soft = re.compile(r"\b[\w-]+(?:/[\w.-]+)*\.(?:md|py|ipynb|mjs|yaml|yml|json|csv)\b")
    ev, check, hid = [], [], collections.Counter()
    for p in D.pages:
        for h in p.hidden:
            if h.strip():
                hid[h.strip()[:50]] += 1
        for m in hard.finditer(p.text):
            ev.append(f"p{p.n}: '{m.group(0).strip()[:60]}'")
        for m in soft.finditer(p.text):
            if not hard.search(m.group(0)):
                check.append(f"p{p.n} '{m.group(0)[:40]}'")
        for cr, t, sz in p.lowc:
            if cr < 1.2:
                ev.append(f"p{p.n}: text in the background colour '{t}'")
    nh = sum(hid.values())
    if nh:
        ev = [f"{nh} invisible text runs in the text layer (search, copy and ebooks will show them), e.g. " +
              ", ".join(f"'{k}'" for k, _ in hid.most_common(3))] + ev
    for f, line, t in SRC_HITS.get("I3", []):
        ev.append(f"{f}:{line}: '{t}'")
    if check:
        ev.append(f"{len(check)} file names in the text, fine if the text is about them: " + "; ".join(check[:8]))
    nv = len(ev) - (1 if nh else 0) - (1 if check else 0)
    st = "FAIL" if nh or nv else ("WARN" if check else "PASS")
    if st != "FAIL" and getattr(D, "styled", False):
        ev.append("visibility set by stylesheets or classes is not read here: render to PDF and rerun, or record a manual result")
        st = "UNVERIFIED"
    return st, f"{nh} hidden runs, {nv} leaks, {len(check)} file names to check", "0 hidden, 0 leaks", ev


@gate("I4", "Facts dated after their part's range")
def g_dates(D, c):
    if not c["ranges"]:
        return "SKIP", "no part ranges in config", "set 'ranges' to run", []
    n = len(D.pages)
    pats = [(re.compile(rf"\b(\d{{1,2}})\s+{MON}\.?,?\s+((?:19|20)\d\d)\b"), "dmy"),
            (re.compile(rf"\b{MON}\.?\s+(\d{{1,2}}),?\s+((?:19|20)\d\d)\b"), "mdy"),
            (re.compile(rf"\b{MON}\s+((?:19|20)\d\d)\b"), "my"),
            (re.compile(rf"\b(\d{{1,2}})\s+{MON}\b(?!\.?,?\s+(?:19|20)\d\d)"), "dm")]
    exempt = re.compile(r"\b(later|afterwards?|since then|by then|until|would|will|forecast|expected|scheduled|planned|due|as of|in the end|eventually|reported in|published in|filed in)\b", re.I)
    ev = []
    for r in c["ranges"]:
        pages = parse_pages(r["pages"], n)
        end = datetime.date.fromisoformat(r["end"])
        start = datetime.date.fromisoformat(r["start"]) if r.get("start") else None
        for p in D.pages:
            if p.n not in pages:
                continue
            text = " ".join(it.text for it in p.items if it.kind in ("p", "h"))
            for s in sentences(text) or [text]:
                if exempt.search(s):
                    continue
                for rx, kind in pats:
                    for m in rx.finditer(s):
                        g = m.groups()
                        try:
                            if kind == "dmy":
                                d = datetime.date(int(g[2]), MONTHS[g[1][:3].lower()], int(g[0]))
                            elif kind == "mdy":
                                d = datetime.date(int(g[2]), MONTHS[g[0][:3].lower()], int(g[1]))
                            elif kind == "my":
                                d = datetime.date(int(g[1]), MONTHS[g[0][:3].lower()], 1)
                            else:
                                if not start or start.year != end.year:
                                    continue
                                d = datetime.date(end.year, MONTHS[g[1][:3].lower()], int(g[0]))
                        except (ValueError, KeyError):
                            continue
                        if d > end:
                            ev.append(f"p{p.n} ({r.get('label', r['pages'])}, ends {end}): '{m.group(0)}' in '{s[:70]}…'")
    ev = list(dict.fromkeys(ev))
    return ("PASS" if not ev else "FAIL"), f"{len(ev)} dates past the range", "0, unless the sentence says 'later'", ev


@gate("I5", "Sources missing")
def g_sources(D, c):
    cue = re.compile(r"\b(Source|Sources|Data|Credit|Photo|Image|Illustration|Our (?:computation|estimate|arithmetic|calculation)|Computed|Redrawn|Adapted)\b", re.I)
    miss = [p.n for p in D.pages if any(it.kind == "f" for it in p.items) and not cue.search(p.text) and not p.dark]
    ev = [f"pages with a figure and no source line: {runs_text(miss)}"] if miss else []
    need = c["sources_section"]
    if need and not D.back_heading_page:
        ev.append("no sources or notes section found (heading like 'Sources', 'Notes', 'References')")
    gone = need and not D.back_heading_page
    st = "PASS" if not miss and not gone else ("FAIL" if len(miss) > 0.1 * max(1, len(D.pages)) or gone else "WARN")
    return st, f"{len(miss)} figure pages with no source cue",         "every figure has a source line" + ("; a sources section exists" if need else ""), ev


@gate("I6", "Dead links and contents entries")
def g_links(D, c):
    n = len(D.pages)
    ev = []
    if D.kind == "pdf":
        for p in D.pages:
            for l in p.links:
                k = l.get("kind")
                if k == 1 and not (0 <= l.get("page", -1) < n):
                    ev.append(f"p{p.n}: internal link to page {l.get('page', -1) + 1}")
                if k == 2 and not re.match(r"(https?|mailto|ftp):", l.get("uri", "")):
                    ev.append(f"p{p.n}: odd link '{l.get('uri', '')[:60]}'")
        for lvl, title, pg in D.toc:
            if not 1 <= pg <= n:
                ev.append(f"bookmark '{title[:40]}' points to page {pg}")
    else:
        ids = D.html.ids
        for h in D.html.hrefs:
            if h.startswith("#") and len(h) > 1 and h[1:] not in ids:
                ev.append(f"anchor {h} has no target")
            elif h.startswith(("javascript:", "file:")) or h.strip() in ("", "#"):
                ev.append(f"odd link '{h[:60]}'")
    return ("PASS" if not ev else "FAIL"), f"{len(ev)} dead", "0", ev


@gate("I7", "Fonts embedded", pdf_only=True)
def g_fonts(D, c):
    ev, t3 = [], []
    for (name, ext, typ), pages in D.fonts.items():
        if typ == "Type3":
            t3.append(name or "?")
        elif ext == "n/a":
            ev.append(f"'{name}' ({typ}) not embedded, pages {runs_text(set(pages))}")
    if t3:
        ev.append(f"{len(t3)} Type3 fonts (glyphs drawn as pictures: fine on screen, ask the printer)")
    return ("PASS" if not any("not embedded" in e for e in ev) else "FAIL"), \
        f"{sum(1 for e in ev if 'not embedded' in e)} not embedded", "every font embedded", ev


@gate("I8", "Long quotes")
def g_quotes(D, c):
    rx = re.compile(r"“([^”“]{10,600})”|(?:(?<=\s)|^)\"([^\"]{10,400})\"(?=[\s.,;:!?)]|$)")
    ev = []
    for p in D.pages:
        for m in rx.finditer(p.text):
            q = m.group(1) or m.group(2)
            w = len(q.split())
            if w > c["quote_words_max"]:
                ev.append(f"p{p.n}: {w} words '{q[:50]}…'")
    return ("PASS" if not ev else "WARN"), f"{len(ev)} quotes over {c['quote_words_max']} words", \
        f"≤ {c['quote_words_max']} words, unless public domain or licensed", ev


@gate("V1", "Label overlap", pdf_only=True)
def g_overlap(D, c):
    ev = []
    for p in D.pages:
        ss = sorted((s for s in p.spans if s[6] != "band" and len(s[0].strip()) > 1 and s[7]), key=lambda s: s[4][1])
        hits = 0
        for i, a in enumerate(ss):
            ah = a[4][3] - a[4][1]
            a0, a1 = a[4][1] + 0.25 * ah, a[4][3] - 0.25 * ah
            for b in ss[i + 1:]:
                bh = b[4][3] - b[4][1]
                b0, b1 = b[4][1] + 0.25 * bh, b[4][3] - 0.25 * bh
                if b0 > a1:
                    break
                if a[5] == b[5]:
                    continue
                ix = min(a[4][2], b[4][2]) - max(a[4][0], b[4][0])
                iy = min(a1, b1) - max(a0, b0)
                if ix <= 0 or iy <= 0:
                    continue
                small = min((a[4][2] - a[4][0]) * (a1 - a0), (b[4][2] - b[4][0]) * (b1 - b0))
                if small > 0 and ix * iy / small >= c["overlap_share"]:
                    hits += 1
                    if hits <= 2:
                        ev.append(f"p{p.n}: '{a[0].strip()[:25]}' × '{b[0].strip()[:25]}'")
    return ("PASS" if not ev else "FAIL"), f"{len(ev)} overlaps (vector text only)", "0", ev


@gate("V2", "Contrast", pdf_only=True)
def g_contrast(D, c):
    pages = [p for p in D.pages if p.lowc]
    tot = sum(len(p.lowc) for p in pages)
    ev = [f"p{p.n}: {len(p.lowc)} spans, worst {min(p.lowc)[0]}:1 '{min(p.lowc)[1]}' at {min(p.lowc)[2]} pt" for p in pages]
    return ("PASS" if not tot else "FAIL"), f"{tot} spans on {len(pages)} pages", \
        f"≥ {c['contrast_min']}:1, ≥ {c['contrast_min_large']}:1 at 18 pt, or 14 pt bold", ev


@gate("V3", "Image credits and licences", pdf_only=True)
def g_credits(D, c):
    cue = re.compile(r"(Photo|©|\(c\)|Credit|CC[ -]?BY|CC0|Creative Commons|licen[cs]|Wikimedia|public domain|courtesy|Getty|Reuters|AP Photo|Image:|Illustration|Source|Rendered|Our (drawing|render))", re.I)
    miss = [p.n for p in D.pages if p.images and not cue.search(p.text)]
    ev = [f"pages with a raster image and no credit or source: {runs_text(miss)}"] if miss else []
    ev.append(f"{sum(len(p.images) for p in D.pages)} raster images on {sum(1 for p in D.pages if p.images)} pages: list each in the image ledger with its licence")
    return ("PASS" if not miss else "WARN"), f"{len(miss)} image pages with no credit", "every image credited; licence in the ledger", ev


@gate("V4", "Image resolution", pdf_only=True)
def g_ppi(D, c):
    low = []
    for p in D.pages:
        for ppi, r, x in p.images:
            if ppi < c["min_ppi"]:
                low.append((ppi, p.n, (r[2] - r[0]) / 72))
    low.sort()
    hard = [l for l in low if l[0] < c["min_ppi_hard"]]
    ev = [f"p{n}: {ppi:.0f} ppi at {w:.1f} in wide" for ppi, n, w in low]
    st = "FAIL" if hard else ("WARN" if low else "PASS")
    return st, f"{len(low)} images under {c['min_ppi']} ppi, {len(hard)} under {c['min_ppi_hard']}", \
        f"≥ {c['min_ppi']} ppi for print (hard floor {c['min_ppi_hard']})", ev


@gate("V5", "Accent discipline", pdf_only=True)
def g_accent(D, c):
    bad = [(p.n, p.accents) for p in D.pages if p.accents > c["accent_hues_max"]]
    ev = [f"p{n}: {k} saturated hues in vector art" for n, k in bad]
    return ("PASS" if not bad else "WARN"), f"{len(bad)} pages over {c['accent_hues_max']} hues", \
        f"≤ {c['accent_hues_max']} saturated hues per page (raster art not checked)", ev


@gate("R1", "Addictive-book benchmark (counts)")
def g_bench(D, c):
    body = " ".join(p.body_text for p in D.pages if not (D.back_start and p.n >= D.back_start))
    me = metrics(body)
    rows = [("this work", me)] + BENCH
    hdr = "| text | words | numerals/100w | speech verbs/1000w | words/sentence | grade | quotes/1000w |"
    ev = [hdr, "|---|---|---|---|---|---|---|"] + [
        f"| {n} | {m['words']} | {m['numerals_per_100w']:.1f} | {m['said_per_1000w']:.1f} | {m['sentence_words']:.1f} | {m['fk_grade']:.1f} | {m['quotes_per_1000w']:.1f} |"
        for n, m in rows]
    if not BENCH:
        return "INFO", f"{me['numerals_per_100w']:.1f} numerals/100w, {me['said_per_1000w']:.1f} speech verbs/1000w", \
            "pass --bench BOOK to compare; the persona review does the rest", ev
    bn = statistics.mean(m["numerals_per_100w"] for _, m in BENCH)
    lim = bn * c["bench_numeral_factor"]
    return ("PASS" if me["numerals_per_100w"] <= lim else "FAIL"), f"{me['numerals_per_100w']:.1f} vs benchmark {bn:.1f} numerals/100w", \
        f"≤ {c['bench_numeral_factor']:g}× the benchmark", ev


@gate("R2", "Browse and put-down test")
def g_browse(D, c):
    return "MANUAL", "owner", "the owner's call after reading the bookshop browser's notes (references/10-quality-gates-and-reviewers.md 10.4)", \
        ["run the bookshop browser on contact sheets from --sheets, then record the owner's result under \"manual\""]


SRC_HITS = {}
BENCH = []


def scan_sources(folder):
    """Typed page numbers, placeholders and leaked paths in Markdown sources (build links like {{p:..}} are fine)."""
    pats = {"I2": re.compile(r"(?<![{:\w])\b(?:pp?\.|pages?)\s?\d{1,4}\b", re.I),
            "I1": re.compile(r"\bTODO\b|\bFIXME\b|\bTK\b|\bXXX\b|\?\?\?|\bFILL\b"),
            "I3": re.compile(r"(?:caption|source|credit)[^\n]{0,80}\b(?:research|drafts|build|chapters)/[\w./-]+", re.I)}
    for f in sorted(pathlib.Path(folder).rglob("*.md")):
        for k, line in enumerate(f.read_text(encoding="utf-8", errors="replace").splitlines(), 1):
            for gid, rx in pats.items():
                for m in rx.finditer(line):
                    SRC_HITS.setdefault(gid, []).append((f.relative_to(folder).as_posix(), k, m.group(0)[:60]))


# ---------------------------------------------------------------- contact sheets

def contact_sheets(pdf_path, out_dir, sheets=1, seed=None, spreads=False, width_px=2576, first_left=False):
    """Same sampler as contact_sheet.py (loaded from this folder), so both draw the same pages for a seed."""
    import importlib.util
    spec = importlib.util.spec_from_file_location("contact_sheet", pathlib.Path(__file__).with_name("contact_sheet.py"))
    cs = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(cs)
    cs.pymupdf = pymupdf
    return cs.page_sheets(pdf_path, out_dir, sheets, seed, spreads, width_px, first_left=first_left)


# ---------------------------------------------------------------- main

def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("output", nargs="?")
    ap.add_argument("--config")
    ap.add_argument("--report")
    ap.add_argument("--src")
    ap.add_argument("--bench", nargs="*", default=[])
    ap.add_argument("--sheets", type=int, default=0)
    ap.add_argument("--spreads", action="store_true")
    ap.add_argument("--seed", type=int)
    ap.add_argument("--init")
    ap.add_argument("--form", choices=sorted(PACKS), help="starter pack for --init")
    ap.add_argument("--force", action="store_true", help="let --init overwrite an existing file")
    ap.add_argument("--html", action="store_true", help="--init for an HTML-only output: PDF-only gates off")
    a = ap.parse_args(argv)
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    if a.init:
        dst = pathlib.Path(a.init)
        if dst.exists() and not a.force:
            print(f"{dst} exists: not overwritten (add --force to replace it)", file=sys.stderr)
            return 2
        pack = dict(DEFAULTS, **PACKS.get(a.form or "", {}))
        pack["actions"] = dict(DEFAULTS["actions"], **{g: "off" for g in pack.pop("skip")})
        pack["skip"] = []
        if a.html:
            pack["actions"].update({g: "off" for g, _, pdf_only, _ in GATES if pdf_only})
        dst.write_text(json.dumps(pack, indent=1), encoding="utf-8")
        print(f"wrote {dst}" + (f" with the {a.form} starter pack" if a.form else ""))
        return 0
    if not a.output or not pathlib.Path(a.output).exists():
        ap.print_usage()
        return 2
    out = pathlib.Path(a.output)
    if out.suffix.lower() not in (".pdf", ".html", ".htm", ".xhtml"):
        print(f"{out.name}: give a .pdf or .html output (render other formats to one of these first)", file=sys.stderr)
        return 2
    cfg = dict(DEFAULTS)
    try:
        if a.config:
            user = json.loads(pathlib.Path(a.config).read_text(encoding="utf-8"))
            if not isinstance(user, dict):
                raise ValueError("the top level must be an object")
            unknown = sorted(k for k in user if k not in DEFAULTS and not k.startswith("_"))
            if unknown:
                print(f"warning: unknown config keys ignored by the checker: {', '.join(unknown)}", file=sys.stderr)
            cfg.update(user)
            cfg["actions"] = dict(DEFAULTS["actions"], **user.get("actions", {}))
        for k in ("actions", "manual", "waivers"):
            if not isinstance(cfg[k], dict):
                raise ValueError(f'"{k}" must be an object keyed by gate id')
        if not isinstance(cfg["skip"], list):
            raise ValueError('"skip" must be a list of gate ids')
        ids = {g[0] for g in GATES}
        bad_ids = sorted({g for k in ("actions", "manual", "waivers") for g in cfg[k] if g not in ids} |
                         {g for g in cfg["skip"] if g not in ids})
        if bad_ids:
            print(f"warning: unknown gate ids in the config: {', '.join(bad_ids)}", file=sys.stderr)
        for g, v in cfg["actions"].items():
            if v not in ("block", "warn", "off"):
                raise ValueError(f"action for {g} must be block, warn or off, not {v!r}")
        for g, m in cfg["manual"].items():
            if not isinstance(m, dict) or m.get("result") not in ("PASS", "FAIL"):
                raise ValueError(f"manual {g}: needs result PASS or FAIL")
        today = datetime.date.today()
        for g, w in cfg["waivers"].items():
            if not isinstance(w, dict) or not w.get("reason") or not (w.get("output") or w.get("until")):
                raise ValueError(f"waiver {g}: needs a reason and an output name or an until date")
            if w.get("until"):
                datetime.date.fromisoformat(w["until"])
    except (OSError, ValueError, TypeError) as e:
        print(f"config {a.config or 'defaults'}: {e}", file=sys.stderr)
        return 2
    cfg["_act"] = lambda g: "off" if g in cfg["skip"] else cfg["actions"].get(g, "block")
    t0 = datetime.datetime.now()
    try:
        if out.suffix.lower() == ".pdf" and pymupdf is None:
            raise BadInput("PDF checks need pymupdf: pip install pymupdf")
        D = load_pdf(out, cfg) if out.suffix.lower() == ".pdf" else load_html(out, cfg)
        if a.src:
            if not pathlib.Path(a.src).is_dir():
                raise BadInput(f"--src {a.src}: not a folder")
            scan_sources(a.src)
        for b in a.bench:
            if not pathlib.Path(b).is_file():
                raise BadInput(f"--bench {b}: not found")
            BENCH.append((pathlib.Path(b).stem[:30], metrics(load_any_text(b))))
    except BadInput as e:
        print(str(e), file=sys.stderr)
        return 2
    results = []
    for gid, name, pdf_only, fn in GATES:
        act = cfg["_act"](gid)
        if act == "off":
            results.append((gid, name, "OFF", act, "switched off in the grill", "", []))
            continue
        if pdf_only and D.kind != "pdf":
            st, meas, thr, ev = "UNVERIFIED", "not run on HTML", "", ["render to PDF and rerun, or record a manual result"]
        else:
            try:
                st, meas, thr, ev = fn(D, cfg)
            except Exception as e:  # a broken gate is reported, never hidden
                st, meas, thr, ev = "UNVERIFIED", f"gate error {type(e).__name__}: {e}", "", ["fix the config or the input, or record a manual result"]
        if st == "MANUAL":
            st = "UNVERIFIED"
        m = cfg["manual"].get(gid)
        if m and st in ("UNVERIFIED", "INFO"):
            st = m["result"]
            meas = f"manual: {m['result']} by {m.get('by', '?')} {m.get('date', '')}".strip()
            ev = ([m["note"]] if m.get("note") else []) + ev
        w = cfg["waivers"].get(gid)
        if w and st in ("FAIL", "WARN", "UNVERIFIED"):
            live = (not w.get("output") or w["output"] == out.name) and \
                   (not w.get("until") or datetime.date.fromisoformat(w["until"]) >= datetime.date.today())
            if live:
                ev = [f"waived from {st} by {w.get('by', '?')}: {w['reason']}"] + ev
                st = "WAIVED"
            else:
                ev = [f"waiver not applied (it covers {w.get('output') or 'any output'} until {w.get('until') or 'no date'})"] + ev
        results.append((gid, name, st, act, meas, thr, ev))
    rp = pathlib.Path(a.report) if a.report else out.parent / "report.md"
    rp.parent.mkdir(parents=True, exist_ok=True)
    sheets = []
    if a.sheets and D.kind == "pdf":
        seed = a.seed if a.seed is not None else int(t0.timestamp()) % 100000
        sheets = contact_sheets(out, rp.parent / "sheets", a.sheets, seed, a.spreads,
                                first_left=cfg["first_page_side"] == "left")
    counts = collections.Counter(r[2] for r in results)
    blocking = [g for g, _, st, act, *_ in results if act == "block" and
                (st in ("FAIL", "UNVERIFIED") or (st == "WARN" and cfg["warn_as_fail"]))]
    rep = [f"# sigmacreatetext check: {out.name}", "",
           f"Checked {t0:%Y-%m-%d %H:%M} · {len(D.pages)} {'pages' if D.kind == 'pdf' else 'screen pages of ' + str(cfg['screen_page_words']) + ' words'} · " +
           (f"running text detected as {D.body_family} {D.body_size} pt" if D.kind == "pdf" else "HTML blocks") + " · back matter from "
           f"{'p' + str(D.back_heading_page) if D.back_heading_page else 'not found'} · config {a.config or 'defaults'}", "",
           "**" + " · ".join(f"{k} {counts[k]}" for k in ("FAIL", "UNVERIFIED", "WARN", "WAIVED", "PASS", "INFO", "OFF") if counts[k]) + "**",
           "", ("**RELEASE: blocked by " + ", ".join(blocking) + "**") if blocking else "**RELEASE: no blocking gate failed or unverified**", "",
           "| Gate | Check | Action | Result | Measured | Threshold |", "|---|---|---|---|---|---|"]
    rep += [f"| {g} | {n} | {act} | {st} | {m} | {t} |" for g, n, st, act, m, t, _ in results]
    rep += ["", "## Evidence", ""]
    for g, n, st, act, m, t, ev in results:
        if not ev or st == "OFF":
            continue
        rep.append(f"**{g} {n}: {st}**")
        cap = cfg["detail_lines"] if g != "R1" else 99
        rep += [e if e.startswith("|") else f"- {e}" for e in ev[:cap]]
        if len(ev) > cap:
            rep.append(f"- … {len(ev) - cap} more")
        rep.append("")
    if sheets:
        rep += ["## Contact sheets", ""] + [f"- {f.name}: pages {p}" for f, p in sheets] + [""]
    rp.write_text("\n".join(rep), encoding="utf-8")
    with open(rp.with_name(rp.stem + "_pages.csv"), "w", newline="", encoding="utf-8") as fh:
        w = csv.writer(fh)
        w.writerow(["page", "body_words", "numerals_per_100w", "fill", "dark", "figures", "fig_cover", "first_heading"])
        for p in D.pages:
            m = metrics(p.body_text)
            h = next((it.text[:40] for it in p.items if it.kind == "h"), "")
            w.writerow([p.n, m["words"], round(m["numerals_per_100w"], 1), "" if p.fill is None else round(p.fill, 2),
                        p.dark, sum(1 for it in p.items if it.kind == "f"), round(p.fig_cover, 2), h])
    print("\n".join(rep[:len(results) + 11]))
    print(f"\nwrote {rp} ({(datetime.datetime.now() - t0).seconds}s)")
    return 1 if blocking else 0


if __name__ == "__main__":
    sys.exit(main())

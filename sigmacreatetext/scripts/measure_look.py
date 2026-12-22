#!/usr/bin/env python3
"""measure_look.py: measure a sample PDF's look for DESIGN.md (the sample route). Needs pymupdf and Pillow.
usage: python measure_look.py sample.pdf
Prints trim, body size, the type scale as ratios of body, margins (median per page), top fonts and text
colours, and the palette by page area. Read the palette by role: the largest area is the ground, the
darkest frequent colour is ink, a saturated colour under 5 percent of area is the accent. Check contrast
before adopting. A scan (no text layer) still gives trim and palette. Exit 0 ok, 2 bad input or a missing
dependency."""
import collections, statistics, sys


def main(argv):
    if len(argv) != 1:
        print(__doc__, file=sys.stderr)
        return 2
    try:
        try:
            import pymupdf as fitz
        except ImportError:
            import fitz
    except ImportError:
        print("needs pymupdf: pip install pymupdf", file=sys.stderr)
        return 2
    try:
        from PIL import Image
    except ImportError:
        print("needs Pillow: pip install pillow", file=sys.stderr)
        return 2
    try:
        doc = fitz.open(argv[0])
    except Exception as e:
        print(f"cannot open {argv[0]}: {e}", file=sys.stderr)
        return 2
    if doc.page_count == 0:
        print("no pages", file=sys.stderr)
        return 2
    W, H = doc[0].rect.width, doc[0].rect.height
    fonts, sizes, cols, margins = collections.Counter(), collections.Counter(), collections.Counter(), []
    for page in doc:
        pw, ph, box = page.rect.width, page.rect.height, []
        for b in page.get_text("dict")["blocks"]:
            if b["type"]:
                continue
            box.append(b["bbox"])
            for s in (s for l in b["lines"] for s in l["spans"]):
                n = len(s["text"].strip())
                fonts[(s["font"], round(s["size"], 1))] += n
                sizes[round(s["size"], 1)] += n
                cols[f"#{s['color']:06x}"] += n
        if box:  # margins of this page against its own size
            margins.append((min(b[1] for b in box), pw - max(b[2] for b in box),
                            ph - max(b[3] for b in box), min(b[0] for b in box)))
    if not sizes or not margins:
        print(f"trim {W/72:.2f}x{H/72:.2f}in (page 1)  no text layer (a scan): body, scale, margins and fonts by eye or after OCR")
    else:
        body = sizes.most_common(1)[0][0]
        print(f"trim {W/72:.2f}x{H/72:.2f}in (page 1)  body {body}pt  scale", sorted({round(x / body, 2) for x in sizes}))
        print("margins in (t r b l), median per page:",
              [round(max(0, statistics.median(m[i] for m in margins)) / 72, 2) for i in range(4)])
        print("fonts:", fonts.most_common(8), "\ntext colours:", cols.most_common(5))
    area = collections.Counter()
    for page in doc:
        pix = page.get_pixmap(dpi=40)
        img = Image.frombytes("RGB", (pix.width, pix.height), pix.samples).quantize(10)
        pal = img.getpalette()
        for c, i in img.getcolors():
            area["#%02x%02x%02x" % tuple(pal[3 * i:3 * i + 3])] += c
    t = sum(area.values())
    print("palette:", [(c, f"{n/t:.0%}") for c, n in area.most_common(8)])
    return 0


if __name__ == "__main__":
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main(sys.argv[1:]))

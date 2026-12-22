#!/usr/bin/env python3
"""contact_sheet.py: contact sheets for eyes and for image-reading models. Needs Python 3.9+ and pymupdf only.

  python contact_sheet.py pages OUT.pdf [--sheets 2] [--seed 12] [--spreads] [--all] [--out DIR] [--width 2576]
      4x4 sheets of 16 random pages. Each sheet cuts the whole work into 16 equal slices and draws one page
      from each (stratified, so a sample spans the work but cannot be steered); later sheets avoid pages
      already drawn. --spreads gives 2x4 facing spreads (p1 is a right-hand page; --first-left makes it a
      left-hand page, as gates.json first_page_side: left). Fewer pages than slots: each shows once. --all puts every page
      on sheets in order, 16 per sheet, for the check before print. Log the seed: it redraws the same pages.
  python contact_sheet.py presets DIR [--out FILE]
      A 3x2 sheet of the style presets DIR/A.png .. DIR/F.png, each labelled, for the style grill.

Prints each file written with the pages on it. Exit 0 ok, 2 bad input or a missing dependency."""
import argparse, pathlib, random, sys

PRESETS = dict(A="Lab Report", B="Investor Letter", C="Magazine Long-Read", D="Narrative Non-fiction",
               E="Playful Explainer", F="Brutalist Data Zine")
pymupdf = None


def need_pymupdf():
    global pymupdf
    if pymupdf is None:
        try:
            import pymupdf as m
        except ImportError:
            try:
                import fitz as m
            except ImportError:
                raise SystemExit("needs pymupdf: pip install pymupdf")
        pymupdf = m
    return pymupdf


def spread_of(p, n, first_left=False):
    """The facing pair that holds page p. By default p1 stands alone on the right (first_page_side right);
    with first_left, p1 is a left-hand page and pairs run 1-2, 3-4."""
    left = (p if p % 2 else p - 1) if first_left else (p if p % 2 == 0 else p - 1)
    return (left or None, left + 1 if left + 1 <= n else None)


def draw_cells(n, sheets, rng, spreads=False, every=False, first_left=False):
    """Cells per sheet. A cell is (page,) or (left, right) with None for an empty side.
    Sampling runs over units (pages, or distinct spreads): the units are cut into equal slices, one draw per
    slice; a slice with no undrawn unit borrows the nearest undrawn one; a work with fewer units than slots
    shows each unit once. Units repeat across sheets only after every unit has been drawn."""
    per = 8 if spreads else 16
    units = sorted({spread_of(p, n, first_left) for p in range(1, n + 1)}, key=lambda c: c[0] or 0) \
        if spreads else [(p,) for p in range(1, n + 1)]
    if every:
        return [units[i:i + per] for i in range(0, len(units), per)]
    m, used, out = len(units), set(), []
    for _ in range(sheets):
        if len(used) >= m:
            used = set()  # every unit drawn: start a fresh pass
        chunk = []
        for i in range(min(per, m)):
            idx = range(m * i // min(per, m), max(m * i // min(per, m) + 1, m * (i + 1) // min(per, m)))
            fresh = [k for k in idx if units[k] not in used and units[k] not in chunk]
            if not fresh:
                left = [k for k in range(m) if units[k] not in used and units[k] not in chunk]
                if left:
                    mid = (idx[0] + idx[-1]) / 2
                    best = min(abs(k - mid) for k in left)
                    fresh = [k for k in left if abs(k - mid) == best]
                else:
                    fresh = [k for k in idx if units[k] not in chunk]
            if fresh:
                chunk.append(units[rng.choice(fresh)])
        used.update(chunk)
        out.append(sorted(chunk, key=lambda c: next(p for p in c if p)))
    return out


def page_sheets(pdf_path, out_dir, sheets=1, seed=None, spreads=False, width_px=2576, every=False, first_left=False):
    pm = need_pymupdf()
    try:
        src = pm.open(pdf_path)
    except Exception as e:  # corrupt or not a PDF
        raise SystemExit(f"cannot open {pdf_path}: {e}")
    n = src.page_count
    if n == 0:
        raise SystemExit(f"{pdf_path} has no pages")
    sheets = max(1, sheets)
    out_dir = pathlib.Path(out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    pw = max(p.rect.width for p in src)
    ph = max(p.rect.height for p in src)
    gap, lab = 8, 14
    cols, rows = (2, 4) if spreads else (4, 4)
    cw = 2 * pw if spreads else pw
    written = []
    for s, chunk in enumerate(draw_cells(n, sheets, random.Random(seed), spreads, every, first_left)):
        doc = pm.open()
        W, H = cols * cw + (cols + 1) * gap, rows * (ph + lab) + (rows + 1) * gap
        pg = doc.new_page(width=W, height=H)
        pg.draw_rect(pg.rect, color=None, fill=(0.24, 0.24, 0.25))
        for j, cell in enumerate(chunk):
            x, y = gap + (j % cols) * (cw + gap), gap + (j // cols) * (ph + lab + gap)
            for q, pno in enumerate(cell):
                if pno:  # keep_proportion is on by default: mixed page sizes keep their shape
                    pg.show_pdf_page(pm.Rect(x + q * pw, y, x + (q + 1) * pw, y + ph), src, pno - 1)
            pg.insert_text((x + 2, y + ph + lab - 3), "p" + "-".join(str(p) for p in cell if p),
                           fontsize=11, color=(1, 1, 1))
        tag = "all_" if every else ("spreads_" if spreads else "")
        f = out_dir / f"sheet_{tag}{s + 1:02d}_seed{seed}.png"
        pg.get_pixmap(matrix=pm.Matrix(width_px / W, width_px / W), alpha=False).save(f)
        written.append((f, [p for c in chunk for p in c if p]))
    return written


def preset_sheet(d, out=None, tile_w=620, pad=24, cap=44):
    pm = need_pymupdf()
    d = pathlib.Path(d)
    tiles = [d / f"{k}.png" for k in "ABCDEF" if (d / f"{k}.png").exists()]
    if not tiles:
        raise SystemExit(f"no A.png..F.png in {d}")
    if len(tiles) < 6:
        print(f"warning: {len(tiles)} of 6 presets found ({', '.join(t.stem for t in tiles)})", file=sys.stderr)
    first = pm.open(str(tiles[0]))[0].rect
    tile_h = round(tile_w * first.height / first.width)
    doc = pm.open()
    W, H = 3 * tile_w + 4 * pad, 2 * (tile_h + cap) + 3 * pad
    pg = doc.new_page(width=W, height=H)
    pg.draw_rect(pg.rect, color=None, fill=(0.88, 0.88, 0.87))  # light ground, so white pages show their edges
    for i, t in enumerate(tiles):
        x, y = pad + (i % 3) * (tile_w + pad), pad + (i // 3) * (tile_h + cap + pad)
        pg.insert_image(pm.Rect(x, y + cap, x + tile_w, y + cap + tile_h), filename=str(t), keep_proportion=True)
        pg.insert_text((x, y + 28), f"{t.stem}  {PRESETS[t.stem]}", fontsize=22, color=(0, 0, 0))
    out = pathlib.Path(out) if out else d / "contact_sheet.png"
    pg.get_pixmap(alpha=False).save(out)
    return out, [t.stem for t in tiles]


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    p = sub.add_parser("pages")
    p.add_argument("pdf")
    p.add_argument("--sheets", type=int, default=1)
    p.add_argument("--seed", type=int)
    p.add_argument("--spreads", action="store_true")
    p.add_argument("--first-left", action="store_true", help="p1 is a left-hand page")
    p.add_argument("--all", action="store_true", help="every page, in order")
    p.add_argument("--out")
    p.add_argument("--width", type=int, default=2576)
    q = sub.add_parser("presets")
    q.add_argument("dir")
    q.add_argument("--out")
    a = ap.parse_args(argv)  # parse first, so --help works without pymupdf
    try:
        if a.cmd == "pages":
            pdf = pathlib.Path(a.pdf)
            if not pdf.exists():
                print(f"not found: {pdf}", file=sys.stderr)
                return 2
            if a.sheets < 1:
                print("--sheets must be 1 or more", file=sys.stderr)
                return 2
            seed = a.seed if a.seed is not None else random.randrange(10**6)
            for f, pages in page_sheets(pdf, a.out or pdf.parent / "sheets", a.sheets, seed, a.spreads, a.width, a.all, a.first_left):
                print(f"{f}: pages {pages}")
        else:
            f, keys = preset_sheet(a.dir, a.out)
            print(f"{f}: presets {keys}")
    except SystemExit as e:
        if isinstance(e.code, str):
            print(e.code, file=sys.stderr)
            return 2
        raise
    return 0


if __name__ == "__main__":
    sys.exit(main())

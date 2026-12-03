"""Charts as plain SVG and the report as one HTML page, in the Ledger look (white sheet, navy rules, banker colours);
the page itself wears the repo's DESIGN.md look.

No chart library and no network: the page opens offline. Each chart is drawn twice, wide (desktop, print, the .svg file) and
narrow (phone: every label sits above its bar, nothing scrolls sideways).
"""
import html
import re

import fin_models as F

TOK = {"bg": "#FFFFFF", "ink": "#1B1F24", "muted": "#5F6B7A", "rule": "#D5DAE1", "panel": "#F2F4F7", "navy": "#0B2545",
       "gain": "#17633B", "loss": "#D92D20", "steel": "#8A9BB0", "marker": "#8A5200", "center": "#BDD7EE",
       "input": "#0000FF", "link": "#008000"}
ROLE = {"total": TOK["navy"], "part": TOK["steel"], "muted": TOK["muted"]}
FONT = "Calibri, Carlito, 'Segoe UI', Arial, sans-serif"


def esc(s):
    return html.escape(str(s), quote=True)


def fmt(v, kind="money", compact=False, cur="$"):
    if v is None:
        return "n/a"
    if kind == "pct":
        return F.pct(v)
    if kind == "x":
        return F.mult(v)
    if kind == "ps":
        return F.per_share(v, cur=cur)
    if kind == "int":
        return f"{v:,.0f}"
    if kind == "num1":
        return f"{v:,.1f}"
    if kind == "num":   # whole stays whole; else 2 decimals (up to 4 below 1,000), so 0.10 reads beside 0.16 and 12,345.60 stays exact
        if v == int(v):
            return f"{v:,.0f}"
        if abs(v) >= 1000:
            return f"{v:,.2f}"
        s = f"{v:,.4f}".rstrip("0")
        return s + "0" * (2 - len(s.split(".")[1]))
    if compact:
        return F.money_human(v, cur="")
    return F.money(v)


RATE = re.compile(r"rate|cost of|growth|margin|premium|%|pct|yield|return|sweep|payout|vacancy|management|appreciation|discount|carry|"
                  r"spread|dilution|^(g\d?|ke|rf|erp|wacc)$", re.I)
NOT_RATE = re.compile(r"per.use|price|monthly|yearly|value|days", re.I)


def kind_of(t, ri, ci, row):
    """The format of one cell: the column's, a row override, or, in an inputs table, the input's own unit."""
    kind = t["formats"][ci]
    if ci > 0 and kind in ("money", "auto"):
        if t.get("row_formats", {}).get(ri):
            return t["row_formats"][ri]
        if t["columns"][:2] == ["Input", "Value"] and isinstance(row[ci], (int, float)):
            return "pct" if RATE.search(str(row[0])) and not NOT_RATE.search(str(row[0])) else "num"
    return kind


def _svg(w, h, body, title):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="100%" role="img" aria-label="{esc(title)}" '
            f'style="font-family:{FONT};max-width:{w}px"><rect width="{w}" height="{h}" fill="{TOK["bg"]}"/>{body}</svg>')


def _t(x, y, s, size=13, fill=None, anchor="start", weight="normal", extra=""):
    ex = f" {extra}" if extra else ""
    return (f'<text x="{x:.1f}" y="{y:.1f}" font-size="{size}" fill="{fill or TOK["ink"]}" text-anchor="{anchor}" '
            f'font-weight="{weight}"{ex}>{esc(s)}</text>')


def chart_unit(c, compact=False):
    if c.get("unit_label"):
        return str(c["unit_label"])
    sym = F.cur_sym(c.get("currency", "USD")).strip()
    if c.get("unit") == "m":
        return f"{sym}m (B/T scaled)" if compact else f"{sym}m"
    fmt_kind = c.get("fmt")
    if fmt_kind == "pct":
        return "%"
    if fmt_kind == "x":
        return "x"
    if fmt_kind == "ps" or c.get("kind") == "football":
        return f"{sym} / share"
    return ""


def _r(x, y, w, h, fill, extra=""):
    return f'<rect x="{x:.1f}" y="{y:.1f}" width="{max(0.0, w):.1f}" height="{max(0.0, h):.1f}" fill="{fill}" {extra}/>'


def waterfall(c, w=720, narrow=False):
    steps = c["steps"]
    if narrow:   # a list of bars, label above, value at the end (no sideways scroll on a phone)
        return hbars({"title": c["title"], "rows": [(s[0], s[1]) for s in steps], "roles": [s[2] for s in steps],
                      "fmt": c.get("fmt", "money"), "unit": c.get("unit"), "unit_label": c.get("unit_label")}, w=360, narrow=True)
    run, bars = 0.0, []
    for label, v, kind in steps:
        if kind == "total":
            lo, hi, run = 0.0, v, v
        else:
            lo, hi = sorted((run, run + v))
            run += v
        color = ROLE["total"] if kind == "total" else ROLE["part"] if kind == "part" else (TOK["gain"] if v >= 0 else TOK["loss"])
        bars.append((label, v, lo, hi, color))
    left = 20
    slot = (w - 2 * left) / max(1, len(bars))
    wrap_n = max(10, int(slot / 6.8))
    wrapped = [_wrap(b[0], wrap_n) for b in bars]
    max_lines = max((len(lines) for lines in wrapped), default=1)
    compact = c.get("unit") == "m" and c.get("fmt", "money") == "money" and max((abs(b[1]) for b in bars), default=0) >= 1e5
    unit_txt = chart_unit(c, compact=compact)
    top, bottom = (42 if unit_txt else 30), max(54, 24 + 14 * max_lines)
    h = 260 + top + bottom
    vmin, vmax = min(0.0, min(b[2] for b in bars)), max(b[3] for b in bars)
    y = lambda val: top + (vmax - val) / ((vmax - vmin) or 1) * (h - top - bottom)
    out = [f'<line x1="{left}" x2="{w - left}" y1="{y(0):.1f}" y2="{y(0):.1f}" stroke="{TOK["rule"]}"/>']
    if unit_txt:
        out.append(_t(w - left, 14, unit_txt, 11, TOK["muted"], "end"))
    bar_rects, labels_out = [], []
    for i, (label, v, lo, hi, color) in enumerate(bars):
        x = left + i * slot + slot * 0.18
        bw = slot * 0.64
        bar_rects.append(_r(x, y(hi), bw, y(lo) - y(hi), color))
        labels_out.append(_t(x + bw / 2, y(hi) - 6, fmt(v, c.get("fmt", "money"), compact=compact), 11 if len(bars) > 7 else 12, anchor="middle", weight="bold"))
        for k, part in enumerate(wrapped[i]):
            labels_out.append(_t(x + bw / 2, h - bottom + 18 + 14 * k, part, 11 if len(bars) > 7 else 12, TOK["muted"], "middle"))
    return _svg(w, h, "".join(out + bar_rects + labels_out), c["title"])


def _wrap(s, n):
    words, lines, cur = s.split(), [], ""
    for wd in words:
        if len(cur) + len(wd) + 1 > n and cur:
            lines.append(cur)
            cur = wd
        else:
            cur = (cur + " " + wd).strip()
    return lines + [cur] if cur else lines


def bars(c, w=720, narrow=False):
    labels, series = c["labels"], c["series"]
    if narrow:
        w = 360
    vals = [v for _, s, _ in series for v in s if v is not None]
    vmax, vmin = max(vals + [0]), min(vals + [0])
    compact = c.get("unit") == "m" and c.get("fmt", "money") == "money" and max((abs(v) for v in vals), default=0) >= 1e5
    unit_txt = chart_unit(c, compact=compact)
    h, bottom, left = (312 if narrow else 352), 40, 12
    out = []
    lx = left
    for name, _, role in series:   # legend
        out.append(_r(lx, 10, 10, 10, ROLE.get(role, TOK["navy"])))
        out.append(_t(lx + 14, 19, name, 12, TOK["muted"]))
        lx += 24 + 7 * len(name)
    legend_bottom = 22
    if unit_txt:
        uw = len(unit_txt) * 6.5 + 8
        if lx + uw <= w - left:
            out.append(_t(w - left, 19, unit_txt, 11, TOK["muted"], "end"))
        else:
            out.append(_t(w - left, 34, unit_txt, 11, TOK["muted"], "end"))
            legend_bottom = 37
    top = legend_bottom + (32 if len(series) > 1 else 22)
    y = lambda val: top + (vmax - val) / ((vmax - vmin) or 1) * (h - top - bottom)
    slot = (w - 2 * left) / len(labels)
    bw = slot * 0.7 / len(series)
    out.append(f'<line x1="{left}" x2="{w - left}" y1="{y(0):.1f}" y2="{y(0):.1f}" stroke="{TOK["rule"]}"/>')
    show_vals = len(labels) * len(series) <= (7 if narrow else 13 if len(series) == 1 else 12)
    bar_rects, axis_labels, candidates = [], [], []
    for i, lab in enumerate(labels):
        for k, (name, s, role) in enumerate(series):
            v = s[i]
            if v is None:
                continue
            x = left + i * slot + slot * 0.15 + k * bw
            bar_rects.append(_r(x, min(y(v), y(0)), bw - 1, abs(y(v) - y(0)), ROLE.get(role, TOK["navy"])))
            if show_vals or i == len(labels) - 1:
                candidates.append((x + (bw - 1) / 2, min(y(v), y(0)) - 5, fmt(v, c.get("fmt", "money"), compact=compact)))
        if not narrow or i % max(1, len(labels) // 7) == 0 or i == len(labels) - 1:
            axis_labels.append(_t(left + i * slot + slot / 2, h - bottom + 18, lab, 12, TOK["muted"], "middle"))
    # Draw all value labels after all bars, with halo and collision guard so tight groups never overlap.
    font_sz = 11 if narrow else 12
    char_w, pad_x = font_sz * 0.62, 3.0
    halo = f'paint-order="stroke" stroke="{TOK["bg"]}" stroke-width="3.5" stroke-linejoin="round"'
    placed, val_labels = [], []
    # Place lower bars first so taller neighbours stagger cleanly upward into headroom.
    for raw_cx, base_ly, txt in sorted(candidates, key=lambda item: (-item[1], item[0])):
        tw = len(txt) * char_w
        cx = min(max(raw_cx, left + tw / 2), w - left - tw / 2)
        ly = base_ly
        x0, x1 = cx - tw / 2 - pad_x, cx + tw / 2 + pad_x
        fits = True
        while True:
            y0, y1 = ly - font_sz, ly + 2.0
            overlaps = [p for p in placed if x0 < p[1] and x1 > p[0] and y0 < p[3] and y1 > p[2]]
            if not overlaps:
                break
            ly = min(p[2] for p in overlaps) - 2.5
            if ly - font_sz < legend_bottom + 2.0:
                fits = False
                break
        if fits:
            placed.append((x0, x1, ly - font_sz, ly + 2.0))
            val_labels.append(_t(cx, ly, txt, font_sz, anchor="middle", extra=halo))
    return _svg(w, h, "".join(out + bar_rects + axis_labels + val_labels), c["title"])


def hbars(c, w=720, narrow=False):
    rows = c["rows"]
    roles = c.get("roles")
    status = c.get("status")
    if narrow:
        w = 360
    label_w = 0 if narrow else 220
    row_h = 44 if narrow else 30
    vals = [abs(v) for _, v in rows if v is not None]
    vmax = max(vals + [1e-9])
    compact = c.get("unit") == "m" and c.get("fmt", "money") == "money" and vmax >= 1e5
    unit_txt = "" if status else chart_unit(c, compact=compact)
    top_pad = 18 if unit_txt else 0
    h = 16 + top_pad + row_h * len(rows)
    span = w - label_w - 90
    out = []
    if unit_txt:
        out.append(_t(w - 6, 13, unit_txt, 11, TOK["muted"], "end"))
    for i, (lab, v) in enumerate(rows):
        y0 = 10 + top_pad + i * row_h
        if status:
            color = TOK["gain"] if v else TOK["loss"]
        elif roles:
            r = roles[i]
            color = ROLE["total"] if r == "total" else ROLE["part"] if r == "part" else (TOK["gain"] if (v or 0) >= 0 else TOK["loss"])
        else:
            color = TOK["navy"] if lab == c.get("highlight") else TOK["steel"]
        by = y0 + (18 if narrow else 4)
        if narrow:
            out.append(_t(0, y0 + 13, lab, 12, TOK["muted"]))
        else:
            out.append(_t(label_w - 10, y0 + 17, lab[:34], 12, TOK["muted"], "end"))
        bwid = (abs(v) / vmax * span) if v is not None else 0
        out.append(_r(label_w, by, max(bwid, 2 if status else 0), 18, color))
        shown = ("pass" if v else "fail") if status else fmt(v, c.get("fmt", "money"), compact=compact)
        out.append(_t(label_w + bwid + 6, by + 14, shown, 12, weight="bold"))
    return _svg(w, h, "".join(out), c["title"])


def football(c, w=720, narrow=False):
    """Wide: name | low label | bar | high label, with gutters sized to the labels. Narrow: name and 'low to high' share
    the line above the bar, so no label can land on the next row. Values follow c['fmt'] (default: per-share money)."""
    rows = [r for r in c["rows"] if r[1] is not None and r[2] is not None]
    mlabel, mval = c["marker"]
    sym = F.cur_sym(c.get("currency", "USD"))
    f = lambda v: fmt(v, c.get("fmt") or "ps", cur=sym)
    unit_txt = chart_unit(c)
    if narrow:
        w = 360
    cw = 12 * 0.62   # label char width at 12px, the same estimate bars() uses
    label_w = 0 if narrow else min(200, 16 + cw * max((len(r[0]) for r in rows), default=0))
    gut_l = 0 if narrow else 10 + cw * max((len(f(r[1])) for r in rows), default=0)
    gut_r = 8 if narrow else 10 + cw * max((len(f(r[2])) for r in rows), default=0)
    row_h = 44 if narrow else 36
    top_pad = 16 if unit_txt else 0
    h = top_pad + 40 + row_h * len(rows) + 10
    vals = [v for r in rows for v in r[1:3]] + [mval]
    pad = (max(vals) - min(vals)) * 0.03 or 1
    lo, hi = min(vals) - pad, max(vals) + pad
    x = lambda v: label_w + gut_l + (v - lo) / (hi - lo) * (w - label_w - gut_l - gut_r)
    halo = f'paint-order="stroke" stroke="{TOK["bg"]}" stroke-width="3.5" stroke-linejoin="round"'
    out, labels = [], []   # labels go on top of the marker line, so their halo keeps names readable
    if unit_txt:
        out.append(_t(w - 4, 13, unit_txt, 11, TOK["muted"], "end"))
    for i, (lab, a, b) in enumerate(rows):
        y0 = top_pad + 40 + i * row_h
        if narrow:
            rng = f"{f(a)} to {f(b)}"
            room = int((w - 12 - cw * len(rng)) / cw)
            labels.append(_t(0, y0 + 12, lab if len(lab) <= room else lab[:max(1, room - 1)] + "…", 12, TOK["muted"], extra=halo))
            labels.append(_t(w, y0 + 12, rng, 12, anchor="end", weight="bold", extra=halo))
            out.append(_r(x(a), y0 + 18, x(b) - x(a), 16, TOK["steel"]))
        else:
            labels.append(_t(label_w - 8, y0 + 21, lab[:26], 12, TOK["muted"], "end", extra=halo))
            out.append(_r(x(a), y0 + 6, x(b) - x(a), 20, TOK["steel"]))
            labels.append(_t(x(a) - 5, y0 + 21, f(a), 12, anchor="end", extra=halo))
            labels.append(_t(x(b) + 5, y0 + 21, f(b), 12, extra=halo))
    mx = x(mval)
    out.append(f'<line x1="{mx:.1f}" x2="{mx:.1f}" y1="{top_pad + 30}" y2="{h - 6}" stroke="{TOK["marker"]}" stroke-width="2" stroke-dasharray="5 4"/>')
    out += labels
    m_cw = 10.5   # conservative bold wide-glyph width (Calibri Bold M/W at 12px) so tags never clip at 360px
    room = max(1, int((w - 16) / m_cw) - len(f(mval)) - 1)
    tag = f"{mlabel if len(mlabel) <= room else mlabel[:max(1, room - 1)] + '…'} {f(mval)}"
    tw = min(w, 12 + m_cw * len(tag))
    tx = min(max(mx - tw / 2, 0), w - tw)
    out.append(_r(tx, top_pad + 4, tw, 22, TOK["navy"], 'rx="3"'))
    out.append(_t(tx + tw / 2, top_pad + 20, tag, 12, "#FFFFFF", "middle", "bold"))
    return _svg(w, h, "".join(out), c["title"])


DRAW = {"waterfall": waterfall, "bars": bars, "hbars": hbars, "football": football}


def chart_svg(c, narrow=False):
    return DRAW[c["kind"]](c, narrow=narrow)


# ---------- the HTML page ----------

def cell(v, kind, cur="$"):
    """(html, css class) for one table cell. Positive numbers get a hidden ')' so digits line up with bracketed negatives."""
    if isinstance(v, str) or kind == "text":
        return esc("" if v is None else v), "l"
    if v is None:
        return "&nbsp;", "n"
    if kind == "auto":
        kind = "pct" if isinstance(v, float) and abs(v) < 1 and v != 0 else "num"
        if kind == "num":
            return esc(f"{v:,.2f}" if isinstance(v, float) and abs(v) < 1000 else f"{v:,.0f}"), "n"
    s = fmt(v, kind, cur=cur)
    pad = '<span class="pad">)</span>' if not s.endswith(")") and kind in ("money", "ps") else ""
    return esc(s) + pad, "n" + (" neg" if s.startswith("(") else "")


def table_html(t):
    head = "".join(f'<th class="{"l" if i == 0 or t["formats"][i] == "text" else "n"}">{esc(c)}</th>' for i, c in enumerate(t["columns"]))
    body = []
    center = t.get("center")
    cur = F.cur_sym(t["currency"]) if t.get("currency") else "$"
    for ri, row in enumerate(t["rows"]):
        cls = " total" if ri in t["totals"] else ""
        cls += " double" if ri in t["double"] else ""
        tds = []
        for ci, v in enumerate(row):
            kind = kind_of(t, ri, ci, row)
            h, c = cell(v, kind, cur=cur)
            if t.get("status_col") == ci and str(v).lower() != "n/a":
                c += " ok" if str(v).lower() in ("pass", "clear") else " bad"
            if center and (ri, ci) == center:
                c += " center"
            tds.append(f'<td class="{c}">{h}</td>')
        body.append(f'<tr class="{cls.strip()}">{"".join(tds)}</tr>')
    note = f'<p class="note">{esc(t["note"])}</p>' if t.get("note") else ""
    return (f'<section class="sheet"><h2>{esc(t["title"])}</h2><div class="scroll"><table><thead><tr>{head}</tr></thead>'
            f'<tbody>{"".join(body)}</tbody></table></div>{note}</section>')


# The page wears DESIGN.md (Black-Green): dark by default, the light-* tokens on a light system and in print.
# Charts keep their Ledger fills in the .svg files; on the page CSS repaints each fill by its TOK value.
THEME = {  # var: (dark, light)
    "bg": ("#09090b", "#fafafa"), "surface": ("#111113", "#ffffff"), "ink": ("#f4f4f5", "#18181b"), "body": ("#d4d4d8", "#27272a"),
    "muted": ("#a1a1aa", "#52525b"), "rule": ("#27272a", "#e4e4e7"), "panel": ("#18181b", "#f4f4f5"), "accent": ("#34d399", "#047857"),
    "gain": ("#6ee7b7", "#17633B"), "loss": ("#f87171", "#D92D20"), "steel": ("#71717a", "#a1a1aa"), "marker": ("#fbbf24", "#8A5200"),
    "center": ("#0b2a20", "#ecfdf5")}
CHART_VAR = {"bg": "surface", "ink": "ink", "muted": "muted", "rule": "rule", "navy": "ink", "gain": "gain", "loss": "loss",
             "steel": "steel", "marker": "marker"}
FONT_PAGE = "Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"


def _vars(i):
    return ";".join(f"--{k}:{v[i]}" for k, v in THEME.items())


CSS = (":root{%s}@media (prefers-color-scheme:light){:root{%s}}@media print{:root{%s}}" % (_vars(0), _vars(1), _vars(1))
       + "".join(f'figure [fill="{TOK[k]}"]{{fill:var(--{v})}}figure [stroke="{TOK[k]}"]{{stroke:var(--{v})}}' for k, v in CHART_VAR.items())
       + """
*{box-sizing:border-box}html{background:var(--bg)}body{margin:0;background:var(--bg);color:var(--body);font:15px/1.5 %(font)s;
-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums}
main{max-width:1040px;margin:0 auto;padding:32px 16px 56px}
header.top{border-bottom:1px solid var(--rule);padding-bottom:16px;margin-bottom:20px}
h1{font-size:28px;font-weight:600;letter-spacing:-0.015em;line-height:1.25;margin:0 0 6px;color:var(--ink)}.sub{color:var(--muted);margin:0}
.hero{margin:20px 0 8px}.hero .v{font-size:48px;font-weight:700;line-height:1.08;letter-spacing:-0.025em;color:var(--accent)}
.hero .v.gain{color:var(--accent)}.hero .v.loss{color:var(--loss)}
.hero .lab,.kpis div,th{font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:var(--muted)}
.hero p{margin:8px 0 0;font-size:17px;color:var(--ink);max-width:65ch}
.kpis{display:flex;flex-wrap:wrap;gap:10px 28px;margin:16px 0 24px;padding:12px 0;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule)}
.kpis b{display:block;color:var(--ink);font-size:17px;letter-spacing:0;text-transform:none;margin-top:2px}
h2,figcaption{font-size:16px;font-weight:600;letter-spacing:-0.01em;color:var(--ink);margin:0 0 8px}.sheet,figure,.steps{margin:0 0 24px}
.scroll{overflow-x:auto;background:var(--surface);border:1px solid var(--rule);border-radius:12px}table{border-collapse:collapse;min-width:100%%}
th,td{padding:6px 10px;border-bottom:1px solid var(--rule);white-space:nowrap}th{background:var(--panel)}tbody tr:last-child td{border-bottom:0}
th.l,td.l{text-align:left}th.n,td.n{text-align:right}td.l{white-space:normal;min-width:100px;overflow-wrap:break-word}td.n{color:var(--ink)}td.neg{color:var(--loss)}
tbody tr td:first-child,thead tr th:first-child{position:sticky;left:0;z-index:1}tbody tr td:first-child{background:var(--surface)}
.pad{visibility:hidden}
tr.total td{font-weight:700;border-top:1px solid var(--muted)}tr.double td{border-bottom:3px double var(--muted);font-weight:700}
td.center{background:var(--center);color:var(--accent);font-weight:700}td.center.neg{color:var(--loss)}td.ok{color:var(--gain);font-weight:700}td.bad{color:var(--loss);font-weight:700}
figure > div{background:var(--surface);border:1px solid var(--rule);border-radius:14px;padding:8px;overflow:hidden}
.steps ol{margin:0;padding:12px 16px 12px 40px;background:var(--surface);border:1px solid var(--rule);border-radius:14px}
.steps li{margin:6px 0;max-width:80ch}.steps li::marker{color:var(--accent);font-weight:700}
.note,.notes{color:var(--muted);font-size:13px}.notes li{margin:2px 0;overflow-wrap:break-word}
.narrow{display:none}@media (max-width:600px){.wide{display:none}.narrow{display:block}.hero .v{font-size:36px}table{font-size:13px}th,td{padding:6px 6px}th{white-space:normal;line-height:1.25}td.l{min-width:60px}}
:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
@media print{.narrow{display:none}.wide{display:block}.scroll{overflow:visible}th,td{white-space:normal}}
""")


def page(rep):
    hero = rep["hero"]
    tone = hero.get("tone") or ("loss" if str(hero["value"]).startswith(("-", "(")) else "")
    v_cls = f"v {tone}".strip()
    kpis = "".join(f"<div>{esc(k)}<b>{esc(v)}</b></div>" for k, v in rep.get("kpis", []))
    figs = "".join(f'<figure><figcaption>{esc(c["title"])}</figcaption><div class="wide">{chart_svg(c)}</div>'
                   f'<div class="narrow">{chart_svg(c, True)}</div></figure>' for c in rep.get("charts", []))
    tables = "".join(table_html(t) for t in rep.get("tables", []))
    notes = "".join(f"<li>{esc(n)}</li>" for n in rep.get("notes", []))
    srcs = "".join(f"<li>{esc(s)}</li>" for s in rep.get("sources", []) if s)
    css = CSS % dict(font=FONT_PAGE)
    steps = "".join(f"<li>{esc(x)}</li>" for x in rep.get("steps", []))
    steps = f'<section class="steps"><h2>How this number was built</h2><ol>{steps}</ol></section>' if steps else ""
    return (f'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
            f'<title>{esc(rep["title"])}</title><style>{css}</style></head><body><main>'
            f'<header class="top"><h1>{esc(rep["title"])}</h1><p class="sub">{esc(rep["subtitle"])}</p></header>'
            f'<div class="hero"><div class="{v_cls}">{esc(hero["value"])}</div><div class="lab">{esc(hero["label"])}</div><p>{esc(hero["line"])}</p></div>'
            f'<div class="kpis">{kpis}</div>{figs}{steps}{tables}'
            f'<section class="notes"><h2>Notes</h2><ul>{notes}</ul><h2>Sources</h2><ul>{srcs}</ul></section></main></body></html>')

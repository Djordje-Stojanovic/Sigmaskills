"""One file of forecast numbers for a whole work (section 16.1).

    python forecast_spine.py spine.json                  every month, one line each
    python forecast_spine.py spine.json --month 2027-03  one month
    python forecast_spine.py spine.json --band 2027-03   that month's dial band as HTML
    python forecast_spine.py spine.json --dates          the dated calls, in order

spine.json: {"dials": [{"key","label","scale":"geometric"|"linear","format":"{:.0f} GW","divide":1,
"anchors":{"YYYY-MM": number}}], "dates": [{"month","call"}]}. See forecast_spine.example.json.
A build imports load(), value() and band_html(). Standard library only.
"""
import argparse
import calendar
import html
import json
import math
import pathlib
import sys


def idx(month):
    y, m = month.split("-")
    if len(y) != 4 or not 1 <= int(m) <= 12:
        raise ValueError(f"month '{month}' is not YYYY-MM")
    return int(y) * 12 + int(m) - 1


def load(path):
    spine = json.loads(pathlib.Path(path).read_text(encoding="utf-8"))
    for d in spine["dials"]:
        if len(d["anchors"]) < 2:
            raise ValueError(f"dial '{d['key']}' needs two or more anchors")
        if d.get("scale", "geometric") not in ("geometric", "linear"):
            raise ValueError(f"dial '{d['key']}': scale is geometric or linear")
        if d.get("scale", "geometric") == "geometric" and min(d["anchors"].values()) <= 0:
            raise ValueError(f"dial '{d['key']}': geometric needs values above 0")
    return spine


def value(dial, month):
    pts = sorted((idx(k), v) for k, v in dial["anchors"].items())
    i = idx(month)
    if not pts[0][0] <= i <= pts[-1][0]:
        raise ValueError(f"{month} is outside the anchors of '{dial['key']}'")
    lo = max(p for p in pts if p[0] <= i)
    hi = min(p for p in pts if p[0] >= i)
    if lo[0] == hi[0]:
        return lo[1]
    t = (i - lo[0]) / (hi[0] - lo[0])
    if dial.get("scale", "geometric") == "linear":
        return lo[1] + t * (hi[1] - lo[1])
    return math.exp(math.log(lo[1]) + t * (math.log(hi[1]) - math.log(lo[1])))


def text(dial, month):
    return dial.get("format", "{:g}").format(value(dial, month) / dial.get("divide", 1))


def months(spine):
    lo = max(min(map(idx, d["anchors"])) for d in spine["dials"])
    hi = min(max(map(idx, d["anchors"])) for d in spine["dials"])
    return [f"{i // 12}-{i % 12 + 1:02d}" for i in range(lo, hi + 1)]


def band_html(spine, month):
    y, m = month.split("-")
    name = f"{calendar.month_name[int(m)]} {y}"
    cells = "".join(f'<div class="dial"><span class="dl">{html.escape(d["label"])}</span>'
                    f'<span class="dv">{html.escape(text(d, month))}</span></div>' for d in spine["dials"])
    return f'<div class="dials" aria-label="Our forecast, {name}"><div class="dh">Our forecast · end of {name}</div>{cells}</div>'


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("spine")
    ap.add_argument("--month")
    ap.add_argument("--band")
    ap.add_argument("--dates", action="store_true")
    a = ap.parse_args()
    try:
        s = load(a.spine)
        if a.band:
            print(band_html(s, a.band))
        elif a.dates:
            for d in sorted(s.get("dates", []), key=lambda d: idx(d["month"])):
                print(d["month"], d["call"])
        else:
            for mo in [a.month] if a.month else months(s):
                print(mo, " | ".join(f"{d['label']} {text(d, mo)}" for d in s["dials"]))
    except (ValueError, KeyError, OSError) as e:
        sys.exit(f"FAIL {e}")


if __name__ == "__main__":
    main()

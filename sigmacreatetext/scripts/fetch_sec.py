#!/usr/bin/env python3
"""fetch_sec.py: SEC EDGAR XBRL -> cache -> one tidy CSV with a source column. Standard library only.
usage: SEC_UA="Project Name contact@owner-domain" python fetch_sec.py config.json [out_dir]
The approved job supplies everything in config.json (see fetch_sec.example.json): entities and CIKs,
concepts per metric in priority order, taxonomy, unit, scale, forms, retry_days, tolerance, the expected
span and the tie-out checks. The owner supplies the User-Agent contact; never invent one. At most 10
requests a second. For a non-US issuer, use its own reporting (and taxonomy, e.g. ifrs-full) instead.
Cache: each response keeps its URL, retrieval date and HTTP status. A 404 (concept never used) is final;
any other failure (or a body that is not JSON) is retried after retry_days. Rows carry the retrieval date.
Quarters: 80-100-day spans are direct. Others are year-to-date minus the latest-filed earlier year-to-date
(derived); a derived quarter starts the day after the earlier period's end. Per quarter end, the value
from the latest filing wins (a tie goes to the direct one).
Complete means, for every entity and metric: a quarter ends within 10 days of span.first and of span.last,
no gap between quarter ends exceeds 100 days, at least one tie-out check exists and passes, and four
quarters inside a fiscal year sum to its annual value (within tolerance) where the annual value exists.
Output: complete -> sec_quarterly.csv (replaced only then); incomplete -> sec_quarterly.partial.csv and the
production CSV is left as it was. sec_manifest.json names which file this run wrote and why.
Exit 0 complete, 1 incomplete or a check failed, 2 bad input."""
import csv, datetime as dt, json, os, pathlib, sys, time, urllib.error, urllib.request

URL = "https://data.sec.gov/api/xbrl/companyconcept/CIK{cik:010d}/{tax}/{c}.json"
DEFAULTS = {"taxonomy": "us-gaap", "unit": "USD", "scale": 1e6, "unit_label": "USD m",
            "forms": ["10-Q", "10-K"], "retry_days": 7, "tolerance": 0.5, "checks": []}


def get(cache, ua, cik, c, cfg):
    url = URL.format(cik=cik, tax=cfg["taxonomy"], c=c)
    p = cache / f"{cik}_{cfg['taxonomy']}_{c}.json"
    if p.exists():
        rec = json.loads(p.read_text(encoding="utf-8"))
        if rec.get("final") or time.time() - rec["t"] < cfg["retry_days"] * 86400:
            return rec
    status = 200
    try:
        req = urllib.request.Request(url, headers={"User-Agent": ua})
        body, final = json.load(urllib.request.urlopen(req, timeout=30)), True
    except ValueError:
        body, final, status = None, False, "not JSON"
    except urllib.error.HTTPError as e:
        body, final, status = None, e.code == 404, e.code   # 404: concept never used; anything else: retry later
    except OSError as e:
        body, final, status = None, False, f"network: {e.__class__.__name__}"
    rec = {"final": final, "t": time.time(), "retrieved": dt.date.today().isoformat(),
           "status": status, "url": url, "body": body}
    p.write_text(json.dumps(rec), encoding="utf-8")
    time.sleep(0.12)
    return rec


def quarters(body, unit, forms):
    D = dt.date.fromisoformat
    by = {}
    for f in (body or {}).get("units", {}).get(unit, []):
        if "start" in f and f.get("form") in forms:
            k = (f["start"], f["end"])
            if k not in by or f["filed"] > by[k]["filed"]:
                by[k] = f                                             # restatements: latest filed wins
    cand = {}
    for (s, e), f in by.items():
        if 80 <= (D(e) - D(s)).days <= 100:
            cand.setdefault(e, []).append((f["filed"], 1, (s, f["val"], "direct", f, "")))
    for (s, e), f in by.items():                                      # Q4 etc: YTD minus earlier YTD
        if (D(e) - D(s)).days < 150:
            continue
        prev = [g for (s2, e2), g in by.items() if s2 == s and 80 <= (D(e) - D(e2)).days <= 100]
        if prev:
            pv = max(prev, key=lambda g: g["filed"])
            start = (D(pv["end"]) + dt.timedelta(days=1)).isoformat()
            filed = max(f["filed"], pv["filed"])
            cand.setdefault(e, []).append((filed, 0, (start, f["val"] - pv["val"], "derived", f,
                      f"YTD to {e} (filed {f['filed']}) minus YTD to {pv['end']} (filed {pv['filed']})")))
    out = {e: max(c, key=lambda t: (t[0], t[1]))[2] for e, c in cand.items()}
    annual = [(D(s), D(e), f["val"]) for (s, e), f in by.items() if 330 <= (D(e) - D(s)).days <= 380]
    return out, annual


def main(argv):
    if not argv:
        print(__doc__, file=sys.stderr)
        return 2
    ua = os.environ.get("SEC_UA")
    if not ua:
        print("set SEC_UA to the owner's 'Name contact@domain'", file=sys.stderr)
        return 2
    try:
        cfg = dict(DEFAULTS, **json.loads(pathlib.Path(argv[0]).read_text(encoding="utf-8")))
        ents, concepts = cfg["entities"], cfg["concepts"]
        assert ents and concepts, "entities and concepts must not be empty"
        first, last = (dt.date.fromisoformat(cfg["span"][k]) for k in ("first", "last"))
        assert first < last, "span.first must come before span.last"
    except (OSError, ValueError, KeyError, TypeError, AssertionError) as e:
        print(f"bad config {argv[0]}: {e!r}", file=sys.stderr)
        return 2
    out = pathlib.Path(argv[1] if len(argv) > 1 else "data")
    cache = out / "cache"
    cache.mkdir(parents=True, exist_ok=True)
    rows, gaps, bad = [], [], []
    D = dt.date.fromisoformat
    for co, cik in ents.items():
        for metric, cands in concepts.items():
            seen, tried, ann = set(), [], []
            for c in cands:                                           # priority order
                rec = get(cache, ua, int(cik), c, cfg)
                tried.append(f"{c}={rec.get('status', '?')}")
                if not rec.get("final"):
                    gaps.append(f"{co}/{metric}: {c} not fetched ({rec.get('status')}); retry later")
                qs, an = quarters(rec.get("body"), cfg["unit"], cfg["forms"])
                ann += an
                for e, (s, v, how, f, why) in sorted(qs.items()):
                    if e in seen:
                        continue
                    seen.add(e)
                    rows.append(dict(entity=co, metric=metric, period_start=s, period_end=e,
                                     value=round(v / cfg["scale"], 6), unit=cfg["unit_label"], how=how,
                                     form=f["form"], filed=f["filed"], series_id=c, source=rec["url"],
                                     retrieved=rec.get("retrieved", ""), note=why))
            span = f"{min(seen)}..{max(seen)}" if seen else "none"
            print(f"{co}/{metric}: {len(seen)} quarters ({span}); tried {', '.join(tried)}")
            ends = sorted(D(e) for e in seen)
            if not ends:
                gaps.append(f"{co}/{metric}: no quarters")
                continue
            if abs((ends[0] - first).days) > 10 and ends[0] > first:
                gaps.append(f"{co}/{metric}: starts {ends[0]}, expected a quarter ending near {first}")
            if ends[-1] < last - dt.timedelta(days=10):
                gaps.append(f"{co}/{metric}: ends {ends[-1]}, expected a quarter ending near {last}")
            for a, b in zip(ends, ends[1:]):
                if (b - a).days > 100:
                    gaps.append(f"{co}/{metric}: missing quarter(s) between {a} and {b}")
            mine = {r["period_end"]: r for r in rows if r["entity"] == co and r["metric"] == metric}
            for s0, e0, v0 in set(ann):
                inside = [r for r in mine.values() if D(r["period_start"]) >= s0 and D(r["period_end"]) <= e0]
                if len(inside) == 4:
                    tot = round(sum(r["value"] for r in inside), 6)
                    if abs(tot - v0 / cfg["scale"]) > cfg["tolerance"]:
                        bad.append(f"{co}/{metric}: quarters to {e0} sum to {tot}, annual is {v0 / cfg['scale']:g}")
            if not any(ck.get("entity") == co and ck.get("metric") == metric for ck in cfg["checks"]):
                gaps.append(f"{co}/{metric}: no tie-out check (add one value from the company's own release)")
    keys = [(r["entity"], r["metric"], r["period_end"]) for r in rows]
    dup = len(keys) - len(set(keys))
    if dup:
        gaps.append(f"{dup} duplicate facts")
    nck = 0
    for ck in cfg["checks"]:
        k = (ck.get("entity"), ck.get("metric"), ck.get("period_end"))
        got = next((r["value"] for r in rows if (r["entity"], r["metric"], r["period_end"]) == k), None)
        if not isinstance(ck.get("value"), (int, float)):
            bad.append(f"tie-out {k} has no value yet (fill it from the company's own release)")
        elif got is None:
            bad.append(f"tie-out row missing {k}")
        elif abs(got - ck["value"]) > cfg["tolerance"]:
            bad.append(f"tie-out failed {k}: {got} vs {ck['value']}")
        else:
            nck += 1
    ok = bool(rows) and not gaps and not bad
    name = "sec_quarterly.csv" if ok else "sec_quarterly.partial.csv"
    if rows:
        with open(out / name, "w", newline="", encoding="utf-8") as fh:
            w = csv.DictWriter(fh, fieldnames=list(rows[0]))
            w.writeheader()
            w.writerows(rows)
        print(len(rows), "rows ->", out / name)
    (out / "sec_manifest.json").write_text(json.dumps({
        "run": dt.datetime.now().isoformat(timespec="seconds"), "config": str(argv[0]), "complete": ok,
        "wrote": name if rows else None, "span": cfg["span"], "gaps": gaps, "checks_failed": bad,
        "checks_passed": nck}, indent=1), encoding="utf-8")
    for g in gaps + bad:
        print("INCOMPLETE:" if g in gaps else "CHECK:", g)
    print(f"COMPLETE {'yes' if ok else 'no'}: {len(gaps)} gaps, {nck}/{len(cfg['checks'])} checks passed"
          + ("" if ok else "; the production CSV was not replaced"))
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))

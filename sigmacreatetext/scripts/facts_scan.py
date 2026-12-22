#!/usr/bin/env python3
"""facts_scan.py: numbers with a unit or currency printed in more than one source file (stage 5 of the
facts pipeline). usage: python facts_scan.py DIR [glob, default **/*.md]
Searches DIR and its subfolders. Normalises "$165B" and "$165 billion" to one key; skips bare numbers and
years; "m" means million only after a currency sign; GW, MW and kW match in any case ("mw" = "MW");
a minus sign keeps a number distinct ("-5 GW" is not "5 GW"). Evidence lines give file:line. Read the output by hand: each repeat is a planned
callback (list it in the ledger), a reprint (cut to a callback of 5 words or fewer) or a collision (one
number, several meanings: give each its noun). Standard library only. Exit 0 ok, 2 bad input."""
import collections, decimal, pathlib, re, sys

NUM = re.compile(r'(?<![\w.])([-\u2212])?([$€£])?\s?(\d[\d,]*(?:\.\d+)?)\s?(per cent|%|billion|million|trillion|bn|GW|MW|kW|×|x\b|[BMTm]\b)?', re.I)
SCALE = {'billion': 'B', 'bn': 'B', 'b': 'B', 'million': 'M', 'trillion': 'T', 't': 'T', 'per cent': '%', 'x': '×',
         'gw': 'GW', 'mw': 'MW', 'kw': 'kW'}


def key(sign, cur, n, unit):
    try:
        n = decimal.Decimal(n.replace(',', '')).normalize()
    except decimal.InvalidOperation:
        return None
    u = (unit or '').lower()
    if u == 'm':
        unit = 'M' if cur else None      # "$5m" is money; "5 m" may be metres: not a key
    else:
        unit = SCALE.get(u, unit or '')
    if not cur and not unit:
        return None                      # bare numbers and years: too noisy
    return f"{'-' if sign else ''}{cur or ''}{n:f}{unit}"


def main(argv):
    if not argv or argv[0] in ("-h", "--help"):
        print(__doc__, file=sys.stderr)
        return 2
    root = pathlib.Path(argv[0])
    if not root.is_dir():
        print(f"not a folder: {root}", file=sys.stderr)
        return 2
    pattern = argv[1] if len(argv) > 1 else '**/*.md'
    hits = collections.defaultdict(list)
    files = sorted(p for p in root.glob(pattern) if p.is_file())
    for f in files:
        rel = f.relative_to(root).as_posix()
        text = re.sub(r'<[^>]+>', ' ', f.read_text(encoding='utf-8', errors='replace'))
        for m in NUM.finditer(text):
            k = key(*m.groups())
            if k:
                line = text.count('\n', 0, m.start()) + 1
                hits[k].append((f"{rel}:{line}", rel, text[max(0, m.start() - 40):m.end() + 40].replace('\n', ' ')))
    print(f"{len(files)} files scanned under {root}")
    for k, where in sorted(hits.items(), key=lambda kv: -len(kv[1])):
        names = {w[1] for w in where}
        if len(names) > 1:
            print(f"\n{k}: {len(where)} mentions in {len(names)} files")
            for name, _, ctx in where:
                print(f"  {name}: ...{ctx}...")
    return 0


if __name__ == "__main__":
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main(sys.argv[1:]))

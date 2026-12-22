#!/usr/bin/env python3
"""persona_score.py: the persona pass rule, with no judge model. Standard library only.
usage: python persona_score.py persona.json
persona.json = {"library":[{"q","a"}], "heldout":[{"q","a"}], "persona":[{"q","a"}],
                "min_heldout": 20, "run_words": 8}      (the last two are optional; the grill can change them)
"persona" holds exactly one generated answer per held-out question, matched by the question text.
Verdict (last line): PASS when the persona's median small-word score reaches the person's own 10th
percentile (both rounded to 3 places) and no run of run_words words is copied from the held-out answers
or the library; FAIL when that misses or any persona answer is empty; TOO-LITTLE when the library is empty
or has no usable small words, or there are fewer than min_heldout held-out answers.
The owner still judges whether it sounds right. Exit 0 PASS, 1 FAIL or TOO-LITTLE, 2 bad input."""
import json, math, re, statistics, sys

SMALL = ("the a an and but or so of to in on at for with from by as that this it its is was "
         "be been are were i you he she we they me my your our not no just really very well "
         "like what which who how if then there here all some any one do did have has had "
         "can could would will about up out more than because yeah okay actually think know").split()
MIN_HELDOUT = 20


def words(t):
    return re.findall(r"[a-z']+", t.lower())


def prof(t):
    w = words(t)
    n = len(w) or 1
    return [w.count(s) / n for s in SMALL]


def cos(u, v):
    d = math.sqrt(sum(x * x for x in u) * sum(y * y for y in v))
    return sum(x * y for x, y in zip(u, v)) / d if d else 0.0


def runs(t, n=8):
    w = words(t)
    return {" ".join(w[i:i + n]) for i in range(len(w) - n + 1)}


def main(argv):
    if len(argv) != 1:
        print(__doc__, file=sys.stderr)
        return 2
    try:
        D = json.load(open(argv[0], encoding="utf-8"))
        lib, held, gen = D["library"], D["heldout"], D["persona"]
        need, rw = int(D.get("min_heldout", MIN_HELDOUT)), int(D.get("run_words", 8))
        if need < 1 or rw < 2:
            raise ValueError("min_heldout must be >= 1 and run_words >= 2")
        for L in (lib, held, gen):
            for p in L:
                p["q"], p["a"]  # every entry needs both fields
    except (OSError, ValueError, KeyError, TypeError) as e:
        print(f"bad input {argv[0]}: {e!r}", file=sys.stderr)
        return 2
    pl = prof(" ".join(p["a"] for p in lib))
    if not any(pl):
        print("library: no usable answers (empty, or no common small words): add the person's own answers")
        print("VERDICT TOO-LITTLE")
        return 1
    if not held or not gen:
        print("need held-out answers and one persona answer for each", file=sys.stderr)
        return 2
    byq = {}
    for p in gen:
        byq.setdefault(p["q"].strip(), []).append(p)
    missing = [p["q"] for p in held if len(byq.get(p["q"].strip(), [])) != 1]
    if missing or len(gen) != len(held):
        print(f"pairing: {len(gen)} persona answers for {len(held)} held-out questions; "
              f"{len(missing)} questions without exactly one answer, e.g. {missing[:2]}", file=sys.stderr)
        return 2
    real = sorted(cos(prof(p["a"]), pl) for p in held)
    mine = [cos(prof(byq[p["q"].strip()][0]["a"]), pl) for p in held]
    p10 = statistics.quantiles(real, n=10, method="inclusive")[0] if len(real) > 1 else real[0]
    med = statistics.median(mine)
    med, p10 = round(med, 3), round(p10, 3)  # tie rule: equal as printed counts as reaching
    empty = sum(1 for p in gen if not words(p["a"]))
    held_runs = set().union(*(runs(p["a"], rw) for p in held))
    lib_runs = set().union(*(runs(p["a"], rw) for p in lib))
    copied_h = sorted(set().union(*(runs(p["a"], rw) & held_runs for p in gen)))
    copied_l = sorted(set().union(*(runs(p["a"], rw) & lib_runs for p in gen)))
    ln = lambda L: statistics.median(len(words(p["a"])) for p in L)
    print(f"held-out answers {len(held)} (need {need}); library answers {len(lib)}; empty persona answers {empty}")
    print(f"small-word: persona median {med:.3f} vs own 10th percentile {p10:.3f} -> {'reaches' if med >= p10 else 'short'}")
    print(f"{rw}-word runs copied: held-out {len(copied_h)}, library {len(copied_l)} (both must be 0)")
    for r in (copied_h + copied_l)[:10]:
        print(f"  copied: '{r}'")
    print(f"median answer length: real {ln(held):g} words, persona {ln(gen):g} words")
    if len(held) < need:
        verdict = "TOO-LITTLE"
    else:
        verdict = "PASS" if med >= p10 and not empty and not copied_h and not copied_l else "FAIL"
    print(f"VERDICT {verdict}")
    return 0 if verdict == "PASS" else 1


if __name__ == "__main__":
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main(sys.argv[1:]))

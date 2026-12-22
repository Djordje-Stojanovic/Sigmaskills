#!/usr/bin/env python3
"""measure_voice.py: measure a voice sample or a draft; compare by hand with the STYLE.md rhythm band and reading level.
usage: python measure_voice.py sample.txt      (UTF-8 text; strip code and tables first)
Prints: sentence count, mean, sd, p10, p90, max, flat runs (3 sentences in a row within 2 words),
Flesch-Kincaid grade, a length histogram, punctuation and person rates per 1,000 words, top openers.
The sentence split expects Latin-script prose. Python 3.8+, standard library only. Exit 0 ok, 2 bad input."""
import collections, re, statistics as st, sys


def syl(w):
    n = len(re.findall(r"[aeiouy]+", w.lower()))
    return max(1, n - (w.lower().endswith("e") and n > 1))


def main(argv):
    if len(argv) != 1:
        print(__doc__, file=sys.stderr)
        return 2
    try:
        text = open(argv[0], encoding="utf-8").read()
    except (OSError, UnicodeDecodeError) as e:
        print(f"cannot read {argv[0]}: {e}", file=sys.stderr)
        return 2
    flat = re.sub(r"\s+", " ", text)
    sents = [s for s in re.split(r"(?<=[.!?])[\"”')]?\s+(?=[A-Z0-9\"“(])", flat) if len(s.split()) > 1]
    words = re.findall(r"[A-Za-z']+", text)
    if len(sents) < 3 or not words:
        print("need at least 3 sentences of Latin-script prose", file=sys.stderr)
        return 2
    L = [len(s.split()) for s in sents]
    k = lambda n: round(1000 * n / len(words), 1)
    grade = 0.39 * len(words) / len(L) + 11.8 * sum(map(syl, words)) / len(words) - 15.59
    dec = st.quantiles(L, n=10, method="inclusive")  # stays inside the observed range
    flat3 = sum(max(t) - min(t) <= 2 for t in zip(L, L[1:], L[2:]))
    print(f"n {len(L)} mean {st.mean(L):.1f} sd {st.pstdev(L):.1f} p10 {dec[0]:.0f} p90 {dec[8]:.0f} "
          f"max {max(L)} flat-runs {flat3} grade {grade:.1f}")
    print("hist 1-5..26+:", [sum((l - 1) // 5 == i if i < 5 else l > 25 for l in L) for i in range(6)])
    print("per 1000 words:", {n: k(len(re.findall(p, text))) for n, p in {"dash": "—|--", "semicolon": ";",
          "colon": ":", "paren": r"\(", "question": r"\?", "contraction": r"\b\w+'(?:t|s|re|ve|ll|d|m)\b"}.items()})
    low = [w.lower() for w in words]
    print("person per 1000:", {p: k(low.count(p)) for p in ["i", "we", "you", "our"]})
    print("openers:", collections.Counter(s.split()[0].lower() for s in sents).most_common(8))
    return 0


if __name__ == "__main__":
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main(sys.argv[1:]))

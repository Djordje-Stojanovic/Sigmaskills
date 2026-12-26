#!/usr/bin/env python3
"""Flag selected English writing habits from references/patterns.md for editorial review."""
import argparse
import re
import sys
from pathlib import Path

# Report once per pattern per line. Common word choices and formatting are weak alone.
HIGH = {1, 2, 4, 22}
PATTERNS = {
    1: r"\b(?:not|isn['’]t|aren['’]t|wasn['’]t)\s+[^.!?]{1,100}?\s+but\s+\S|"
       r"\b(?:it['’]s not|it isn['’]t) [^.!?]{1,80}[.,—]\s*it['’]s\b",
    2: r"^\s*(?:let that sink in|read that again|that changes everything|"
       r"that['’]s the point|and that['’]s the difference|mic drop|no \w+\. no \w+)[.!]?\s*$",
    4: r"\b(?:here['’]s the thing|let['’]s dive in(?:to)?|let['’]s break this down|"
       r"without further ado|here['’]s what you need to know)\b",
    6: r"\b\w+,\s+\w+(?:\s+\w+){0,2},?\s+(?:and|or)\s+\w+",
    8: r"—.{0,180}—",
    12: r"\b(?:delv(?:e|es|ing)|tapestry|multifaceted|interplay|intricate|underscores?|"
        r"meticulously|ever-evolving|seamlessly|fostering|leveraging|robust|vibrant)\b",
    13: r"\b(?:pivotal|crucial|plays? a vital role|stands? as a testament|"
        r"marks? a turning point|indelible mark|profound impact)\b",
    16: r"\b(?:game[- ]chang(?:er|ing)|groundbreaking|cutting[- ]edge|world[- ]class|"
        r"revolutionary|unparalleled|nestled in|breathtaking|must[- ]see)\b",
    19: r"^\s*(?:[-*+] |\d+\. )?\*\*[^*\n]{1,60}\*\*",
    22: r"\b(?:as an AI\b(?: language model)?|I hope this helps\b|let me know if you['’]d like\b|"
        r"here['’]s (?:the|your) (?:revised|rewritten) (?:text|version)\b|great question!)",
}
RULES = {key: re.compile(value, re.I) for key, value in PATTERNS.items()}


def scan(lines):
    bold = sum(bool(RULES[19].search(line)) for line in lines)
    for number, line in enumerate(lines, 1):
        for key, rule in RULES.items():
            if key == 19 and bold < 3:
                continue
            match = rule.search(line)
            if match:
                excerpt = line[max(0, match.start() - 35):match.end() + 55].strip()
                yield key, number, excerpt


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("file", nargs="?", default="-", help="UTF-8 text (default: stdin)")
    parser.add_argument("--strict", action="store_true", help="exit 1 for high-signal matches")
    args = parser.parse_args()
    try:
        data = sys.stdin.buffer.read() if args.file == "-" else Path(args.file).read_bytes()
        lines = data.decode("utf-8-sig").splitlines()
    except (OSError, UnicodeError) as error:
        parser.error(str(error))

    sys.stdout.reconfigure(encoding="utf-8")
    total = high = 0
    for key, number, excerpt in scan(lines):
        print(f"§{key} L{number} {excerpt}")
        total += 1
        high += key in HIGH
    print(f"{total} matches, {high} high, {total - high} advisory")
    return int(args.strict and high > 0)


if __name__ == "__main__":
    sys.exit(main())

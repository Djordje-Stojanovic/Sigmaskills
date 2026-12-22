#!/usr/bin/env python3
"""randomise.py: roll a project for the sigmacreatetext grill (tier 3 projects, wild defaults).

Usage:  python randomise.py [topic|-] [seed|-] [form|-]
  topic  any words; "-" means "a topic you love"
  seed   an integer; "-" rolls one. The same topic, seed and form always give the same roll.
  form   book | slides | one-pager | article | paper | sheet; "-" rolls one.
Prints one JSON object. It picks a catalogue entry (references/02b-question-bank-and-defaults.md 2.8, 1-100) first, then takes the form and the
fiction setting from that entry and rolls only sizes, fonts and the optional fields. A forced form limits the
pick to that form's entries. Exit 0 ok, 2 bad seed or form. Python 3.6+, standard library only."""
import json
import random as R
import sys

A = sys.argv[1:] + ["-", "-", "-"]
if A[0] in ("-h", "--help"):
    print(__doc__)
    sys.exit(0)
topic = A[0] if A[0] != "-" else "a topic you love"
try:
    seed = int(A[1]) if A[1] != "-" else R.randrange(10**6)
except ValueError:
    print("seed must be a whole number or -", file=sys.stderr)
    sys.exit(2)
R.seed(seed)
G = lambda x: x.split(",")
TEXT = G("Source Serif 4,Literata,EB Garamond,Crimson Pro,Libre Baskerville,Lora,Merriweather,Spectral,"
         "Newsreader,Alegreya,Vollkorn,PT Serif,IBM Plex Serif,Charis SIL,Noto Serif,Bitter,Zilla Slab,Georgia,"
         "Times New Roman,Inter,Source Sans 3,IBM Plex Sans,Work Sans,Libre Franklin,Public Sans,"
         "Atkinson Hyperlegible,Fira Sans,Noto Sans,Lato,Open Sans,Manrope,DM Sans,Karla,Arial,Verdana")
DISPLAY = G("Fraunces,Playfair Display,Cormorant Garamond,Archivo Narrow,Barlow Condensed,Oswald,Montserrat,"
            "Space Grotesk,Bebas Neue")
MONO = G("IBM Plex Mono,JetBrains Mono,Source Code Pro,Inconsolata,Courier Prime")
FORMS = {"book": ("pages", 1, 500, 9, 12, "PDF EPUB DOCX"),
         "slides": ("slides", 1, 200, 18, 24, "PDF Google-Slides HTML"),
         "one-pager": ("items", 1, 100, 7, 10, "PDF HTML DOCX"),
         "article": ("words", 300, 8000, 11, 14, "HTML Markdown Google-Docs PDF"),
         "paper": ("pages", 2, 60, 10, 12, "PDF DOCX Google-Docs Markdown"),
         "sheet": ("tabs", 1, 12, 9, 11, "Excel Google-Sheets")}
# One letter per catalogue entry 1-100 (references/02b-question-bank-and-defaults.md 2.8): b book, s slides, o one-pager, a article, p paper, x sheet.
# Guides (87-93) are papers; hybrids (94-100) take the form of their main part.
CAT = "b" * 28 + "s" * 14 + "o" * 14 + "a" * 12 + "p" * 10 + "x" * 8 + "p" * 7 + "absbabb"
LETTER = {"b": "book", "s": "slides", "o": "one-pager", "a": "article", "p": "paper", "x": "sheet"}
FICTION = set(range(15, 29)) | {40, 56, 64, 92, 98, 99}  # invented worlds and stories
EITHER = {1, 100}                                          # the entry allows both: roll it
if A[2] != "-" and A[2] not in FORMS:
    print("form must be one of: " + ", ".join(FORMS) + ", or -", file=sys.stderr)
    sys.exit(2)
c = R.choice
# The entry comes first; its form and fiction setting follow from it, never the other way round.
pool = [i + 1 for i, f in enumerate(CAT) if A[2] == "-" or LETTER[f] == A[2]]
project = c(pool)
form = LETTER[CAT[project - 1]]
fiction = project in FICTION or (project in EITHER and R.random() < .5)
key, lo_n, hi_n, lo_pt, hi_pt, outs = FORMS[form]
outs = outs.split()
print(json.dumps({
    "topic": topic, "seed": seed, "project": project, "form": form, key: R.randint(lo_n, hi_n),
    "fiction": fiction, "body_font": c(TEXT), "display_font": c(TEXT + DISPLAY), "mono_font": c(MONO),
    "size_pt": c([z for z in [7, 8, 9, 10, 10.5, 11, 12, 14, 18, 24] if lo_pt <= z <= hi_pt]),
    "outputs": R.sample(outs, R.randint(1, len(outs))),
    "reader": c(G("newcomer,smart generalist,practitioner,expert")),
    "register": "fiction" if fiction else c(G("comic,essay,professional,technical")),
    "voice": c(G("blunt expert,storyteller,scholar,friend")),
    "humour": c(G("none,dry,callbacks,loud")),
    "objects_per_10_pages": c([3, 6, 10, 14]),
    "colour": c(G("paper + 1 accent,paper + accent + quiet second,hue per subject,day + night pages")),
    "persona": c(G("none,none,narrator,guest box,debate cast"))}))

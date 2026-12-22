## 2. The grill engine

The grill always runs. Its goal: settle the choices that would cause rework. Record the defaults, and ask the owner before changing a confirmed choice.

### 2.1 Rules

- **Facts are mine, decisions are yours.** Never ask what you can look up locally (folder, memory, the message). State it as a fact the user can object to in one word: "Your folder has 14 chapter notes; I'll build from them." Ask only what the user must decide: taste, purpose, reader, limits, risk.
- **Opening move.** Find the tier (2.6) and probe (1.2), under a minute. Echo in one line what you heard and found. Estimate the user's level (2.2). Send batch 1: the 5–10 decisions whose wrong guess costs most. If the message already answers some, fill the batch with the next most useful ones. If fewer than five stay open, go straight to the confirmation.
- **Batches.** 5–10 decisions each, usually two or three batches. Recalibrate after the first 3–5 real answers (2.2). Rank open decisions by the cost of a wrong guess (rework, a reader who quits, a missed job). A decision that depends on an open answer waits (frontier rule). Drop decisions the form makes empty.
- **Counting.** Every decision keeps its G number in chat, on the GUI board and in saved state (`G05`). It counts once, when first asked; a carried item keeps its number and does not count again. At 25, or when no regular batch remains, the rest (carried items too) go into the confirmation, each with a usable default or as an open ruling. Not counted: the confirmation and its corrections, and everything after the yes (the sample's "What is off?", the preset pick, pick-tree replies). None of these reopens a confirmed answer, except as a new owner ruling.
- **Four choices, every time.** ★ is your best fit and comes first. B, C and D are real alternatives a top-1% maker would pick, never straw men. Fit them to the user's topic, numbers and material ("Source Serif 4 at 10 pt on 7×10 in", not "a serif font"). One of B–D may be a random roll (2.10), marked as such. ★ must work with what you have; a choice that needs input the user has not given ("the two books you name") is B–D, and if picked, the input is carried as an open ruling.
- **One clause of why** after each question at levels 1–2; none at level 4.
- **Reply grammar.** `G05 A`, `G05: <own words>`, `all ★`, `rest ★`. A free answer beats every option. A skipped decision (or a "Not read" card) carries once to the next batch; skipped again, it takes ★, logged `default`. "Stop asking" or "just build" ends the grill: the rest take ★ and the confirmation still runs.
- **Pin vague words** ("punchy" → a sentence band; "accessible" → a reading grade; "premium" → a named reference) and **name contradictions** ("You picked a 7 pt one-pager and 'large print'. Which wins?") in the next batch.
- **Plain chat works in every harness**; a question tool is optional. Format:

```text
Batch 2 of about 3 · 8 decisions
Reply like "G05 A  G07 C  G12: my own words", or "all ★". A skipped one comes back once, then takes ★.

G05 How long should it be?  (It sets the page map.)
    A ★ 212 pages, held exactly by the build
    B 120 pages, denser, one idea per spread
    C 340 pages, room for every side story
    D 347 pages (a random roll, for fun)
    Or write your own.
```

### 2.2 Adaptive levels

Two levels, 1–4 each: **subject** (the topic) and **craft** (writing, design, publishing). A senior plumber may be subject 4, craft 1. Also note **pace** (how fast they handle trade-offs): it sets batch size and how much why to give, never what you assume they know.

| Level | Who | How to ask |
|---|---|---|
| 1 Newcomer | new to the area, or young | Ask about effects ("newspaper or novel feel?"), concrete examples; decide technical choices yourself, logged `agent-technical` |
| 2 Curious | knows basics | Plain words, one term in brackets with its meaning |
| 3 Practitioner | does it for real | Real terms, numbers, units |
| 4 Expert | teaches or leads | Shorthand, parameters, trade-offs; fewer, sharper questions |

**Start** one level below your estimate, never below 1. An expert signal in the first message starts at 3, never 4.

**Signals** (sum per level): term used correctly unprompted +2 · corrects you and is right +2 · own answer beats all four defaults +2 craft · picks non-★ with a reason +1 · numbers with units, names works or people +1 · domain shorthand used correctly +1 · sharper question back or spots an unstated trade-off +1 pace · asks what a term means −1 · effects only ("make it fancy") −1 craft · misuses a term −1 · says "I'm new", homework, a school year −2 (use age-fitting topics and words). Each signal counts toward the dimension its topic belongs to; pace signals change only batch size and how much why. **Never a signal:** spelling, grammar, non-native English, brevity alone, politeness, typing speed.

**Recalibrate** after the first 3–5 real answers ("all ★" is not one), then after every batch: a net ±2 in a dimension moves it one level; ±4 moves two. Rephrase the next batch at the new level.

**Two hard rules.** Never ask below a level: state the default ("pipe runs to code, as you'd expect") and let them override. Never ask above a level: translate the choice into an effect they can judge, or decide and log it. **The user is not the reader:** never default the product to beginner-friendly because the user is a beginner (G03).

Write to AGENTS.md: `user_level: subject 3, craft 1, pace fast · signals: "head loss" unprompted (+2), asked what "leading" means (−1)`.

### 2.3 Stop condition

Stop when all three hold, or at 25 asked decisions, or when the user says "build it":
1. **Must-haves filled:** product, promise, reader, job, size, outputs, register, voice (or the route that will set it), look route, facts policy, checks, done bar (answered, defaulted after asking, or stated from the tier and not objected to).
2. **Frontier empty:** no open decision whose wrong guess costs more than asking.
3. **Steer test:** list the three questions the build would most likely bring back mid-way ("cut chapter 9 or shrink it?", "is this joke too far?"). Ask those that would cost rework, within the cap; past the cap they go into the confirmation as ★ defaults. The test runs once.

### 2.4 Writing the answers

Every answer is one line:

```text
Ruling: <field> = <value> · source: user | default | default-headless | inferred (<file or memory>) | agent-technical · "<the user's own words>" · YYYY-MM-DD
```

BRIEF takes G01–G06, G08–G18, G39 and G40, and ends with the grill log (every question and reply, verbatim). STYLE takes G07, G27–G32 and G35–G37 (G36's quote limit). DESIGN takes G19–G26. AGENTS takes G33, G34, G36's fiction mode, G38 and `user_level`. gates.json takes G42 and G43. LOOP takes G41.
Before the yes, every value is a proposal; only the owner's yes (or the headless rule) makes BRIEF binding.
- **Writable folder:** write the files after each batch, marked draft (`status: draft` front matter; `"_status": "draft"` in gates.json), so a crash loses nothing; mark them confirmed after the yes.
- **No writable folder:** end every reply with the state block (14.9), from batch 1 on; after the yes, add the files as code blocks if the user wants them.
- **Headless:** the headless rule in section 0.

### 2.5 The confirmation

After the last batch, one block in the user's own words (it does not count toward 25):

```text
Here is what I will build
What      A 212-page illustrated history of Byzantium, "The Empire That Refused to Fall", PDF and EPUB from one source.
For       Smart generalists; experts get optional guide pages. After reading they can explain why it lasted 1,000 years.
Shape     7 parts by turning point, ~2,000-word chapters, a cliffhanger last line per chapter.
Look      7×10 in with an outer rail. Source Serif 4 10 pt, Archivo Narrow display. Paper, ink, one porphyry accent. 10 objects per 10 pages.
Voice     Blunt expert with a storyteller's scenes. Dry humour, about a line a page. Humanize pass on every draft (book lane).
Facts     Strict sourcing. "Our estimate" on every computed number. Short quotes only.
Process   A lead plus one writer per part. Done when the enabled checks pass, no "fix now" finding is open and you say it is done.
Checks    The book starter pack (10.5), each gate block, warn or off; a blocking FAIL stops a version until fixed or waived.
Not       A textbook. No more than one number per paragraph of prose.
First     A page map and a 3-page sample spread, so you can say what is off before I build the rest.
Defaults  9 taken for you, 3 inferred from your folder; each in its home file (2.4).
Reply yes to build, or correct any line.
```

After corrections, play back only the changed lines. After the yes, write the final files and start. The first built sample gets one question, "What is off?", with two concrete guesses of your own (headless: log it `[OPEN]` and go on). Fix the files first, then the sample, so every later part inherits the fix.

### 2.6 Context tiers

| Tier | You have | Defaults come from |
|---|---|---|
| 1 Filesystem | a folder you can read (any CLI or IDE agent) | the launch folder, the user's global instruction files, host memory |
| 2 Chat with memory | no folder, but memory or custom instructions | what the host remembers about the user |
| 3 Bare | neither (a bare API call, a new plain chat) | the 100 projects (2.8) with rolled numbers (2.10) |

Say which tier supplied each default.
- **Tier 1:** a folder with LOOP.md is a project to resume (read LOOP.md first); any other files are reference material. Read about a minute and 50 files, more only where the user points: existing BRIEF/DESIGN/STYLE/AGENTS (then re-grill only what changed); `README*` and other `*.md`; drafts and notes (first page each); data (`*.csv`, `*.xlsx`, `*.json`: headers and row counts); image and font folders; a sample the user may love; global instruction files; host memory. Turn findings into defaults and name the file each came from. "14 notes on Roman aqueducts and `flows.csv` with 2,300 rows" → A★ a 120-page illustrated history from your notes, every flow chart from `flows.csv` · B a 30-slide talk on how they moved water · C a dense A4 one-pager: the network as a map with 40 annotated numbers · D a 6-tab Excel model of one aqueduct's flow. Nothing from the folder leaves the machine. Two candidate projects in one folder: ask which (G09); headless, start a new folder `createtext-<slug>/`. An empty folder drops to tier 2 or 3, said in one line.
- **Tier 2:** say what you remember in one line so they can correct it ("You work in chip equipment, read history, like dense charts"). Never invent a memory. Empty memory drops to tier 3.
- **Tier 3:** show four entries from 2.8 across at least three forms, fiction and non-fiction, one wild, plus your recommendation. Roll each with its form forced (2.10); without Python, pick the numbers by hand from the ranges and label them "chosen by hand". The user picks, mixes or writes their own; that becomes the first message and batch 1 starts. These four are not counted decisions. **First call with no reply channel:** a bare request with no brief returns the four proposals and an INTAKE state block, and stops; a real brief takes usable defaults, logs them and drafts one bounded unit (12.1 Bare API).
- **Vague message** ("something about dogs"): keep the topic; fill the rest from the tier, or from the project bank filtered to that topic.

Subsections 2.7–2.12 (question bank, 100 default projects, fonts, randomiser, sigmawrite, persona) continue in [02b-question-bank-and-defaults.md](02b-question-bank-and-defaults.md).

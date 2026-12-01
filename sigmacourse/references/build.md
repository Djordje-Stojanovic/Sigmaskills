# Build method (goes into loop/run.md)

Keep only what the spec needs: a course with no teachers has no persona step, a text course no media step.

## The lesson pipeline

A job is a batch of units: lessons, guide sections or scenes. Size it so one review can read the whole batch with care; measure minutes per batch and adjust.

1. **Draw the mix** from `variety.md`, seeded by the lesson id.
2. **Read before writing.** The notes the lesson cites, the doctrine, the glossary. Cite every note used.
3. **Draft** by SKILL.md step 4. Lead with the point. One term for one thing, defined at its first use; a field with many terms gets one glossary. Facts from the sources only. SigmaWrite for technical passages, its humanize mode for course prose (with the user's writing sample when given).
4. **Visuals and media specs** before the voice pass (`lessons.md`, rule 5).
5. **Lesson checks.** Fix every finding first.
6. **Teacher voice pass** (when the lesson has a teacher persona). The persona reads the lesson and answers in its own words. Its voice frames the hook and the "in their words" parts; plain prose carries numbers and steps. Run a batch's persona calls in parallel, stop when a round changes nothing, and log its last notes for the reviewer.
7. **One fresh review, one model up**, for the whole batch, by an agent that did not write it, with the rendered pages in hand (SKILL.md step 5, `delivery.md`). A failed lesson goes back with the findings; passed ones get their own PASS line.
8. **Gate.** A unit is accepted when its checks pass and its review notes (the queue row, else the unit) hold `PASS <unit> <reviewer> <date>`, written after the last prose edit; the check script counts only accepted learner time. No second agent: write `held` there, the unit ships unaccepted, and the report says so.

## Code, checks and lab tools

- SigmaShip for an issue with acceptance criteria. Every check and tool test-first (Matt Pocock `tdd`, or a planted-defect test that turns the check red).
- A lab tool meets `delivery.md` in full, does its one job end to end on real data, covers its main, empty and error states in a browser test, keeps its state over a restart, and lets the learner undo every destructive action.
- When two or more jobs fill one count, ship the counting script before the second job starts.

## Personas

- One per teacher: the user's persona builder when installed, else a SigmaResearch pass turned into a persona file. The user's own persona sheets are used byte for byte.
- Every quote is checked word for word against a stored source; read the passage around it.
- An "as of" setting lets a persona speak from a case's decision date.
- A persona the learner can ask inside the course cites its sources, says when it does not know, and opens no answer before the attempt.
- Run rules: `hosts.md`. Realism: `lessons.md`, the persona numbers.

## Media

The spec names the user's tool for each kind, its machine and its limits; the run file names the skill that drives it, else the command. HyperFrames, when installed, for lesson videos and animations from data; SigmaDeepLook to transcribe and cut real footage; the user's generators for likenesses, voices, pictures and 3D. Every video gets a spec file, captions, a transcript and a contact-sheet check before it counts.

- **Real assets first.** An open-licensed model, scan, photo or recording, stored with its source and licence, beats a stand-in built in code: a body or an organ built from code primitives looks like a toy (`lessons.md` 21). "No build step" rules out a bundler, not assets. When a new asset replaces one layer of a model, every layer fitted to the old one moves to it or goes.
- **Narration.** One narrator voice for the whole course unless the user picks more (`lessons.md` 19). Voice and music each have their own off switch, captions always show, and music drops under speech. Each clip stores a hash of the text it reads: an edited line plays its captions in silence, never the old words.
- **Polish time.** One builder per part or two, with time for two or three rounds of render, look, fix. One pass spread over many parts changes nothing visible (`lessons.md` 23).

## Review gates (those that apply)

1. Source check: every quote, date and number matches a stored file.
2. Every number recomputed by script.
3. Hindsight check on historical cases: only what people knew then.
4. SigmaTaste on every new page type, chart look, film or deck.
5. A rigor test named after the field's strictest expert, and a practice test named after its best practitioner.

Kill rule: content the learner cannot apply to real material in the same part is cut or moved; a story stays only when it carries a mechanism.

## Briefs

Every brief names the task, the files, the done line, a scratch folder and the skills to read by path (SigmaLoop writes them). Data files go by path. Every agent ends with one report: files changed, checks run with results, what was not done. Every writing agent gets its own worktree.

## Retro

After every job: one entry in `docs/learnings.md` (Problem, Root cause, Fix, Rule), course lessons into `docs/course/doctrine.md`, and one improvement landed as code, a default or a run-file line.

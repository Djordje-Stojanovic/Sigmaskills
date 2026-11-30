---
name: sigmagamemaster
description: 'Use when asked for sigmagamemaster or to design, balance or diagnose a game: units, characters and factions, cost curves, counters, economy, randomness, difficulty, playtest numbers. Loads only the knowledge files the task needs. Do not use to review game code for bugs (SigmaReview).'
---

# SigmaGameMaster

Game design knowledge, one file per area. Each file is a cluster: the working method of one to five foundational books on that area, rewritten as rules, formulas and checklists an agent can apply, about 8,000 to 10,000 tokens each. This file is only the map. Done means the user has an answer or a change backed by numbers from their own game, and a way to check it.

## 1. Pick the clusters

Match the request to the table. Read only the clusters the task needs: one for most tasks, three at most. A cluster marked *open* has no file yet: answer from general knowledge, say that no book-backed cluster covers it, and use `balance.md` for any part of the question that is about numbers.

| Area | Covers | File |
|---|---|---|
| `balance` | Anchors, curves, cost curves, shadow costs, counters and payoff matrices, combat math, asymmetric factions, feedback loops, luck and skill, economies, difficulty, simulation and telemetry, red flags | [references/balance.md](references/balance.md) |
| `combat-and-mechanics` | Core loops, verbs, rules, action economy, turn and real-time structure | open |
| `economy-and-progression` | Reward loops, unlock trees, monetization, long-term retention | open |
| `characters-and-factions` | Roles, kits, identity, readable strengths and weaknesses | open |
| `quests-and-levels` | Level flow, encounter design, quest structure, pacing of content | open |
| `lore-and-worldbuilding` | Setting, history, factions as cultures, narrative consistency | open |
| `ai-and-difficulty` | Opponent behaviour, bots, adaptive difficulty, fairness of AI | open |
| `multiplayer-and-meta` | Matchmaking, ranked play, metagame health, social systems | open |
| `playtesting-and-telemetry` | Test plans, metrics, experiments, reading player data | open |
| `game-feel-and-ux` | Feedback, juice, controls, clarity, onboarding | open |

Until its own cluster exists, `balance.md` is the nearest source for the numeric side of `combat-and-mechanics`, `economy-and-progression`, `characters-and-factions`, `ai-and-difficulty`, `multiplayer-and-meta` and `playtesting-and-telemetry`.

**Done when** you can name the one to three files you will read and why.

## 2. Get the game's facts

A cluster gives the method; the numbers come from the game. Before advising, read what exists: the data files that hold stats and prices, any `BALANCE.md` or design document, simulation or test tools, and telemetry if there is any. Ask one message at most for what the files do not show: the genre and player count, what winning means, how long a match or run should last, and the complaint in the user's own words.

**Done when** you can state the win condition, the resource everything converts to, and the problem as a number ("riders win 71% against archers; target is 55 to 65%").

## 3. Work the problem

Follow the cluster's method for that problem and show the working: the formula, the inputs with their source file, the result. Prefer the smallest change that fixes the number, and change one input at a time.

- A diagnosis names the cause, the section of the cluster it comes from, and the evidence.
- A proposed change gives old value, new value, the expected effect, and what else it will move.
- A new design (a unit, a class, an economy) arrives with its exchange rates and its place on the cost curve, and names the counter to it.

**Done when** each claim has a number behind it or is marked as a judgement.

## 4. Prove it

A balance change is a guess until something runs. In order of preference:

1. The game's own simulator or test matrix, with fixed seeds, before and after.
2. A short script that models the matchup or the economy, many trials, results as ranges.
3. A hand calculation with every step shown, marked "not simulated".

Record the result where the game keeps its balance record: one page, `BALANCE.md`, in the game's repository. `balance.md` section 16 has the template. Create it when it is missing and the user wants the change kept.

**Done when** the before and after numbers are in the reply, and the page is updated or the user declined it.

## Report

The clusters you read. The problem as a number. The cause. Each change with old value, new value and expected effect. The proof and how it was produced (simulated, scripted or by hand). What you did not check. One next step.

## Adding a cluster

One file per area, at `references/<area>.md`, named as in the table. To fill an *open* area, read the books in full, then write the method in your own words: rules, formulas, decision tables, checklists, worked examples with your own numbers. Credit each book by title and author; copy none of its sentences, tables or examples. Keep the file under 10,000 tokens: a second or third book on the same area is merged into the same file, and the file is tightened to fit. Then change the area's table cell from *open* to the link. An area gets a file only when a book has been read for it.

## Personal instructions

<sigmaskills-custom>
</sigmaskills-custom>

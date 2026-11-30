# Balance: the numbers behind a fair, interesting game

A working reference for balancing any game: strategy, RPG, card game, autobattler, shooter, tabletop. Original synthesis; the method follows *Game Balance* by Ian Schreiber and Brenda Romero (CRC Press, 2021), which is worth reading in full. Section 14 adds field notes from simulation-driven balance work that go past the book.

Contents: 1 what balance is · 2 the anchor · 3 curves · 4 cost curves · 5 situational value and shadow costs · 6 counters and payoff matrices · 7 combat math · 8 asymmetric factions and characters · 9 feedback loops and game length · 10 randomness, luck and skill · 11 economies · 12 difficulty and pacing · 13 simulation, telemetry and playtests · 14 field notes · 15 red flags · 16 the one-page `BALANCE.md`.

## 1. What balance is

A game is balanced when the choices the designer wants players to make are all worth making. That covers six separate jobs, and a fix for one can break another:

| Job | Question | Main tool |
|---|---|---|
| Objects | Is each unit, card, item or perk worth its price? | Cost curve (4) |
| Strategies | Does more than one plan win? | Payoff matrix (6) |
| Starting positions | Does seat, faction or spawn decide the game? | Win rate by start (13) |
| Difficulty | Does challenge track the player's power and skill? | Power-versus-challenge curve (12) |
| Progression | Does growth feel steady, with no dead stretch? | Time-per-step curve (3, 12) |
| Fairness as felt | Do players believe the result was earned? | Variance control (10), playtests |

Four sources of truth, in order of cost: intuition, math, small playtests, telemetry. Math gives the first guess, playtests show what the math missed, telemetry shows what thousands of players found. Use each where it is cheapest, and let the later one overrule the earlier one.

Vocabulary used below. **Transitive**: better things cost more (a price list). **Intransitive**: A beats B beats C beats A (counters). **Dominant choice**: at least as good as another in every case, so the other one is dead content. **Metagame**: what players pick before the match starts, given what everyone else picks. **Positive / zero / negative sum**: total power in play grows, moves around, or shrinks.

## 2. The anchor

Pick one resource that every other number can be converted into. It is usually the thing that decides winning or losing: hit points in a fight, victory points on a board, or the main currency in a shop game. Set its scale by hand; derive the rest.

How to find it: list every stat and ask "what does one more point of this do to the win condition?" Attack ends fights sooner, so it saves hit points. Armor removes damage, so it saves hit points. Healing is hit points. Mana buys any of the three. All four convert to hit points, so hit points are the anchor.

Then write exchange rates, one line each, and keep them in a table the build reads:

```
1 damage per attack      = 8 gold
1 point of max health    = 2 gold
+1% hit chance           = 5 gold
elemental attack         = +40 gold flat
usable by one class only = -25% of total
```

- **Comparative anchor.** Where nothing has a price (characters in a fighting game, starting classes), sum each option's values in anchor units and aim every option at the same total. The total need not be zero: "every hero is worth 50 points" is a fine target.
- **Skill-game anchor.** In a shooter with free weapons, the price is paid in other limits: reload time, range band, ammunition, self-damage, where the pickup lies on the map. Convert each limit into the anchor the same way.
- **Granularity.** Leave room between numbers. With damage from 1 to 10 there is no room for a sword between 3 and 4; with 10 to 100 there is. Multiply everything by 10 or 100 early; it is free now and expensive after launch. Stop before numbers get so long that players cannot compare them at a glance.
- **Systems meet late.** Each system balanced alone will still surprise you when they connect (a physics push plus splash damage becomes a movement tool; a generous coin drop props up a different purchase loop). Re-run the whole model each time two systems first touch.

## 3. Curves

A curve says how one number moves as another moves. Know the shapes, because stacking two of them decides how the game feels over time.

| Shape | Formula | Feels like | Typical use |
|---|---|---|---|
| Identity | `y = x` | 1 for 1 | Simple trades; the target shape of a cost curve |
| Linear | `y = a + b·x` | Steady | Stat per level, flat rewards |
| Triangular | `y = n(n+1)/2` (1, 3, 6, 10, 15) | Each step costs one more than the last | Upgrade prices, set bonuses, board-game scoring |
| Polynomial | `y = a·x^k` | Fast, then manageable | XP to next level, production |
| Exponential | `y = a·r^n` | Slow, then explosive | Idle-game costs, enemy scaling by tier |
| Logarithmic | `y = a·log(x)` | Fast, then flat | Level as a function of total XP |
| Diminishing ratio | `y = x / (x + K)` | Never reaches 100% | Armor, dodge, cooldown reduction |
| S-curve | logistic | Slow, fast, slow | Skill learning, tech adoption |

Rules that follow from the shapes:

- **Time per step is the real curve.** Players feel `cost(n) / income(n)`, never the cost alone. Exponential cost over linear income stalls. Exponential cost over exponential income at the same rate feels flat. Choose the time-per-level you want first (say 5 minutes at level 1, 40 at level 30), then solve for cost given income.
- **Exponential beats polynomial, always, eventually.** If costs grow by a ratio and output grows by a power, there is a wall. Decide where the wall is on purpose.
- **Pick the improvement ratio per tier.** A ratio of 1.15 to 1.30 per step is felt as a real upgrade; under 1.05 is noise; over 1.5 makes the previous tier trash on arrival.
- **Multiplicative stacking is exponential.** Two +50% bonuses that multiply give 2.25×; ten give 57×. Bonuses of one family add; only different families multiply. Cap or use the diminishing ratio for anything that removes a percentage (a 100% damage reduction is immortality).
- **Peaks on purpose.** A perfectly smooth curve is boring: every choice is equal and nothing surprises. Place a few items or enemies off the curve on purpose, by a known amount, and record each as a deliberate peak so nobody later "fixes" it.
- **Obscured costs.** Several currencies, bundles and timers hide the true price. To audit such a game, convert every price to one unit (minutes of play, or real money) before comparing.

## 4. Cost curves and supporting math

For anything with a price, total benefits should match total costs. Costs include the resource price and every drawback. Benefits are everything that helps the owner.

Build it in this order:

1. List every cost and benefit that exists in the game.
2. Declare one object balanced by definition. Everything else is measured against it.
3. Price the common effects first (raw stats), then rarer ones (keywords, triggers), one unknown at a time. To price an unknown ability, test it alone on a plain body; two unknowns on one object teach nothing about either.
4. Convert the resource price into the same points. If price grows faster than power (mana in most card games, gold in most RPGs), put that growth inside the conversion (`3 gold = 2 points, 6 gold = 3 points`) so the target stays `benefits − costs = 0`.
5. Compute `benefits − costs` for every object. Positive is above the curve, negative is below.

```
value = sum(benefit_i × rate_i) − sum(cost_j × rate_j)      # target 0, or one constant for unpriced kits
```

Rules of thumb that hold in every genre:

- **Above the curve is far worse than below it.** A weak object is ignored and harms nothing. A strong object is always taken and makes every fair object look weak, so one mistake unbalances the whole set. When unsure, ship it weak and buff later.
- **A restricted benefit is worth at least zero.** "Bonus against a rare enemy" cannot make an object worse than the plain one.
- **A choice between two effects is worth at least the better one**, and less than both together. Start at 1.5 times a single effect when the two are close in value.
- **A package can be worth more or less than its parts.** More when slots are scarce (one item carrying three bonuses saves two slots). Less when the parts fight each other or apply to different situations.
- **A coin-flip effect is worth half only when plans do not depend on it.** Where players need reliability, price it under half; where they can bias the flip, over half.
- **Choose which side to move.** If the effect is the interesting part, change the price. If the object is unusable even when free, change the effect.
- **Generate, do not type.** Every stat table comes from formulas over a few input cells (anchor rate, improvement ratio, base stats). One changed rate then reprices the whole game, and typing errors disappear.
- **Power creep is the default for live games.** New content must compete with the best old content, the best is slightly above the curve, so the curve drifts up every release. Counter it with rotation, with sidegrades (new situations, same total), or by re-anchoring every few releases and saying so.
- **Derive the curve of an existing game** by fitting: tabulate price against stats for the plainest objects, fit the base rate, then read each keyword's value as the leftover. Outliers are either the designers' peaks or the mistakes players already found.

## 5. Situational value, versatility and shadow costs

Most real effects change value with the situation: splash damage, a bonus against one enemy type, healing, anything that reacts to the opponent. They still need one fixed price.

**Expected value is the first guess.**

```
value = sum over situations ( P(situation) × value in that situation )
```

A weapon with double damage against a type met in 20% of fights is worth about 1.2 plain weapons. Three corrections matter more than the formula:

- **"Double" is rarely worth double.** Overkill is wasted. Double damage against trash is worth nothing; against the boss that ends the run it is worth far more than 2×. Count value in fights won or turns saved, never in raw damage.
- **"Half" can be worth less than zero.** Halved damage against flat armor may round to nothing and leave the player with no answer. A liability can carry a large negative value in its bad case; price that case honestly.
- **The designer owns the probabilities.** In PvE you choose how often each situation occurs, even locally: a blade that cannot hurt constructs loses nothing in a region that has none. Changing the encounter mix is a balance knob as real as changing a stat.

**Who is outnumbered decides what a stat is worth.** A stat that works each time you attack gains value with the number of attacks you make; a stat that works each time you are attacked gains value with the number of attacks you take. One hero against four enemies: defense is worth about four times offense. Four heroes against one boss: the reverse. So offense is worth more to the stronger side and defense to the weaker one, and a game whose encounters always outnumber the player has quietly made defense the better buy.

**Versatility is worth what uncertainty makes it worth.** A package of two wards (say poison and frost), where each ward alone costs 10:

| The player knows the threat… | Fair price of the package |
|---|---|
| in advance, with certainty | 10 (no added value) |
| only after it is too late to react | 20 (same as both) |
| after committing, with one chance to correct | 15 (expected spend) |
| partly, from clues | between 10 and 20 |

The same logic prices a hybrid class, a general-purpose weapon and a flexible unit. **Switching cost** is the dial: with free, instant switching a bag of specialists beats any generalist, and each extra specialist adds less than the one before. With slow or costly switching the generalist wins. Change the switching cost and every specialist's value moves without touching a stat.

**Specialists a player can decline** (a counter unit built only when needed, a sideboard card) are in effect always used in their best case. Price them near their value in that case, minus a little for the slot they occupy; do not discount by how rare the case is.

**Shadow costs** are the costs behind the listed price. Naive stat sheets miss them, and they flip results:

- **Sunk cost.** Prerequisites paid before the thing can be bought: tech, a production building, an unlock. True unit cost is `price + prerequisites / units expected per game`. A unit that needs 400 of setup and costs 100 costs 500 for the first and 140 each over ten. Price the unit for the typical count, or price the prerequisite for everything it unlocks.
- **Opportunity cost.** What the choice locks out: the other branch, the slot, the tempo, the faction's other tools. It is never zero.
- **Operating cost.** Upkeep, supply, fuel, ammunition, attention. A unit that is cheap to build and expensive to run is expensive.
- **Capacity cost.** Anything limited per fight or per map: frontage, squad slots, population, deploy limits. When capacity is the binding limit, value per slot matters more than value per coin.
- **Combo cost.** A piece that is weak alone and strong with a partner: price the combined effect, then split the price by how useful each piece is outside the combo, and discount slightly because assembling two pieces is harder than playing one. For effects that hit both sides ("destroy everything except type X"), assume the owner has built to dodge it.

## 6. Counters, intransitive structures and payoff matrices

Counters are the emergency brake on runaway strategies: if everything has an answer, no single pick can end the metagame, even where the cost curve is slightly wrong. The solution to a counter system is a **mix**: how often each option should be chosen at equilibrium. The designer's control is that changing prices and payoffs changes the mix.

Method:

1. Build the payoff table. Rows are my options, columns the opponent's; each cell is my net result in anchor units (value destroyed minus value lost, including what the winner loses).
2. Delete dominated rows and columns: any option that is no better than another in every cell. Repeat until none are left. Each deleted option is dead content to fix or cut.
3. For large tables, trace best responses (their best reply to my pick, my best reply to that, and so on). Options that no loop passes through are never worth choosing.
4. Solve for the mix. Every option that is played at equilibrium has the same expected payoff, and probabilities sum to 1. In a symmetric zero-sum game that shared payoff is 0. In an asymmetric game the shared payoff X is unknown; solving for it gives the size of one side's advantage, which is the fair price of whatever caused the asymmetry.

For a three-option cycle there is a shortcut: **each option's share equals the stake of the matchup it is not part of.** Spear beats Rider for a net 80, Rider beats Archer for 52, Archer beats Spear for 36. The mix is Spear 52 : Archer 80 : Rider 36, about 31% / 48% / 21%.

The consequence surprises most people: **raising the reward for A beating B raises the share of whatever beats A**, and A's own share stays put. In plain rock-paper-scissors, if a win with rock counts double, the equilibrium is rock 1 : paper 2 : scissors 1. To make a unit more common, raise the stakes of the matchup between the other two. To make it rarer, make its counter cheaper to field. Test any change in the solver before shipping it, because intuition points the wrong way here.

A solver that needs no linear algebra (fictitious play: both sides keep best-responding to the other's history, and the pick frequencies converge to the mix in zero-sum games):

```python
def solve(M, rounds=200_000):          # M[i][j] = row player's payoff
    n, m = len(M), len(M[0])
    rows, cols = [0] * n, [0] * m
    rows[0] = cols[0] = 1
    for _ in range(rounds):
        i = max(range(n), key=lambda a: sum(M[a][j] * cols[j] for j in range(m)))
        j = min(range(m), key=lambda b: sum(M[a][b] * rows[a] for a in range(n)))
        rows[i] += 1; cols[j] += 1
    return [r / sum(rows) for r in rows], [c / sum(cols) for c in cols]
```

Fill `M` from simulation results, not from guesses (13). An option whose share comes out at zero is dominated in practice. A share over about 40% in a field of five or more is a metagame warning.

More than two players: treat one player as the reference and the rest as one combined opponent. The math gets harder with each seat, and real players converge more slowly, so past three seats rely on telemetry. Teams of fixed sides reduce to two players.

Design notes. Soft counters (win 60 to 70%) keep skill relevant; hard counters (win 95%) turn the match into the pick screen. Counters work best layered: unit against unit, composition against composition, strategy against strategy. A healthy metagame cycles (dominant deck, its counter, the deck that preys on the counter); a stuck one has a pick with no profitable answer.

## 7. Combat math

Reduce every fight to time-to-kill in both directions.

```
effective_health = health / (1 − mitigation)            # mitigation as a fraction
mitigation       = armor / (armor + K)                  # each armor point adds health/K effective health
damage_rate      = hit_damage × attacks_per_second × hit_chance × (1 + crit_chance × (crit_multiplier − 1))
time_to_kill     = effective_health / damage_rate
```

- A wins a duel when A's time to kill B is shorter than B's time to kill A. Power in a duel is roughly `effective_health × damage_rate`, so the two are multiplicative partners: a point in the lower one is worth more, and a glass cannon and a slow tank with equal products are equal.
- **Subtractive armor** (`damage − armor`) makes many small hits worthless and big hits nearly unaffected. Use it to create counters on purpose (armor-piercing against armor, swarms against unarmored). **Percentage armor** treats all hit sizes alike.
- **Burst and sustained damage are different products.** Burst is worth more whenever targets can retreat, heal or die before the fight is over. Compare over the real fight length, including the opening volley.
- **Breakpoints.** What matters is the number of hits to kill. Going from 4 hits to 3 is a 25% gain; damage added without crossing a breakpoint is worth nothing. List the breakpoints against the common targets before changing damage or health.
- **Concentration.** A unit fights at full strength until it dies, so focused fire that removes attackers beats the same damage spread evenly. Splash loses value as the enemy count falls during the fight. When every unit can reach every enemy, fighting strength grows with roughly the square of the count (Lanchester's square law): 2 to 1 in numbers is about 4 to 1 in outcome. When frontage limits how many can fight, strength grows linearly and quality beats quantity. That one switch (can everyone engage, or only a front line?) decides whether swarms or elites win; set it deliberately.
- **Set the fight budget before the stats.** Decide how long a normal fight, an elite fight and a boss fight last, how many hits the player survives, and how many fights happen between recoveries. Derive enemy health and damage from those targets and the player's expected power at that point.
- **Variety without new math.** One stat block gives several enemies by changing behaviour (rusher, kiter, healer, summoner), numbers (one big, five small) or the counter it demands.
- **Degenerate strategies.** Search for the loop that needs no decisions: infinite stun, kiting an enemy that cannot answer, a heal that outruns all damage, a safe spot. Every stat needs a ceiling, a cost that grows, or a counter.

## 8. Asymmetric factions, characters and builds

- **Share the skeleton, vary the kit.** Give every faction the same core stats and the same win condition, and price all of it on one cost curve with one set of exchange rates. Asymmetry then lives in which bundles each faction can buy, and each bundle can be checked with shared math.
- **List the asymmetries**: first move, start position, resources, unit roster, information, objectives. Each one needs either a price or a measured win rate near even.
- **Give every faction an answer.** Each side needs at least one profitable reply to each of the other side's main plans, or the matchup is decided at faction select.
- **Balance matchups, then totals.** Build the faction-versus-faction win-rate matrix. A 50% overall rate can hide a 70/30 pair of matchups. A common target: every matchup within 45 to 55% at the skill level you care about, with no faction lacking both a good and a bad matchup.
- **Viability levels for builds.** For each build ask which it is: best for a role, fine for a role, playable with effort, or a trap. Traps offered beside real options punish new players for reading the menu; remove them or label them.
- **God stats and dump stats.** If one attribute helps every build and another helps none, players make no decision. Each stat should be the best buy for someone and a poor buy for someone else. Test: write three different builds that each put most points in a different stat. If you cannot, the stat system holds fewer choices than it shows.
- **Specialists win in their niche by efficiency, not everywhere.** Judge a specialist by value destroyed per value lost inside its niche, and expect it to lose outside it.
- **Support and force multipliers** are priced by what they add to the best ally they will usually have, times how often that ally is present.
- **Perception counts.** Players balance by feel. A character that is fair by win rate but feels helpless to play against still drives people away. Fix clarity and counterplay first; numbers second.

## 9. Feedback loops, power curves and game length

A **positive loop** gives the leader more (snowball): it ends games and rewards early skill, and it makes the last part a formality. A **negative loop** helps whoever trails (rubber band): it keeps games close, and when too strong it erases skill and stops games ending.

| Total power | Positive feedback | Negative feedback |
|---|---|---|
| Growing (positive sum) | Early lead extends until the end. Hide standings or keep it short. | Braided curves, bigger swings late, exciting endings. |
| Constant (zero sum) | Over fast; fits very short games. | Many reversals; risks stalemate, so add a clock. |
| Shrinking (negative sum) | Death spiral for the loser; allow early concession. | Slow mutual attrition. |

- **The standard shape for a competitive match:** negative feedback early so nobody is out in the first minutes, positive feedback late so the game ends. Rising stakes, limits that lift over time and late-game finishers all do this.
- **Tune length with the loops.** Game too long: add a late snowball, raise income, shrink the win threshold. Decided too early: weaken the early snowball, add a catch-up, delay the strongest tools. A hard timer works and is the bluntest option.
- **Who controls the catch-up matters.** Player-driven (trade embargo on the leader, focus fire) feels fair. System-driven and visible (a power-up for last place) feels like charity. System-driven and hidden works until players find it, then costs trust.
- **Plot it.** Log a power score per player per minute in playtests and graph the difference. The graph shows when games are really decided, which is usually well before they end.

Multiplayer failure modes, each with its usual fix:

- **Turtling** (waiting beats attacking): pay the attacker (loot, map control, points), or make sitting still lose (shrinking resources, forced actions).
- **Kill the leader, then sandbagging** (second place is the best seat): hide exact scores, offer several victory paths, or give the leader a defensive edge.
- **Kingmaking** (a player who cannot win picks the winner): keep everyone plausibly alive, hide standings, or limit how much one player can hand another.
- **Early elimination** (out of the game and watching): end the game when the first player falls and score by standing, eliminate late, or give the eliminated a role.

## 10. Randomness, luck and skill

- **Expected value** prices any random effect: sum of outcome × probability. A 25% chance of 40 is worth 10 on average. Its **spread** decides how it feels.
- **Shape of the roll.** One die is flat: every result equally likely, extremes common. Summed dice bunch toward the middle; more dice, tighter bunch. `1d11+1` and `2d6` both span 2 to 12; the first lands on 6 to 8 about a quarter of the time, the second almost half. Pick the shape first, the range second.
- **Repetition tames luck.** Relative spread falls with `1/√n`. A result built from 100 small rolls is mostly skill; one roll deciding the match is mostly luck. To raise skill's share, make more, smaller rolls; to raise luck's share, make fewer, bigger ones.
- **Independent or dependent.** Dice have no memory. Decks do: every card drawn changes what is left, so a deck guarantees its contents over one cycle. Use a deck (or a shuffled bag) wherever a streak would feel unfair: loot tables, spawn types, critical hits, opening hands.
- **Input and output randomness.** Random before the decision (map, hand, shop offer) creates new problems to solve and supports planning. Random after the decision (to-hit roll) creates tension and can cancel a good decision. Strategy games lean on the first; keep the second small per event or let players mitigate it.
- **Uncertainty players can read.** Show the odds and offer ways out, and even harsh randomness reads as fair, because every loss traces to a decision. Hide the odds and the same numbers read as cheating. Hidden catch-up randomness trades honesty for closeness; decide that on purpose.
- **Skill and luck are two axes.** A game can be high in both (poker over many hands) or low in both (a solved children's game). More luck widens the audience up to the point where winning stops feeling earned. With a small player base and no matchmaking, some luck protects new players from being farmed.

To lower luck: narrow the range, roll more dice with fewer faces, add repetition, turn a roll into a choice (a hand of numbered cards, each used once), or shrink what each roll changes. To raise it: reverse any of those.

Formulas worth having to hand:

```
expected tries for a drop of chance p      = 1 / p
chance of no drop in n tries               = (1 − p)^n
tries by which 95% of players have it      ≈ 3 / p
with a guaranteed drop at try N (pity)     : expected tries = (1 − (1 − p)^N) / p
```

- **Streak protection.** Players read a fair 1% drop as broken: about a third of them are still empty-handed after 100 tries. Options: a hard pity cap at N, a chance that climbs with each miss and resets on a hit (keeps the average, cuts both droughts and floods), or a bag with fixed contents. State the average rate you intend, then pick the mechanism that delivers it with the spread you want.
- **Human intuition is wrong in known ways.** People expect a miss streak to be "due" a hit, see hot hands in noise, treat 90% as certain and feel a 1 in 3 miss as an insult. Many games therefore show odds rounded against the player or quietly roll in the player's favour. Whatever you choose, keep displayed and real odds consistent with each other.
- **Seeds.** Seed the generator and log the seed with every match and every simulation run, so any result can be replayed. Decide whether reloading a save re-rolls; if it does, players will reload until they win.
- **Absorbing-state questions** ("how many turns until someone wins?", "what is the chance this attack chain succeeds?") are easier to simulate than to solve. Simulate first; solve only where the answer feeds a formula.

## 11. Economies: faucets, sinks and inflation

Draw the flow before tuning it: every source of each resource, every converter, every sink, every store. Missing arrows are where exploits live.

- **Faucets** create currency from nothing (kills, quests, daily rewards, selling to a shop). **Sinks** destroy it (repairs, fees, consumables, upgrade costs, taxes, cosmetics). Player-to-player trade moves currency and removes none.
- **Inflation** follows whenever faucets outrun sinks: every player grows richer, prices between players rise, shop prices fixed by the game become trivial, and newcomers cannot afford anything sold by veterans. Track currency created and destroyed per active player per day, and median wealth by account age. A sink-to-faucet ratio that stays under about 0.9 means prices will run.
- **Fixes, mildest first:** add sinks players want (cosmetics, convenience, upgrades with rising cost); tax transfers (a fee on each auction is a sink that scales with activity); make sinks scale with wealth (percentage costs); cut the faucet (diminishing returns per day, loot limits per kill); bind strong items to the account so they cannot flood the market; reset on a schedule (seasons, rotation, prestige). A reset cures the symptom until next season and gives latecomers a fresh start.
- **Scarcity is a pacing tool.** Scarce resources slow play and make each choice heavy; plenty speeds play and shifts the challenge elsewhere. Each resource should be the bottleneck at some point and never at all points.
- **Supply, demand and marginal value.** The first unit of a resource is worth more than the tenth. Where players set prices, expect the market to find every mispriced item within days; watch market prices as free balance telemetry.
- **Open economies** (real money enters): cap what spending can buy, sell options instead of power, match players by power so payers meet payers, or accept pay-to-win and its reputation. Any item that can be both bought and traded creates a secondary market; design for it or bind the item.
- **Trade as a balance leak.** Trading lets players turn time into anything, routes around intended progression and enables one player handing another the game. Limits: trade caps, level-bound gear, taxes, delayed delivery.

## 12. Difficulty, progression and pacing

- **Perceived difficulty** = challenge set by the game − (player skill + character power). All three move. Players get better while their characters get stronger, so a flat challenge feels easier every hour. Mechanical difficulty must rise faster than power alone suggests.
- **Shape.** Rise in a sawtooth: tension builds to a peak (boss, exam), then drops as a new tool arrives, then builds again from a higher floor. A straight ramp reads as grind; a flat line as boredom.
- **Four kinds of progression,** each serving a different want: power (stats, loot), skill (harder patterns), discovery (new places, systems, story) and completion (lists, sets). Pace them so some reward of some kind is always close. A stretch with none is where players quit.
- **Reward schedules.** Fixed rewards are predictable and plannable; variable rewards hold attention longer. Spacing should widen as the game goes on, with each reward bigger than the last.
- **Power-versus-challenge curve.** Plot expected player power and required power against hours played. The gap between them is the difficulty. Where the two cross, players hit a wall; where they diverge, the game plays itself.
- **Regression.** Taking power away (death penalties, lost gear) has more weight than the same amount given. Use it sparingly and visibly.
- **Mixed skill.** Options in rough order of honesty: selectable difficulty, optional hard content, assist tools the player turns on, matchmaking, handicaps, hidden dynamic adjustment. Dynamic adjustment that players can detect gets gamed (they play badly on purpose).
- **Endgame.** A game with no end needs a final phase designed as its own loop. Decide how long the road to it should be; a road longer than its mechanics stay interesting is a grind.
- **Leaders and followers in co-op.** If the optimal play is one expert directing everyone, give each player private information or simultaneous actions.

## 13. Simulation, telemetry and playtests

**Simulate before you play.** Balance values live in data files (TOML, JSON, YAML, a spreadsheet export) that both the game and a headless simulator read. The simulator plays matchups without graphics, many times, with fixed seeds.

- Run every matchup across every condition that changes value (terrain, range, group size, level, flanking, supply state) for 200 or more seeds per cell. Report win rate, time to resolve, losses on both sides, and value destroyed per value lost.
- Write the targets down first as **bands**: "A beats B on open ground in 1.2 to 1.8 days at 15 to 25% losses". A run then passes or fails cell by cell, and the bands go in version control beside the values.
- **Sensitivity sweep.** Move one input ±10% and see which outputs move. Inputs that move nothing are dead knobs. Inputs that flip a matchup are the ones to guard.
- **Monte Carlo for anything random.** For loot, deck draws and attack chains, run 10,000 trials and read the distribution, mainly the 5th and 95th percentiles. The average hides the unlucky player.
- Simulated bots are not players. A simulator finds arithmetic errors and degenerate numbers; it does not find what is fun or what people will actually try.

**Telemetry.** Decide the questions before logging. For each object or strategy:

| Pick rate | Win rate | Reading |
|---|---|---|
| High | High | Overpowered, or the only tool for a needed job. Check the cost curve. |
| High | Low | Feels strong or is fun, and underperforms. Often popular with new players. |
| Low | High | Hard to use, hard to get, or undiscovered. Split by skill before buffing. |
| Low | Low | Underpowered or unappealing. Safe to buff. |

- Split by skill bracket, by game phase and by matchup. Exclude mirror matches. A pick that wins 58% among experts and 46% among beginners is a skill gate; that calls for a different fix than a number change.
- **Sample size.** The 95% margin on a win rate is about `1 / √n`: ±10 points at 100 games, ±3 at 1,000, ±1 at 10,000. Telling 52% from 50% takes about 2,400 games. Smaller samples support no claim.
- **Correlation traps.** Winners own expensive items because they were already winning. Compare the same players with and without the item, or the outcome from the moment of purchase.
- **Ratings.** Match by a rating that predicts outcomes (Elo and its descendants): `expected = 1 / (1 + 10^((R_opponent − R_mine) / 400))`, then `R_new = R + K × (result − expected)`. Check the rating itself: across many games, players given a 70% expectation should win about 70%. High luck needs more games to rank players. Watch for rating inflation and for players who stop playing to protect a rank.

**Playtests by stage.** Early: is the core fun; ignore fine numbers. First playable: find dominant strategies and dead options; test extremes (all of one stat, the cheapest rush, never attacking). Alpha: all systems connected; re-check every interaction. Beta: fine tuning with outside players and real telemetry. Live: small, announced changes, and time for players to adapt before the next one. Ask testers to try to break the game, and watch what they do; what they say comes second. Change one thing at a time when you need to know what caused the result.

## 14. Field notes from simulation-driven balance

- **Balance never comes from single duels.** Pair the data files with two tools: a one-screen sandbox with live sliders (set two forces, a terrain, press run, watch) and the headless matrix from section 13. The sandbox builds intuition; the matrix catches regressions.
- **Combined arms is a shadow-cost result.** A small elite force can lose to a cheap mass alone and still be decisive beside its own mass, because the mass pays the frontage, soaks the losses and holds the line while the elite breaks one point and turns a flank. A stat sheet that compares the two in isolation prices both wrongly. Test compositions, not units.
- **Judge specialists inside their niche,** on value destroyed per value lost. A mountain unit that wins every fight everywhere is the generalist with a mountain icon.
- **Price active abilities on several axes.** A penalty on one axis (only extra losses, only a cooldown) is free to anyone who uses the ability in short, well-timed bursts. Stack unrelated costs: more losses taken, faster resource burn and a recovery period afterwards.
- **Burst consumption breaks spreadsheets.** Units often consume 10 times or more of a resource in combat than at rest. A balance sheet built on idle upkeep misses supply and fuel starvation, which decide long fights.
- **Stacked modifiers compound.** Terrain, river, fortification and entrenchment at 30% each multiply into a wall. Add modifiers of one family, cap the total, and put the worst-case stack in the matrix.
- **Keep the balance record beside the game** as one page (16), never scattered through agent instruction files or chat logs.

## 15. Red flags

Check these before any release; each names its section.

- One option is picked by nearly everyone, or one is picked by nobody (4, 6).
- An option is no better than another in every case (6).
- A new option is strictly better than an old one at the same price (4).
- A stat every build wants, or one no build wants (8).
- The cheapest unit, massed, beats everything per coin; or the most expensive one cannot be answered at any price (5, 7).
- A change to one number flips a matchup from 40% to 60% (13, sensitivity).
- Matches are decided long before they end, or cannot end (9).
- Waiting beats acting; second place is the best seat; a losing player chooses the winner (9).
- First mover or one start position wins well above half (8, 13).
- Players re-roll, reload or restart until the opening is good (10).
- A loop with no decisions: infinite stun, safe spot, a heal that outruns damage, unlimited resource conversion (7, 11).
- Bonuses of one family multiply; any reduction can reach 100% (3).
- Median wealth climbs every week; shop prices feel like nothing to veterans (11).
- Time per level grows without limit, or a stretch has no reward of any kind (3, 12).
- Balance values typed by hand in several files; no single table of exchange rates (4).
- A win-rate claim from fewer than a few hundred games (13).
- Displayed odds differ from real odds without a decision on record (10).
- The newest content is always the strongest (4, power creep).

Symptom to first move:

| Players say | Likely cause | First move |
|---|---|---|
| "X is overpowered" | Above the curve, or a missing counter | Compute `benefits − costs`; check X's row in the payoff matrix |
| "Every game plays the same" | A dominant strategy, or too little input randomness | Solve the matrix; raise the stakes of the matchup that feeds X's counter |
| "It is all luck" | Few large rolls, hidden odds | More, smaller rolls; show odds; add mitigation |
| "It is decided in five minutes" | Early positive feedback | Early catch-up, delayed finishers |
| "It never ends" | Negative feedback too strong | Late snowball, a clock, a lower win threshold |
| "The middle is a grind" | Cost outruns income, rewards too sparse | Re-solve cost from the target time per level |
| "Nothing is worth buying" | Inflation, or everything exactly on the curve | Add sinks; add deliberate peaks |
| "New players get crushed" | Skill gap with no matchmaking or luck | Ratings, handicaps, a little more variance |

## 16. The one-page `BALANCE.md`

Keep one page per game, in the game's repository, updated with every balance change:

```markdown
# Balance
Anchor: <resource> (1 unit = <what it means>)
Reference object: <the object declared balanced>, value 0
Exchange rates: <table or path to the data file that holds them>
Curves: cost <shape, ratio>; income <shape>; target time per step <table>
Fight budget: normal <seconds/turns>, elite <...>, boss <...>; hits the player survives <n>
Counters: <payoff matrix or path>; equilibrium mix <per option>; intended mix <per option>
Situations: <situation: probability> for each that changes value
Shadow costs: <prerequisites, upkeep, capacity limits, switching cost>
Feedback: <each loop, positive or negative, when it is active>; target match length <range>
Randomness: <each random element: shape, range, mitigation, streak protection>
Economy: <faucets, sinks, target ratio>
Simulation bands: <matchup, condition: expected range>; command to run the matrix
Deliberate peaks: <object: by how much, why>
Open questions: <what telemetry must answer next>
```

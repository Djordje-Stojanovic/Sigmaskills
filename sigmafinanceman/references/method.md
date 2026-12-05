## Method

Every money decision trades cash, time, or borrowing capacity today for an uncertain stream of cash, use, or resale value later, judged against the best alternative for the same money. Use mechanical rules for repeatable parts (baselines, cash-flow yardsticks, base rates, sizing caps, exit triggers) and judgment for case-specific facts: across 136 studies, mechanical rules beat clinical judgment by ~10% and experts beat the rule in <5% (Grove et al., 2000; Dawes, 1979; Kahneman & Klein, 2009).

### Depth from stakes: match the work to the bet

Classify predictability (Tetlock & Gardner, 2015): **Clocklike** (tight rules: fixed mortgages, 19% card, HTM government bond -> exact math once); **Goldilocks** (signal + noise: business valuation, buy vs lease, equity pay -> full method); **Cloud-like** (past 3–5y predictability cliff: next year's rates/FX, macro shocks; 284 experts' ~28,000 forecasts were near chance -> do not forecast, size for survival).

| Stakes and reversibility | Examples | Depth of work | Decision bar |
|---|---|---|---|
| Small, reversible (two-way door) | Software plan, €300 tool, small test buy | 5–10 lines: total cost, baseline, downside check | Act at ~70% of useful facts; delay costs more than undoing a small error (Bezos, 2016) |
| Medium or partly reversible | Used car, solar kit, €5k ETF shift, salary offer | Half-page cash-flow sheet, base rate, 3 scenarios, trigger | Clear positive gap over baseline after costs and tax |
| Large, reversible | €50k listed stock, rebalance, refinancing | Full method, reverse price test, sizing cap, exit rules | Falsifiable edge and margin of safety, or default to plain alternative |
| Large, hard to reverse (one-way door) | Property, warehouse, startup check, quitting job, leverage | Full method + Bear/Ruin stress tests, pre-mortem, legal/tax check | Verify primary documents; pass if Bear breaks finances |

80/20 rule (Klarman, 1991): ~80% of useful information arrives in the first 20% of effort; stop researching when the next fact cannot flip the verdict or size.

### Name the choice and the baseline

State the decision in one sentence: exact action, amount, horizon, and competing options (always including **doing nothing** — holding equals buying today at net-of-cost resale cash; Klarman, 1991). Check key household constraints before computing (marital status, pension/employer plan, family help, existing loans, dependants, cash-need date): e.g., `€3,000`/mo take-home at a `40%` debt-service cap allows `€1,200`/mo; an existing `€300` car loan leaves `€900` (-25% borrowing room).

Test every option against three hurdles:
1. **Dearest debt**: paying debt earns its after-tax rate risk-free (clearing a 14% credit line or 8% car loan beats most risky assets).
2. **Risk-free yield in spending currency**: 10y government bond yield (or insured deposit <3y), minus expected inflation.
3. **Plain alternative**: low-cost broad global equity index fund for long-term risk capital; insured deposit or short government bill for <3y cash. Active bets must beat it after fees, spreads, taxes, unpaid work, extra risk, and illiquidity.

Pricing rules:
- **Opportunity cost = today's net resale cash, never purchase price** (a €12,000 roaster worth €5,500 net today costs €5,500 to keep; €6,500 is sunk).
- **Switching hurdle**: active individual traders earned 11.4%/yr vs 17.9%/yr market (1991–1996, -6.5 pp/yr; Barber & Odean, 2000). A swap must beat the incumbent by more than round-trip spreads, fees, and exit capital gains tax.

### Put every cash flow on one yardstick

Ignore accounting labels. Put competing options on one dated cash-flow sheet (`+` inflows, `-` outflows) and discount `Option A - Option B` at the hurdle rate so shared costs cancel. Record each inflow once, after tax and social contributions, with its source (`€2,900`/mo net + `€3,600` bonus = `€38,400`/yr only if outside the `€2,900`, else `€34,800`). Never sum a subtotal with its parts. Match horizons (repeat shorter lifespans or compare equivalent annual cost = NPC / annuity factor); include purchase, setup, financing, upkeep, overhauls, taxes on payment dates, differential unpaid labor, and salvage.

#### One cash-flow sheet and hand math shortcuts

Worked check: buy commercial espresso machine (`€6,000`, `€400/yr` upkeep, `€1,500` yr-4 resale) vs lease (`€1,900/yr`) at `7%` after-tax hurdle:

| Year | Buy (A) | Lease (B) | Diff (`A-B`) | Factor (`7%`) | Present value |
|---|---|---|---|---|---|
| 0 | -6,000 | 0 | -6,000 | 1.000 | -6,000 |
| 1 | -400 | -1,900 | +1,500 | 0.935 | +1,402 |
| 2 | -400 | -1,900 | +1,500 | 0.873 | +1,310 |
| 3 | -400 | -1,900 | +1,500 | 0.816 | +1,224 |
| 4 | +1,100 | -1,900 | +3,000 | 0.763 | +2,289 |
| Total | -6,100 | -7,600 | +1,500 | | **NPV +€225** |

Hand shortcuts:
- **Rule of 72**: doubling years ≈ `72 / r%` (`8%` -> `9y`; `3%` inflation halves cash in `24y`).
- **CAGR**: `(end / start)^(1/years) - 1`, never total / years (`+50%` over `5y` = `8.4%/yr`, not `10%`; `-40%` then `+40%` = `0.84`, `-16%`). Volatility makes arithmetic averages exceed compounded returns (Jordà: equities `6.9%` avg vs `4.6%` compounded).
- **Single PV**: `CF / (1 + r)^t` (at `8%`: yr 5 = `0.681`, yr 10 = `0.463`).
- **Growing perpetuity** (`r > g`, `g <=` long-run nominal GDP): `CF_1 / (r - g)`.

#### Money beats percent

Judge in currency (NPV at hurdle), not IRR or percent alone:
- **Scale trap**: A turns `€100` into `€140` (`+40%`, NPV at 8% = `+€29.63`); B turns `€1,000` into `€1,250` (`+25%`, NPV = `+€157.41`, >5x wealth).
- **Sign-flip trap**: `(+1,000, -2,300, +1,320)` has two IRRs (`10%`, `20%`); NPV at `15%` gives one answer (`-€1.89`, reject).
Keep IRR secondary alongside NPV and payback (IRR assumes reinvestment at IRR; check terminal wealth reinvested at the plain alternative).

#### Five adjustments for one yardstick

Put every option on one basis (after costs, after tax on event date, real, spending currency) by hand or via `scripts/finman.py`:
1. **All-in costs**: `annual_fee_drag ≈ recurring_fee + (entry_fee + exit_fee) / T`. `1.5%` ongoing + `4%` load over `4y` ≈ `2.5%/yr`; over `20y`, `1.5%` drag turns `7%` (`3.87x`) into `5.5%` (`2.92x`, nearly -25% wealth).
2. **Tax on event date**: yearly tax `t`: `(1 + r*(1-t))^T`; exit tax: `1 + ((1+r)^T - 1)*(1-t)`. At `8%`, `20y`, `27.5%` tax (Austria example; use user's rate), `€10,000` hits `€30,883` yearly vs `€36,542` at exit (`+€5,659` deferral).
3. **Real return (Fisher)**: `r_real = (1 + r_nominal) / (1 + inflation) - 1` (`8%` nominal at `3%` inflation = `4.85%` real; `2%` cash = `-0.97%`).
4. **Spending currency**: `r_home = (1 + r_foreign) * (1 + r_fx) - 1` (`+12%` USD stock with `-7%` USD vs EUR = `+4.16%` EUR).
5. **Leverage**: `r_equity = r_asset + (r_asset - r_debt) * (Debt / Equity)`. At `20%` equity (`D/E = 4`), `5%` debt: `7%` yield -> `+15%` ROE; `2%` yield -> `-10%`; `-20%` price drop -> `-120%` (wipeout + shortfall).

#### Growth creates value only above cost of capital

Worked proof (Rappaport & Mauboussin, 2001): a firm earning €100 NOPAT on €1,000 capital (10% ROIC) at 12% cost of capital that reinvests at 8% ROIC can grow EPS 13.3%/yr while destroying value (`8% / 12% = €0.67` PV per retained euro). Spending €30,000 on a rental upgrade adding €1,200/yr net rent (4%) destroys wealth vs a 7% alternative.

### Base rate first, then the specific case

Pick the outside-view reference class **before** reading pitch numbers so you cannot cherry-pick flattering peers (Kahneman & Tversky, 1982; Tetlock & Gardner, 2015).

#### Sourced base rates for common money decisions

| Reference class | Historical base rate | Source |
|---|---|---|
| US individual stocks vs 1-month T-bills (1926 to 2016) | 42.6% beat T-bills over their lifetime; 4% of firms created all net wealth above T-bills | Bessembinder, *Journal of Financial Economics*, 2018 |
| Global listed stocks vs 1-month T-bills (1990 to 2020, 64,000 firms) | 43.2% globally (42.6% ex-US) beat T-bills; 2.39% of firms generated all net global wealth | Bessembinder et al., *Financial Analysts Journal*, 2023 |
| US stock lifetime returns (1926 to 2025) | 41.17% beat 1-month T-bills over their listed lives; median lifetime return -6.87% | Bessembinder, *One Hundred Years in the U.S. Stock Markets*, working paper, 2026 |
| Active US large-cap funds vs S&P 500 | 85.6% trailed over 10 years and 89.9% trailed over 15 years | S&P Dow Jones Indices, *SPIVA U.S. Scorecard*, Year-End 2025 |
| Active US mutual fund net 3-factor alpha (1984 to 2006) | Value-weighted average alpha -0.81%/yr net of costs | Fama & French, *Journal of Finance*, 2010 |
| Real total returns, 16 advanced economies (1870 to 2015) | Compounded: bills 0.8%/yr, bonds 1.9%, equities 4.6%, housing 6.6% (with net rent); averages of years 1.0, 2.5, 6.9, 7.1 | Jordà et al., *The Rate of Return on Everything*, Table 3 (*QJE*, 2019) |
| US real home prices alone (1890 to early 2023, ex-rent) | +0.56%/yr real; long-run housing returns come mostly from rent saved or earned | Shiller, *Irrational Exuberance* data, Figure 3.1, updated 2023 |
| US initial public offerings, first 3 years | Mean 3-year market-adjusted return -20.5% (9,253 IPOs, 1980 to 2024); 38.5% of 9,195 IPOs (1975 to 2021) lost over half within 3 years of the first close | Ritter, *IPO Statistics*, Tables 16 and 16e, November 2026 |
| Venture-backed startup financings (over 21,000, 2004 to 2013) | 65% returned under 1x; 4% returned 10x+ and drove most upside | Correlation Ventures data, reported by S. Levine, 2014 |
| Public company operating growth persistence | 3.6% of 1,833 US firms beat median operating income growth 5 years straight (coin flip: 3.1%); net income 3% | Chan, Karceski & Lakonishok, *Journal of Finance*, 2003 |

For unlisted cases (local shop, niche machine), build the reference class from industry survival/default rate, peer operating margins, and used-equipment resale depreciation.

#### Blend outside and inside views with shrinkage

Use the "lose on purpose" test (Mauboussin, 2012): if you can reliably lose on purpose (route costing, workshop ops), skill dominates; if losing on purpose is as hard as winning (short-term FX/stocks), luck dominates. Shrink observed records toward the base rate:
`forecast = base_rate + weight * (observed_case - base_rate)`
- **High persistence** (fund fees `r = 0.91`, signed leases, fixed rates, statutes): `weight` `0.8–1.0`.
- **Low persistence** (EPS growth `r = -0.13`, active fund excess returns `r = -0.15`, star ratings `r = -0.10`; Mauboussin, 2012): `weight` `0.0–0.2` without structural proof.
Worked check: workshop grew `35%` on one large contract vs `4%` peer average; at `weight = 0.2`, shrink to `4% + 0.2*(35% - 4%) = 10.2%`.

#### Fermi decomposition and the 3P narrative gate

Decompose missing inputs into checkable pieces (Fermi; Tetlock & Gardner, 2015; the full workflow for missing figures is in `## Numbers`): café = `seats x turns/day x open days x ticket x gross margin - rent, staff, waste, utilities`. Run every story through Damodaran's **3P gate** (2017): **Possible** (physical/legal/market limits), **Plausible** (contracts/unit economics/precedents), **Probable** (likeliest path, not a 15% bull case labeled Base).

### Read what the price or offer already assumes

Solve backward before forecasting (Rappaport & Mauboussin, 2001): "What must come true for today's price to clear my hurdle?"
- **Listed stock**: reverse DCF for implied growth, margin, or high-ROIC years; check implied market share.
- **Property or machine**: solve for occupancy, rent growth, utilization hours, or resale where NPV = 0.
- **Equity job offer**: solve for exit valuation and dilution needed to beat higher cash pay.
- **Subscription/service**: solve for break-even hours or leads/month.
- **Bond/private loan**: solve for annual default rate absorbed by the credit spread.

#### Expectations triggers and threshold margin

Trace which driver moves value (Rappaport & Mauboussin, 2001): (1) **Sales** (volume/price/mix — largest lever via operating leverage), (2) **Operating cost** (unit efficiency without hurting retention), (3) **Investment** (more sales per euro of WC and fixed assets). Check **threshold margin**: minimum operating margin on new sales so incremental growth earns WACC (below it, growth destroys value). Apply **Treynor's test**: separate consensus headline facts from unpriced unit-economics or capital-allocation links.

#### Second-level thinking and the seller's side

First-level thinking buys a good asset; second-level thinking asks what optimism is priced in and why the seller is selling (Marks, 2011): (1) Why sell at this price today? (2) What do we see that the seller/market misses? (3) Does the seller have private info (car history, churn, roof rot)? (4) Why hasn't a better-informed buyer taken it? (5) Is forced/structural selling (index deletion, estate, tiny size) creating mispricing?

#### Three-question independence test

Before any active bet against a liquid price, answer all three (fail any -> default to plain alternative):
1. Which exact priced-in assumption do we disagree with?
2. Why is the market wrong right now (forced selling, one-time charge, hidden asset, horizon mismatch)?
3. What observable evidence, by what date, proves us wrong?

### Ranges, coherent worlds, and expected value

Value is a range, not a fake point estimate (Klarman, 1991). Build three coherent worlds (Bear, Base, Bull) — not mechanical `+/-20%` tweaks: link drivers (slumps cut volume, pricing, margins, and exit multiples together), include rational operator reactions, and anchor Bear at or below the 30th percentile of the reference class (leaving tail disasters for Ruin).

#### Numeric odds and expected value

Use explicit probabilities summing to 100%, each naming its basis (base rate, own record, or labeled judgment; if no basis, lead with break-even odds).

```csv
band,meaning
5% to 15%,tail world; needs several breaks in one direction
20% to 30%,plausible bear or bull world with precedent
40% to 60%,central base world; likeliest single path
70% to 85%,strong base case with contractual or structural backing
90%+,"near-certain mechanical outcome only (fixed rate, statute)"
```

Compute: (1) **Expected value** `sum(p_i * value_i)`, (2) **Payoff asymmetry** `(bull - price) / (price - bear)` (and Base/Bear), (3) **Break-even bear odds** `p_bear` where EV = price.
Worked check: supplier at `€100`: Bear (`25%`) `€70`, Base (`55%`) `€125`, Bull (`20%`) `€160` -> EV `€118.25` (`+18.25%`); Base/Bear `0.83x`, Bull/Bear `2.0x`; non-bear mean `€134.33`, break-even `p_bear = 53.4%` (>2x estimated Bear). Write the headline after the table and reconcile if they conflict.

#### Babe Ruth effect: magnitude beats win rate

Win frequency != expected profit (Mauboussin, 2008): `75%` of `+1%` / `25%` of `-10%` = `-1.75%` EV; `30%` of `+100%` / `70%` of `-20%` = `+16.0%` EV (if sized to survive streaks).

### Downside first, reversibility, and bet size

Risk is permanent loss or missing a life goal, not volatility (Marks, 2011). Compounding punishes drawdowns asymmetrically (Klarman, 1991): `-20%` needs `+25%`; `-50%` needs `+100%`; `-80%` needs `+400%` (`16%/yr` for 10y = `4.41x` beats `20%/yr` for 9y then `-15%` = `4.39x`).

**Cycle awareness:** Easy credit, tight spreads, and effortless recent returns mean high risk — demand wider safety margins, less leverage, more cash; in forced-selling troughs, buy in planned tranches (Marks, 2011).

**Four failure paths & exit liquidity:** Stress Base, Bear, and Ruin across (1) **Bad asset**, (2) **Too high a price**, (3) **Broken funding** (leverage + volatility forces bottom-tick sales), (4) **Wrong timing** (cash needed before thesis plays out). Test exit liquidity under stress: slow/illiquid assets need wider safety margins and smaller shares. Keep the liquid insured **reserve** untouched; borrow only on fixed-rate, non-callable terms that survive Bear; avoid callable margin debt.

#### Loss-budget sizing and fractional Kelly

Set a hard **loss budget** (max permanent currency loss without harming life plans, e.g. 1%–3% of liquid net worth for a single stock): `max_position = loss_budget / bear_case_loss_fraction`. Worked check: `€100,000` portfolio, `2%` budget (`€2,000`): `-40%` Bear caps position at `€5,000` (`5%`); `-100%` wipeout caps at `€2,000` (`2%`).

Cross-check with **Kelly** when odds are calibrated (Thorp, 2006): binary `f* = p - (1 - p) / b`; continuous `f* = mu / sigma^2`. Never bet full Kelly (> `2*f*` turns long-run growth negative); cap at **half-Kelly** (75% of growth, half volatility, 1/4 variance) or **quarter-Kelly** under noisy inputs (`p = 0.55, b = 1` -> `f* = 10%`, half `5%`, quarter `2.5%`). Group correlated exposures (salary, employer stock, same sector) into one loss-budget bucket.

#### Exit rules written before entry (Ulysses contract)

Pre-write sell/walk-away triggers (Duke, 2018). **Average-down kill test**: if price drops 30% next month with fundamentals intact, would you buy more or panic? Panic = too big or weak thesis (Klarman, 1991). Six valid sell reasons: (1) thesis break, (2) better net-of-cost/tax alternative, (3) price > Bull, (4) above concentration cap, (5) cash needed within 2–3y, (6) household funding stress. Non-reason: falling quote alone with thesis and funding intact.

### Pre-mortem, kill switches, and judgment traps

Fight bias blind spots (Kahneman, 2011; West et al., 2012) with a **pre-mortem** (Klein, 2007; Mitchell et al., 1989: +~30% failure identification): jump 2–3 years ahead, assume failure, write three specific failure chains. **Tooth rule**: rate each chain weak/medium/strong; any medium/strong threat to the core thesis must raise Bear odds, cut size, or flip buy to wait/pass now. Fast debiasers: **crowd within** (assume first estimate is wrong, list two reasons, re-estimate independently, average; Herzog & Hertwig, 2009) and **reverse the question** (strongest 3-sentence counter-case).

Turn the pre-mortem into 2–3 **kill switches** (what to watch, number, when to check, action). Classify news (Damodaran, 2017): **Narrative shift** (noise -> hold), **Narrative change** (real repricing -> rerun value/size), **Narrative break** (core dead -> exit immediately).

Freeze entry thesis in a log and review **outcome-blind** before checking P&L (Duke, 2018); score repeat yes/no forecasts with Tetlock's Brier score (`0` perfect, `0.5` always 50%, `2.0` certain and wrong; one-outcome `(p - outcome)^2` is half):

```csv
field,what_to_freeze_at_entry
decision_and_date,"exact action, currency amount, horizon, date"
baseline,plain alternative or dearest debt hurdle at entry
base_rate,reference class and shrinkage weight used
scenarios_and_odds,Bear / Base / Bull values and probabilities summing to 100%
premortem_threat,strongest core failure chain and how it changed odds or size
kill_switches,2 to 3 dated numeric exit triggers and review date
```

#### Ten judgment and incentive traps

| Trap | Failure mode | Mechanical fix |
|---|---|---|
| Resulting | Judging process by luck-driven outcomes (Duke, 2018) | Grade frozen entry memo before seeing P&L |
| Anchoring | Fixating on ask, 52-week high, or cost (Kahneman & Tversky, 1982) | Estimate value/comps before reading ask |
| Sunk cost | Pouring good money after lost money | Price owned items at net resale cash; ask "buy today?" |
| Disposition effect | Selling winners early, holding losers (~1.5x; Odean, 1998) | Identical forward-return and thesis-break rules for all |
| Narrative fallacy | Trusting story over base rates (Kahneman, 2011) | Enforce 3P gate; tie every claim to a number |
| Overconfidence | Narrow intervals reality misses | Anchor Bear/Bull to reference-class percentiles; crowd within |
| Scope insensitivity | Same odds for 3 vs 6m, or 2k vs 200k units (Kahneman & Frederick, 2002) | Check odds/amounts scale with horizon and volume |
| Myopic loss aversion | Daily checking magnifies ~2x loss pain (Benartzi & Thaler, 1995) | Match check frequency to horizon (quarterly/yearly) |
| Survivorship bias | Ignoring dead peers (+~3.0%/yr hedge funds, 13.2% vs 10.2%; Fung & Hsieh, 2000) | Use full-population base rates including failures |
| Seller incentives | Brokers/underwriters/funds paid on trades/AUM (Klarman, 1991) | Ask "how does the pitcher get paid?" and verify primary docs |

Close major analyses with the 9-item **Do-Confirm checklist**: baseline, one-yardstick cash flows, base rate, reverse price test, coherent scenarios summing to 100%, Ruin/funding check, loss-budget size, pre-mortem with teeth, dated kill switches.

### Honest limits and turning work into action

Four limits to name honestly:
1. **Zero-yield assets have no cash-flow fair value** (gold, un-staked crypto, cards, watches, art, non-rent land; Klarman, 1991; Erb & Harvey, 2013): judge via sold comps, carry/spread, drawdown history, diversification, and loss-budget sizing.
2. **History is not a forecast**: return averages shift across inflation, rate, tax, and tech regimes.
3. **Knightian uncertainty and fat tails** (Knight, 1921; Taleb / Mauboussin, 2008, 2012): S&P 500 (1978–2007) returned 9.5%/yr, but removing 50 worst days raised it to 18.2% and 50 best cut it to 0.6%. Cap exposure, avoid forced-sale debt, stress Ruin.
4. **Private seller claims and forecast cliffs**: decks/ledgers are unverified until matched to bank statements, tax returns, or signed leases; past 3–5y macro forecasts decay toward base rates (Tetlock & Gardner, 2015).

#### Separate Value, Path, and Action

Keep three calls separate: **Value** (Bear/Base/Bull vs price), **Path/timing** (catalysts, lock-ups, cash dates), and **Action** (`Buy`, `Buy in tranches`, `Wait for trigger price`, `Hold`, `Trim`, `Sell / Exit`, `Pay debt first`, `Pass`, `Renegotiate`) with exact size and exit rules.

| Price vs Base value | Uncertainty | Default action |
|---|---|---|
| >25% below Base (above Bear floor) | Low to moderate | Buy up to loss-budget size; pre-write kill switches |
| >25% below Base | High (wide range or trough) | Half-size starter or tranche; tight cap |
| Within ~15% of Base | Any | Hold if owned and thesis intact; else pass/wait unless plain alternative is weaker |
| Above Base value | Low to moderate | Do not buy; hold only if compounder and exit tax exceeds gap; else trim |
| Above Bull value | Any | Sell or trim sharply; downside dominates |
| Any price, Ruin breaks finances | Any | Pass or shrink size until Ruin is survivable |

**The call and its cross-examination.** Every investment analysis reaches one call, **Buy, Hold, Sell or Pass**, stated once at the top with its price, size and trigger; Bear, Base and Bull support the call and never replace it. Before sending, attack it from two chairs:
- *Buffett's chair* (Berkshire letter, 1977): a business "(1) one that we can understand, (2) with favorable long-term prospects, (3) operated by honest and competent people, and (4) available at a very attractive price." This skill's test of (4): price well below Base value.
- *Ackman's chair* (Pershing Square, 2026 investor presentation, slide 23, among its criteria): a simple, predictable, free-cash-flow-generative business; formidable barriers to entry; `"Limited exposure to extrinsic factors that we cannot control"`; a generally strong financial profile; minimal capital-markets dependency; a fair price `"as is"` but `"a substantial discount to optimized value"`; `"In-place or identified management with high degree of integrity"`, a track record of success and appropriate incentives. This skill's applications: the discount is measured against Base value, and the financial profile must survive the Bear case.

A question either chair wins means the call is not earned yet: dig (primary filings, supplier and customer filings, a Fermi cross-check on the unreported driver) and re-run. If the dig breaks the thesis, change the call in the open; Sell or Pass is a full answer, and "not enough evidence at this price" is a Pass with the price or fact that would flip it.

#### Decision checks (internal prompts — lead with the verdict)

Lead with the decision and the comparison that supports it. Include the checks below where they change the decision (never tack a second summary verdict block onto the end): (1) action and baseline, (2) Bear/Base/Bull range, odds, EV, and priced-in assumption, (3) Bear and worst-case loss in money showing the reserve survives, (4) size and staging in currency and % of liquid net worth, (5) goal check (target vs projected; e.g., `€300`/mo at `5%`/yr for `10y` ≈ `€46,600`, so `€60,000` needs ~`€386`/mo, more time, or a smaller target), and (6) 2–3 dated numeric triggers that flip the view.

**Worked unlisted walkthrough:** Freelancer weighs `€18,000` camera/lighting kit (`€900/yr` upkeep, `€6,000` yr-4 resale) vs `€450/day` rental (`€45,000` surplus savings, `35%` tax, `6%` after-tax hurdle, `4y`, `16` shoot days last year). After-tax rental saved `€292.50/day`, upkeep `€585/yr`, straight-line depreciation shield `€1,575/yr`, yr-4 net resale `€6,000 * 0.65 = €3,900` (assuming local depreciation recapture at `35%`); at `16` days/yr NPV = `+€4,736`, but shrinking toward `11`-day peer base rate (`w = 0.4`) gives `13` days/yr. Reverse-test annuity break-even: `[(18,000 - 3,900/1.06^4)/3.465106 - (1,575 - 585)] / 292.50 = 11.327` (`11.3` paid days/yr). Scenarios: Bear (`30%`, `8` days, `€2,400` resale) `-€4,560`; Base (`50%`, `13` days, `€3,900`) `+€1,696`; Bull (`20%`, `17` days, `€4,500`) `+€6,225` -> EV `+€725`. Pre-mortem (camera mounts obsolete fast while lights stay standard) + `-€4,560` Bear (`10.1%` of surplus) flips verdict: **pass on full €18,000 kit; buy €6,000 durable lighting half, rent camera body** until signed retainers hit `14+` days/yr or used body `< €7,500` (kill switch: rolling 12m `< 10` days -> sell excess).

### First-principles checks and Idea Exploration

When evaluating a new venture, pivot, or complex thesis, strip inherited assumptions to physical, legal, and cash-flow reality before modeling.

**Five-step thesis trim (in order — automate last):**
1. **Audit assumptions:** give each load-bearing assumption a source, date, and disproof condition; drop unsupported ones.
2. **Cut secondary noise:** strip story fluff and extra ratios down to the **3–5 drivers** that move value (revenue engine, margin durability, reinvestment runway, capital structure, exit multiple).
3. **Simplify what survives:** reduce those drivers to one compact equation; skip tuning inputs that move value `< 3%`.
4. **Speed up evidence:** track quarterly KPIs, customer checks, capacity, and credit spreads so odds update as facts shift.
5. **Automate last:** script alerts and screens only after the core logic holds up live.

**Five-step Idea Exploration (new businesses, pivots, product bets):**
1. **Input cost vs market price:** price raw inputs (materials, compute, labor, regulation, CAC) against market price ("idiot index"); wide gaps reveal friction or margin room.
2. **Test why customers would switch:** name the buyer, the pain, and why they would leave their current habit (switching friction usually defeats a 15% edge; Thiel; Grove). Before testing, lock one metric with three bands: **proceed** (beats target), **revise** (fixable miss), and **stop** (below floor).
3. **Cut incumbent overhead:** list which legacy costs disappear to serve that buyer profitably, and what adjacent products unlock once the wedge works.
4. **List the failures that could end the project:** start from base-rate survival odds, list the 3 most likely failure chains, and test whether the smallest link breaks the whole bet.
5. **Run the cheapest reversible test:** separate hard-to-reverse **Type 1** bets (high proof bar, small initial stake) from reversible **Type 2** bets (act near ~70% certainty; Bezos), run a 48-hour to 2-week real-money test against the locked metric, and take the pre-committed branch.

### Set a holding period, explain what the price misses, and test against a simpler model

- **Match holding period to the return engine:** `1–2y` (special situations, spin-offs, merger arb, balance-sheet catalysts — exit when resolved), `3–5y` (compounders, turnarounds, rerating — re-underwrite at yr 3), `5–7y` (high-ROIC reinvestment runways — re-underwrite at yr 5), `7–10y` (rare structural monopolies — hard re-underwrite deadline; holding equals buying fresh today at after-tax resale cash).
- **Name what the price misses (active wedge):** justify beating the plain alternative with one evidence-backed wedge — `δ_CF` (more durable cash flow/runway than priced), `δ_SDF` (crisis/complexity discount fading as risk resolves), `δ_fric` (forced selling from index deletion, spin-offs, tax-loss selling, or illiquidity), or `δ_micro` (short-term order-flow imbalance; use cautiously). Without a verified wedge, use the plain alternative.
- **Test against a simpler challenger:** compare complex models against a matched simpler baseline on the same output type and held-out data — complex DCFs vs a plain 2-stage DCF on point errors; forecast intervals vs reference-class bands on **empirical coverage and interval score**; Brier or log scores for binary events or full predictive distributions. Drop extra layers that fail to beat the simpler model out of sample.

### Distilled mental models and decision rules from 90 investing books and 45 investor profiles

#### 1. Circle of competence, inversion, checklists, and cloning
- **Know the boundary, not the size (Buffett; Munger):** Competence is defined by where you stop, not how much you know. If you cannot explain how a firm makes money, who pays, and what kills it in 4 plain sentences to an outsider, pass immediately.
- **Inversion first (Munger):** Before listing reasons a deal works, list every way to guarantee permanent loss (excess debt, single-customer collapse, adverse regulation, dishonest management, paying peak multiples on peak margins) and eliminate paths that contain them.
- **Incentives and Lollapalooza (Munger):** Inspect how every actor gets paid (CEO bonus formulas, banker deal fees, sales commissions, broker spreads) before trusting any forecast. Watch for **Lollapalooza** effects where 3+ forces reinforce each other (e.g., social proof + leverage + easy credit in bubbles; or network effects + switching costs + scale economies in compounders).
- **Mr. Market and Margin of Safety (Graham & Dodd):** Treat daily prices as a servant offering quotes, never as an instructor telling you what an asset is worth. Margin of safety absorbs analytical error, bad luck, and regime shifts — widen the required discount whenever debt, cyclicality, or governance opacity rises.
- **Pre-buy circuit breaker and Dhandho asymmetry (Pabrai; Spier):** Run a short written checklist before committing capital (NASA ASRS / WHO evidence: checklists catch routine slips when read calmly and restarted if interrupted; abnormal crises require "Brain Engage"). Demand "heads I win big, tails I lose little" setups. **Shameless cloning** (studying 13F filings or letters of great allocators) is a valid idea funnel ONLY if you rebuild the entire thesis and valuation from primary filings yourself — copying without independent underwriting causes panic selling at the first 30% drop.
- **Default alive vs default dead (Paul Graham):** For any unprofitable startup or growth firm, compute at current cash, burn rate, and revenue growth whether it reaches breakeven without raising another round. Default-dead firms depend on capital markets staying open — price dilution and zero-recovery risk accordingly.

#### 2. Competitive strategy, moats, disruption, and inflection points
- **Seven Powers require BOTH Benefit and Barrier (Hamilton Helmer):** A true moat must lift cash flow (higher price or lower cost) AND block rivals from copying it even when they see the profit. Test all seven:
  1. *Scale Economies:* per-unit cost drops sharply with volume; rival must spend ruinous capital to match scale (Netflix content amortization, Costco procurement).
  2. *Network Economies:* each new user raises value for existing users (Visa, LinkedIn, dominant exchanges); check whether multi-homing or local fragmentation weakens it.
  3. *Counter-Positioning:* entrant uses a superior business model that incumbents rationally refuse to copy because it cannibalizes their profitable core (Vanguard index funds vs active managers; direct-to-consumer digital banks vs branch networks).
  4. *Switching Costs:* changing vendors destroys workflow, data, compliance, or retraining value exceeding the price gap (ERP/vertical software, aerospace components).
  5. *Branding:* long-built reputation lowers search risk or confers status, supporting durable price premiums (luxury, mission-critical industrial consumables) — verify via gross-margin premium, not ad spend.
  6. *Cornered Resource:* exclusive access to a coveted asset on favorable terms (patents, prime mines, regulatory licenses, spectrum, irreplaceable land, elite proprietary datasets).
  7. *Process Power:* deeply embedded organizational know-how that takes years to replicate (Toyota Production System, TSMC leading-edge fab yields).
- **Scale Economies Shared (Nick Sleep & Qais Zakaria):** Distinguish firms that hoard scale savings as short-term margin from firms that hand scale savings back to customers in lower prices and better service (Costco, Amazon). Sharing scale widens the moat, raises customer loyalty, and stretches the reinvestment runway for decades.
- **Industry ceiling vs firm value chain (Michael Porter; Greenwald & Kahn):** Industry structure (rivalry, buyer/supplier power, substitutes, entry barriers) sets the profit pool ceiling; high market share means nothing without barriers to entry. Greenwald's acid test: barriers exist only if incumbents sustain high ROIC (>15%) AND stable market shares (`<= 2 pp` average shift over 5–8 years).
- **Innovator's Dilemma & low-end disruption (Clayton Christensen):** Well-run incumbents rationally cede ugly, low-margin bottom tiers to chase high-margin customers — until the disruptor improves fast enough to steal the core. Check whether the incumbent's profit structure prevents it from fighting back on price.
- **10X Strategic Inflection Point & operational bottlenecks (Andy Grove):** When one force shifts by 10x (technology, regulation, supplier, complementor), old playbooks die. Watch for **strategic dissonance** — frontline engineers and middle managers spotting decay while executives deny it (Intel exiting memory for microprocessors). Map the firm's single limiting production or distribution bottleneck (Grove's *High Output Management*) to see where managerial leverage actually sits.
- **Crossing the Chasm & Gorilla Game (Geoffrey Moore):** Tech adoption breaks between visionaries (early adopters buying novelty) and pragmatists (early majority buying proven whole products with peer references). Many high-growth firms stall inside the chasm. Once an industry standard locks in, the category "gorilla" captures disproportionate margin while "chimps" and "monkeys" fight for scraps.
- **Monopoly vs competition & information lock-in (Peter Thiel; Shapiro & Varian; Tim Wu):** Perfect competition erodes profits to cost of capital. Look for small-market domination first, followed by concentric expansion into adjacent pools. In information goods (high fixed cost, near-zero marginal cost), versioning, lock-in, and standards decide winners; watch Wu's *Master Switch* cycle where open platforms consolidate into closed monopolies until regulation or a new layer breaks them open.

#### 3. Compounding, capital allocation, and multi-bagger math
- **Outsider capital allocation (William Thorndike; Mark Leonard; John Malone):** A CEO's long-term return depends on how they deploy every euro across five levers (reinvestment, M&A, debt paydown, buybacks below intrinsic value, dividends) and three funding sources (operating cash flow, debt, equity). Issue shares only when overvalued; repurchase aggressively only when deeply undervalued; decentralize operations while centralizing capital allocation. Mark Leonard's discipline: track `ROIC + Organic Growth` against the hurdle rate, keep permanent assets funded with permanent capital (avoid short-term debt rollovers), and push deal sourcing down to niche operators. John Malone's playbook: optimize pre-tax cash flow, tax-deferred compounding, and debt capacity against predictable subscription cash flows (watch leverage limits in higher-rate regimes).
- **Three-step quality compounding (Terry Smith; Phil Fisher; Sam Walton):** Buy high-ROCE, high-gross-margin, cash-generative businesses with low leverage; avoid overpaying; minimize portfolio churn so compounding works uninterrupted. Verify management through **scuttlebutt** (Fisher): interview customers, suppliers, rivals, and former employees — Main Street evidence beats earnings-call scripts. Operational culture check (Walton; Womack): lean inventory, relentless unit-cost discipline, and customer obsession show up in asset turnover and stable SG&A ratios.
- **Multi-bagger mechanics & Davis Double Play (Christopher Mayer; Thomas Phelps; Shelby Davis):** Long-term 10x–100x winners combine sustained high earnings compounding (`15–25%/yr`) with multiple expansion from a depressed entry multiple ("Davis Double Play"). Time is nonlinear: `20%/yr` for 20 years is `38.3x`; holding 5 more years hits `95.4x`. Always remember survivorship bias: 100-bagger lists study survivors only, never base rates — verify size runway, reinvestment rate, and downside survival first.
- **Six stock categories & matching tools (Peter Lynch):** Classify every stock before choosing a metric — *Slow growers* (dividend cover + yield), *Stalwarts* (P/E vs steady 10–12% growth, buy on 20–30% pullbacks), *Fast growers* (PEG + balance sheet + store/unit saturation runway), *Cyclicals* (buy at high P/E on trough earnings, sell at low P/E on peak margins), *Turnarounds* (cash runway + debt maturity schedule first), *Asset plays* (net hidden asset value + catalyst). "Stock price is the least useful metric you can track" compared with underlying earnings and balance-sheet trends.

#### 4. Cycles, reflexivity, bubbles, power laws, and macro survival
- **Capital Cycle analysis (Edward Chancellor; Marathon Asset Management; Howard Marks):** Demand is hard to forecast; **supply is observable and drives future returns**. High industry profitability attracts capital, capex (`capex >> D&A`), new entrants, IPOs, and debt-funded M&A — crushing returns 2–4 years later. Conversely, multi-year distress, bankruptcies, consolidation, and `capex < D&A` shrink supply and set up multi-year margin expansion. Check where the sector sits on the capital cycle before extrapolating margins.
- **Reflexivity & asymmetric macro sizing (George Soros; Stanley Druckenmiller):** Market prices do not merely reflect fundamentals — they actively change them. High share prices lower equity funding cost (fueling roll-ups, miners, AI capex, or bank capital); falling prices trigger deposit runs, covenant breaches, customer defection, and talent loss. Druckenmiller's execution rule: concentrate capital only when liquidity, fundamentals, and market trend align; when the premise breaks, cut size immediately — never double down on a macro thesis the tape and data reject.
- **Bubbles, panics, and tech-revolution waves (Kindleberger & Aliber; Carlota Perez; Mervyn King; Liaquat Ahamed):** Every mania follows a recognizable arc: displacement (new tech/credit) → boom → euphoria ("this time is different", rising leverage, retail inflow) → insider profit-taking & distress → panic/revulsion. Perez's installation-vs-deployment lens: financial capital overbuilds infrastructure during the frenzy (canals, rail, fiber, GPUs), crashes when revenues lag capex, and hands cheap abundant infrastructure to the real deployment winners of the next decade. Banking crises (King; Sorkin; Ahamed) expose "alchemy": short-term runnable liabilities funding illiquid long-term assets — judge banks by uninsured-deposit stability, funding duration, and capital cushions, never peak ROE.
- **Power-law domains vs normal-curve domains (Sebastian Mallaby; Scott Kupor; James Anderson; Don Valentine; Bill Gurley; Vinod Khosla; Alfred Lin):** In venture capital and frontier technology, returns follow a steep power law where a tiny handful of winners pay for the entire portfolio. Batting average is a trap; magnitude of winners is everything ("the cost of missing a 100x dwarfs losing 1x"). Don Valentine's rule: **market size and desperate customer demand come first** — a small or broken market defeats even an A+ team. Bill Gurley's marketplace check: measure rake/take-rate sustainability (greedy take rates invite disintermediation), organic vs paid demand, and true unit economics after subsidies. Doug Leone / Alfred Lin / Roelof Botha: watch founder grit through cash squeezes ("fire and ice"), customer-reference truth, and whether the product unlocks unexpected adjacent use cases.
- **Quantitative discipline & model decay (Jim Simons; Ed Thorp):** Statistical edge requires large independent sample size, spotless point-in-time data (zero look-ahead or survivorship bias), strict out-of-sample testing, execution-cost realism, and the discipline to halt or rebuild a model immediately when real-world returns break outside expected variance.

#### 5. Governance, forensics, leadership under stress, and physical constraints
- **Accounting forensics & differential disclosure (Howard Schilit; Thornton O'glove):** Seven classic earnings shenanigans — recording revenue too soon, recording bogus revenue, boosting income with one-time gains, shifting current expenses to later periods (aggressive capitalization), failing to disclose liabilities, shifting current income to later periods (cookie-jar reserves), and shifting future expenses into a "big bath" quarter. O'glove's **differential disclosure test**: compare the glossy shareholder letter against the 10-K footnotes and tax filings; track whether receivables or inventory outgrow revenue, and audit management's prior 3 years of forecasts against actual outcomes.
- **Fraud & cultural decay tells (John Carreyrou; Peter Robison; Ben Horowitz):** Operational blowup flags — secretive unverifiable product demos, rapid CFO/controller/auditor turnover, retaliation against internal technical dissent (*Bad Blood*), or financialized short-term cost cutting overriding engineering safety and product integrity (*Flying Blind*). Distinguish **peacetime vs wartime leadership** (Horowitz): wartime crises require rapid, decisive cost/product triage rather than consensus committee management.
- **Physical-world bottlenecks (Vaclav Smil; Ed Conway; Daniel Yergin; Gretchen Bakke; Marc Levinson; Chris Miller):** Software scales near-zero marginal cost; the physical economy does not. Check the four pillars of civilization (cement, steel, plastics, ammonia), grid transmission/transformer lead times (Bakke), energy density and intermittency (Smil; Yergin), mineral ore grades and refining bottlenecks (Conway), container/port logistics (Levinson), and leading-edge lithography/foundry concentration (Miller — single-site geopolitical chokepoints like Taiwan/TSMC). Any growth forecast that ignores physical supply chains, permitting timelines, or energy math fails Damodaran's Possible gate.

### Master allocator decision matrix (pick the lens that fits the case)

| Decision situation | Primary lens to apply | Decisive test / kill question |
|---|---|---|
| Quality compounder at a rich multiple | Mauboussin (Expectations) + Terry Smith + Nick Sleep | Reverse DCF implied growth vs 10y base rate; are scale savings shared with customers? |
| Serial acquirer / roll-up | Thorndike + Mark Leonard + Schilit | Organic growth ex-M&A, `ROIC + OGr` vs hurdle, short-term debt mismatch, goodwill/cash conversion |
| Cyclical / commodity / shipping / semis | Chancellor (Capital Cycle) + Porter + Marks | Industry `capex / D&A`, new capacity pipeline, mid-cycle margin normalization |
| Venture / high-growth / tech disruptor | Helmer (7 Powers) + Valentine + Christensen + Paul Graham | Market pain first; default alive or dead; Benefit + Barrier power; chasm crossed? |
| Distressed / turnaround / credit | Marks + Klarman + Graham & Dodd + Horowitz | Debt maturity wall, fulcrum security, liquidity runway under Bear, wartime execution |
| Macro / FX / leveraged trade | Druckenmiller + Soros + Kindleberger + Thorp | Liquidity + trend alignment, reflexive feedback loop, fractional Kelly cap, hard exit trigger |
| Management & governance check | Buffett + Munger + Fisher + O'glove + Carreyrou | Proxy incentive metrics (ROIC/FCF vs rev), 3y guidance honesty, insider buys, auditor/CFO stability |

#### 6. Barbell convexity, debt cycles, founder-allocators, and operator rules
- **Debt cycles & uncorrelated return streams (Ray Dalio):** Separate short-term business cycles (5–8y central-bank tightening/easing) from long-term debt cycles (50–75y debt-to-GDP limits). A portfolio built from 10–15 genuinely **uncorrelated** return streams cuts variance sharply without giving up expected return; ten tech stocks are one bet, not ten.
- **Ergodicity, fragility, and the barbell (Nassim Taleb):** Time-average compounding differs from ensemble averages — any path that hits zero wipes out every future gain ("no ruin" beats higher arithmetic mean). Fragile assets lose asymmetrically under volatility (short options, callable leverage, single-supplier chokepoints); convex assets cap downside while leaving upside open. When regime uncertainty is extreme, use a **barbell** (insured cash/short sovereign bills on one end, small loss-budgeted high-convexity bets on the other) instead of fragile middle-risk credit or leveraged yield traps.
- **Founder-operator capital discipline (Jeff Bezos; Steve Jobs; Jensen Huang; Elon Musk; Brad Gerstner; Reid Hoffman):**
  - *Bezos:* prioritize long-term **free cash flow per share** over GAAP margins; keep Day-1 speed via Type-2 experiments and honest customer obsession.
  - *Jobs:* radical focus means saying no to 100 good ideas so capital and engineering concentrate on the 1–3 products that define the category.
  - *Huang:* build full-stack platform ecosystems (hardware + software + developer tooling like CUDA) that turn cyclical components into sticky compounding platforms, while keeping willingness to kill failing architectures early.
  - *Gerstner & Ackman:* watch zero-rate capital drift (bloated headcount and speculative capex funded by cheap money); require high business predictability for concentrated bets, own mistakes 100% publicly, and exit promptly when a thesis breaks (Ackman on Valeant/Netflix).
  - *Arthur Rock, Reid Hoffman, Keith Rabois, Sam Zell & Geoff Rehnert:* Rock's **intellectual book value** (technical depth and founder integrity outweigh early spreadsheets); Hoffman's **blitzscaling caution** (speed wins only when winner-take-all network effects actually exist, else burn destroys value); Rabois's **bottleneck rule** (test whether management personally removes the core operational constraint); Zell's **scarcity & downside asymmetry** (buy irreplaceable supply below replacement cost and cap downside first); Rehnert's **buy-and-build discipline** (serial add-ons work only when acquired below parent multiple with real integration, never by financial engineering alone).

#### 7. Sharp aphorisms translated into numeric decision checks

| Maxim (source) | Exact operational test to run |
|---|---|
| "The price is what you pay; value is what you get." (Buffett) | Run a reverse DCF and verify expected IRR over the matched holding horizon clears the plain alternative + safety margin before calling any quality firm a buy. |
| "There are few things as risky as the belief that there is no risk." (Marks) | When credit spreads sit near cycle lows and multiples near the 90th percentile, raise the required margin of safety and cut leverage. |
| "The stock price is the least useful thing you can track." (Lynch) | Anchor quarterly reviews on unit volume, gross margin, FCF conversion, and debt maturities rather than price swings. |
| "The most important part of every plan is planning on your plan not going according to plan." (Housel) | Keep an untouched cash reserve and stress-test Bear + Ruin cash flows so you avoid forced selling at a trough. |
| "Heads I win; tails I don't lose much." (Pabrai) | Require Bull/Bear payoff asymmetry `>= 2:1` (or `>= 1.5:1` for ultra-predictable moats) and cap max permanent loss via loss-budget sizing. |
| "It is not whether you're right or wrong, but how much you make when right and lose when wrong." (Soros / Druckenmiller) | Size winners by conviction, variance, and liquidity — and cut broken theses immediately instead of waiting to get back to cost. |
| "Market first, team second." (Don Valentine) | Verify genuine pull from a large, growing customer pain before paying up for founder charisma or prototype elegance. |

### Outlier compounders, high-CAGR records, and the pessimism trap

Base-rate shrinkage guards against optimism. Applied blindly it fails the other way: a user or model who caps every case at a `7%` market return misses the few compounders that create most wealth (`2.39%` of global firms made all net wealth above bills; Bessembinder et al., 2023). Calibrate both tails.

**Documented records** (published letters, annual reports and filings; each row states its basis: net of fees, gross, share price, or basis not stated):

```csv
allocator,vehicle and window,yearly return and basis (benchmark),what it took and what it cost
Warren Buffett,"Berkshire per-share market value, 1965–2024",19.9% share price; no fund fees (S&P 500 10.4%),"60 years; ahead in 40 of 60 years, so behind in 20"
Charlie Munger,"partnership, 1962–1975",19.8% gross; 13.7% net to partners (Dow 5.0%),"concentration; fees and deep drawdowns cut what partners kept"
Peter Lynch,"Fidelity Magellan, 1977–1990",29.2%; fee basis not stated (public window 1981–1990: 22.5% vs 16.5%),"Lynch estimated the average shareholder, buying and selling at the wrong times, got about 7%"
Jim Simons,"Medallion, 1988–2018",39.1% net average after 5% + 44% fees (66.1% gross),"tiny edge, huge trade count, fund kept small; Renaissance's outside funds did much worse"
Stanley Druckenmiller,"Duquesne, 1981–2010",~30% average; basis not stated; no losing year,"liquidity-and-trend sizing; closed in 2010 citing the strain of huge assets"
George Soros,"Quantum era, 1970–2000",~30% widely cited; basis not stated ($1 -> ~$2,620),"reflexive macro, hard cuts; 1987 crash exposure shows the cost"
Nick Sleep,"Nomad, 2001–2013",18.4% net; 20.8% gross (MSCI World 6.5%),"scale savings shared with customers (Amazon, Costco); ahead in 9 of 13 years"
Mark Leonard,"Constellation Software shares, 2006–2024",~36% share price only; dividends excluded (C$17 -> ~C$4,430),"a decentralised series of small vertical-software acquisitions at strict hurdles"
James Anderson,"Scottish Mortgage NAV, 2000–2022",~12% NAV net of ongoing charges (+1,155% vs +354%),"investment-trust NAV basis (net of trust fees, before personal tax); long-held growth winners"
```

**Power-law single bets** (one deal each, survivors by construction; own money, so no fund fees, but before tax, and paper value where unsold): Thiel's Facebook angel check `$0.5m -> ~$1bn` (2004–2012, `~159%/yr`); Rock's Apple stake `$57,600 -> ~$14m` (1978–1980); the Bezos family's Amazon seed `$245,573 -> ~$82.8bn` (1995–2026, `~337,000x`, `~51%/yr` for 31 years); Musk's SpaceX founder stake `~$100m -> ~$720bn` paper value at a `$1.8tn` mark (2002–2026, `~45%/yr`), after he recycled Zip2 and PayPal proceeds into SpaceX and Tesla. In this set, `50%+` a year for decades appears only in founder and seed stakes; the best multi-decade fund record is Medallion's `39.1%` net over 30 years, closed to outside money. Three-digit yearly rates live in short, early, small-base windows and decay toward `20–50%` as the base grows. The same portfolios hold the zeroes: Botha counts `15` of his own recommendations at Sequoia that went to zero in about 21 years.

**Records that lagged** keep the table honest: Pabrai's PIF4 `6.8%` vs `11.1%` (2003–2025); Ackman's listed fund `12.9%` vs `14.9%` since 2012; Fundsmith `+0.8%` vs `+12.8%` in 2025 after `13.8%` vs `12.1%` since 2010.

**What the records share:** a structural edge the allocator can name (Medallion's trade count, Nomad's scale-economics thesis, Constellation's acquisition hurdles), concentration in the best ideas, holding periods of years to decades, and size kept in check (Medallion stayed small; Druckenmiller closed Duquesne). The Lynch gap is the warning for the user: the fund compounded at `29.2%` while its average shareholder got `~7%` by trading around it. Behaviour, not stock selection, usually decides what a private investor keeps.

**Power-law arithmetic for a basket:** 10 equal early-stage or high-risk bets where 6 go to zero, 3 return `2x` and 1 returns `20x` give `2.6x` in 10 years, `~10%/yr`; cut the winner to `5x` and the basket returns `1.1x`, `~1%/yr`. The size of the one winner decides the result, so judge each bet on its possible magnitude and size it so the six zeroes are survivable. Time does the rest: `15%` for 30 years is `66x`.

**When to forecast above the market rate** (all four, each with evidence):
1. **Reinvestment engine:** incremental ROIC `>= 20%` on reinvesting `>= 50%` of owner earnings; intrinsic growth `≈ ROIIC × reinvestment rate` (`25% × 60% = 15%` before any multiple change).
2. **Runway:** revenue under `5–10%` of a bottom-up SAM, so the `over $50B` base-rate row does not apply yet.
3. **Moat widening in the numbers:** falling CAC or unit cost, rising retention and share, price rises that stick.
4. **Owner-operator with a kept-promise record:** large personal stake, per-share incentives, 3–5y of promises met.
Then take the `under $325M` row of the valuation base-rate table (`18.1%` sustained `20%+` real growth for 10 years) as the reference class, and give the case `weight 0.5–0.8` toward its own record in the shrinkage formula instead of `0.0–0.2`.

**Mentor tests for a structural compounder** (from the records' best and worst calls): a second business that gains a cost advantage from the first (SpaceX launch feeding Starlink); lower prices that raise repeat use (Nomad on Amazon and Costco); return measured on all retained capital, idle cash included (Leonard on Constellation's undeployed cash); an expansion thesis proven in two different markets before paying for a national roll-out (Lynch's loss on J. Bildner & Sons); a sell rule written in advance, because a founder's best investment is often the one he never sells (Bezos on Amazon).

**Worked two-DCF answer:** FCF per share `10`, price `300` (`30x`), no payout. Base-rate case: `6%` growth for 10 years, exit `15x` -> `268.6`, `-1.1%/yr`. Compounder case: `18%` growth, exit `22x` -> `1,151`, `+14.4%/yr`. At `50/50` odds the expected value is `710`, `9.0%/yr`; at `30%` compounder odds `5.9%/yr`; at `70%`, `11.4%/yr`. The verdict turns on the odds, so name the evidence that moves them (two more years of cohort retention, incremental margin, unit cost) instead of defaulting to either case.

**Compounder or hype:** a compounder shows cash: FCF per share rising, ROIC above WACC through a down year, growth funded from its own cash or debt it can carry. Hype shows narrative: TAM slides instead of cohort data, adjusted metrics in place of FCF, dilution above `3–5%/yr`, a new equity raise every year, and a reverse DCF that needs growth beyond the top row's odds.

**Push back when the user is too pessimistic,** as plainly as when too optimistic:
- *"Nobody beats the market, assume 7%":* SPIVA measures diversified funds after fees, not whether a firm passing the four tests compounds faster. Show both DCFs with the weight you give each.
- *"Never pay over 25x":* at `20%` FCF-per-share growth for 10 years FCF grows `6.2x`; even if the multiple halves from `40x` to `20x`, the holder earns `~12%/yr` before dividends.
- *Selling a proven compounder after a `30%` drop* while retention, margins and unit cost are unchanged: price fell, the business did not. Judge it as fresh cash.
- *Calling 3 flat years a failed thesis:* Buffett trailed in 20 of 60 years; check the kill triggers, not the calendar.
- *Sitting in cash "until it is cheap":* state the yearly cost of waiting in money.
Upside never overrides survival: size an outlier from the loss budget (one position can go to zero), and keep it there when it runs.

### Worked Bayesian updating, reference classes, and committee debiasing

- **Bayesian updating in odds form:** convert prior probability `P` to prior odds `O_prior = P / (1 - P)`, multiply by the **Likelihood Ratio** `LR = P(Evidence | H) / P(Evidence | ~H)` to get `O_post = O_prior × LR`, and convert back `P_post = O_post / (1 + O_post)`.
  - *Worked example:* base rate that a mid-cap turnaround restores `15%` EBIT margins within 3 years is `P = 20%` (`O_prior = 0.25`, `1:4`). An independent customer survey shows price increases stuck with `< 5%` churn (`P(E|H) = 60%` vs `P(E|~H) = 15%` -> `LR = 4.0`), raising odds to `1.0` (`P_post = 50%`). A second independent signal — insider buying plus working-capital release (`LR = 2.0`, conditional on the first) — moves odds to `2.0` (`66.7%`). For repeated or correlated evidence, use the likelihood ratio **conditional on earlier evidence**, or skip a signal that only repeats what you already counted.
- **Ad-hoc reference class:** when no public base-rate table exists, pick the single structural variable governing failure (unit economics, leverage, regulation, customer concentration), gather `10–25` finished peers including failures, and anchor Base/Bear/Bull on the median and 25th/75th percentiles.
- **Debiasing guards:** write your fair value before viewing seller/analyst anchors; run a 3-year `-50%` pre-mortem; write one filing-backed counter-paragraph before committing; judge existing holdings as fresh cash minus tax and fees; log date, price, and kill triggers in 5 lines; pause `24–72h` on non-urgent irreversible commitments exceeding 1 month's net income.
- **Act now vs stage vs wait with a dated trigger:** sitting in cash has a measurable cost (`expected asset return minus cash yield`, prorated over the waiting window), while acting early carries downside if a known risk has not cleared. Compare both explicitly:
  - *Act now (lump sum):* when price already clears your required margin of safety, no binary event sits inside 90 days, and historical base rates favor immediate deployment (e.g., diversified global index ETF over 10+ years beats 12-month dollar-cost averaging in roughly two-thirds of historical periods).
  - *Stage in 2–3 tranches:* when valuation is attractive but an observable catalyst (refinancing, regulatory ruling, earnings reset) sits within 3–9 months — write down exact dates or price levels for Tranches 2 and 3 in advance so fear does not freeze the plan.
  - *Wait with a hard trigger:* only when price exceeds your buy ceiling or a lethal balance-sheet/accounting question stays unresolved. Put a price or event trigger and an explicit review date on the wait, and state the exact annualized opportunity cost of waiting in cash (`€20,000` held in `2.0%` cash instead of a `7.0%` expected return costs `~€1,000/yr` or `€83/mo` pre-tax).

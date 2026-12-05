## Stocks: valuation

Valuation answers two questions: what today's price assumes, and whether the business (`## Stocks: the business`) can deliver it. Start from price, fund every growth rate through reinvestment, and give a two-significant-figure range with its flip point.

### Pick the method from the case

Lead with the method that matches cash generation and cross-check with one independent method (if the user names a method, run it plus one cross-check):

| The business | Lead with | Cross-check | Never |
|---|---|---|---|
| Profitable, reinvests most cash, grows | reverse DCF, then a DCF with a fade | warranted multiple; base rates on growth | flat high growth for 10 years with no extra capex |
| Mature, pays out most cash | owner earnings yield, DDM or FCFE | DCF; payout tests | a DDM alone when buybacks carry most of the payout |
| Cyclical (steel, chips, shipping, autos, chemicals) | mid-cycle earnings x mid-cycle multiple | replacement cost; capital-cycle check | a low P/E at peak margins called "cheap" |
| Miner, oil producer | NAV per asset at a long-run price | P/NAV history; cost-curve position | spot price forever, or a perpetuity on a mine with a 15-year life |
| Bank | P/TBV against normalised ROTCE | excess-capital dividend model | EV, EBITDA or an FCFF DCF |
| Insurer | P/B against normalised ROE; combined ratio | reserve development; P/EV for life insurers | judging premium growth as value |
| REIT | NAV from NOI and cap rates; P/AFFO | AFFO payout; debt maturities | P/E on net income |
| Loss-maker, young growth | reverse DCF on the margin it must reach; a failure case | EV/revenue with the margin beside it; cash runway | a revenue multiple with no margin path |
| Holding company, conglomerate | SOTP | discount history; who controls the cash | one multiple for the whole group |
| New listing (IPO) | reverse DCF at the offer price, post-offer diluted shares | IPO base rates; lock-up dates | the first-day pop as an achievable return |

**Minimal hand valuation (5 moves):** (1) market cap & EV from price, diluted shares, debt, cash; (2) normalised FCF/owner earnings and P/FCF; (3) implied growth from the P/FCF table below; (4) test against size-matched base rates; (5) Bear/Bull values and the flip input (+ sector check for banks/insurers/REITs/cyclicals/miners). Label user vs dated memory inputs.

### What to ask, what to look up

Fetch public inputs where supported (price, diluted shares, latest filings, debt, cash, 10y yield, Damodaran ERP/betas). Follow Grill's cap: never block Reply 1 with an intake form; ask at most 1–2 verdict-flipping private facts (decision, horizon, weight, tax basis), or answer conditionally. Without web, answer conditionally from user/dated memory figures (`"from memory, as of <date>, check it"`) with a wider range.

**Quote freshness:** state quote date, exchange, and currency; a price older than last close (>5 trading days offline) is stale for live orders — refresh or give a conditional limit tied to fair value (`buy <= 89`, not at market). Record form (`10-K`, `10-Q`, annual report), period end, and filing date; label consensus estimates as estimates. If adding a small-cap size premium, show value with and without it (Damodaran, 2012).

### Price first: what the market already assumes

Expectations investing (Rappaport & Mauboussin, 2001) holds discount rate and cost structure fixed and solves for the growth, margin, or duration needed to justify today's price.

**P/FCF lookup (by hand):** use normalised equity cash flow per share (`FCFE` or owner earnings after maintenance capex and SBC) with `ke` — or EV with FCFF and WACC. Each cell is justified P/FCF for 10y growth `g`, then 3% forever (brackets = share of value after year 10):

```csv
growth for 10 years,P/FCF at 8% discount,P/FCF at 9%,P/FCF at 10%
0%,16.3 (59%),13.7 (53%),11.8 (48%)
5%,24.1 (64%),20.0 (59%),17.1 (54%)
10%,35.8 (69%),29.3 (64%),24.7 (60%)
15%,53.0 (73%),42.9 (68%),35.8 (64%)
20%,77.8 (76%),62.5 (72%),51.8 (68%)
25%,113.2 (78%),90.5 (75%),74.4 (71%)
```

Worked: `40x` trailing FCF at `9%` needs ~`14%` nominal normalized FCF growth for 10y (`11–12%` real after 2–3 pts expected inflation). Because FCF can outgrow sales only while margins rise—and margins hit a ceiling—sales must carry most 10y growth; the base-rate table below gives historical frequencies for **>= 10% real sales CAGR over 10 years** (`20.6%` of all firms, `3.9%` of `>$50B` firms), so treat it as a sales sanity check rather than a direct probability for an FCF hurdle. Under heavy growth capex, use NOPAT + reinvestment instead of trailing FCF.

- **Perpetuity check:** `implied g = r - FCF1 / P` (`P=100, FCF1=3, r=8%` -> `5%` forever, already above nominal GDP).
- **PVGO split:** `no-growth value = EPS / ke` (distributable, normalised EPS); `PVGO = P - EPS/ke`. At `P=100, EPS=4, ke=9%`, PVGO is `55.6` (`56%` of price); above 50%, explain where growth comes from and what it costs.
- **Implied duration:** fix consensus growth/margin/reinvestment and extend high-ROIC years until value = price (US stocks cluster at 10–15y, up to ~30y; Rappaport & Mauboussin, 2001).
- **Turbo trigger:** flex sales growth across its plausible range and drill into its 2–3 leading indicators (stores/same-store sales, NRR/new logos, backlog/book-to-bill).
- **Threshold margin:** break-even EBIT margin on new sales = `(incremental capital per $1 sales x WACC) / (1 - tax)`. Worked: `$0.60` capital, `10%` WACC, `25%` tax -> `8.0%` (`6.0 NOPAT / 10% = 60` value vs `60` invested); below `8.0%`, growth destroys value.
- **Duration & rates:** raising discount rate `8% -> 9%` cuts zero-growth multiple `16%` (`16.3 -> 13.7`) vs `20%` for 20%-growth (`77.8 -> 62.5`).
- **3P story test** (Damodaran, 2017): put *probable* in cash flows, *plausible* in scenarios, *possible* only in option value; match story to firm lifecycle.
- **With a shell:** `python3 scripts/finman.py dcf TICKER --set erp=0.0423` (Damodaran Jan 2026 ERP; script defaults to 5%) prints reverse DCF three ways (lead with implied discount rate).

### Judge the implied numbers against base rates

Real sales growth base rates (top 1,000 global firms, 1950–2015; add expected inflation for nominal; Mauboussin et al., *The Base Rate Book*, 2016):

```csv
starting annual sales,real sales CAGR 10%+ for 10 years,15%+ for 10 years,20%+ for 10 years,median 10-year real CAGR
under $325M,49.0%,28.6%,18.1%,9.8%
all companies,20.6%,9.0%,4.5%,4.9%
over $50B,3.9%,0.9%,0.0%,1.1%
```

- **Fade & persistence:** over 5y, 8.5% grew real sales `20%+` and 20.0% shrank; sales growth autocorrelation is `0.30` (1y), `0.17` (3y), `0.19` (5y). Heuristic mean-reversion shrinkage: `median + r * (recent - median)` (`25%` vs `5%` median at `r = 0.19` -> `8.8%`). Only 19% of growth stocks stayed growth stocks for a decade (Chancellor); analyst >2y growth forecasts run optimistic (Chan et al., 2001).
- **When the fade is wrong:** the fade is the default, not a law. A firm passing the four compounder tests (`## Method`, outlier compounders) gets the `under $325M` row as its class and a slower fade (5y at its own `ROIIC × reinvestment` growth, then a 5y glide to terminal growth). Show the base-rate DCF and the compounder DCF side by side, the odds you give each, and the observable (cohort retention, incremental margin, unit cost) that moves the odds.
- **ROIC persistence** (4y CFROI correlation, 1983–2015): staples `0.78`, industrials `0.62`, tech `0.50`, energy `0.35`.
- **Percentile discipline:** tag key assumptions with percentiles; above 80th requires structural proof + leading indicator; Bear sits `<= 30th`.
- **Cyclical normalization:** check last cycle peak, recession resilience, volume vs price, and rival capex; fade cyclical margins to 10y mean in 2–3y. Worked: sales `1,000`, EBIT margin `22%` (`220`) vs 10y mean `14%` (`140`), `15x EV/EBIT`, `600` net debt -> EV `3,300 -> 2,100` (`-36.4%`), equity `2,700 -> 1,500` (`-44.4%`).

### A DCF that holds together

Present inputs, revenue path, FCF schedule, discount rate, and equity bridge cleanly in one answer.
- **Chain:** `EBIT x (1 - cash tax) = NOPAT`; `NOPAT - net reinvestment` (capex - D&A + WC change + acquisitions) `= FCFF`. Discount **FCFF at WACC** -> EV -> equity bridge. Discount **FCFE** (after interest and net borrowing, same SBC/lease basis) at **`ke`**. Never mix: when `ke > WACC`, discounting FCFF at `ke` **understates** value; discounting FCFE at WACC **overstates** it.
- Worked 1y: sales `100 -> 112` (+12%), margin `10%` -> EBIT `11.20`, tax `35%` -> NOPAT `7.28`; fixed (`10%`) + WC (`5%`) investment on `12` new sales = `1.80` -> FCF `5.48`.
- **Growth must be paid for:** `reinvestment rate = g / ROIIC`; steady-state value `= NOPAT1 * (1 - g/ROIIC) / (WACC - g)`. Worked (`NOPAT1=100, g=4%, WACC=8%`): `ROIIC 15%` -> `27%` reinvested, value `1,833`; `8% (=WACC)` -> `50%`, `1,250` (growth adds nothing); `6%` -> `67%`, `833` (destroys value). Flat FCF margins do not imply infinite ROIIC unless zero incremental capital is added; check implied ROIIC = `(NOPAT_end - NOPAT_start) / cumulative net reinvestment`.
- **Horizon, denominator & runway:** 5y mature, 7–10y young, fading growth/margin/ROIIC/beta. Keep one per-share cash basis (`FCF/sh` or `OE/sh`) and reconcile IFRS vs US GAAP. *Runway check* (Damodaran): `$2B` sales in `$50B` market growing `5%/yr` (`$81.4B` yr 10), `15%` NOPAT margin, `2.0x` sales/capital -> `15%` CAGR hits `$8.09B` (`9.9%` share), `$3.05B` new capital vs `$7.00B` NOPAT (`43.5%` self-funded); `25%` hits `$18.63B` (`22.9%`), `$8.31B` (`66.7%`). Run a **10y market-cap endpoint check** (`$150B` at `18%` -> `$785B`; `$1T` -> `$5.23T`).
- **Terminal value (5 checks):** (1) `g <=` long-run nominal GDP and `rf` (2–3% USD normal); (2) `terminal reinvestment = g / terminal ROIIC` (default `ROIIC = WACC` -> `NOPAT/WACC`); (3) TV share typically 50–75% (`>80%` -> lengthen or flag); (4) compare implied exit multiple (`TV / final FCF` or EBITDA) vs mature peers and stress-test; (5) `TV_N = FCFF_(N+1) / (WACC - g)`, discounted from end of final forecast year `N` (use mid-year convention consistently or not at all).
- **Equity bridge:** `Equity = EV - debt + non-operating/excess cash - leases - minority interests - preferred - pension deficit + non-operating stakes/assets at market (only if their flows were excluded)`, divided by diluted shares (deduct each lease/debt claim once, same basis as DCF). Worked: EV `50,000` - debt `8,000` + excess cash `3,000` - leases `1,500` - minority `500` + listed stake `1,000` - pension `700` = **`43,300`** (`108.25/sh` on 400m diluted).
- **SBC:** count once (operating expense preferred, or future dilution; never add back to adjusted EBITDA AND ignore dilution). Granted options and RSUs are an equity claim; treasury method (`10m` options, `$40` strike, `$60` price -> `$400m` buys `6.67m`, `+3.33m` net shares) understates option time value when grants are large.
- **Restate 3 accounting items:** (1) *R&D capitalisation* (5y life: current `100`, prior `90,80,70,60,50` -> amortisation `70`, EBIT `+30`, research asset `260`; EBIT `200` on `800` capital = `25%` pre-tax ROIC becomes `230 / 1,060 = 21.7%`); (2) *Leases* on one consistent basis everywhere; (3) *Recurring "one-offs"* folded back into normalised profit (accounting grade **C** caps at wait; **D** = avoid/reassess). Move effective tax toward marginal rate; value tax-loss carryforwards separately.

**Hand DCF (worked, assumed inputs):** Tie `net reinvestment = Δrevenue / sales-to-capital` (from 3–5y firm history `Δrevenue / Δinvested capital` or sector). Inputs: rev `1,000`; growth `12/10/8/6/4%`; EBIT `15%`; tax `21%`; sales/capital `2.0`; WACC `8.5%`; terminal `g 3%`, `ROIIC 10%`; net debt `500`; `100m` shares:

```csv
year,revenue,NOPAT,reinvestment,FCFF,discount factor,present value
1,1120,132.7,60.0,72.7,0.922,67.0
2,1232,146.0,56.0,90.0,0.849,76.4
3,1331,157.7,49.3,108.4,0.783,84.9
4,1410,167.1,39.9,127.2,0.722,91.8
5,1467,173.8,28.2,145.6,0.665,96.8
```

PV yrs 1–5 = `417`; yr-6 NOPAT `179.0`, reinvestment `30%` -> FCFF `125.3`, TV `2,279` (PV `1,515`, `78%` of EV `1,932`, `15.6x` yr-5 FCF); equity `1,432` (`14.32/sh`). At 60% net debt/EV, a 10% EV error = 25% equity error.

**Tie-out & sanity checks:** verify debt (`interest/debt` ~2–12%), shares (`price x diluted` ≈ market cap), cash (ex restricted), D&A (`0.5–2x` capex mature), and revenue/EBIT on one date. Explain >50% price gaps; enforce `bull > base > bear`; centre sensitivity cell = base; flex WACC `>= 1 pt`, `g` `0.5–1 pt`. **Shell:** `scripts/finman.py dcf TICKER` (repeat `--set` per `name=value` with percentages as fractions, e.g. `--set growth_y1=0.12 --set ebit_margin=0.15 --set terminal_g=0.03`; also accepts `tax_rate`, `beta`, `erp`, `rf`, `debt`, `cash`, `shares`).

### The discount rate

- **Risk-free rate:** default-free 10y in cash-flow currency (US 10y `4.18%`, Jan 2026); document sovereign credit adjustments.
- **ERP:** forward implied (`4.23%` S&P 500 Jan 2026 vs `4.24%` Jan 2022, `5.94%` Jan 2023; Damodaran).
- **Beta:** industry unlevered beta relevered to target debt. **Cost of debt:** new long-term rate `(rf + spread) * (1 - marginal tax)`.
- **Weights:** target market values (`scripts/finman.py` proxies debt with reported book debt — verify for distressed bonds). Add **country risk** by revenue location, not listing. **Count risk once** (discount rate OR scenarios, never both).
- Worked WACC: `rf 4.18%`, `ERP 4.23%`, `beta 1.1` -> `ke 8.83%`; `5.5%` debt at `21%` tax -> `kd 4.35%`; 85/15 weights -> **WACC `8.16%`**.

US industry reference WACC (Damodaran, Jan 2026):

```csv
industry,beta,cost of equity,debt/(debt+equity),cost of capital
total market excl. financials,0.99,8.37%,14.7%,7.72%
software,1.28,9.64%,5.3%,9.34%
semiconductors,1.52,10.72%,2.5%,10.55%
soft beverages,0.64,6.81%,17.1%,6.33%
general retail,0.81,7.54%,7.4%,7.27%
pharmaceuticals,0.98,8.33%,12.7%,7.85%
steel,1.06,8.69%,19.0%,7.76%
general utilities,0.24,5.02%,44.9%,4.36%
```

Investigate `WACC < rf`; hard rule `WACC > g` (stress `WACC - g <= 1 pt`). User-requested hurdle rate (e.g. 12%) yields a hurdle price, not intrinsic value.

### Multiples, comparables and the warranted multiple

Use multiples to cross-check DCF, never alone. Pick by business (`EV/EBIT` or `EV/NOPAT` general, `P/E` similar leverage, `EV/rev` with margin for loss-makers, `P/TBV` banks, `P/B` insurers, `P/AFFO` & `P/NAV` REITs) on matched periods. Start with 8–15 peers, keep 5–10 same model/size/region; show 25th/median/75th quartiles + stock's own 5–10y range; mark negative P/E `n/a`.
- Worked comps: peers `12, 14, 15, 17, 22x EV/EBIT` (quartiles `14/15/17x`), target EBIT `500`, net debt `1,000`, `100m` shares -> `60 / 65 / 75` per share. Shell: `scripts/finman.py comps TICKER --peers A,B,C`.
- **Warranted multiple:** forward `EV/NOPAT = (1 - g/ROIIC) / (WACC - g)`; forward `P/E = (1 - g/incremental ROE) / (ke - g)`. At `WACC 8%, g 4%`: `ROIIC 15%` -> `18.3x`; `8%` -> `12.5x`. PEG is a weak sort only. Sector EV/EBITDA (Damodaran Jan 2026): semis `42.7x`, software `31.8x`, restaurants `21.4x`, utilities `15.0x`, integrated oil `8.1x`, telecom `7.5x`, basic chemicals `6.9x`.
- **EPV & Greenwald tranches** (Greenwald & Kahn): (1) reproduction asset value (cash 100%, receivables 80–90%, inventory 50–90%, plant replacement, goodwill 0); (2) `EPV = normalised NOPAT / WACC` (e.g. `135 / 9% = 1,500`); (3) growth has value only when `EPV > asset value` (moat).
- **EVA:** `NOPAT - WACC * invested capital`; `value = invested capital + PV(EVA)`. Worked: `1,000` capital at `14%` vs `8%` WACC -> yr-1 EVA `60`; fading `6/yr` to `6` in yr 10 and `0` in yr 11 gives PV **`246.74`** (`247`, value `1,247`; fading `54` yr 1 to `0` yr 10 gives PV **`206.48`**; perpetuity = `1,750`, gap `503`). Rising EPS with flat/falling `ROIC - WACC` signals capital-heavy growth, not compounding (banks/insurers: `net income - ke * book equity`).
- **Factor base rates** (Ken French, 1926–2026): US small value `14.23%/yr` vs market `10.36%`, yet last 20y `8.49%` vs `11.27%`; high-profitability large `12.06%` vs low `8.65%` (from 1963) — real over centuries, unreliable over decades.

### Where a stock's return comes from

Approximate return ≈ dividend yield + per-share cash-flow growth (organic `reinvestment x ROIIC` + net share shrinkage after SBC) + annualised multiple change `(Exit/Entry)^(1/H) - 1`. Never double-count buybacks by adding total FCF yield to buyback-boosted per-share growth. Use exact DCF (`P = sum(div_t/(1+r)^t) + P_H/(1+r)^H`) for IRR and buy ceilings.

- **Owner IRR engine and tradeable price ladder (worked, 10y, year-end dividends):** Stock at `100`, owner earnings (`FCF - SBC`) `4.00/sh` (`25x`), initial dividend `1.50/sh`, remaining cash retires shares net of SBC; round buy ceilings **down** to a tradable tick:
  - *Bear:* 4% organic + 1% net shrinkage = 5% OE/sh (`OE10 = 6.52`), exit `15x` -> `P10 = 97.73`. Exact IRR at `100`: **`1.29%`** (flat `1.50` div) or **`1.76%`** (div growing 5%).
  - *Base:* 8% organic + 2% net shrinkage = 10% OE/sh (`OE10 = 10.37`), exit `20x` -> `P10 = 207.50` (`207.4994`). Exact IRR at `100`: **`8.68%`** (flat `1.50` div) or **`9.39%`** (div growing 10%) — barely above `8.4%` plain alternative.
  - *Bull:* 11% organic + 2% net shrinkage = 13% OE/sh (`OE10 = 13.58`), exit `22x` -> `P10 = 298.72`. Exact IRR at `100`: **`12.53%`** (flat div) or **`13.36%`** (growing div).
  - *Exact buy-below ladder (Base `P10 = 207.50`):* flat `1.50` div `10%/15%` ceilings **`89.22 / 58.82`** (`<= 89` / `<= 58`); growing div (10%/yr) **`95.00 / 63.13`** (`<= 95` / `<= 63`). **Conservatism check** (`-2 pts` growth to `8%`, `-2 turns` exit to `18x`, `P10 = 155.44`): flat **`<= 69`** (10%) / **`<= 45`** (15%); growing **`<= 73`** / **`<= 49`**. At `100`, order is **wait**.
- **Double play & convergence:** 15% EPS CAGR for 10y = `4.05x`; P/E `15 -> 25` gives `6.74x`, `40 -> 20` gives `2.02x` (`7.3%/yr`). Value `100` vs price `80` at `10%` ke earns `23.0%/yr` over 2y convergence vs `15.0%/yr` over 5y — name the catalyst.
- **After-tax compounding** (single exit at `H` years, tax `t`): `(1 + ((1+g)^H - 1)(1-t))^(1/H) - 1`. Worked: `12%` pre-tax, 10y (`3.106x`), `25%` tax -> `2.579x` = **`9.94%/yr`** (not `9.0%`). Compare price-only with price index and total return with total-return index (`100 -> 70` + `4` div = `-26%`, not `-30%`). Lower inflation does not justify higher P/E (cuts nominal growth too).

### Dividends, buybacks and owner earnings

- **Owner earnings** (Buffett, 1986) = `net income + D&A/non-cash - maintenance capex - WC needed` (same SBC/net-borrowing basis as DCF; proxy maintenance with `min(capex, D&A)` alongside strict all-capex). Compare owner-earnings yield to 10y government yield.
- **DDM:** 1-stage implied `g = (ke*P - D0)/(P + D0)` (`P=60, D0=1.80, ke=7.5%` -> `4.37%`). Worked 2-stage: `D0=2.00`, `6%` for 5y then `3%` forever at `ke=8%` -> PV 5y divs `9.46`, yr-5 div `2.676`, TV `55.13` (PV `37.52`), value `46.98` (~80% in TV). Shell: `scripts/finman.py dividend TICKER`. Pair DDM with FCFE or total shareholder yield `(dividends + net buybacks) / market cap`.
- **Dividend safety (in weight order):** `<75%` of FCF (`>100%` for 2y = cut waiting); `<75%` of net income and FCF cover `>= 1.3x`; net debt/EBITDA `<= 3x` and EBIT/interest `>= 5x`; non-shrinking 3y revenue; yield not far above own history. Label every payout/yield with statement, period, and base; stress dividend alongside debt maturities in Bear.
- **Buybacks:** create value only below intrinsic value; return to continuing holders = `ke / (price / value)` (at `ke=9%`: `80%` of value -> `11.25%`; `125%` -> `7.2%`). EPS accretion proves nothing. Compute average execution price on **gross shares repurchased** (`buyback spend / gross shares repurchased`) vs value range, and report **net shares retired** after SBC. Open-market authorisations fail ~25% within 3y (Stephens & Weisbach, 1998); flag debt-funded buybacks.

### Where the standard model breaks

- **Banks:** no EV/EBITDA/FCFF. Warranted `P/TBV = (ROTCE - g) / (COE - g)` (`COE 10%, g 4%`: `14%` ROTCE -> `1.67x`, `11%` -> `1.17x`). Use through-the-cycle ROTCE, hold target CET1 capital, check credit costs, uninsured deposits, HTM bond unrealised losses vs equity, and late-cycle loan growth.
- **Insurers:** `P/B` vs normalised ROE (`12%` ROE, `9%` ke, `3%` g -> `1.5x`); P&EV for life. Never mix P&C, life, health, reinsurance. Split current-accident-year combined ratio from prior-year reserve releases (`68%` losses + `29%` expenses = `97%` combined, `3%` underwriting margin); soft-market premium growth destroys value.
- **REITs:** `FFO = NI + RE depreciation - property sale gains`; `AFFO = FFO - maintenance capex - straight-line rent`. `NAV/sh = (NOI / cap rate + other assets - net debt) / shares` (NOI `500` at `6.0%` = `8,333`, `+200 - 3,500` / `100` = `50.33`; at `6.5%` = `43.92`, `-12.7%`). Show cap rate `+/-0.5 pt`; flag `AFFO payout > 90%` and below-NAV equity issuance; never mix mortgage and equity REITs.
- **Cyclicals:** `mid-cycle EBIT = revenue x 10y margin midpoint` (`10,000` rev, `22%` peak vs `6–22%` band midpoint `14%` -> `8x` peak = `12.6x` mid-cycle). Watch supply (capital cycle; Chancellor): capex >> D&A, IPO/M&A waves = late cycle (oil majors `1.2x -> 1.7x` D&A as ROE fell `27% -> 17%`); consolidation/capex < D&A = turn (brewers `<1.5x`).
- **Miners/oil:** finite-life asset NAV (`production x (realised price - AISC)` discounted - net debt - closure); no perpetuity; forward curve near term, marginal-producer incentive price long term; show `+/-20%` commodity sensitivity; cost-curve position decides survival.
- **Loss-makers/young growth:** reverse DCF to mature peer margin + market-share check; weight `survival value x p + failure recovery` (do not double-count in discount rate); model cash-runway dilution; Rule of 40 (growth + FCF margin after SBC) is a screen only.
- **Drug developers:** risk-adjusted NPV (`approval NPV x phase probability - remaining trial/launch cost`). 2011–2020 base rates (BIO/QLS): Phase I -> approval `7.9%` (haematology `23.9%`, oncology `5.3%`, urology `3.6%`); Ph II->III `28.9%`, Ph III->filing `57.8%`, filing->approval `90.6%` (Ph III -> approval `~52%`; `0.5237 * 2,000 - 150 = 897`). Model patent-cliff drop, not perpetuity.
- **Utilities:** `P/B = (earned ROE - g) / (ke - g)`; flag earned ROE << allowed and equity-funded dividends.
- **Distressed equity:** value operations first, rank claims to fulcrum security; Altman Z-score `<1.81` distress, `>2.99` safe (public manufacturers, 1968).
- **Holdcos/conglomerates & spin-offs:** SOTP (`segments + listed stakes + net cash - capitalised HQ cost`) vs own historical discount; narrows only with catalyst. On spin-offs/forced sales, ask who must sell for non-price reasons.
- **IPOs:** value per post-offer diluted share (only primary proceeds add cash). Base rates (Ritter): 19.0% avg first-day pop (1980–2025, 9,345 IPOs), 70% negative trailing earnings (2011–2025), `-20.5%` 3y market-adjusted return (1980–2024); lock-up expiry `-1% to -3%`.
- **M&A, arb & LBO floor:** *Acquirer* adds value only if `premium < PV(realistic cost savings) - integration` (`30%` on `1,000` = `300`; `50` pre-tax = `37.5` after 25% tax / `9%` = `417 - 100 = 317`; acquirers fell `~4%` on announcement, `-20%` over 5y). *Merger arb*: offer `50`, price `47`, break `38` -> implied `p = 75%` (`6.4%` over 6m = `13.2%/yr`, earned only if the deal closes on time; check financing, antitrust/regulatory approvals, and shareholder vote). *LBO floor*: EBITDA `100` at `10x` (`1,000` EV, `500` debt), 5% growth over a 5y hold to `127.6`, `200` debt repaid, `10x` yr-5 exit -> `976` equity on `500` (`1.95x`, `14.3%/yr`; shell: `scripts/finman.py lbo TICKER`); treat a private-buyer estimate as a floor only if a buyer can attain control.
- **FX & foreign listings:** match cash-flow and `rf` currencies; convert dual-listed once; add country risk by revenue weight; watch GBp pence, ADR ratios, and reporting vs quote currency.
- **Growth options & earnings moves:** separate existing business + named probability-weighted growth options when price >> DCF. After earnings, strip sector move (`stock +8% - sector +5% = +3%` news) and judge whether long-run drivers or one quarter changed.
- **Reconcile in one football field:** reverse DCF, DCF scenarios, EPV/assets, warranted multiple, SOTP; explain gaps `>20%`.

### Scenarios, expected value and the verdict

Build coherent Bear/Base/Bull worlds (`sum(p) = 1`, evidence per case). Worked: Bear `60` (30%), Base `110` (50%), Bull `170` (20%), price `95` -> EV `107` (`+12.6%`), asymmetry `79% / 37% = 2.1x` (`<1.5x` rarely justifies buying); test worst plausible probability shift. Answer Marks's 5 "why is it cheap?" questions (`## Method`).
- **Margin of safety** `= 1 - price / value` (`>=25%` uncertain, less for predictable moat, more for high debt/thin assets; state negative margins plainly).
- **Reproducible label** for range `[L, H]` and price `P`: `<0.5L` strongly undervalued; `0.5L–0.85L` undervalued; `0.85L–1.15H` fair; `1.15H–1.5H` overvalued; `>1.5H` strongly overvalued.
- **12m target & return:** `target = value today * (1 + ke) - year-1 dividends`, always paired with implied total return `(target + dividends) / live price - 1`. Buy ceiling `<=` base fair value (or hurdle ladder); above base = wait/hold/trim, never buy.
- **Monte Carlo (shell):** when range is wide, draw correlated growth/margin/WACC, report 10th/50th/90th percentiles and `% runs < price`.
- **Three separate calls** (Value, Path, Action), resolved into one Buy / Hold / Sell / Pass call that clears the two-chair cross-examination (`## Method`), + **Three-lens test & kill criteria:** (1) variant perception (market-implied vs yours + why); (2) growth analyst (runway), value analyst (floor/EVA), skeptic (5y `-50%` pre-mortem + CEO replacement test); (3) 3–5 dated **conviction up** and **conviction down / kill criteria**. Follow `## Output` consistency checks.

### The market: cycles, base rates, sizing and selling

- **Base rates & drawdowns:** 42.6% of US stocks (1926–2016) beat T-bills (4% created all net wealth); 2.39% globally (1990–2020); 92.61% of US large-cap funds trailed S&P 500 over 20y to June 2026 (only 36.52% survived; SPIVA). Peak-to-trough drawdowns: Amazon `-94.4%`, Nvidia `-89.7%`, Apple `-81.8%` — a thesis must survive `-50%`.
- **Cycle & index hurdle:** late cycle = low ERP, heavy IPO/issuance, weak covenants, capex >> D&A -> wider safety margin. Expected index return ≈ `rf + implied ERP` (`4.18% + 4.23% = 8.4%` nominal Jan 2026); 1926–2026 US rolling 10y nominal total return median `11.20%/yr`, worst `-5.41%/yr` (Ken French).
- **Sizing:** `loss_budget / bear_loss_fraction` (`2% / 50% = 4%`), cross-checked vs `<= 1/4 Kelly` (`excess return / variance`: `0.10 / 0.36 = 28%` full -> `<=7%` quarter). In a 20y simulation (10% mean, 60% vol, 2%/yr `-90%` crash vs 8%/20% rest), 90% weight lost 90% in ~47% of paths, 50% in ~5%, 25% in ~1%. Derive shares from `(target money - current money) / live price`: new buy (`40,000` savings, `-50%` Bear, `2,000` max loss -> `4,000`); existing holding (`€50,000` portfolio, `120` sh at `€100` = `€12,000`, basis `€60`, `-40%` Bear, `4%` / `€2,000` max loss -> target `€5,000` / `50` sh; trim `70` sh, paying `70 x €40 x 27.5% = €770` tax to net `€6,230`).
- **Selling & tax switch:** sell only when price hits updated value, a clearly better net alternative exists, or a thesis pillar breaks (never on price wiggle alone). Compare **like-for-like dated after-tax proceeds**: bought at `100`, now `125`, expected `10%/yr` (`+12.50` pre-tax), `20%` tax. Switching pays `5` tax -> starts at `120`; if both liquidate 1y later at `20%` tax, holding nets `130.00`, so replacement must earn **`12.50 / 120 = 10.42%`** (`(1+r)*P / (P - t*(P-C)) - 1 = 14.6%` applies only if the incumbent's tax is explicitly deferred without liquidation). Check local loss-offset rules; top-quintile active traders trailed least-active by `5.5 pp/yr` (Barber & Odean, 2000).
- **Shorting & averaging down:** shorts have uncapped loss, 100% max gain, borrow/squeeze costs — require dated catalyst, small size, currency stop. Average down only on a fresh valuation, never to recover cost. Missing private facts: Grill cap (`<= 2` questions: weight, tax basis/country) or conditional size; if you would not add after `-40%`, position is too big.

### Multi-step universe screening funnel (Gear 2)

When the user asks for the best stocks in an industry, sector, country, size tier, theme, or global universe (e.g., "top 3 European gambling stocks", "best oil and gas producers", "European compounders", "screen 100 dividend growers"), run this four-stage research funnel instead of cherry-picking 3 familiar tickers:
- **Criteria in, top 100+ out:** on a free screener (`stockanalysis.com/stocks/screener/`), pick the country or exchange first, then run the user's criteria from `## Grill` as explicit filters. Record the filter set, the date, the match count and the sort order; take the top `100+` by that sort, or keep every qualifier and report the count when fewer than `100` qualify. Add names the screener misses from exchange lists and primary registers (`## Numbers`). Screener figures are leads; every finalist's numbers come from its filings.
- **Cut in the open:** each stage logs its gate and every drop, so the user sees `N -> 20–25 -> 10 -> 3–5 -> 1–3` and why. Finalists get the full deep dive; each winner gets a Buy / Hold / Sell / Pass call with its buy-below price.

Keep stage counts in the research record; in the final report, state plainly how many stocks qualified, which cleared the return hurdle, and the highest price worth paying in a ranked table.

**Stage 0 — Temporal grounding & live macro regime calibration:**
Anchor `SESSION_DATE` and lookback windows (`TTM`, `3y`, `5y`, `10y`). Pull live regime indicators (CPI, central-bank rate, 10y sovereign yield in spending/asset currency, market forward P/E, Shiller CAPE, 1y GDP forecast, IG credit spreads OAS, VIX, DXY, consensus index EPS growth) and classify the regime:
- `RISK-ON`: flat/falling rates + expanding multiples + `VIX < 18` -> normal safety margins, watch late-cycle overheating.
- `TRANSITION`: rates holding + mixed multiples + normalizing credit -> favor self-funded FCF compounders.
- `RISK-OFF`: high/rising rates + compressing multiples + `VIX > 25` -> demand wider margin of safety (`>= 30%`), penalize `Net Debt / EBITDA > 3x`.
- `STRESS`: credit freeze / liquidity crunch -> prioritize net-cash survivors and forced-sale dislocations; tranche entries.

**Adaptive 5-dimension universe parser (declare `Universe: N stocks across <dimension>` plus explicit exclusions — existing holdings, sector overlap, min size/dividend — before Stage 1; counts below are targets where the market has them — when fewer stocks qualify, keep every qualifier and report the actual count):**
1. *Sector / sub-sector:* pull the top `100+` liquid qualifiers across the sector by sort first and map each to its GICS Level 4 sub-industry (`GROWTH` / `MATURE` / `DECLINING`); only narrow to top 5–6 sub-industries (`8–10` per sub-industry across Nano `<$100M` through Mega `>$100B`) when the user asks for a sub-industry sample.
2. *Geography / exchange:* enumerate all liquid locally listed equities mapped by GICS sector; flag `ADV < $1M/day` as `[LOW LIQUIDITY]`.
3. *Market-cap / size tier:* pull `5–8` liquid stocks per non-REIT GICS sector inside the size band (target `>= 60` stocks).
4. *Theme / megatrend:* build two lists — target `>= 30` **pure plays** + target `>= 30` **second-order beneficiaries** (suppliers, picks-and-shovels, infrastructure — weight second-order heavily because variant perception hides where consensus has not crowded).
5. *Global unconstrained:* `10` non-REIT GICS sectors × `10` stocks (`2` per size tier across US, Europe, Asia = `100` stocks).

**Stage 1 — Coarse quantitative screen (`N -> top 20–25`):**
*Sector routing (apply before scoring):* score non-financial operating companies on the 13-point table below (`>= 7/13` to survive; tie-break by `ROIC - WACC`, then TTM FCF margin). Route **banks, insurers, and equity REITs** into parallel sector gates instead of the industrial table:
- *Banks:* pass if `ROTCE > ke` and `CET1` sits safely above regulatory minimums with solid NPL coverage; rank by `ROTCE - ke`, then `CET1` buffer.
- *Insurers:* **P&C** passes on multi-year combined ratio `< 100%` without chronic reserve releases (rank by `100% - combined ratio`, then ROE); **life** passes on positive investment spread, capital/reserve coverage, and `ROE > ke` (rank by ROE, then capital coverage).
- *Equity REITs:* pass if `AFFO` covers the dividend, occupancy holds, and `Debt/EBITDA` fits sector norms; rank by `AFFO yield + SP-NOI growth`, then lower `Debt/EBITDA`.
Reserve proportional shortlist slots (or top 2–3 qualifiers per sub-sector) to merge with operating survivors into Stage 2 (`<= 25` total).

**Operating-company Stage 1 rubric (`13` pts max, `>= 7/13` to survive):**

| Metric | 3 pts | 2 pts | 1 pt | 0 pts / Auto-eliminate |
|---|---|---|---|---|
| 3y Revenue CAGR (ex one-offs) | `>= 20%` | `10% to <20%` | `5% to <10%` | `< 5%` (`0` pts) |
| ROIC minus WACC spread | `> +15 pp` | `+10 to <=+15 pp` | `> 0 to <+10 pp` | `<= 0 pp` for 3y -> **AUTO-ELIMINATE** |
| TTM FCF margin | `>= 20%` | `10% to <20%` | `5% to <10%` | `< 5%` (`0` pts); negative FCF 2 of 3y -> **AUTO-ELIMINATE** (flag pre-rev exceptions) |
| 5y Gross margin trend | — | Expanding `>= +100 bps` | Stable (`-100 to <+100 bps`) | Contracting `> 100 bps` or 4+ qtrs -> **AUTO-ELIMINATE** |
| Leverage (`Net Debt / FCF` or `ND/EBITDA`) | — | `< 3.0x` (incl. net cash) | `3.0x to <= 5.0x` | `> 5.0x` (`0` pts, or `-1` pt in Risk-Off); `Debt/FCF > 8x` or `ND/EBITDA > 5x` with falling EBITDA -> **AUTO-ELIMINATE** |

**Operating-company missing-data & tie-breaks:** score missing metrics `0` (`[MISSING]`); if qualifiers exceed remaining Stage 2 slots (after reserved bank/insurer/REIT slots), rank by score, breaking ties by `ROIC - WACC` then TTM FCF margin, keeping Stage 2 `<= 25`. Log each drop (`TICKER: eliminated — <reason>`).

**Stage 2 — Priced-in, consensus & quick return filter (`20–25 -> top 10`):**
For every Stage 1 survivor (carrying sector routing forward):
1. Map consensus crowding: `Consensus Score = 0.4*(% Buy) + 0.3*(retail bullish) + 0.3*min(PT upside %, 30)` (`>75` HIGH crowded, `40–75` MIXED, `<40` BEARISH); flag short interest `>5%`.
2. Benchmark multiples vs 5y/10y own and sector medians (percentile): operating firms on `P/E`, `P/FCF`, `EV/EBITDA`; banks/insurers on `P/TBV`, `P/BV`, `P/E`; equity REITs on `P/AFFO`, `P/NAV`.
3. Run a **Reverse DCF** (operating firms) or implied equity/AFFO return check (banks/insurers/REITs) for a `10%` CAGR (`>90th pct` historical = Priced for Perfection; `≈ median` = Fair; `< median` = Undervalued) AND a **3-row Quick Return Table** (Bear/Base/Bull annualized shareholder return over horizon: per-share FCF/book/AFFO growth + dividend yield + multiple reversion).
4. Drop names BOTH *Priced for Perfection* AND *High Consensus*, OR *Fair* with weak asymmetry (`Bear CAGR <5%`, `Bull <12%`). Rank survivors by Base shareholder return adjusted for Bear drawdown and advance the top `10`, each with a one-sentence falsifiable **Variant Perception**.

**Stage 3 — Deep analytical dive & full valuation (`10 -> 3–5 finalists`):**
For every Stage 2 survivor:
- **Moat & Incentives:** score Moat (`1–10`, min `6/10`) and Incentives (`1–10`, flag `<6`: `>60%` performance pay tied to ROIC/FCF/ROTCE, `>3y` vesting, `>1%` CEO ownership, insider buys).
- **Disconfirmation Search:** hunt short reports, accounting flags, regulatory probes, and share-gaining rivals; steel-man Bear risks (`LETHAL` auto-eliminates, `SERIOUS`, `KNOWN`, `WEAK`). Zero credible bears = flag **`SUSPICIOUSLY CLEAN`** and dig deeper.
- **Full Primary-Filing Valuation:** pull 5–10y filings and run sector-matched models — operating firms via 3-stage DCF + Reverse DCF + 5y EVA (`NOPAT - WACC*IC`); banks/insurers via equity models (`FCFE` / excess-return / dividend-discount); equity REITs via `AFFO/NAV` (or property-level DCF). Build Bear/Base/Bull price ladders (`P_10%`/`P_15%`), separate cyclical vs structural growth, and advance the top `3–5` finalists on risk-adjusted expected shareholder IRR and moat durability.

**Stage 4 — Final comparison, 3-analyst debate & price discipline (`3–5 -> 1–3 ranked winners`):**
- **Three-Analyst Debate** (fan out parallel subagents when host allows, else run cleanly in sequence): *Bull* (highest-conviction compounding case), *Bear* (skeptical short-seller attacking assumptions, accounting, and terminal multiple), and *Arbiter* (risk-committee chair weighing evidence, base rates, and vote count).
- **Pairwise Dominance Test:** for each finalist pair, answer: (1) Why stock A over stock B specifically? (2) Why not buy the sector/global ETF instead? (3) Why now rather than waiting? (4) What does the runner-up do better?
- **Price discipline & ranked decision table:** separate "best business in the sector" from "best buy today." Emit a final ranked table for the top `1–3` winners carrying each finalist's **DCF Fair Value Range**, **Buy-Below Ceiling (`P_10%`/`P_15%`)**, **Action (`Buy` / `Tranche` / `Wait <= X`)**, **Exact Position Size** (currency & `%` via Loss-Budget + Quarter-Kelly), **Dated 6–24m Catalysts**, and **2–3 Numeric Kill Triggers**. If even #1 sits above its buy ceiling, output `Best business — WAIT for <= <trigger price>`.

### Ten-step institutional stock deep dive & owner-IRR valuation stack

For any single-company deep dive (or top-down 10-step global search), execute these steps in order and record the key output from each:
1. **Macro & regime context** -> session `rf`, ERP, credit cycle, and sector headwinds/tailwinds.
2. **Sector & tailwind ranking** -> sub-industry profitability, capital cycle (`capex / D&A`), and structural vs cyclical drivers.
3. **Scope, denominator lock & exclusions** -> primary listing, currency, ADR ratio, GAAP/IFRS basis, and **Deterministic Denominator Selector** (choose once, never switch mid-model):
   - If the business has sustained negative operating working capital, material contract liabilities funding growth, or structurally high/stable FCF conversion -> **`FCF/share`**.
   - Else if FCF is noisy from capex/WC timing while unit economics are steady and WC is neutral/positive -> **`OE/share = [NOPAT × (1 - g / ROIC)] / diluted_shares`** (cross-checked against reported FCF in at least 1 year).
   - Default fallback -> **`FCF/share`**.
4. **Business understanding before modeling:** before running DCF math, verify (A) who pays, switching cost, unit economics, and a plain-English summary, (B) why a funded rival has not taken their customers, (C) how management pay aligns with 10y shareholders, and (D) 3 concrete kill triggers plus a 10-year bear headline. If any part stays fuzzy, downgrade conviction or pass.
5. **2nd-order expectations & consensus map** -> separate what is priced in, what consensus thinks is priced in, and your evidence-backed variant perception.
6. **Moat, disruption & regulatory audit** -> 7 Powers test, AI/technology disruption vector, policy/tariff/currency risk.
7. **Forensic accounting & capital-allocation audit** -> 10y clean numbers table, Sloan accruals, Beneish M-Score, SBC dilution, buyback execution price vs intrinsic value (`## Stocks: the business`).
8. **Multi-method valuation stack & 10-year return bridge:**
   - Run 3-stage DCF with explicit ROIC/growth fade + inline Reverse DCF + Economic Profit (`EVA`) + **Peer IRR Scoreboard** (5 closest rivals ranked on expected 10y IRR at today's price; if a rival has higher quality AND higher IRR, call it plainly).
   - **Strict Buffett 10× EBT discipline floor:** `EBT = Net Income / (1 - normalized tax)`; `Fair Market Cap Floor = 10 × EBT` (equivalent to `P/E = 10 / (1 - tax)`, e.g. `12.7x` at `21%` tax).
   - **15% Compounder Hurdle & 10-Year Return Bridge (never double-count buybacks):**
     - *Scored Owner-Earnings Hurdle (conservative, assumes `ΔMultiple = 0`):* `Owner Earnings Yield [(FCF - SBC) / Market Cap] + Aggregate Organic Growth (ROIIC × Organic Reinvestment Rate) >= 15%`. Reject high growth with zero cash yield (speculation), high yield with zero growth (trap), and any thesis dependent on multiple expansion.
     - *10-Year Total-Return Bridge (choose ONE equivalent decomposition — never add buyback yield on top of buyback-boosted per-share growth):*
       - **Aggregate-cash basis:** `Dividend Yield + Net Buyback Yield + Aggregate Organic Earnings Growth + Deleveraging Accretion + Annualized Multiple Change [(Exit/Entry)^(1/10) - 1]`.
       - **Per-share basis:** `Dividend Yield + Per-Share Earnings Growth (aggregate organic growth - net share-count CAGR after SBC) + Annualized Multiple Change`. Reconcile against exact cash-flow IRR.
   - **Mandatory Conservatism & Cycle-Stress Checks on BOTH Buy Ceilings (`P_10%` and `P_15%`):**
     - *Conservatism Check:* recompute both `>= 10%` and `>= 15%` IRR buy prices with **growth `-200 to -300 bps`** and **terminal multiple `-2 to -4 turns`**; show how far each ceiling compresses.
     - *Cycle-Stress Check:* recompute both `>= 10%` and `>= 15%` ceilings under a **trough multiple** and **lower FCF conversion**; pair every price band with **Must-Be-True KPIs** (floor gross margin, min FCF/sh CAGR, max net dilution `<= 2%/yr`, ROIC spread).
9. **Downside, permanent-loss & pre-mortem stress** -> Bear & Ruin paths, ownability-under-stress (`ADV -50%`, `spreads ×2`, `vol ×1.5`, liquidation footprint `<= 20% ADV/day`), state-contingent 10y ruin cap (`calm 1.5% / neutral 1.0% / stress 0.5%`).
10. **Final sizing, execution plan & scuttlebutt triggers** -> fractional Kelly + loss-budget size, limit-order ladder, quarterly KPI calendar, and 5–10 customer/supplier/ex-employee scuttlebutt questions mapped to exact IRR bps impact.

### Portfolio replacement and position swap playbook

When deciding whether to **sell an existing holding to buy a new winner** (e.g., trimming sector overlap across financials or upgrading a mature compounder), evaluate every swap against a **Hold-Incumbent baseline** across matched horizons (`1y`, `3y`, `5y`, `7y`, `10y`) using exact verified math (Python when code runs — never eyeball tax drag):
1. **Compute exact net deployable proceeds:**
   `Net_Proceeds = P_sell - t_cg * max(0, P_sell - Cost_Basis) - Transaction_Costs` (verify local loss-offset and withholding rules; check FIFO vs specific-lot identification).
2. **Compute exact after-tax terminal wealth at horizon `H` on matched tax treatment (for price-return positions; when dividends are material, model annual after-tax dividend cash flows separately and add reinvested after-tax dividends to cost basis so they are not taxed twice at exit):**
   - *Both liquidate at year `H`:* `Hold_Net_H = P_sell * (1 + r_old)^H - t_cg * max(0, P_sell * (1 + r_old)^H - Cost_Basis)` vs `Swap_Net_H = Net_Proceeds * (1 + r_new)^H - t_cg * max(0, Net_Proceeds * (1 + r_new)^H - Net_Proceeds)`.
   - *Neither liquidates at year `H` (both held gross after the upfront swap tax):* replacement needs `r_new = (1 + r_old) * (P_sell / Net_Proceeds)^(1/H) - 1` (the tax drag compounds multiplicatively with `1 + r_old`).
   - *Incumbent stays untaxed while replacement liquidates at year `H`:* solve `Swap_Net_H = P_sell * (1 + r_old)^H` directly (strictly higher hurdle because replacement pays exit tax too).
   - Worked swap check (`€20,000` stake, cost basis `€10,000`, `27.5%` KESt -> `€2,750` tax on sale, `€17,250` net proceeds; `H = 7y`, incumbent `9%/yr` price growth -> `€36,561` gross, `€29,257` after exit tax): replacement starting at `€17,250` needs **`10.09%/yr`** (`+109 bps/yr`, `€33,811` gross) if both liquidate at year 7; **`11.33%/yr`** (`+233 bps/yr`) if neither liquidates at year 7; or **`14.27%/yr`** (`+527 bps/yr`) if only the replacement liquidates at year 7. Add a **minimum `+150–250 bps/yr` risk-adjusted buffer** for execution and analytical error before swapping.
3. **Portfolio-level hygiene check (require clear improvement on at least one axis without breaking caps):**
   - Check `MAX_SINGLE_NAME_PCT <= 12%` (or user's stated cap), `MAX_SECTOR_PCT <= 30%`, `MAX_COUNTRY_PCT <= 35%`, `MAX_PAIRWISE_RHO <= 0.75`.
   - Compare **side-by-side Reverse DCF**, **Margin of Safety**, **Bear-case drawdown**, and **FCF quality** for the sell candidate vs the buy candidate.
4. **Quarterly Steward Review (Fresh Holding Test):** ask every quarter: (a) "With cash today, would I buy this position fresh at this price?" (b) Which holding weakened most? (c) Which holding grew past its risk/concentration cap? (d) What is the highest-conviction unowned idea and does it beat my weakest holding net of taxes? (e) What core assumption could be wrong right now?

### Dividend growth, value vs growth, special situations, options, and shorting

#### Dividend growth compounding (income + CAGR)
When a user balances **high compound annual growth** with **rising spendable cash payouts** (e.g., investing `€10,000` across 3 dividend-growth stocks):
- **Avoid the yield trap:** high starting yield (`> 6–7%`) with stagnant FCF or `payout > 85%` of FCF usually cuts or lags inflation. Compare **total after-tax compounding** across three buckets:
  - *High-CAGR growers* (`1.0–2.5%` yield, `12–18%/yr` dividend & FCF growth): low year-1 cash, fastest 10y wealth and yield-on-cost.
  - *Balanced dividend compounders* (`2.5–4.0%` yield, `7–11%/yr` growth, FCF payout `< 65%`): strongest blend of immediate cash + compounding.
  - *Mature income payers* (`4.5–6.0%` yield, `2–5%/yr` growth): highest year-1 income, lowest long-run CAGR.
- **Worked `€10,000` reality check (always show exact currency income vs goal):** at `3.5%` starting gross yield growing `9%/yr`, year-1 gross income is `€350/yr` (`€29/mo`, `~€254/yr` net after `27.5%` tax); by year 10 (after 9 annual raises), annual gross dividends reach `€760` (`7.6%` gross yield on cost; `€829` in year 11 after 10 full compounding steps) while capital compounds with FCF growth. If the user expects `€10,000` alone to "live comfortably" right away, state the exact income gap calmly on line 1 and show the capital required on the same basis: `€24,000/yr` net at `3.5%` gross / `27.5%` tax (`2.5375%` net yield) requires **`~€945,800`** (or **`~€685,700`** only at a `3.5%` **net** yield after tax) plus the realistic path (reinvest dividends during accumulation, draw later).
- **Dividend sustainability gate:** check FCF payout `< 70%` (`< 80%` utilities/REITs on AFFO), `5y` dividend CAGR `<= 5y` FCF/sh CAGR (payout not expanding to mask slow earnings), `Net Debt / EBITDA <= 3.0x`, `EBIT / interest >= 5x`, and source-country WHT reclaim drag (`## Europe and other countries`).

#### Deep value, Greenblatt Magic Formula, IPOs, LBO floors, spin-offs, and turnarounds
- **Greenblatt Magic Formula & special-situations screen (Joel Greenblatt):** rank non-financial, non-utility firms on the combined rank of **Earnings Yield** (`EBIT / EV`) and **Return on Tangible Capital** (`EBIT / (Operating Net Working Capital + Net Fixed Assets)`, where operating NWC excludes excess cash and short-term debt; if tangible capital is `<= 0` due to negative working capital, cap/flag rather than dividing by a negative denominator and judge on `EV/EBIT` + cash-flow durability). Inspect why a top-ranked firm is cheap (cyclical peak EBIT vs temporary overhang) before buying. On **special situations** (spin-offs, rights offerings, bankruptcies, restructurings, LEAPS on post-reorg equities), check who is forced to sell without regard to price and whether insider equity incentives reset cleanly onto the new entity.
- **Net-net / liquidation value (Graham):** `NCAV = Current Assets - Total Liabilities - Preferred` (for a stricter liquidation floor, apply asset haircuts — receivables `15–25%`, inventory `30–50%` — and treat any fixed-asset salvage separately outside NCAV). Only works as a **diversified basket** (single net-nets burn cash) with a catalyst or positive cash flow so book value does not melt.
- **IPO deep valuation checklist:** (1) compute **post-offer fully diluted share count** including overallotment ("greenshoe"), converting preferreds, and vested/unvested RSUs; (2) split **primary proceeds** (cash entering company balance sheet) from **secondary proceeds** (insiders cashing out — heavy secondary `> 50%` is a sell signal); (3) check **pre-IPO window dressing** (slashed R&D/S&M in the 2 quarters before filing) and **lock-up expiration dates** (typically 180 days, adding supply overhang); (4) benchmark offer valuation against public peers via Reverse DCF, never the first-day pop.
- **Public-equity LBO floor & take-private screen:** test whether a financial sponsor can buy the stock at a `20–30%` premium and still clear an `18–20%` 5y IRR on conservative debt (`4.0–5.0x` EBITDA, `>= 2.0x` cash interest coverage, flat exit multiple, free-cash-flow debt sweep; full buyout tranche & fee math in `## Other investments`). Only treat an LBO floor as real if shareholding structure permits control (no blocking founder/state super-voting shares) and cash flows are predictable enough for credit markets.
- **Spin-offs (Greenblatt):** forced institutional selling (index rules, market-cap floor, non-core mandate) often depresses price in the first 1–6 months. Check Form 10 / listing prospectus for: (a) debt dumped onto the spin-co vs parent, (b) standalone SG&A dis-synergies, (c) insider option grants and open-market buying after spin-off, (d) hidden growth unit freed from conglomerate capital starvation.
- **Turnarounds:** separate **balance-sheet triage** (liquidity runway, nearest debt maturity wall, covenant headroom, asset-sale value) from **operating fix** (is the core unit profitable once bleeding divisions close?). Wait for visible cash stabilization or a credible operator cutting losers decisively instead of buying on one hopeful quarter.
- **Valuation-trap & GICS sector metric crosswalk:** match valuation multiples to the economic engine so you never apply a generic P/E where it breaks:

| Sector / archetype | Lead valuation & quality metrics | Classic valuation trap to reject |
|---|---|---|
| SaaS / enterprise software | `EV / NTM FCF (after SBC)`, `NRR`, `GRR`, `Rule of 40 (ex-SBC)`, `CAC payback`, `RPO growth` | High `EV/Sales` with SBC > 15% of revenue and falling NRR |
| Semiconductors / equipment | Mid-cycle `EV/EBIT`, `ROIC vs WACC` across cycle, gross margin trough, `book-to-bill`, fab utilization | Low P/E at peak cycle utilization when industry capex surges |
| Retail / restaurants / consumer | Four-wall ROIC, same-store sales (`volume vs ticket`), inventory days, `EV/EBITDAR` | Revenue growth driven by unprofitable store openings masking negative SSS |
| Telecom / cable / utilities | `EV / (EBITDA - maintenance capex)`, `FCF yield after spectrum/capex`, allowed vs earned ROE, `ND/EBITDA` | High dividend yield funded by rising debt or deferred network capex |
| Pharma / biotech / medtech | Risk-adjusted NPV (`rNPV`), patent-cliff revenue % in next 5y, R&D productivity, net cash runway | Low P/E on a single blockbuster drug losing exclusivity in 24–36 months |
| Exchanges / ratings / data | Incremental EBIT margin, recurring data % of revenue, pricing power (`+3–6%/yr`), `EV/NOPAT` | Confusing cyclical trading-volume spikes with permanent data-subscription growth |
| Gaming / gambling / iGaming | Hold % normalized, GGR vs NGR (bonus/promo drag), tax/duty % of GGR, licensed vs grey-market revenue share, player LTV/CAC | High top-line growth fueled by unsustainable bonus promos or unregulated grey-market exposure facing license bans |

#### Options mechanics, hedging, and income overlays
Price options from volatility and payoff geometry, never directional hype. State exact **contract multiplier `M`** (standard US equity options `M = 100` shares; check EU/index multipliers), **per-share AND per-contract max profit, max loss, breakeven, expiration, assignment obligation, and IV vs realized volatility (RV)** on every options setup:
- **Core Greeks & parity:** `Put-Call Parity` (European options on a non-dividend-paying stock): `C - P = S - K * e^(-rT)` (subtract `PV(dividends)` from `S` when dividends fall before expiry; American early exercise adds divergence). `Delta` = price sensitivity / rough ITM probability; `Gamma` = delta acceleration near expiry (short-gamma blowup risk); `Theta` = daily time decay (accelerates inside `45 DTE`); `Vega` = sensitivity to `1 pp` IV change (buying high-IV options before earnings suffers **IV crush** even when direction is right).
- **Four practical investor structures (where `p` = per-share option premium, `M` = contract multiplier, e.g., `100`):**
  1. *Cash-Secured Put (paid to wait for your buy-below price):* hold full cash `K × M`, sell OTM put at your DCF buy ceiling `K` (`30–45 DTE`). Breakeven `= K - p`/sh; max gain `= p × M` per contract (e.g., `€2/sh` premium = `€200` on a 100-share contract); max loss `= (K - p) × M` (stock to zero). Only write on stocks you genuinely want to own at `K`.
  2. *Covered Call:* own `M` shares at `S0`, sell OTM call above fair value (`Delta 0.15–0.30`). Enhances yield in flat/choppy markets (`max gain = (K - S0 + p) × M` per contract, capped above `K`), **caps upside** — avoid writing tight calls on high-conviction multi-bagger compounders.
  3. *Protective Put / Zero-Cost Collar:* buy OTM put to cap Bear drawdown (cost = annual premium drag, often `3–6%/yr` on single stocks; check whether trimming position size is cheaper than paying ongoing put bleed). A collar funds the put by selling an OTM call, trading upside above Bull for a hard floor.
  4. *Vertical Spreads & Deep-ITM LEAPS:* debit spreads (`long K1, short K2`, net debit `d`/sh) cut Vega/Theta bleed and cap cost (`max loss = d × M`, `max gain = (|K2 - K1| - d) × M` per contract). Deep-ITM LEAPS (`Delta >= 0.80`, `>= 12–18m` expiry) act as non-callable defined-risk leverage — always compute the **implied borrowing rate** `(extrinsic value / strike) annualized` and verify it beats margin/equity risk before choosing LEAPS over shares.

#### Short selling and secondary technical / breadth execution overlay
- **Short selling mechanics:** max gross gain is `100%` (stock to zero), max loss is **uncapped**. True short P&L equals `(Entry - Exit) - Borrow_Fees - Dividends_Paid_to_Lender - Commissions` (short sellers owe every cash dividend on ex-date!). Require four gates before sizing (`1–2%` initial weight, currency risk limit noting stops can gap/slip past trigger prices): (1) **Catalyst within 6–18 months** (debt maturity, fraud/audit break, patent cliff, secular revenue inflection — never short on valuation alone); (2) **Borrow cost, availability & recall risk** (avoid `> 10%/yr` hard-to-borrow fee bleed and price forced buy-in risk if the lender recalls shares); (3) **Squeeze guard** (`short interest > 15%` of float or `days-to-cover > 5` raises violent short-squeeze risk); (4) **Asymmetric alternative** (check whether a defined-risk put spread achieves similar Bear payoff without uncapped squeeze or recall risk).
- **Secondary technical & market-breadth overlay (timing & tranching only — never overrides fundamental value):**
  - *Market breadth & regime confirmation:* track `% of index stocks > 200-DMA`, advance-decline line, new highs vs new lows, and high-yield credit spreads to spot distribution vs capitulation troughs.
  - *Stage & trend awareness (Weinstein):* Stage 1 (basing), Stage 2 (advancing above rising 200-DMA), Stage 3 (topping/distribution), Stage 4 (declining below falling 200-DMA — falling knife; wait for Stage 1 stabilization or tranche slowly with wider safety margin).
  - *Volatility-scaled execution:* size entry tranches or stop distances with `1.5–2.0× ATR(14)` so normal noise never whipsaws stops; in coding hosts with `mplfinance` or local `Kronos` available, plot OHLC + volume + 50/200-DMA + drawdown (and optional probabilistic price-path fan) strictly alongside the fundamental DCF ladder.

### DCF edge-case & special-structure valuation playbook

Standard steady-state DCF breaks on five common real-world equity structures; handle each cleanly instead of forcing a textbook formula:

1. **High-growth / negative-FCF inflection companies:** never extrapolate today's negative FCF or slap a high terminal multiple on Year 3 revenue. Model explicitly out to **steady-state operating margin** (usually `7–10` years), anchor terminal margin on mature peer medians adjusted for unit economics (gross margin minus steady-state R&D/S&M/G&A), explicitly fund **interim cash burn plus working-capital/capex bridge** (adding future equity dilution to share count if cash runway < cumulative burn before breakeven!), and discount back at a higher early-stage WACC that steps down once self-funding.
2. **Convertible bonds, warrants, RSUs & dilution-at-price:** basic share count understates economic ownership whenever equity is cheap or volatile.
   - *Options/warrants:* apply the **Treasury Stock Method** (`net_new_shares = options × max(0, 1 - strike / valuation_price)`) evaluated at your **modeled fair value** (not just today's depressed spot price!).
   - *Convertible debt:* test **"if-converted"** (`conversion_value = conv_shares × valuation_price` vs debt par value). If `conversion_value > par`, remove converted principal from net debt in the equity bridge and add `conv_shares` to diluted shares — add back after-tax interest **only** in an equity earnings / FCFE model that deducted interest (in an FCFF model, interest is already excluded). If out-of-the-money at fair value, treat as straight debt plus embedded call value.
   - *Unvested RSUs:* count 100% of granted unvested RSUs into diluted shares (strike = `0`) while ensuring ongoing future SBC grants are already expensed inside Owner Earnings (`FCF - SBC`) so you count granted overhang once and future grants once — zero double-counting.
3. **Net Operating Losses (NOLs) & tax-loss carryforwards:** never subtract full nominal `NOL × statutory_tax_rate` as cash. Schedule the exact years when projected taxable profit absorbs the NOL (respecting local annual caps — e.g., US `80%` of taxable income post-TCJA, Austrian `75%` minimum-taxation offset cap on corporate loss carryforwards, and ownership-change haircut rules like US IRC §382), then add only the **present value of actual cash tax saved** discounted at WACC.
4. **Multi-currency conglomerates & parent-subsidiary holdco discounts:** translate each operating segment's cash flows in its **functional currency** at local risk-free/inflation-consistent WACC, then convert present value at today's spot FX rate (avoids currency-mismatch bias). For holding companies (e.g., Naspers/Prosus, Exor, Investor AB, Asian chaebols), run Sum-of-the-Parts (`SOTP = listed stakes at market + unlisted ops via DCF/comps - net holdco debt - PV of capitalized holdco overhead - leakage/capital-gains tax on potential distribution`). Apply a **realistic structural holdco discount (`15–35%`)** unless an explicit catalyst (spin-off, tender offer, buyback-to-NAV arbitrage, governance reform) is closing the gap.
5. **Cyclicals, resource firms & normalized mid-cycle valuation:** skip peak-cycle DCF extrapolation (`10x` peak earnings is often a value trap at `30x` mid-cycle earnings). Normalize revenue, margin, and capex over a full `7–10` year cycle (or model explicit mean-reversion in Years 1–3 back to 10-year median EBIT margin and maintenance capex), and cross-check against replacement cost / EV-per-unit-capacity.

### Expectations investing (market-implied CAP) & quality-tiered margin-of-safety ladder

- **Market-Implied Competitive Advantage Period (CAP, Mauboussin):** instead of guessing a 10-year forecast first, solve how many years the company must sustain `ROIC > WACC` at its current reinvestment rate to justify today's enterprise value (`EV-basis PVGO = EV - Steady_State_NOPAT / WACC`, same currency and scale; equity per-share equivalent `Price - Steady_State_EPS / ke`). A stock pricing in `25+ years` of `25%` ROIC in a fast-moving tech niche carries steep multiple-compression risk even if the business executes well; a boring oligopoly pricing in `4 years` of CAP while historically defending `18%` ROIC for `20 years` offers genuine variant perception.
- **Quality-tiered Margin-of-Safety & sizing ladder (ties business durability directly to required discount):**

| Quality tier | Moat & balance-sheet profile | Min Margin of Safety to Base FV | Max single-stock weight | Tranching rule |
|---|---|---|---|---|
| **Tier 1 — Wide-Moat Compounder** | `>=15%` cash ROIC, widening moat, net cash or `<1.5x` Net Debt/EBITDA, A-grade accounts | `15–20%` (or `>=10–12%` net IRR with low variance) | `8–12%` (loss-budget verified) | 2 tranches (initial + earnings confirmation) |
| **Tier 2 — Solid Narrow-Moat / Value** | `10–15%` ROIC, stable industry, `<2.5x` leverage, A/B-grade accounts | `25–30%` | `4–7%` | 2–3 tranches around valuation + catalyst |
| **Tier 3 — Cyclical / Turnaround / EM** | Mean-reverting margins, regulatory/FX exposure, execution risk | `35–45%` (or `>=15–18%` IRR) | `2–4%` | Staged entry only after balance-sheet survival proved |
| **Tier 4 — Asymmetric / Pre-Profit** | High binary upside, unproven moat or burn runway | `>=3:1` Bull/Bear payoff + `18m+` runway | `1–2%` inside `10–20%` basket | Hard kill trigger; never average down on broken thesis |

### Worked multi-stock funnel trace (Gear 2 research record)

Keep stage counts in the research record (`28` listed EU gaming stocks `>= €300m` -> `9` cleared the 13-pt quant cut -> `5` survived regulatory and quick-return cuts -> full primary-filing DCF, reverse DCF, forensics, and Austrian KESt/WHT drag on the `5` finalists -> 3-analyst debate). In the report, state how many qualified, why the top `1–3` beat peers and the ETF, and one ranked table (DCF fair value, `P_10%`/`P_15%` buy ceiling, net yield, size, catalysts, kill triggers).

### Dividend-trap vs dividend-compounder check

A high headline yield often signals a coming cut rather than a bargain. Check five numbers before buying any income stock:
1. **FCF payout ratio (not EPS payout):** `dividends paid / (operating cash flow - maintenance capex)`. Above `80%` on a cyclical firm (or `> 100%` funded by debt) signals cut risk; durable dividend growers typically sit at `35–65%` of FCF.
2. **Net debt & refinancing wall:** verify `Net Debt / EBITDA` stayed flat or fell over 5 years and no large debt maturity forces a dividend cut when rates reset.
3. **5-year dividend CAGR vs local inflation:** a `2.5%` yield growing `9%/yr` with `45%` FCF payout compounds income faster than a stagnant `6%` yield shrinking in real terms.
4. **Recession coverage:** check whether the company held or grew its dividend during the last industry downturn without issuing equity.
5. **After-tax home-country cash yield:** compute net cash with `net_cash = gross - source_WHT + reclaim - home_tax_after_allowable_credit` (`## Austria`, `## Europe and other countries`), and report any unrecoverable foreign withholding drag separately rather than subtracting it twice.

### Monograph Top-5 valuation stack, consistency locks & head-to-head comparison

- **Top-5 valuation stack (for deep dives & monographs):** spell out realistic assumptions and full math across (1) **10-year DCF** (explicit WACC, reinvestment/ROIC, Perpetuity Growth + Exit Multiple, plus Reverse DCF), (2) **Sum-of-the-Parts (SOTP)** per division/asset, (3) **Peer Multiples** (`EV/EBITDA`, `P/E`, `P/FCF`, adjusted for capital structure and accounting basis), (4) **Unit Economics** (unit COGS and gross margin, customer acquisition cost vs lifetime value, average order value / take rate), and (5) **Scenario Analysis (First Chicago / Bear-Base-Bull)** with probabilities summing to `100%` and a distinct operational mechanism per case.
- **Consistency locks & endpoint sanity check:**
  1. Valuation label must match Base CAGR (`> 15%` is never "Expensive"; `< 10%` is never "Cheap"); sizing must match conviction.
  2. **10-year market-cap endpoint check:** compound today's market cap at Base CAGR for 10 years and set it against the industry and global economy. If the endpoint is implausible, cut the growth openly and use the cut rate as Base.
  3. **Exact one-realization after-tax CAGR:** never subtract the capital-gains tax rate from the annual rate. Over horizon `H`: `M = (1 + gross_cagr_ex_div)^H`, `after_tax_multiple = 1 + (M - 1) × (1 - cap_gains_tax)`, add dividends net of dividend tax, then annualize `(after_tax_multiple)^(1/H) - 1`.
  4. **10-year total shareholder return napkin & compounder fit (optional capstone):** `expected_return ≈ EPS growth + starting dividend yield + ((Terminal P/E / Starting P/E)^(1/10) - 1)` (plus net buyback yield if modeled separately), then judge plainly whether a concentrated 10-year quality compounder portfolio would own it at scale.
- **Head-to-head comparison (Company A vs Company B):** compare both point-by-point across business model, moat durability, management & capital allocation, growth runway, financial health, risk profile, and valuation context -> call **one clear winner** and state the **explicit trade-off** ("this choice prioritizes X over Y").

### Final valuation checks

Run Output's checks (`bull > base > bear`, one currency, dated inputs, one action) plus four valuation guards: match cash flow to discount rate (`FCFF/WACC`, `FCFE/ke`); count SBC once and buybacks only below value; lead with NAV/AFFO for REITs (a properly built property cash-flow DCF is allowed, not an unadjusted corporate FCF DCF) and equity models for banks/insurers; never give a business verdict as a stock verdict.

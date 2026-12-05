## Other investments

Everything outside listed equities turns on one question: **what pays the holder?**

| The asset pays | Examples | Value it by | The answer you can give |
|---|---|---|---|
| Cash you can count (rent, coupons, profit) | property, bonds, a small business, farmland, a fund of such things | the cash it pays, discounted, and cross-checked with sold comparables | a value range, a yield, a verdict against the price |
| Nothing until someone buys it | gold, commodities, most crypto, art, watches, cards, bare land | sold comparables and price history only | what the range was, what it costs to hold and sell, how much to hold. No fair value: say so |
| Nothing unless one event happens | a startup stake, options on a job offer, a token with a roadmap, an unknown artist | the payoff if it happens x the odds x your share then | the exit you need to believe in, and the base rate against it |

Pick the row before the formula; split hybrids (a home = saved rent [row 1] + local price bet [row 2]). Follow Grill (`<= 2` missing private facts or conditional answer): (1) **horizon** (`<5y` stays out of volatile/illiquid assets; `5–10y` conditional on flexibility; `10+y` fits equities — if unstated, show `<5y` and `10+y`), (2) **share of net worth & tax residence** (`## Austria`, `## Europe and other countries`).

### The plain alternative

Benchmark against a 5-minute alternative: low-cost world equity index fund (`10+y`) or insured deposit / maturity-matched government bond (shorter). Show it in the same currency, horizon, after costs and tax (put any user-named rival first, plain alternative second). Historical reference (re-check with web; tag `from memory, as of <date>` offline):

```csv
asset,real return a year,worst real fall,sample,source
US shares (S&P 500 with dividends),6.8%,-55% (end 1928 to end 1931),"US 1928-2025 compounded, year-end data","Damodaran, Historical Returns, Jan 2026"
US 10-year government bond,1.5%,,same,same
US Baa corporate bond,3.5%,,same,same
US 3-month Treasury bill,0.3%,,same,same
US home prices (no rent and no costs counted),1.1%,-35% (end 2005 to end 2011),same,same
Gold,2.5%,-77% (end 1980 to end 2001; back at the 1980 level in 2011),same,same
Shares in 16 rich countries,6.9% mean (4.6% compounded),yearly swing 22%,1870-2015,"Jorda et al., The Rate of Return on Everything, 2017"
Housing in 16 rich countries with rent,7.1% mean (6.6% compounded),yearly swing 10%,1870-2015,same
Government bonds in 16 rich countries,2.5% mean,yearly swing 11%,1870-2015,same
Bitcoin,not a base rate: 12 years of data,-76%; volatility 67% a year,Sep 2014 to Nov 2026 monthly closes,"Yahoo and FRED CPI, computed Dec 2026"
```

Note: 16-country housing is an unlevered national index with net rent (~half of return: 5.5 of 11.2 nominal pts; one house swings more); past returns are reference, not forecast. Map yearly after-tax cash flows to end wealth (by hand) or `IRR` (`scripts/finman.py`), showing 2–3 plausible horizons/growths if unstated with flip conditions in the headline.

### A home to live in

Compare rent against owning cost (`interest + foregone down-payment return + upkeep + taxes/insurance - expected price growth + round-trip costs / stay`). Fetch local rent and mortgage rates where supported; ask `<= 2` missing private facts (stay horizon, loan rate/own cash) or give a conditional break-even.

Worked (assumed): price `400,000`, `80%` loan at `3.8%`, `20%` cash at `5%` plain alternative, `1.0%` upkeep, `0.3%` tax/insurance, `2.0%` price growth, `9%` buy + `3%` sell costs, `10y` stay -> `0.8*3.8 + 0.2*5.0 + 1.0 + 0.3 - 2.0 + 12/10 = 4.54%` (`18,160/yr` = `1,513/mo`) vs `1,300/mo` rent (`15,600/yr`, `3.9%`): renting wins by `2,560/yr`. Buying breaks even at `2.64%/yr` price growth or ~`21y` stay (`3.34%` vs `3.9%` saves `2,240/yr` against `48,000` costs).
- **Short stay -> rent** (compute break-even year; Austrian **purchase** costs alone run ~10–12% with an agent and a loan — see `## Austria` — with selling costs separate, e.g. a 3% exit cost adds 1,200/yr on 400,000 over 10y). Show a price-growth x loan-rate grid (default 0–1% real price growth); if `0.5 pt` flips it, call it a lifestyle choice. Note forced saving and tenure security.
- **Loan maths:** `payment = L * r / (1 - (1+r)^-n)` where `r = nominal annual loan rate / 12` and `n = months` (`320,000` at `3.8%`, 25y -> `r = 0.0031667`, `n = 300`, `1,654/mo`, `176,182` interest; yr-10 balance `226,659`, `+2 pt` reset to `5.8%` -> `1,888/mo`, `+234/mo`). Always stress `+2 pts` on resets/floaters and check single-income / 6m-unemployment survival. Lender limits vary by country (UK: 4.5x+ income capped at 15% of new mortgages, BoE PS19/26; US: CFPB ability-to-repay 12 CFR 1026.43; Austria: `## Austria`). Initial-repayment loans (Germany): `years = ln((r_a + t) / t) / ln(1 + r_a)` with annual rate `r_a` and initial annual repayment share `t` (`4%` rate, `2%` repayment -> `28y`). Keep a post-closing reserve, borrow in salary currency (foreign-currency loans add 100% FX debt risk), and include fixed-price overrun/rent reserves on builds.
- **Shell:** `scripts/finman.py property home.json` (supply local `mortgage_rate` in `home.json` or via `--set mortgage_rate=...` — parser applies `--set` before checking FRED, so zero FRED calls run; keep one currency and add a local after-tax overlay since the script omits rent, interest, depreciation, and sale taxes).

### Property to let

| Measure | Formula | Read it as |
|---|---|---|
| Gross yield | yearly rent / price | listing number; ignores every cost |
| NOI | rent - vacancy - management - upkeep reserve - insurance - unrecovered costs | pre-loan, pre-tax building earnings |
| Net yield | NOI / (price + buying costs) | unlevered return; compare with loan rate and bond yield |
| Return on own cash | (NOI - loan payments) / (own cash + buying costs) | yearly cash left; often negative early |
| DSCR | NOI / yearly loan payments | `< 1`: monthly salary top-up required |
| IRR | all cash out/in + net sale | full return; always show with 0% price growth too |

Worked (assumed): price `300,000`, `9%` buy costs (`27,000`), rent `1,100/mo` (`13,200/yr`, `4.4%` gross). Less `5%` empty (`660`), `1%` upkeep (`3,000`), insurance/unrecovered (`600`) -> NOI `8,940`, net yield `8,940 / 327,000 = 2.73%` (`2.7339%`). Loan `210,000` at `3.8%` / 25y: **`1,085.40/mo`** (`13,025/yr`), `DSCR = 8,940 / 13,025 =` **`0.6864`** (`0.69`, `-340/mo` pre-tax cash). Principal paydown is equity, not loss: opening-balance approximation (`opening balance x APR = 7,980`) gives yr-1 `NOI - interest ≈` **`+960/yr`**; schedule yr-1 interest is **`7,891.20`** (`NOI - interest =` **`+1,048.80/yr`**) before tax/exit/appreciation. Run a zero-growth after-tax IRR before claiming appreciation is required. Income ROE `= y + (y - i) * loan / own_money` = `2.7339% + (2.7339% - 3.80%) * (210/117) ≈` **`0.82%`**; appreciation acts on `300,000` property, so each `+1%` price growth adds `3,000 / 117,000 =` **`2.56` pts** (`-20%` price fall = `-51.3%` equity).

- **Keep or sell owned/inherited property:** money at stake = net sale cash today (`300,000 - 150,000 loan - 15,000 sale costs/tax = 135,000`); return = `(8,940 - 5,700 + 6,000 at 2% growth) / 135,000 = 6.8%` (`2.4%` income + `4.4%` hope) vs plain alternative after tax.
- Net yield `<` loan rate = negative leverage. Build NOI from 3y HOA accounts, reserve fund, planned works, energy cert, and legal rent/lease rules; compute after tax for the user's bracket (check rental income tax after interest and depreciation, plus tax on sale); stress 12m vacancy + repair; compare against listed REITs for passive exposure.

### Valuing one exact property

(1) Name target value (normal sale, quick sale, buyer-specific); (2) collect 5–10 **sold** comps (12–24m, same micro-location/type/size; discount asks); (3) adjust per m² line by line (index for time, floor/lift, outdoor, condition, energy, parking, lease, reserve/works); (4) reconcile weighted by fewest adjustments and cross-check with income (`sustainable NOI / local net yield` for a let property) or replacement (`land value + depreciated replacement cost` for a house on valuable land); (5) report low/likely/high per m² and total vs ask + inspection/HOA risks. Worked: `5,000/m²` sold 14m ago -> `+3%` index (`5,150`), `+4%` lift (`5,356`), `+300` bath (`5,656`); weighted `0.5*5,656 + 0.25*5,400 + 0.25*5,800 = 5,628/m²` -> `72 m²` = `389k–418k` (likely `405k`) vs `449k` ask (+11%). Offline: ask in 1 question for any recent local sold `/m²` (never invent street prices from memory). Before signing: land register, permit vs built, 3y HOA minutes/accounts, energy cert, builder survey.

### Commercial real estate, farmland, and development math

- **Commercial & multi-family underwriting:** check lease structure (`NNN` triple-net shifts tax/insurance/upkeep to tenant vs `Gross` where owner absorbs inflation), **WALT** (weighted average lease term), tenant credit concentration (single tenant `> 25%` of NOI = binary re-leasing risk), and **TI/LC** (tenant improvement allowances and leasing commissions — real cash capex often hidden below NOI). Track the **cap-rate spread over 10y sovereign yield** (`cap rate - rf`, historically `150–300 bps`): when cap rates sit within `< 100 bps` of risk-free bonds, price downside dominates.
- **Farmland & timberland:** return combines cash rent (`~2–4%` net) plus biological/land appreciation (`~inflation`), with low equity correlation and high illiquidity. Underwrite soil productivity class, water/irrigation rights, local farm-subsidy share (EU CAP / US Farm Bill), and lease type (fixed cash rent vs crop-share volatility).
- **Development & heavy value-add:** when the developer profit target `m` applies to **total project cost including land**, solve backwards for the maximum land bid via `Max_Land_Bid = GDV / (1 + m) - Non_Land_Costs` (worked: `GDV 120`, non-land costs `90`, `20%` profit on total cost -> `120 / 1.20 - 90 =` **`10`**, so total cost `100` earns `20` = `20%`; subtracting `20%` of non-land cost alone would misprice land at `12`). Build in `15–20%` hard-cost overrun contingency plus `6–12m` permitting/lease-up delay before signing a fixed purchase price.

### Private Equity (buyouts, LP funds, secondaries, and co-investments)

Private equity returns come from **three operating/financial levers** — never assume exit multiple expansion carries the deal:
1. **EBITDA growth** (organic pricing/volume + add-on roll-ups acquired below platform multiple, net of integration costs).
2. **Deleveraging** (sweeping free cash flow to retire acquisition debt).
3. **Multiple change** (model flat or `-0.5x to -1.5x` compression in Base/Bear whenever entry occurs in a low-rate or crowded-deal cycle).

**Typical buyout capital stack & credit guardrails:**

| Tranche | Typical leverage / share | Pricing & terms | Key risk to check |
|---|---|---|---|
| Revolving credit facility | Undrawn at close | `SOFR/Euribor + 200–350 bps` | Springing leverage covenants when drawn in downturn |
| Senior Secured Term Loan A/B | `3.0–4.5x` EBITDA | `+250–450 bps`, 1st lien (`TLA` amortizes; `TLB` bullet) | Floating-rate reset risk without interest-rate cap/swap |
| Unitranche / Direct Lending | `4.5–6.0x` EBITDA | `+500–700 bps`, private credit | Steep cash-interest burden (`> 10%` all-in) squeezes capex |
| Mezzanine / 2nd Lien / PIK | `0.5–1.5x` EBITDA | `11–15%` (cash + PIK compounding + warrants) | PIK debt compounds rapidly if EBITDA stalls |
| Sponsor + Management Equity | `30–50%` of EV | Common + management sweet-equity ratchet | Thin equity cushion (`< 30%`) amplifies Bear wipeout |

Check **Cash Interest Coverage** (`EBITDA / Cash Interest >= 2.0x` under Bear), **Fixed-Charge Coverage** (`(EBITDA - Maint Capex - Cash Taxes) / (Cash Interest + Mandatory Amortization) >= 1.2x`), and nearest **refinancing maturity wall**.

**Worked LBO value bridge & 2-and-20 LP fee drag:**
Entry `EBITDA 100` at `9.0x` = `EV 900` (`500` debt, `400` sponsor equity). Over 5 years, EBITDA grows `7%/yr` to `140.26` and cash sweeps retire `220` debt (`280` ending debt). Exit at `8.5x` (`-0.5x` compression) -> `Exit EV = 1,192.17`, `Exit Equity = 912.17` -> **`2.28x gross MOIC`** (`912.17 / 400 = 2.2804x`), **`17.92% gross IRR`**. Attribution: EBITDA growth `+362.30` (`+40.26 × 9.0x`), debt paydown `+220.00`, multiple compression `-70.13` (`-0.5x × 140.26`) = `+512.17` equity gain.
Now apply standard **2% management fee / 20% carry (8% hurdle with full catch-up)** on `400` LP commitment (`40` fees over 5y leaves `360` deployed at unrounded `912.17 / 400` = `820.95` gross; `420.95` profit clears the `8%` hurdle -> `84.19` carry; **`736.76` net to LP**, **`1.84x net MOIC`**): if the full `400` commitment (including all 5y fees) is paid at closing, net IRR is **`12.99%`** (`493 bps/yr` drag); if the `8/yr` management fees are called annually as incurred, net IRR is **`13.48%`** (`444 bps/yr` drag) — always match cash-flow call timing!

**LP Fund Diligence — Metrics & Red Flags:**
- **Four LP metrics:** `DPI` (cash actually distributed / paid-in — far harder to inflate than paper NAV, though debt-funded dividend recaps can still manufacture DPI without operating cash generation), `TVPI` (`(Distributions + Residual NAV) / Paid-In`), `MOIC`, and **Kaplan-Schoar `PME`** `= [sum(Dist_t × I_T / I_t) + NAV_T] / sum(Call_t × I_T / I_t)` against a public total-return index `I` on identical cash-flow dates (`PME > 1.0` beat the public index; compare separately against a small-cap or levered public benchmark when buyout debt is high). Treat headline `IRR` skeptically until you strip out **subscription credit lines** (delaying LP capital calls artificially inflates early IRR without adding a single euro of MOIC).
- **Seven PE red flags:** (1) high `TVPI` (`> 1.8x`) with tiny `DPI` (`< 0.3x`) after year 7; (2) GP-led **continuation funds** selling stale assets to themselves to lock in carry and reset fees; (3) debt-funded **dividend recaps** manufacturing DPI while weakening the business; (4) bloated "Adjusted Pro Forma Run-Rate EBITDA" add-backs (`> 20%` of GAAP EBITDA); (5) GP personal cash commitment `< 2–3%` of fund size (fee-harvesting AUM aggregator); (6) heavy concentration in one vintage peak; (7) hidden portfolio-company monitoring/transaction fees not 100% offset against management fees.
- **Secondaries & Co-Investments:** LP secondaries bought at `10–25%` discounts to lagged NAV mitigate the J-curve and blind-pool risk (audit underlying portfolio leverage and actual cash-flow trajectory, not just headline discount). Fee-free/carry-free **co-investments** cut the `400–500 bps` fee drag sharply, yet watch **adverse selection** (GPs sometimes syndicate oversized, late-cycle, or hard-to-close deals).

### Startups and private stakes

Run every exit through the full **waterfall** first to get holder proceeds, then probability-weight and discount (never take pro-rata gross exit minus the full preferred stack). Four askers: investor (required exit, base rate, cheque count), founder (real dilution post-SAFE/pool), employee (common proceeds after prefs, strike, tax, forgone salary), small-firm buyer (real cash flow, handover, exit). Ask `<= 2` deciding cap-table terms or show a conditional dilution table; never invent terms.

- **Round maths & post-money SAFE (YC):** `post = pre + new`; `investor % = new / post`; `share price = pre-money valuation (numerator) / fully diluted pre-money shares (denominator, including option pool top-up and converting SAFEs/notes only per the signed capitalization definition)`. Post-money SAFE `investment / cap` estimates just-before-round ownership for cap-only conversion (dilutes founders, not other SAFEs; check below-cap/discount/MFN). Worked: `8m` founder shares, SAFE 1 (`500k / 5m = 10%`), SAFE 2 (`300k / 6m = 5%`) -> founders `85%`; Series A `3m` on `12m` pre (`15m` post = `20%`) + `10%` post pool -> remaining `70%` splits founders `59.5%`, SAFE 1 `7.0%`, SAFE 2 `3.5%`; shares `13,445,378`, price `1.116`. Pre-money SAFEs convert their purchase amount, and convertible notes convert `principal + accrued interest` per their terms, both at `min(cap price, discounted round price)` where pre-money `cap price = cap / pre-conversion shares` (worked interest-bearing note: `200k` at `6%` 18m = `218k`; `4m / 8m = 0.50` cap beats `0.893` discount -> `436k` shares); value an uncapped SAFE across a range of round prices.
- **Later dilution & required exit:** `kept = prod(1 - d_i)` (Q2 2026 Carta medians: seed `19.4%`, Series A `18.7%`, Series B `13.4%`; `0.8*0.8*0.85 = 54%`). `Required exit = cheque * target multiple / exit share` (`25k * 10 / 0.00272 = 92m` post-preference).
- **Waterfall & options:** preferred takes `max(preference, as-converted)` (`10m` for `20%` on `40m` exit -> takes `10m`, common `30m`; converts `>50m`; participating takes `10m + 20%*30m = 16m`, common `24m`). Watch seniority, 10–15% escrow (12–18m), and earn-outs — date every waterfall cash flow. For **options**: `options * max(0, common/sh - strike)`, deduct exercise/exit tax, **discount each dated after-tax payoff to the forgone-salary date**, then probability-weight and compare weighted after-tax option PV against after-tax salary forgone (`10m` FD shares including `2m` preferred -> `8m` common; `20k` options at `1.00` strike: at `40m` exit, common gets `30m / (10m - 2m) = 3.75/sh` -> `55,000` pre-tax payoff vs `40,000` if mistakenly divided across all `10m`; at `15m`, `0.625/sh` -> `0`). Flag exercise window and local exercise tax.

| Term | Normal | Costly variant, and to whom |
|---|---|---|
| Liquidation preference | 1x, non-participating | >1x or participating: founders & staff in modest exits |
| Anti-dilution | broad-based weighted avg: `old * (A+B)/(A+C)` (`A` = pre-round FD shares, `B` = shares new cash buys at old price, `C` = shares actually issued) | full ratchet resets to down-round price: founders |
| Option pool | 12–18m hires, in pre-money | oversized pool cuts real pre-money: founders |
| Pro rata / Vesting / Governance | pro rata; 4y/1y cliff, double-trigger; 1 preferred vote | no pro rata (diluted in winners); no founder vesting; per-series veto |

Founders: raise 12–24m runway and compare offers on modest-exit/down-round ownership (Kupor: `2m` at `8m` pre/participating leaves `44%` after down round vs `19%` under `4m`/full ratchet). Small investors: check pro rata, syndicate fees/carry, local tax relief, liquidity (crowd "shares" are often subordinated loans).

**Venture base rates:**

```csv
fact,number,source
venture financings that returned less than the money put in,65%,"Correlation Ventures, over 21,000 US financings 2004-2013 (S. Levine, 2014)"
financings that returned 10x or more,4%,same
venture investments that returned less than the money put in,about half,"Horsley Bridge, about 7,000 investments 1985-2014 (B. Evans, 2016)"
investments returning 10x or more and their share of all returns,6% of deals made 60%,same
time for a private equity fund to return its capital with an excess return,over ten years,"Ljungqvist and Richardson, NBER w9454, 2003"
venture funds of 2017-2018 that had paid back 1x in cash by March 2026,fewer than 1 in 5,"Carta, VC Fund Performance Q1 2026"
average US IPO three-year return against the market (firms with sales under 10m: -52.3%),-20.5%,"Ritter, IPO Statistics, 9,253 IPOs 1980-2024, Nov 2026"
```

At independent `4%` 10x odds, `P(>=1 in n) = 1 - 0.96^n` (`34%` in 10, `64%` in 25, `87%` in 50; `36%` gross chance of no 10x in 25 cheques — distinguish gross multiples from net-of-fees/carry stress losses; `85%` invested + `20%` carry turns `3.0x` gross into `2.24x` net; watch high TVPI / low DPI). Recompute deck runway (`cash/burn`), burn multiple (`net burn / net new ARR`), CAC payback, and GRR beside NRR.

- **VC fund construction, follow-on reserves & startup unit-economics gate (Kupor; Ramsinghani):**
  - *Fund math & ownership target:* a venture fund needs its 1–2 power-law winners to **return the entire fund** ("fund-returner test": `Fund_Size / Ownership_at_Exit = Required_Exit`, e.g., a `$100M` fund owning `8%` at exit needs a `$1.25B` exit just to hit `1.0x` gross!). Lead seed/Series A investors target `10–20%` initial ownership, pace deployment evenly over `3–4` vintage years (avoid deploying a whole fund at one cycle peak), and hold **`40–60%` of investable capital in follow-on reserves** (`1:1` to `1.5:1` reserve-to-initial ratio) — deploying follow-ons strictly into **breakout winners**, never to prop up struggling companies ("throwing good money after bad").
  - *Down-round & term-sheet traps:* watch **pay-to-play** clauses (investors who skip a down round get converted to common or crushed), **cram-down recapitalizations**, stacked senior preferences (Series C `1x` senior to Series A/B), and **bridge-note maturity traps** (high-interest convertible notes forcing an emergency sale).
  - *Venture SaaS & marketplace KPIs (Series A–C diligence):* **Burn Multiple** (`Net Burn / Net New ARR`: `< 1.0x` elite, `1.0–1.5x` strong, `1.5–2.0x` watch, `> 2.5x` fragile); **Magic Number** (`Quarterly Net New ARR × 4 / Prior-Quarter S&M`: `> 0.75` efficient, `< 0.5` broken GTM); **CAC Payback** (`<= 12–18` months on gross margin, not revenue); **LTV / CAC** (`>= 3:1` using realistic churn + discount rate); **GRR** (`>= 85–90%` enterprise; low GRR hidden behind expansion NRR breaks in downturns); **Marketplace liquidity** (buyer/seller repeat rate, organic traffic share `> 50%`, sustainable take rate without supplier circumvention).

- **Profitable small firm / partner stake:** separate **SDE** (owner-operator) from **cash flow after replacement manager** (normalize existing owner/manager payroll; never double-deduct maintenance capex — either `EBITDA - maint capex - incremental manager pay`, or `FCF after maintenance - incremental manager pay`, e.g. `100 - 30 = 70`). US Q2 2026 BizBuySell avg `2.7x` cash flow / `0.7x` rev (`$349,250` median). **Equity bridge:** in a cash-free/debt-free deal with normal WC included, adjust only for **delivered minus target working capital** (do not deduct normal WC twice); deduct debt/unpaid taxes/holiday pay only if uncaptured. Minority stakes need dividend, tag-along, and buy-out clauses; use earn-outs/handover/non-compete to test seller claims. Shell: `scripts/finman.py venture deal.json`.

### Bonds and deposits

- **Price, yield & callables:** `P = sum(CF_t / (1+y)^t)`. Worked: 5y, `3%` annual coupon, `4%` yield -> **`95.55`** (`+3/yr` + `4.45` at maturity). Pay clean price + accrued interest + spread. For **callable bonds**, quote **yield to worst** = minimum of yield to maturity and all applicable call yields (`105` for `6%` bond called at `100` in 1y -> `0.95%`, not `5.7%`).
- **Rate risk, yield curve & funds:** modified duration `D`: `-D * Δy` (`D =` **`4.53`** above -> `+1 pt` costs ~`4.5%`; exact reprice at `5%` = **`91.34`**, `-4.4%`). Read the **yield curve** before choosing maturity: on a normal upward curve, intermediate maturities (`5–7y`) capture both carry and **roll-down return** as bonds age down the curve; on an inverted curve, short T-bills pay higher yield with minimal duration risk unless you specifically want long-duration recession insurance. Compare **breakeven inflation** (`Nominal Sovereign Yield - Inflation-Linked Real Yield`): buy linkers (TIPS / Euro ILBs) when realized inflation risk exceeds breakeven. Holding to maturity keeps promised cash flows at purchase YTM (`4%`, subject to credit/reinvestment), yet interim mark-to-market loss is real opportunity cost. Rolling bond funds never mature; target-maturity funds/ladders match fixed cash dates.
- **Credit, inflation, FX & deposit insurance:** `spread = yield - same-currency, same-maturity government yield`. Convert multi-year cumulative default rate to an annual rate before applying loss given default (`expected annual loss = annual default rate * (1 - recovery)`): 5y S&P 1981–2024 cumulative BBB `1.4%`, BB `5.8%`, B `15.6%`, CCC `46.5%`; Moody's senior unsecured recovery `44.9%` -> for B, `1 - (1 - 0.156)^(1/5) = 3.335%/yr`, expected annual loss `3.335% * (1 - 0.449) = 1.838%/yr`. Treat unrated retail/crowd bonds as `<= B` until accounts prove interest cover and seniority. Real yield `(1+y)/(1+infl) - 1` (`3.0%` vs `2.2%` = `0.8%` pre-tax). Keep safe money in spending currency. Compare deposits/government savings net of tax at the same term, check early-withdrawal costs, and verify deposit insurance caps: `100,000 EUR` EU (per depositor & institution), `250,000 USD` US (FDIC, per depositor, institution & ownership category), `120,000 GBP` UK (FSCS from Dec 2025, per depositor & institution).
- **Currency hedging (EUR, CHF or USD investor):** a hedge locks today's rate and pays or earns the short-rate gap: `hedged return ≈ local return + (r_home - r_foreign)` (3-month rates, fetched). Hedge short-horizon cash and bonds, where a year of FX swings swamps the yield: hold home-currency or hedged share classes. Leave equities held 10y+ unhedged unless the currency is at an extreme valuation (far from purchasing-power parity) or the money is needed within ~5 years, because the gap is charged every year: a EUR investor hedging USD with `r_USD 4%`, `r_EUR 2%` (example rates) loses about `2%/yr`, `-18%` over 10y. A CHF investor usually pays the gap on EUR and USD hedges too; compute it before choosing a hedged ETF.
- **Shell:** `scripts/finman.py bond bond.json` (models non-callable maturity only — check callables separately; scalar decimal `treasury` alone bypasses FRED, whereas a curve without scalar `treasury` falls back to US FRED; optional dated `treasury_source` controls the source label — omitting it prints `"supplied benchmark"`, never `"FRED"`, while the report labels a supplied local reference "Treasury").

### Funds

Cost is the one sure number. EU retail funds 2020–2024 (ESMA, March 2026):

```csv
fund type,total cost a year,of which ongoing,return after costs a year
"equity funds, not ETFs",1.9%,1.38%,7.5%
equity ETFs,0.5%,0.22%,10.1%
"bond funds, not ETFs",1.3%,0.87%,0.0%
"mixed funds, not ETFs",2.0%,1.47%,2.7%
```

Worked: `10,000` at `6%` gross for `30y` hits `54,271` at `0.2%` cost vs `33,383` at `1.9%` (-38% wealth; US asset-weighted equity fund `0.40%` vs `1.09%` avg, ICI 2026; EU distribution = 48% of cost, ESMA).
- **Six checks:** (1) index holdings/top-10; (2) **TCO**: 3y+ matched total-return **tracking difference** already includes ongoing fees, tax drag, lending, and replication — add only trading spread/broker/FX/entry/exit (never double-count ongoing fees); (3) structure (physical/swap, size, UCITS vs ETN issuer credit risk); (4) tax domicile (US 30% NRA dividend WHT unless treaty; local punitive fund rules like Austria Meldefonds); (5) FX exposure = underlying holdings (hedged classes carry rate-gap carry + cost); (6) EU KID / US prospectus.
- **Watch 3 wrappers:** illiquid open funds (treat notice as lock-up), insurance-wrapped funds (compute net of policy fees + exit penalties), structured notes (read KID stress case: median EU 2024 `10k -> 1,519`, ESMA 2026).
- **Index expected return:** `dividend yield + per-share EPS growth + annualised P/E change` (or `div + net buyback + aggregate EPS + P/E`; never double-count buybacks; P/E `30 -> 20` over 10y = `-4.0%/yr`). Lump sum beats monthly savings in EV; monthly lowers regret. Shell: `scripts/finman.py fund TICKER --peers BENCHMARK --set fee=0.002` (verify matched total-return currency).

#### Multi-asset portfolio optimization, factors, and uncorrelated streams (EU/UCITS & Global)
When building an all-weather or risk-adjusted portfolio (e.g., European/Austrian UCITS ETFs across Trade Republic, Flatex, Scalable, or IBKR Europe), compare net returns, drawdown depth, and recovery time across market regimes instead of chasing backtests:
- **Core optimization yardsticks:** evaluate portfolios on **Sharpe Ratio** `(R_p - R_f) / σ_p`, **Sortino Ratio** `(R_p - R_f) / σ_downside` (penalizes harmful downside volatility rather than upside variance), **Max Drawdown**, and **Drawdown Duration** (months underwater — often breaks investor discipline faster than depth).
- **Regime correlation audit:** test portfolios across distinct regimes (`2000–2010` lost equity decade, `2010–2020` disinflationary growth, `2020–2025` inflation & rate shock). In inflation shocks (`1970s`, `2022`), stock-bond correlation flips positive so 60/40 suffers double drawdowns.
- **Five genuinely distinct return engines (verify UCITS availability, TER, and Meldefonds tax status in Austria):**
  1. *Global Equity Beta:* cap-weighted All-World / ACWI core (`0.12–0.22%` TER).
  2. *Equity Factor Tilts:* **Value**, **Small-Cap Value**, **Profitability / Quality**, **Momentum**, and **Low Volatility** (measure how much equity beta `β` a long-only factor ETF still carries before counting it as an uncorrelated diversifier; combine Value + Quality/Profitability or Value + Momentum so factor droughts offset, and check turnover, tax drag, and crowding).
  3. *Sovereign & Inflation-Linked Bonds:* duration ballast against deflationary crashes + linkers against unexpected CPI spikes.
  4. *Gold & Broad Commodities:* inflation and currency-debasement diversifiers (physical ETCs for gold; check futures roll yield on broad commodity funds).
  5. *Trend-Following / Managed Futures (CTAs) & Crisis Alpha:* systematic multi-asset trend funds historically deliver positive crisis convexity when both stocks and bonds trend down together (check UCITS fee drag `0.7–1.2%` and cash-collateral yield).
- **Return stacking / portable alpha test:** calculate portfolio Sharpe directly from **net expected returns** (after embedded futures/swap financing cost and fund TER) and the **full covariance matrix** — an uncorrelated overlay can raise Sharpe even above `SOFR/€STR` financing if its net excess return and low covariance clear the hurdle, while a correlated or high-fee overlay destroys risk-adjusted return. Check the combined Bear drawdown budget separately from Sharpe so leverage never forces a margin or behavioral exit. Cross-check any allocation across three lenses: academic factor evidence, risk-parity balance, and pension-liability survival.

### Things that pay nothing

Gold, silver, oil, bitcoin, watches, art, cards, and bare land pay zero cash flow — state on line 1 that **no fair value exists** (except protocols that distribute real fees to holders, valued as cash flows below). Give only: real historical range/drawdown (gold `-77%` 1980–2001; bitcoin `-76%`, `67%/yr` vol), all-in cost drag (`+5%` real over 10y with `2%` spread + `0.4%/yr` fee = `0.99`, net real loss), tested hedge role, and loss-budget size. Never call it "cheap" or cite overlapping 10y windows.
- **Gold/silver:** compare delivered coin/bar vs allocated account vs ETP against spot; falls when real rates rise. **Futures commodities:** check the futures term structure — **backwardation** (front > back) generates positive roll yield, while **contango** (back > front, common in oil/natgas/VIX) inflicts steady negative roll bleed so spot-price gains can still produce fund losses. **Crypto:** custody = risk (hardware self-custody vs regulated MiCA exchange counterparty risk); audit circulating supply vs **FDV** and 12–24m token unlock cliffs; separate **real protocol fees distributed to holders** (valued as cash flows) from **inflation-funded staking** (mostly dilution: real yield `(1+y)/(1+supply_g) - 1`, e.g. `5%` vs `6%` = `-0.9%`); skip leverage. **Collectibles:** 10–30 sold comps (6–12m, 25th/50th/75th, sales/mo); `net = price * (1 - fee_pct) - fixed_fee - shipping - insurance` (e.g. `$100` eBay US sale at `13.6% + $0.40` with `$7` shipping/insurance nets **`$79.00`**; check buyer's premium + seller commission at auctions); check **grading population drift** (e.g., PSA 9 vs PSA 10 supply growth) and grade only when expected net uplift > cost + turnaround risk; verify provenance/certificates against counterfeits and haircut forced-sale liquidity `20–40%`. **Bare land:** option on permit (`p * value - holding costs`).
- **Shell:** `scripts/finman.py asset GC=F --peers SI=F --set spread=0.02 --set carry=0.004` (deflates by US CPI — use local inflation outside US) and `scripts/finman.py collectible item.json`.

### How much of it

`max_position = acceptable_wealth_loss / bad_case_loss` (`5%` max loss / `0.77` gold = `6.5%`):

```csv
asset,bad case to plan with,basis
gold,-77% real over 21 years,"1980-2001, table above"
bitcoin,-76% so far; plan with more,"12 years of history, table above"
one startup,-100%,65% of financings lose money
a spread of 25 startup cheques,-50% to -100% net-of-fees/carry stress loss over 10+ yr,"36% chance of no 10x from gross 4% independent odds; fees/carry worsen net loss"
a B-rated bond,-55% of the stake if it defaults,recovery 44.9
let property with a loan,-(price fall x leverage),a 20% fall at 2.56x equity leverage is -51.3% of own money
one collectible,-100% if fake; else the fees both ways,
```

### Private credit, infrastructure project finance & structured products audit

1. **Private credit & direct lending (calculate investor returns after defaults, fees, and illiquidity):**
   - Headline yields (`SOFR/Euribor + 500–650 bps`) hide **illiquidity, credit-loss drag, and fee layers** (`1.25–1.75%` management + `15–20%` incentive over hurdle, often charged on gross leveraged assets).
   - Check four numbers before touching any direct-lending fund or BDC: (1) **Attachment / detachment LTV** (1st-lien unitranche at `4.5x` EBITDA on a `9x` business = `50%` LTV vs 2nd-lien/mezzanine at `4.5x–6.5x`); (2) **Recovery math in distress** — if that company restructures at `5.5x` EBITDA, 1st lien (`4.5x`) recovers **`100%`**, whereas the `4.5x–6.5x` 2nd-lien slice gets `1.0x / 2.0x =` **`50%`** (`50%` principal loss); (3) **PIK (payment-in-kind) & amend-and-extend share** (`> 10%` of interest paid in PIK signals borrowers lack cash even when reported non-accruals look low); (4) **Maintenance covenants vs cov-lite** and **interest coverage** (`EBITDA / cash interest < 1.5x` leaves no cushion).
2. **Infrastructure & renewable project finance (wind, solar, grid, toll roads, data centers):**
   - Value on **contracted vs merchant cash flows**: check **PPA tenor** (`10–15y` fixed/indexed vs merchant tail), counterparty credit, curtailment/grid-connection risk, and decommissioning/repowering capex.
   - **P50 vs P90 sizing & DSCR sculpting:** equity models use **P50** (median generation), while lenders size debt strictly on **P90** (90%-confidence downside) and a minimum **DSCR** (`1.25x–1.40x` contracted, `1.8x–2.0x+` merchant). *Worked debt capacity:* `P90` CFADS of `€1.30m` and `1.30x` minimum DSCR support `€1.00m/yr` debt service; at `5.5%` fixed over a `12`-year PPA, max debt is `€1.00m × (1 - 1.055^-12) / 0.055 =` **`€8.62m`**. Higher leverage bets on P50 output or uncontracted merchant prices.
3. **Structured products, catastrophe bonds & royalty streams:**
   - **Structured notes (capital-protected notes, reverse convertibles, autocallables):** **unbundle** the note into an issuer zero-coupon bond plus embedded options to expose the structuring spread. *Worked benchmark decomposition:* for a 3-year `€10,000` "100% principal-protected" note when 3-year risk-free yields `3.2%`, the risk-free zero-coupon benchmark is `10,000 / 1.032^3 =` **`€9,098`**, leaving **`€902`** (`9.02%`) benchmark budget. Next, re-price the issuer's bond using its **comparable unsecured funding curve** (which is cheaper than the risk-free bond because you carry unsecured issuer credit risk), price the embedded option separately, and treat the remaining gap against `€10,000` as structuring and distribution margin — while noting you receive zero equity dividends. Reverse convertibles ("10% yield note") pay a coupon for **selling a naked put** on a volatile stock (capped upside, full crash downside).
   - **Catastrophe bonds & music/pharma royalties:** attractive only when genuinely uncorrelated with equities and priced above expected loss (`spread >= 2.0–2.5×` modeled annual expected loss for cat bonds; decay-curve audited net-publisher-share cash flows for royalties, verifying copyright expiry and admin fees).

### Small-business / Main-Street acquisitions (SDE, add-backs & seller financing)

When valuing or buying a small operating business (`€100k–€5m` EV — local services, e-commerce, agency, trade firm):
- **Anchor on Seller's Discretionary Earnings (`SDE`) or clean EBITDA:** `SDE = pre-tax profit + one working owner's salary/benefits + non-cash D&A + interest + verified one-off personal expenses`. If you hire a manager instead of working full-time inside it, **deduct a realistic market manager salary (`€60k–€100k+`)** first before applying an EBITDA multiple.
- **Remove recurring expenses from add-backs:** reject recurring "one-time" software/repairs, underpaid family labor, deferred maintenance capex, or customer-concentration cliffs (any single client `> 20%` of revenue or owner-personal relationships needs a price haircut or earn-out).
- **Typical valuation & risk-shifting terms:** small owner-dependent firms usually clear at `2.0x–3.5x` clean SDE (`4x–6x` EBITDA for recurring B2B contracts with a real management team). Put `15–30%` of the price in **seller financing** (subordinated 3–5y note) or an **earn-out** where terms shift handover risk back to the seller, lock a **working-capital peg** (so receivables/inventory are not drained before close) plus a non-compete, and verify **DSCR `>= 1.50x`** on Bear-case cash flow (`-20%` revenue).

### An asset nobody listed & common errors

For any unlisted structure (wind park, private loan, crowd-investing, structured note): (1) trace cash source in contract/prospectus (not brochure), (2) pick opening-table row, (3) stack all fee/tax layers, (4) check exit lock-up, (5) path to zero + base rate, (6) require clear excess over plain alternative. Stop and warn on guaranteed above-bond yields, urgency, new-deposit payouts, commission-paid "advice", unaudited books, or upfront "unlock" transfers. Avoid: fair values on zero-cash assets, mortgage-vs-rent omitting equity/upkeep/closing costs, gross rental yields, valuing startup common at preferred price, extrapolating past 10y returns, or conviction sizing.

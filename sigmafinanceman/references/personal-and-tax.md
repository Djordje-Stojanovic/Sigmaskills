## Personal finance

Three household numbers answer most personal-finance choices: **monthly surplus** (net income minus all spending), **reserve in months** (liquid cash / essential monthly spending), and **dearest debt** (highest effective APR). Count every stated net income stream (second job, rent, child benefit, pension). Follow Grill (`<= 2` missing private facts or conditional answer). Worked: `2,900 + 1,700 + 250 + 90 = 4,940` net, `4,100` spending -> `840/mo` (`17%`); keeping `6,000` reserve, `840 x 48 = 40,320` beats a `35,000` 4y goal.

### Cash flow

Average 3 months of bank spending + 1/12 of yearly bills into **needs**, **wants**, and **saving**. Define `pre-saving surplus = net income - needs - wants` (`scripts/finman.py budget`'s `left-over` is *after* scheduled savings); compute saving rate once as `(scheduled savings + unallocated surplus) / net income`. Worked: `3,600` net -> `1,950` needs (54%), `900` wants (25%), `750` saving (21%) vs 50/30/20 reference.
- Needs `>60%` is structural (housing, car, income — not coffee). Attack the top 3 lines; automate savings on payday; commit half of raises. Irregular income: budget on the lowest 3m average of 2y, pay a fixed monthly draw from a buffer, set tax aside immediately.

### The next unit of money

Use this list as a **conditional starting order**, not a fixed rule: compare realized after-tax and after-vesting returns, legal requirements, and liquidity constraints on a common date, and let country rules and facts set the final order.

| Rung | Do this | Why it comes here |
|---|---|---|
| 1 | Pay every bill, minimum debt payment, and legally required or ruin-preventing insurance on time | Late fees, default interest, or uninsured ruinous loss beat every return below |
| 2 | Starter reserve: 1 month of essential spending | Stops the next surprise from landing on dearest credit |
| 3 | Employer match or state bonus vs high-cost debt | Compare **conditional** realized bonus (after vesting/lock-up) on a common date against **certain** after-tax interest saved; only immediately vested match is guaranteed |
| 4 | Clear remaining high-cost debt (rate > expected equity return) | Certain, tax-free return beating risky equity expectations |
| 5 | Fill reserve to 3–6 months of essential spending | See Reserve |
| 6 | Fund dated goals (`<5y`: tax, deposit, car, renovation) in a separate safe bucket | Deposits/maturity-matched bonds (`5–10y` conditional on flexibility) |
| 7 | Invest for `10+y` goals in local tax-favoured wrappers first | Plain alternative (`## Other investments`) + wrapper tax relief |
| 8 | Debt between safe rate and expected share return: split or follow temperament | Show the small cost of comfort and let the user choose |
| 9 | Debt below safe rate after tax: pay as agreed, invest the rest | Early payoff earns less than insured cash |

Key rates (look up or ask): effective debt APR, after-tax safe rate, and nominal equity return (~4–5% real + inflation target, less fees/tax). Reference: euro-area banks paid `2.33%` on `<=1y` deposits and charged `7.82%` consumer / `3.62%` home loans (ECB Sep 2026); US interest-bearing cards averaged `22.36%` (Fed G.19 Aug 2026). Name only wrappers eligible in the user's tax residence: UK ISA (`20,000 GBP/yr` 2026–27, gov.uk; HMRC lets a non-resident retain/transfer an existing ISA and keep UK tax relief while restricting new contributions — verify home tax), US 401(k)/IRA, Canada TFSA/RRSP, Austria (`## Austria`). Pre-tax deduction beats tax-free exit when today's tax rate > retirement rate.

### Reserve

`reserve = months without income x essential monthly costs` (US Oct 2026 unemployment median 11.9w, mean 27.1w, BLS/FRED; 59% had a major unexpected expense and 37% could not cover $400 cash, Fed 2026):

| Household | Months of essential spending |
|---|---|
| Two secure incomes, renters, no dependants | 3 |
| One income, or children, or owned home / old car | 6 |
| Self-employed, commission, seasonal, single client | 6 to 12, plus tax owed |
| Retired, living from investments | 12 to 24 of withdrawals |

Worked: `1,950` essentials, one income + child -> `11,700`. Keep in instant-access insured cash — never shares, crypto, penalized fixed terms, or an unused credit line.

### Debt

Table every debt (balance, effective APR, minimum, months left, fixed/floating, exit fee; Grill `<= 2` questions if missing).
- **Avalanche (highest APR)** minimizes interest; **snowball (smallest balance)** closes accounts faster (Gal & McShane, 2012). Worked (`4,000` at 19%, `1,200` at 11%, `9,000` at 6.5%; mins `120/40/180` + `300` extra): both 25m, interest `1,293` vs `1,367` (gap `74` -> recommend avalanche, allow snowball if gap is tiny or past attempts failed).
- **Loan offers:** compare effective APR, total repaid, and exit fee — never monthly payment alone. Worked: `15,000` at `7.82%` over 5y = `302.86/mo`, `3,171` interest (month-1 interest **`97.75`**, **`32.3%`** of payment); over 8y = `211/mo`, `5,225` interest (-30% payment, +65% cost). Rough interest ≈ `loan * r * years / 2`; month-1 = `balance * r / 12`.
- **Refinance/consolidate** only if effective APR drops without stretching term (`break-even months = switch fees / monthly interest saved`; close cleared cards). Check 0% end dates and embedded fees.
- **Mortgage overpayment:** earns loan rate tax-free/risk-free (`320,000` at `3.8%` / 25y: `+200/mo` cuts term to `20.9y` and interest `176,182 -> 143,795`); check free-overpayment cap, never raid reserve.
- **Mortgage refinancing and the rate cycle:** switch when `PV(payment savings over the remaining fixed term) > exit fee + new loan costs` (in Austria a new lien entry costs `1.2%`, `## Austria`); quick check: `break-even months = (exit fee + new costs) / monthly saving`, well inside the new fixed term. Austrian consumer loans (HIKrG §20; RIS, 2026): no prepayment fee in a variable-rate period or on up to `10,000` repaid within 12 months, **provided** any agreed contractual notice period (up to 6 months, or up to the end of the fixed-rate period) is kept — missing contractual notice can override both exemptions; otherwise capped at `1%` of the amount repaid (`0.5%` with `<= 1` year left) and never above the interest still owed. Other countries: read the national rule. Never refinance on a rate forecast alone: fix when the payment after a rate rise would break the budget; stay variable or short-fixed when the reserve absorbs it and free prepayment matters.
- **Distress & guarantees:** when minimums fail, protect housing/energy/food, contact creditors early, use free state-recognised debt advice (avoid paid fixers; formal insolvency may be best). Signing as guarantor = taking the whole loan; lend to family only what you can lose, in writing.

### Insurance

Buy insurance only for losses that wreck household plans (could you pay it from reserve/surplus? If yes, self-insure). UK FCA 2025 claims/100 premium: motor `59` (£3,858 avg), home `48` (£7,024) vs gadget `34–37`, tyre/home emergency `24–25`, cosmetic `18`.

| Usually worth it | Because | Usually not worth it |
|---|---|---|
| Liability (private, car, dog/home owner) | claims reach millions; cheap cover | Phone, glasses, luggage, extended warranties |
| Health where state leaves gaps | serious illness is unaffordable | Small frequent costs reserve can cover |
| Disability / income protection | 30yo's main asset is 35y of pay | Savings-bundled insurance unless tax clearly beats fees |
| Term life with dependants / mortgage | ends once dependants earn / loan clears | Life cover with no dependants |
| Buildings + natural hazards (owned home) | house is most of net worth | Expensive loan payment protection |

Size sum insured to real need: **term life** = `debt + dependant-income need - available wealth`; **disability** = inflation-linked essential costs to pension age (1 in 5 new German pensioners draws reduced-earning pension; disability premiums vary up to 200%, Verbraucherzentrale 2025). Take high deductibles (`900/yr` at `300` deductible vs `700/yr` at `1,000` saves `200/yr` for `700` extra risk -> pays unless claiming > once per 3.5y). Keep risk cover and investing separate; read exclusions and check statutory covers.

### Retirement

Work in today's real money: (1) **Target monthly spending** (strip ending costs, add health/leisure); (2) **less official pension statement** (OECD 2025 avg 63% net replacement: `<40%` Estonia/Ireland/Korea/Lithuania, `>85%` Austria/Greece/Luxembourg/Portugal/Spain); (3) **capital = `gap * 12 / withdrawal rate`** (Morningstar Dec 2025, 30y US 90% success: `3.9%` fixed, `3.5%` 35y, `3.4%` with 1% fees, up to `5.7%` flexible); (4) **saving needed:** `p * ((1 + r_m)^(12n) - 1) / r_m`. State ONE compounding basis throughout — **effective** real annual `r_m = (1+r)^(1/12) - 1` (4%/30y factor **`685.27`**, lump-sum `(1+r)^n` = **`3.2434`**, 2%/30y `1.8114`) OR **nominal** monthly `r_m = r/12` (4%/30y factor **`694.05`** [`694`], lump-sum `(1+r/12)^(12n)` = **`3.3135`**, 2%/30y `1.8212`); (5) **credit existing capital and ongoing savings first** on that same basis against the target and solve only the remaining shortfall (if already funded, state the margin):

```csv
nominal annual real rate (r/12),10 years,20 years,30 years,40 years
2%,133,295,493,734
4%,147,367,694,"1,182"
```

Worked: target `2,400`, pensions `1,400`, gap `1,000` -> capital `12,000 / 0.039 = 307,700` (30y US 90% basis). At 4% effective (`685.27`), save **`449/mo`** (4% nominal `694.05` -> **`443/mo`**; 20y -> `839`; 2%/30y -> `624`). Plan at `4%` real for a share-heavy mix **before costs** (`2%` Bear). Sequence risk: ~70% of failures lost value by yr 5 -> hold 1–2y cash/short bonds and cut/skip inflation raise after bad years. Compare lifetime annuities and state-pension deferral; a paid-off home cuts target rent, not spending cash.

### Investing the surplus, work decisions & life changes

- **Surplus (rung 7):** set stock/safe split from horizon and max drawdown tolerated (shares can halve: max `-25%` pain -> `<=50%` stocks), pick cheapest local wrapper, automate, rebalance at `+/-5 pts` or yearly, and de-risk ~10y before spending.
- **Job offers:** compare annual after-tax pay (realistic bonus), valued benefits, real hours + commute time/cost, relocation/childcare, job security, discounted options (`## Other investments` — keep speculative equity at **zero** in the household budget even when valuing it for offer comparison), and 3y pay trajectory. Worked: Job A `3,300` net, `173+11 = 184h/mo` -> `17.93/h`; Job B `3,600` net `- 150` commute, `195+33 = 228h/mo` -> `15.13/h` (`+150/mo` disposable, **`-15.6%`** per hour of life). Self-employment: add employer social tax, paid leave, sick pay, unbilled hours.
- **Windfalls & life changes:** park windfall inside deposit-guarantee limits, reserve tax, walk down rungs. Re-run numbers on marriage/cohabitation (written agreement), child (reserve + term life + disability), separation (`Keep or sell`), and inheritance (list estate debts before accepting within statutory deadline).

### Job salary and equity negotiation playbook

A `+€5,000/yr` base raise compounds across future raises, bonuses, severance (`Abfertigung neu`), and state pension credits over a career.

1. **Decompose total compensation onto one after-tax annual sheet:**
   - *Guaranteed cash:* base salary (many Austrian jobs pay `14` instalments where the applicable collective agreement or contract provides `13th`/`14th` pay, vs `12` elsewhere — confirm in the contract), guaranteed allowances, employer pension/severance contributions (`1.53%` BMSVG in Austria, employer 401(k)/pension match).
   - *Variable cash:* target bonus multiplied by realistic historical payout % (not headline max), sign-on cash (check clawback window, usually 12–24 months).
   - *Equity (RSUs, options, VSOP):* **public RSUs** = `shares × current price × (1 - marginal tax/social rate)` at vest (taxed as wage income in Austria/Germany/US — keep unvested RSUs out of monthly rent budgets). **Private options / VSOP:** value via `## Other investments` waterfall (probability-weighted common proceeds minus strike minus ordinary-income tax at exercise/payout; classic VSOP cash payouts are usually taxed as wages).
   - *Austrian Startup-Mitarbeiterbeteiligung (`EStG §67a`) — deferral & triggers:* the employee elects in writing on receipt and the employer records the election and stake size on the **Lohnkonto**, deferring tax past grant. Leaving employment (`§67a(3)(2)`) **can** trigger tax before cash is received unless continued deferral applies — requiring shares without voting rights or a general right to challenge or annul shareholder resolutions, a holder recorded in the company register or a comparable ownership register, and the employer's declaration on the **Lohnzettel** at departure (moving tax to later statutory triggers including sale; a transfer back to the employer counts as a sale under `§67a(3)(1)`).
   - *Austrian `EStG §67a` — preferential 75%/25% rate test:* **75% taxed at 27.5% and 25% at the progressive tariff** requires **2 years of employment** for an ordinary departure (`§67a(3)(2)`), and **both 2 years of employment and 3 years from initial grant** for events under items 1 and 3–5 (such as sale or transfer); **death waives both clocks**. Always verify current RIS `§67a`, grant eligibility, and the plan contract.
   - *Non-cash & time cost:* remote days saved (commute euros + hours), overtime rules (**Austrian All-In contract**: overtime is covered inside the *Überzahlung* above the stated collective-agreement **Grundgehalt**; check whether actual hours stay covered by that *Überzahlung* under applicable overtime premiums, because any uncovered shortfall must be paid on top — compute effective hourly pay at realistic peak hours), vacation days, training budget, relocation.

2. **Austrian Kollektivvertrag (KV), 14 salaries, and Überzahlung:**
   - Every Austrian job ad covered by a collective agreement must state the minimum **KV salary** (`Kollektivvertrag`, e.g., IT-KV ST1/ST2, Metall-KV). The KV floor is the legal minimum, not the market median — experienced hires negotiate **Überzahlung** (`+15% to +40%+` above KV by role and scarcity).
   - Confirm whether `13th` (*Urlaubsgeld*) and `14th` (*Weihnachtsgeld*) salaries apply under the relevant collective agreement or contract; where they do, they are taxed more lightly within the *Jahressechstel* (`## Austria`). Compare gross offers through the official **BMF / Arbeiterkammer Brutto-Netto calculator** rather than dividing by 12 or applying one flat rate.

3. **Preparation, BATNA, and negotiation sequence:**
   - **Build real BATNA:** market comps (3+ sources: Kununu/StepStone/Levels.fyi/Glassdoor/recruiter bands for city and seniority) plus a competing interview or real internal alternative. Never bluff a fake offer.
   - **Delay naming the first number** until scope is clear; if pressed for a range, put your true target at the **bottom** (`target` to `target + 15%`), backed by market data and delivered impact.
   - **Negotiate the full package:** if base is fixed, trade for a **sign-on bonus**, a **written 6-month salary review** with deliverables, **extra equity/RSUs**, **remote/4-day flexibility**, or **mobility/education allowance**.
   - **Counter-offer wording (lead with proposed salary and terms):**
     *"Based on the role scope and Vienna market bands, I am targeting €74,000 gross base. If we can agree on €72,000 base — or €69,000 plus a €5,000 sign-on and a written 6-month review — I am ready to sign."*
     Wait for their reply after stating the counter, get final terms in writing before resigning, and reject last-minute counter-offers from a current employer unless the underlying reason you looked is fixed.

### Personal tax-optimization checklist (legal, country-specific)

Before paying avoidable tax each year, walk five legal levers in your own tax home:
1. **Use tax-favored wrappers first** (ISA, 401(k)/IRA, TFSA/RRSP, employer pension match, Austrian *Meldefonds* over punitive non-reporting funds).
2. **Harvest realized losses before year-end** where local rules allow (`## Austria`: same-year offset only, zero carry-forward past 31 December; US/UK/Serbia: verify wash-sale or carry-forward rules).
3. **Avoid unnecessary turnover & dividend drag** (deferring unrealized capital gains compounds pre-tax money; compare accumulating vs distributing funds and foreign WHT reclaim friction).
4. **Claim statutory deductions & credits** (work-from-home flat rates, commuting *Pendlerpauschale*, training costs, family credits like Austrian *Familienbonus Plus*, charitable deductions).
5. **Time large income or exit events across tax years** (splitting freelance invoices, bonuses, or taxable asset sales across December/January when progressive income bands apply).

### Couples, cross-border expats, freelancers & Coast-FIRE bucket math

- **Couples & unequal incomes:** three transparent models — (1) *Proportional joint pot* (each contributes the same % of net income to shared needs/goals, keeping personal accounts separate — prevents resentment when incomes differ `2:1`); (2) *Full pooling* (one household balance sheet with equal personal fun-money allowances); (3) *50/50 split* (fair only when net incomes and unpaid care work are closely matched). Always log **who paid the down payment** on shared property in a written cohabitation or marriage agreement, and review beneficiary/survivor pension rights (unmarried partners often inherit zero by default).
- **Cross-border expats:** check **tax-residency tie-breaker rules** (permanent home, center of vital interests, `183`-day test), **exit taxes** before relocating with unrealized equity/company gains (e.g., Austria *Wegzugsbesteuerung* on shares/GmbH stakes), social-security totalization agreements (so split-country years count toward pension eligibility), and keep long-term savings in the **currency of planned retirement spending** rather than chasing temporary deposit yields.
- **Freelancer / solopreneur tax & SVS provisioning (Austria/EU):** year-3 back-assessments (*Nachzahlung* for income tax + Austrian SVS once initial minimum prepayments reset to actual profit) routinely catch self-employed earners short of cash. Separate cash across three accounts: (1) an *operating account* for client invoices; (2) a dedicated *tax and social-insurance reserve* receiving **`40–50%`** of each paid invoice; (3) a *household account* paid a fixed monthly draw sized to your 12-month floor while keeping `6–12 months` of business and household expenses in liquid cash.
- **Coast-FIRE & Retirement Drawdown Buckets:**
  - *Coast-FIRE number* `= Target_Retirement_Portfolio / (1 + r_real)^years_to_retirement`: supports pausing new retirement contributions *if the assumed net real return holds*, while earnings cover current living costs. *Worked:* age `35` targeting `€750,000` real at age `65` (`30` years, supporting `€2,500/mo` at `4%` withdrawal): at `4%` real effective return, Coast-FIRE today `= 750,000 / 1.04^30 =` **`€231,239`** (at Bear `2%` real -> **`€414,053`** — stress-test the Bear rate before cutting income).
  - *3-Bucket Retirement Drawdown (buffers early-retirement sequence risk):* **Bucket 1** (`1–2 years` of net spending gap in insured cash/T-bills so you avoid selling shares in a downturn); **Bucket 2** (`3–5 years` in short/intermediate government bonds); **Bucket 3** (long-term global equities refilling Buckets 1–2 after up years).
- **Children, education & estate / inheritance planning essentials:**
  - *Child accounts & ownership rules:* an account opened in a child's own legal name belongs **irrevocably to the child** (at age 18 they control 100%, and funds cannot be pulled back for household needs); check local rules on student-aid/scholarship asset tests and family-allowance income caps before moving large sums into a minor's name. Often keeping funds in a dedicated sub-depot in the parents' name preserves flexibility while still compounding in a low-cost global UCITS ETF (`18y` horizon).
  - *Will, beneficiaries & statutory compulsory shares:* verify retirement-account and life-insurance beneficiary designations (they often bypass a will), check local forced-heirship / compulsory shares (e.g., Austrian *Pflichtteil* reserves half of the statutory intestate share for descendants and spouse, `ABGB §§756ff`), and check gift/inheritance tax thresholds early (Austria currently levies `0%` inheritance/gift tax, though gifts above reporting thresholds require *Schenkungsmeldung* to the Finanzamt and property transfers still trigger stepped *GrESt* — see `## Austria`; Germany/UK/US have strict multi-year gift-tax allowances).

### Marriage, divorce and men's asset protection

Set this up before the wedding or the first joint purchase; afterwards most protections need the other side's signature. The law is the same for either sex; the playbook below is written for the man who asked. Which country's rules apply depends on residence (in the EU states taking part in Regulation 2016/1103, couples married from 29 January 2019 — or earlier marriages that make a choice of law on or after that date, Art. 69 — can choose the matrimonial-property law of either spouse's habitual residence or nationality, Art. 22). Austrian detail: `## Austria`.

**Principles that hold in most systems:**
- **Pre-marital, inherited and third-party gifted assets stay yours only while traceable.** Keep them in accounts and depots in your sole name, keep the statement showing their value on the wedding day, and fund no household spending or joint home from them. Mixed into a joint account and spent on shared life, the proof is gone.
- **What is built during the marriage is usually split** (Austria: equitable division of marital use assets and savings; Germany: equalisation of the gain, *Zugewinnausgleich*; US: community property or equitable distribution). Growth of a separate asset can be shared where marital money or the spouse's work went into it.
- **A prenup holds only in the required form and with fair content:** notarial deed where the law requires it (Germany §1410 BGB; Austria for the marital home and savings), full asset disclosure, independent advice for each side, signed weeks before the wedding. German and Austrian courts can set aside one-sided terms, especially against a spouse who left work for children. Typical protective clauses: exclude company shares and their growth, exclude named inheritances and pre-marital depots, fix who keeps the home and at what compensation, settle maintenance as far as the law allows.
- **Debt survives the divorce.** A bank is not bound by the settlement; every co-borrower stays liable in full.
- **Other systems in brief:** Switzerland defaults to participation in acquired property (*Errungenschaftsbeteiligung*); English courts give a fair prenup decisive weight without treating it as binding (*Radmacher v Granatino*, 2010); most US states enforce a written prenup signed voluntarily with fair disclosure, and some accept a voluntary, express written waiver of further disclosure instead (Texas Family Code §4.006). Where you marry, live and own property can each pull in a different law: write the chosen law into the contract.
- **Unmarried couples** have no statutory division, no statutory maintenance and almost no inheritance rights: title decides. A written cohabitation agreement and the land register are the protection.

**Red-flag and protection checklist against a dishonest or gold-digging partner:**
1. **No guarantee (*Bürgschaft*) or co-borrower signature on a partner's loan, lease, car or business debt.** A guarantee is the most common way one partner ends up paying for the other's spending, and it outlives the relationship.
2. **No joint loan for an asset registered in the partner's sole name.**
3. **Title is ownership:** money paid into a flat in the partner's sole land-register (*Grundbuch*) entry is at best a claim; putting the partner on the title as co-owner gives away half. Document each contribution in a signed loan or contribution agreement when the money moves.
4. **Time pressure is the red flag:** a contract produced days before the wedding, at closing, or "sign today at the notary" waits until your own lawyer has read it.
5. **Document continuously:** a dated asset list signed by both at the wedding (accounts, depots, company shares, valuables, debts), bank statements for that day, gift and inheritance contracts naming you alone ("to my son, not to the couple"), receipts for purchases made with separate money; keep copies outside the shared home.
6. **Separate business money:** pay household costs from a declared salary or dividend, never from company accounts; employ a spouse only on a written contract at market pay; make a spouse a shareholder only on purpose.
7. **Watch for asset stripping before a split:** large withdrawals, new debts, transfers to relatives. Read joint statements monthly; set two-signature limits on joint accounts; Austrian law counts assets reduced without consent in the 2 years before filing or before separation, if earlier.
8. **Joint account for shared bills only,** funded monthly by each partner's agreed share (the proportional pot above).

## Buying, selling, planning

Scale care to the sum (`150` buy = 5 lines; car/renovation = full sheet). Anchor on completed sales, count all costs over the full period, and compare with the next-best option. Follow Grill (`<= 2` deciding missing facts): **never quote a price range before exact model, variant, and condition are known** (ask, or show a condition-keyed ladder). Reconcile headline verdicts with sold comps; never invent prices from memory.

### Buying

Name the job in one line, cut options failing hard limits (size, compatibility, delivery, all-in budget), and compare survivors on cost per unit of use.
- **TCO:** separate **total TCO** (`price + buying + running + repairs + financing or cash opportunity cost - resale`) from **annual/per-use TCO** on one consistent financing basis (never double-charge loan interest and foregone cash return on borrowed funds). Benchmark: new US car (`$39,376` MSRP, 5y/75k mi) = `$12,863/yr` (`86c/mi`), led by depreciation `$4,422/yr` (~56% MSRP), fuel `17.3c/mi`, maintenance `11.7c/mi`, insurance `$2,098/yr`, finance `$1,184/yr` (AAA 2026); Germany avg new `EUR 43,530` vs used `EUR 18,600` (ADAC/DAT 2024). Worked: new `30,000` (`15,000` yr-5 resale) vs 3y-old `18,000` (`9,000` resale, `+500/yr` repairs) at `3%` cash cost -> `18,375` vs `13,525` (`306` vs `225/mo`, `+81/mo` for warranty/less wear).
- **Cheap vs dear:** buy cheap/rent for rare use; buy durable/efficient for daily use (`450 + 75*10 = 1,200` vs `650 + 45*10 = 1,100`); buy 1-gen-back for fast-depreciating tech; buy on safety tests for brakes/roofs/child seats; buy used where depreciation is steep and wear visible (cars, bikes, tools), new for hygiene/warranties/batteries.
- **Buy, lease, or rent (cars, GPUs/compute, tools, gear):** `break-even uses = (price - resale + owning costs) / rent per use` (`(400 - 200)/40 = 5` trips). For a lease, add every payment, return fees (km/wear), and only the **non-refundable** part or opportunity cost of a returnable deposit; never judge by monthly payment alone.
  - **Worked GPU buy vs lease vs cloud rent (same-workload simple-cost approximation):** normalize hours to the **same workload** (`cloud_cost_per_local_eq_hr = cloud_rate × (cloud_time / local_time)`) and add cash opportunity cost (`3%/yr` simple approximation; use exact FV/PV for large sums). Local GPU (`€2,400` buy, `€1,000` yr-2 resale -> `€1,400` dep + `€144` cash cost = `€1,544` fixed; `400W` at `€0.30/kWh` = `€0.12/hr`) vs same-speed cloud at `€0.90/hr`: break-even `= 1,544 / (0.90 - 0.12) =` **`1,980` equivalent hours** over 2y (`82.5 hrs/mo`). At `2×` cloud speed (`€0.45`/local-eq hr), break-even rises to **`4,679` hours**. A 24-month lease (`€110/mo × 24 = €2,640`, `€0` resale, `€0.12/hr` power, **assuming `€0` return fees**; any real return fee raises the threshold) beats same-speed cloud only above `2,640 / 0.78 =` **`3,385` hours**, while buying cash beats leasing by **`€1,096`** on this simple basis. Below break-even -> rent cloud; above -> buy local. Shell: `scripts/finman.py purchase item.json`.
- **Bill-cutting assets (solar, heat pump, insulation):** `payback = cost after subsidies / yearly saving`; count only self-used units at retail price + feed-in at feed-in rate, and test a lower-power-price bear case. Worked: `9,000` panels (after subsidies) replace `2,500 kWh` at `0.30` (`750`) + `2,000 kWh` feed-in at `0.06` (`120`) = `870/yr` (`10.3y` payback) -> **`9.67%` initial cash yield** (not IRR); over 20y flat with zero residual, exact **IRR = `7.31%`**.
- **Repair vs replace:** compare different lifespans over a **common horizon with residual values**; annualised check `repair / years bought` vs `(new - old resale)/life - yearly power saving` (`180/3 = 60/yr` vs `650/10 - 30 = 35/yr` -> replace). On renewing contracts, compare post-promo annual totals and calendar notice dates. Get 3 written quotes on one spec; test extended warranties via the insurance rule.
- **Private used buys:** anchor on completed sales (asks are ceilings); price EU 2019/771 (Arts. 3, 10–11: trader 2y guarantee, reducible to a permitted 1y minimum on used goods where national law and contract allow, with a separate 1y baseline defect-presumption clock extendable to 2y under Art. 11(2) — check local law) without erasing domestic private-sale remedies (Austria `ABGB §922`, Germany `BGB §437`; check written exclusions); hold back inspection + first-repair cash; verify VIN/serial, title, and service records in daylight (German police estimate 1 in 3 used cars has a rolled-back odometer, ~`EUR 3,000` inflation, ADAC 2026); pay traceably.

### Selling

Anchor on 5–15 **sold** comps (same model/version/condition/region): set **fast** (25th pct), **normal** (median), **patient** (75th pct). Worked bicycle comps (`520, 560, 600, 610, 680`, median `600`): list `650`, expect `600`, take `540` today, dealer floor `400`.
- **Net by channel:** `seller receipts - platform fee (calculated on the platform's fee base) - shipping/other seller costs - (return/no-show probability x cost)`, then value hours. Local classified `600` cash; eBay US `600 - (600 * 0.136 + 0.40) - 35 = 483` (no buyer shipping/tax); dealer `400`.

```csv
platform,private_seller_fee,buyer_fee,source_notes
eBay US,"13.6% to $7,500 + 2.35% above + $0.40",none,most categories (eBay US 2026)
eBay.de (EEA),0% up to 320 listings/mo (EUR 0.50 above),none,domestic sales (eBay.de 2026)
eBay.co.uk (UK),0% up to 300 listings/mo (ex vehicles),"£0.10 + 7% to £20 + 4% £20-£300 + 2% £300-£4k",baked into displayed price (Dec 2026)
Kleinanzeigen (DE),0% listings & Sicher bezahlen escrow,small escrow fee (Adyen; 14-day release),private sales (Kleinanzeigen 2026)
```

Clearing `600` on eBay US (`13.6% + $0.40` + `35` seller-paid shipping, no buyer shipping/tax) needs **`735.42`** exact (**`736`** clears `>= 600`; `735` clears **`599.64`**); eBay US includes buyer-paid shipping and applicable sales tax in its fee base (at `600` receipts and `6%` sales tax -> `636` fee base, `600 - (636*0.136 + 0.40) - 35 =` **`478.10`**). Sell bulky/cheap locally, small/valuable online, specialist items in specialist channels; sell before peak season or when holding costs accrue. Distinguish occasional private disposal (usually untaxed) from regular resale for profit (business/taxable — check local tax law).
- **Swaps/trade-ins & flipping:** value both sides separately (`2,400 - 300 = 2,100` swap vs `2,000 - 500 = 1,500` separate -> `600` convenience cost). Flipping: `net sale - buy - fees - shipping - repairs - returns`, set markdown dates. Seller fraud: ignore overpayments, payment screenshots, buyer-arranged couriers, off-platform moves — release only on cleared funds.
- **Produce/livestock & titled goods:** align weight/quality/tax/delivery basis from regional market reports (`120` hay bales x `250 kg`: dealer `28` = `3,360` vs winter delivery `45 - 6`, `5%` spoil -> `114 x 39 = 4,446`, `+1,086` for 15h = `72/h`). Titled goods: gather papers, get dealer floor, sell against cleared money with dated bill of sale, deregister same day.

### Willhaben, local classifieds, and everyday deals

Peer-to-peer marketplaces (Willhaben, Kleinanzeigen, Facebook Marketplace, Ricardo, Marktplaats) charge `0%` seller commission on standard private listings:
- **Price ladder from completed sales:** filter active listings by exact model, spec, condition, and region as an upper ceiling, then compute the median and `25th percentile` strictly from **completed sales** (eBay "Sold / Verkauft" or past transaction logs). Keep any **dealer buyback quote** separate as an instant-sale floor. Set ask modestly above the completed median (clean round number), expect the median, and hold the 25th percentile as your private floor.
- **Listing quality & timing:** put exact brand, model, and spec in the title; upload `5–8` daylight photos (serial/wear, box, receipt) and disclose defects upfront. Test evening/weekend posting windows, step price down after 7–10 quiet days, and sell seasonal goods (bikes, skis, AC, GPUs before launches) ahead of the turn.
- **How to respond to low offers:** as seller, skip `50%`-off messages, reply once with one concrete counter (`"€210 works for pickup today"`), and stick to cash or in-app escrow. As buyer, watch fresh (`< 2h`) and stale (`> 21d`) listings and anchor on sold comps, defects, and fast cash pickup.
- **Payment & scam guards:** prefer **in-person cash** (test electronics powered on, check IMEI/serial/battery cycles) or native escrow (Willhaben **PayLivery**, Kleinanzeigen **Sicher bezahlen**). Block phishing links requesting card details to "receive funds", off-platform redirects, fake transfer screenshots, and courier-overpayment pitches; ship only after funds clear inside the official app or bank account.

### Gifts, weddings, and freelance pricing

- **Gifts — budget first:** list every occasion for the year (birthdays, holidays, weddings, children's parties) × people × spend, and fit the total inside `wants`; if it does not fit, cut people or per-gift spend, never the reserve. Worked: `8` people × `2` occasions × `€40` + `3` weddings × `€150` = `€640 + €450 =` **`€1,090/yr`** (**`€91/month`** set aside).
- **Gifts — value to the recipient, not the price:** recipients value bought gifts about `10–33%` below what they cost (Waldfogel, *American Economic Review*, 1993); a higher price did not raise appreciation the way givers expected (Flynn & Adams, 2009), and recipients liked gifts they asked for more than surprises (Gino & Flynn, 2011). Rank options by loss: cash or their own wishlist item (least) → consumables and experiences they named → a guessed object (most). A `€25` thing they mentioned beats a `€100` guess.
- **Gifts — social return:** spend where the relationship and the local norm make it count (close family, a wedding, a milestone); check the norm for that occasion and region (wedding cash often tracks the couple's cost per guest) and state it as a norm, not a rule. Pool with others for one useful item over several small ones. Buy against price history (Geizhals, Idealo, CamelCamelCamel), off-peak or in sales; keep the gift receipt. Answer with the per-gift amount, the pick, and the yearly total in the user's currency.
- **Weddings & major events:** lock the cash ceiling and guest count first (`guests × per-head food/venue` drives `50–65%` of spend), protect the 2–3 items you care about most, drop low-impact extras (favors, printed menus), hold a **`15–20%`** reserve outside contracts, check VAT/overtime/corkage clauses, and pay from cash.
- **Freelance & small-business rate:** `min_billable_rate = (Target Gross Pay + Employer-Eq Social/Tax + Overhead + Software/Insurance + Buffer) / Realistic Billable Hours` (`1,000–1,200` hrs/yr, not `2,000`). Worked: `(€70k + €25k) / 1,100 =` **`€86.36/hr`** floor (`€90+/hr`; `€720+/day`). Prefer fixed-scope or 3-tier options (`30–50%` deposit + written change orders) where value is measurable.

### Negotiating

(1) Turn your alternative into a walk-away number; (2) estimate theirs; (3) anchor targets in sold comps/quotes/defects; (4) open first when you know comps (against an extreme anchor, pivot to their bottom line/alternative and your evidence; Galinsky & Mussweiler, 2001); (5) trade non-price terms and unbundle car price, financing (pre-approved), and trade-in; (6) concede in shrinking steps and stop at walk-away. Worked bicycle: keep ask `650`, expected `600`, private floor `540`, and dealer floor `400` distinct. Never match a total before verifying identity/VIN/completeness in writing.

### A project or an event with a budget

1. **Drivers:** `Cost = fixed + unit cost * units` (rank must/should/nice first). Worked: `1,800` fixed + `65/guest` (`5,050` for 50). On `5,000` cap: `15%` reserve **of plan** leaves `5,000 / 1.15 =` **`4,347.83`** (**`39` guests**); `15%` **of cap** leaves **`4,250`** (**`37` guests**).
2. **Fat-tail reserve:** anchor on finished peers (Flyvbjerg 2006: roads overran 20.4% avg; fat-tailed power laws on coupled tasks, arXiv:2210.01573/2009.14682). Default reserves: `10–15%` modular fixed-price; `20–30%+` old-building renovation / bespoke fixed-deadline events. Worked garden (`13,000` quotes + `25%` = `16,250` vs `15,000` cap -> cut plan to `12,000`).
3. **Cash calendar & commitments:** match stage payments to cash dates (hold back `5–10%` until defects fixed where the contract allows); set the date and budget before signing any non-refundable commitment, lock scarce date-setting items first (read cancellation rules), scaling items last; price changes in writing; fund from savings (loans go through `## Personal finance`).

### Car ownership comparison, renovations & vendor negotiation

- **Car ownership (4-year exact FV wealth cost at `3.0%` effective cash rate):** compound every outflow to Month 48, subtract `€19,000` yr-4 resale for **Cash Buy and Bank Loan only** (lease and Auto-Abo return the car with `€0` resale), and include identical `€250/mo` running costs (`€100/mo` fuel + `€150/mo` insurance/tax/maintenance) across Cash, Loan, and Operating Lease (`€36,000` car; lease pays `€800` wear at Month 48):

| Option | Terms | Yr-4 wealth cost (FV) | PV | Spread vs Cash | When it wins |
|---|---|---|---|---|---|
| **Cash Buy** | `€36,000` upfront + `€250/mo` running | **`€34,241`** (`€673/mo` level eq. at 3%) | `€30,423` | Baseline | Lowest cost when cash stays above reserve |
| **Bank Loan** | `€6k` down + `€30k` @ `6.0%` nom (`€704.55/mo`) + `€250/mo` | **`€36,330`** | `€32,279` | `+€2,089` | APR < after-tax return on freed cash or reserve needed |
| **Operating Lease** | `€4k` down + `€410/mo` + `€250/mo` running + `€800` wear at m48 | **`€38,890`** | `€34,553` | `+€4,649` | Subsidized OEM rate, EV residual-value put, or verified after-tax business edge |
| **Auto-Abo** | `€690/mo` all-in + `€100/mo` fuel | **`€40,203`** | `€35,720` | `+€5,962` | Short `6–18m` bridges where buy/sell friction exceeds the premium |

- **Compare repairs that avoid future costs with personal upgrades:** separate bill-cutting/protective work (roof/waterproofing, insulation + subsidies, end-of-life heating/electrical, light pre-sale refreshes) from personal upgrades (luxury kitchens, pools/saunas, over-improving above neighborhood ceiling). Compare `renovation × 1.25 overrun buffer + disruption` against moving to a renovated home (`buy + sell friction`).
- **Contractor & SaaS contracts:** get `3` itemized quotes on one written scope (materials, VAT, milestones); take annual prepay discounts only with proven fit and capped renewals (`<= CPI` or `3–5%`); trade fast payment or off-peak scheduling for lower price; audit renewals `30–60d` before notice deadlines.

**Final checks:** never quote a range before model/variant/condition are known; anchor on sold comps; price local warranty/inspection/repair and platform fee/tax bases cleanly; verify identity/papers before advising any offer.

## Austria

Use this part when the person is tax resident in Austria (never transplant German rules: allowance, solidarity surcharge, or 10-year property speculation period). Every figure below was read on official pages in December 2026 and carries its source and year; re-check each January with the web, or mark `"2026 rule, check current year"` without it. Follow Grill: confirm at most 1–2 deciding private facts (tax residence and whether the broker/property is Austrian or foreign), or answer conditionally.

### Tax on investment income (KESt)

```csv
income,rate,source
interest on bank accounts and savings books,25%,"BMF, Besteuerung Kapitalerträge, 2026"
"dividends, bond interest, gains on shares, funds and securitized/voluntarily withheld derivatives (unsecuritized derivatives generally fall outside 27.5% under EStG §27a(2)(7) unless an eligible institution withholds—check instrument and withholding treatment, not listing alone)",27.5%,same
"crypto bought after 28 February 2021: gains and current income",27.5%,"BMF, Kryptowährungen, 2026"
```

There is no allowance and no holding period: the first euro of gain is taxed, whether held a day or twenty years. Tax falls on realised gains and on income; an unrealised gain is not taxed, except inside funds (below). **Old stock:** shares and fund units bought by 31 December 2010 are outside this tax when sold (holdings of 1% or more of a company excepted). Without proof of the purchase date, 1 January 2011 is assumed, so keep the old contract notes (BMF, Substanzgewinne, 2026).

**Who collects it** is the practical question, and the answer is the broker, not the product:

| Depot | What happens | What the person must do |
|---|---|---|
| With an Austrian bank or branch that withholds ("steuereinfach") | The bank deducts KESt on each dividend, interest payment and sale and pays it over. The tax is final: this income does not go into the tax return. Foreign withholding tax on dividends is credited by the bank up to 15% under the Auslands-KESt withholding rule (not a treaty rate or a second reclaim; BMF, 2026) | Nothing. Optional: file to offset losses across banks, to use the tariff option, or to credit foreign tax the bank did not |
| With a foreign broker that does not withhold | No Austrian tax is deducted | Every year, declare all capital income on form E 1kv, the supplement to the income tax return E 1, and pay the 27.5% or 25% on assessment. Foreign withholding tax is credited there up to the treaty rate. Deadline: 30 April of the next year on paper, 30 June through FinanzOnline (BMF, Fristen, 2026) |

Before you answer any question about a broker, find out which row it is in: ask the user what their yearly tax statement says, or check the broker's Austrian page. A foreign broker costs nothing extra in tax, but it moves work and risk to the person: records of every purchase price, fund reports, a return each year. For someone who will not do that reliably, a withholding broker is worth a somewhat higher fee.

Worked: `1,000` gain on a share sale: tax `275`, net `725`. Foreign dividend `100` with `30` source WHT and `15%` treaty rate (matching `## Europe and other countries`'s `net_cash` equation): Austria credits `15` and charges `12.50` top-up, leaving **`57.50` before reclaim and `72.50` after** reclaiming the `15` excess from the source country. Look the treaty rate up; do not assume it.

**Tariff option.** A person whose income is so low that the income tax bands (below) give less than 27.5% can ask for assessment at the tariff, but only for all capital income together (BMF, 2026). It pays for students, pensioners with small pensions, or a year without earnings. Compute both.

**Moving a depot** counts as a sale at market value unless the tax claim stays traceable (EStG §27(6)(2); BMF, Substanzgewinne, 2026):
- *Austrian to Austrian (same owner):* instruct the outgoing broker to transmit purchase costs to the new broker (same bank: no tax).
- *Austrian to foreign (same owner):* under EStG §27(6)(2), the owner can instruct the outgoing Austrian institution to notify the competent Finanzamt within one month to avoid a deemed sale.
- *Other cross-border (foreign to foreign, and from 1 July 2026 foreign to Austrian):* the owner notifies the Austrian tax office within one month.
- If the new bank gets no purchase prices, it takes market value less 0.5% for each month since purchase, never below half. Tax withheld on that guess is not final: the person files with the real prices.
- A gift or inheritance is not a sale: show the bank the deed or the inheritance decision so it withholds nothing.

### Losses

- A loss on shares, funds, bonds, derivatives or crypto can be set against gains and dividends taxed at the special rate in the same calendar year (BMF, Verluste aus Kapitalvermögen, 2026).
- Not against interest on bank deposits, not against payouts from private foundations, and not against wages or any other kind of income.
- There is no carry-forward (E 1kv notes: "Ein Verlustvortrag ist nicht zulässig"): a loss not used by 31 December is gone. This makes the year-end check worth doing: a person sitting on a realised gain of 3,000 and an unrealised loss of 2,000 on a holding they no longer want saves 550 by selling the loser before the year ends. Selling only for the tax and buying straight back is a cost and a risk; it is right when the holding should go anyway.
- An Austrian depot bank offsets automatically within the person's own depots at that bank; joint, business and trust depots are excluded. Across two banks, with a foreign depot, and between crypto and other capital income, nothing is automatic: the person files E 1kv and uses the loss-offset option. Since income year 2025 the bank issues a standard tax report on request for this (BMF, 2026).

### Funds and ETFs

Austria taxes a fund's income every year even when the fund pays nothing out. For an accumulating fund, the income kept inside (the "deemed distribution": interest and dividends in full, plus `60%` of the statutory **positive balance** of realised gains, subject to expense, distribution and reporting rules under InvFG §186) is taxed at 27.5% each year, and the amounts already taxed raise the purchase price so that they are not taxed again at sale.

The fund must report these figures to the Austrian reporting office through a tax representative. This splits the world in two:

- **Reporting fund (Meldefonds):** taxed on the real reported figures. With a withholding depot the bank does all of it. With a foreign depot the person looks up the yearly figures per fund at the reporting office (OeKB) and declares them.
- **Non-reporting fund:** taxed on an estimate (90% of the rise in redemption price over the year, with a 10% year-end floor, deemed received on 31 December plus any real distribution; InvFG §186 Abs 2 Z 3), **though §186 also permits proof of actual deemed income**. Check eligibility, the exact ISIN and any OeKB tax report before treating the 10% floor (2.75% of value/yr) as unavoidable.

So: before recommending any fund to an Austrian resident, check that this exact share class ISIN is a reporting fund on OeKB (`my.oekb.at`). Large UCITS ETFs marketed in Austria usually are; US-domiciled ETFs and small specialist funds often are not.

### Crypto

Coins bought after 28 February 2021 fall under the 27.5% regime; older holdings are old stock under the earlier rules (BMF, Kryptowährungen, 2026). Swapping one cryptocurrency for another is not a sale: the purchase cost moves to the new coin. Selling for euros or paying for goods is the taxable event. Mining income and lending/yield rewards (including lending products labelled "staking") are taxed on receipt; only **qualifying consensus staking**, airdrops and hard-fork coins are exempt on receipt with a zero cost basis (taxed in full on sale). Austrian providers must withhold KESt on income arising after 31 December 2023; with a foreign exchange or private wallet, declare on E 1kv. Crypto losses offset other capital income only through the return.

### Income tax bands

```csv
taxable income in euros (2026),rate on that slice
"up to 13,539",0%
"13,539 to 21,992",20%
"21,992 to 36,458",30%
"36,458 to 70,365",40%
"70,365 to 104,859",48%
"104,859 to 1,000,000",50%
"above 1,000,000",55% (until 2029)
```

(USP, Tarifstufen, 2026.) These apply to taxable income after social insurance and allowances; thresholds adjust yearly. Worked: taxable income `40,000`: `8,453 x 20% + 14,466 x 30% + 3,542 x 40% = 1,691 + 4,340 + 1,417 = 7,447` before tax credits. Use the marginal bracket as an **approximation only**—compute tax differences across all brackets crossed and applicable credits. Under applicable collective agreements or contracts, employees commonly receive 14 salaries (13th and 14th taxed more lightly): use the ministry's calculator for net pay from gross, do not multiply by hand.

### Property

**Costs of buying,** as a share of the price unless stated:

```csv
item,rate,source
land transfer tax (GrESt),3.5%,"BMF, Grunderwerbsteuer Steuersatz, 2026"
land register entry of ownership,1.1% plus a filing fee of 85 euros,"oesterreich.gv.at, Nebenkosten, Aug 2026"
land register entry of the mortgage lien,1.2% of the lien,same
agent's commission,"3% plus 20% VAT above a value of 48,448.51 euros; negotiable",same
contract by notary or lawyer,about 1 to 3% by chamber tariff; flat fees are possible,same
```

With an agent and an 80% loan, standard buying costs run roughly 10 to 12% of the price (`3.5% + 1.1% + 3.6% + 1–3% + 0.96%` plus EUR 85 filing fee and bank fees); without an agent, about 6.5 to 8.5%. **Historical temporary register-fee relief (GGG §25a):** waived both register fees up to a 500,000 base (none above 2 million) for main-residence filings reaching the land-register court before 1 July 2026—treat as historical for current filings unless officially extended, and check application, transaction and residence conditions for older filings. Within the family and for gifts/inheritances, GrESt steps apply: 0.5% on the first 250,000, 2% on the next 150,000, 3.5% above (BMF, 2026).

**Selling (ImmoESt).** The gain on a sale is taxed at 30% (EStG §§30, 30a; USP, 2026). The notary or lawyer computes and pays it. Three cases change the bill:

- **Main residence:** exempt only when the seller **gives up the main home** (`Hauptwohnsitzaufgabe`) after living there continuously for at least 2 years from purchase (or completion of construction) to sale, or for **5 continuous years** within the last 10 years; land up to 1,000 m2 included (BMF, 2026). Ask for registration dates, not impressions.
- **Old property** bought before 31 March 2002 (verify last purchase and rezoning facts first): standard flat `4.2%` of proceeds (`14%` deemed gain x `30%`). For qualifying old land rezoned after 1987, §30(4)(1) deems acquisition cost at `30%` of proceeds (`70%` base x `30%` ImmoESt = **`21%` of proceeds**). For a qualifying rezoning after 31 December 2024 (sold after 30 June 2025), the 30% rezoning surcharge increases positive income from rezoned land by 30% (subject to proceeds cap and application date), giving **`27.3%` of proceeds** in the simple all-land deemed-base case. Real gain can be elected if lower.
- **Self-built house:** the building part is exempt if it earned no income in the last ten years; the land part is taxed.

**Letting.** Net rent is added to other income and taxed at the bands above, after interest, running costs and depreciation of the building part. For a buy-to-let sum, compute the tax across the crossed brackets on taxable rent and 30% on the gain at exit. Rents in older buildings can be capped by tenancy law: check which regime the flat falls under before trusting a rent figure.

**Mortgage rules.** The binding lending regulation (KIM-V) ended 30 June 2025. Since then, FMSG (26 February 2025) confirms the same three figures as **supervisory expectations** (not law), recommending exceptions of **no more than 20% of quarterly new lending**: max 90% LTV, max 40% debt service of net income, max 35-year term (check for any newer FMSG/FMA guidance). A bank may deviate, so a refusal on one metric is worth checking at another bank, while the household stress tests in `## Other investments` stay stricter.

### Marriage and divorce (EheG §§ 81–98)

- **Default regime:** separate property during marriage (*Gütertrennung*, ABGB §1237); each spouse owns and owes alone. A *Gütertrennung* contract therefore adds nothing: the EheG division at divorce still applies. What protects is an advance agreement under §97.
- **Divided (§81):** marital use assets (*eheliches Gebrauchsvermögen*: home, furniture, family car) and marital savings (*eheliche Ersparnisse*: savings, securities, investment property built during the marriage), with the debts tied to them, split by equity; courts usually start near `50:50` and weigh contributions including housework and childcare (§83).
- **Excluded (§82):** what a spouse brought in, inherited or received as a gift from a third party; items for one spouse's personal or work use; assets of a business; company shares unless a mere investment. **Exceptions:** a brought-in or inherited marital home is divided when the other spouse or a common child depends on it (§82(2)); marital assets put into a business count at their value (§91(2)); assets reduced without consent, out of line with the couple's way of life, in the 2 years before filing (or before the household ended, if earlier) count (§91(1)).
- **Business owners:** operating GmbH/FlexCo shares stay out, and so does company property. Move no marital savings into the company; draw a documented salary or dividend and spend that.
- **Advance agreements (§97):** on the marital home and on marital savings, a notarial deed (*Notariatsakt*); on other use assets, written form. A court can still deviate on the home when the other spouse or a child could not otherwise cover living needs.
- **Deadline (§95):** the division claim lapses one year after the divorce is final unless recognised by contract or settlement, or filed in court, within that year.
- **Joint debts (§98):** on a timely application within the §95 1-year deadline (also covering agreed debt allocations), the court can name one spouse main debtor and the other default guarantor (*Ausfallsbürge*) toward the creditor; until then the bank holds both in full.
- **Maintenance (*Unterhalt*):** after a fault divorce, the spouse mainly at fault owes maintenance (§66). Court practice, not statute: about `33%` of the payer's net when the other earns nothing, or `40%` of combined net minus the recipient's own income, less a few points per other dependant. Fault-independent maintenance exists for childcare (the law presumes the carer cannot be expected to support themselves until the youngest child turns 5; eligibility can run longer) and after long homemaking (§68a). A consensual divorce (§55a) needs `>= 6` months apart and a written settlement on maintenance, assets and children: that settlement decides most of the money, so negotiate it with your own lawyer.
- **Lebensgemeinschaft:** none of the above; title decides. A partner who shared the household for the last `3` years (with exceptions when serious reasons kept them apart) inherits by law only when no statutory heir takes the estate (§748 ABGB); a 1-year right to stay in the shared home applies under §745 ABGB when they shared the household for `3` years and the deceased was neither married nor in a registered partnership.
- Check the current text on RIS (`ris.bka.gv.at`) before relying on a paragraph number.

### Pension and saving with state support

- **State pension.** Each year adds 1.78% of that year's contribution base to the pension account; revalued yearly, paid in 14 parts (PV, Pensionskonto, 2026). Worked: base 50,000 adds `890/yr` (`63.57` per payment). Monthly base cap `6,930` in 2026. Standard age is 65 (women born H1 1964: 60.5, +0.5 yr per half-year cohort, 65 from 1 July 1968; PV, 2026). **Corridor pension:** `0.425%/month` (`5.1%/yr`) lifelong reduction, with starting age and required insurance months rising by birth cohort from `62 / 480` to `63 / 504` (PV, Korridorpension). **Old-age deferral bonus:** `+5.1%/yr` for **up to 3 years (`15.3%` max)** (PV, Alterspension). Always start from the user's own account statement via ID Austria.
- **Severance fund (Abfertigung neu, BMSVG §§6, 14, 17).** Employer pays `1.53%` of gross pay (including 13th/14th salary; ordinarily the first employment month is contribution-free). Leaving a job does **not** automatically unlock a payout: ordinarily requires **36 contribution months** and a **qualifying end of employment** (check statutory exceptions). Where a right to dispose exists, elect in writing within six months: lump sum taxed at 6%, or transfer to a pension fund/insurer tax-free (and tax-free pension). Count the 1.53% as pay when comparing jobs.
- **Bausparen.** State bonus of 1.5% on contributions in 2026 (oesterreich.gv.at, 2026), up to a yearly cap if held for the minimum term; judge on interest rate and fees.
- **Zukunftsvorsorge.** For 2026: 4.25% bonus on up to 3,817.04 (max 162.22; BMF Steuerbuch, 2026), annuity capital guarantee, 10y lock-in. Compare full costs and past result against the plain alternative after 27.5% tax.
- **Deposits:** covered to 100,000 per person/bank (`## Europe and other countries`).

### Self-employed or company: EPU vs GmbH vs FlexCo

Compute all three on the user's expected profit; the answer flips with the profit level and with how much stays in the business.

- **EPU (*Einzelunternehmen*):** profit taxed at the bands above, after the profit allowance (*Gewinnfreibetrag*, EStG §10, 2026 version; RIS, 2026): `15%` of the first `33,000` (max **`4,950`**) with no investment; above that `13%` of the next `145,000`, `7%` of the next `175,000`, `4.5%` of the next `230,000` (total max `46,400`), only as far as new depreciable fixed assets with a useful life `>= 4` years cover it and stay `4` years (securities qualify only for business years starting after 2029); early exit adds it back to profit.
- **SVS contributions (GSVG):** `26.83%` (pension `18.5%`, health `6.8%`, self-employed provision `1.53%`) plus accident insurance about `12.95/month`, on a base of `551.10` to `8,085` a month (2026; confirm on `svs.at`). The provisional base is the assessed income of the **third preceding year** (GSVG §25a); a founder starts on the minimum. **Catch-up trap:** once the first final tax assessments arrive (often year 2–3), SVS bills the back-dated gap (health excepted for new trade founders' first two calendar years) while current provisional payments rise too. Rule: from month 1, reserve `26.83%` of profit above the minimum base in a separate account, or apply to raise the provisional base before year-end (§25a(5)).
- **GmbH or FlexCo:** corporate tax (KöSt) `23%` (minimum `500/yr`), then KESt `27.5%` on dividends: full payout costs `1 - 0.77 x 0.725 =` **`44.175%`**; retained profit pays only `23%` and compounds inside until paid out. Against the EPU's `48–50%` top bands (`55%` above 1m) plus SVS, the company wins mainly on profit left inside; fixed costs (accounts and *Steuerberater* `~3,000–6,000+/yr`; minimum capital `10,000`, `5,000` paid in) eat the gap at low profit.
- **Managing director's salary:** deductible for KöSt, taxed at the bands. A shareholder-director holding **more than `25%`** falls under GSVG (SVS) when not insured under ASVG as a dependent employee (GSVG §2 — depends on blocking/management control and ASVG employment status); with `25%` or less and no blocking minority, usually under ASVG. Pay salary until its marginal tax plus contributions (which also buy pension) reaches `44.175%`; retain or distribute the rest.
- **FlexCo extras:** employee value shares (*Unternehmenswert-Anteile*: below `25%` of share capital, share in profit and exit, no vote; FlexKapGG §9) transfer in plain written form; ordinary shares move by a deed from a notary or lawyer, no *Notariatsakt* needed (FlexKapGG §12). Confirm the form with a *Steuerberater* or notary.

### Official Austrian sources

Official sources: **bmf.gv.at / FinanzOnline** (KESt, crypto, E 1/E 1kv), **ris.bka.gv.at** (EStG, InvFG, GrEStG, BMSVG), **usp.gv.at / oesterreich.gv.at** (bands, buying costs, severance), **my.oekb.at** (Meldefonds ISIN reports), **pv.at / neuespensionskonto.at** (pensions), **fma.gv.at / oenb.at** (lending, licences).

## Europe and other countries

Money advice is local in four places: tax, tax-sheltered wrappers, state provision, and consumer protection. Everything else (valuation, loans, pricing a sale) travels. First establish tax residency, where the asset or account sits, and earning/spending currency; dual ties need both countries and their tax treaty checked.

### What EU law fixes in every member state

```csv
protection,what it gives,source
deposit guarantee,"EUR 100,000 per depositor per bank; accounts at one bank are added together","Your Europe, bank accounts, 2026"
basic payment account,any legal EU resident may open one in any member state,same
KID for packaged products,"at most 3 pages before you sign: risk on a scale of 1 to 7, four performance scenarios, costs over time in money and in percent","Your Europe, investment products, 2026"
"consumer credit (EUR 200 to 75,000)","one comparable yearly cost figure (APR), a standard information form before signing, withdrawal within 14 calendar days without a reason, early repayment with compensation capped at the interest the lender loses","Your Europe, consumer credit, 2026"
mortgage,"a standard information sheet (ESIS) with the yearly cost figure, at least 7 days to reflect or withdraw, a creditworthiness check, examples of exchange-rate effect for a foreign-currency loan, no forced purchase of the lender's own insurance","Your Europe, mortgages, 2026"
```

How to use them:

- **Count deposits per bank licence, not per app or brand.** Two brands of one bank share one limit; fintechs often use a partner bank whose scheme and country decide. Spread sums above the limit. The guarantee covers deposits, not funds or shares (held apart from the broker's assets, with a much lower investor-compensation scheme for broker failure).
- **UCITS** is the EU's standard retail fund form: diversification rules, separate depositary, redemption on request, cross-border sale. It makes funds comparable, not good (`## Other investments`, "Funds").
- **The KID is why most US-domiciled ETFs cannot be sold to EU retail clients:** they publish none. Use the UCITS equivalent. Read the KID cost table and unfavourable/stress rows; scenarios are a prescribed format, not a forecast.
- **Advisers and sellers must show all costs** pre-trade and yearly, in money and percent, including inducements from product makers — ask for that statement to see what a "free" adviser costs.
- **Check the licence** of any broker, bank, insurer or crypto provider in the national supervisor's and ESMA's public register before sending money; an unregistered firm is not an investment question. Cross-border disputes go free to FIN-NET.

### What differs by country, and where to find it

EU law does not set taxes, pensions or buying costs. Within the Gear 1 budget, pick only the checks this decision needs from these eight (in this priority order) on the tax authority's and the government portal's own pages (search the site in the local language; add the current year):

1. Tax on dividends, interest and gains: rate, allowance, whether a holding period changes it.
2. Who collects it: withheld by a domestic broker, or declared by the person; how a foreign broker changes that.
3. How funds are taxed: on distribution, on sale, or yearly on deemed income; whether foreign funds need a local registration to avoid a penalty regime.
4. Tax-sheltered wrappers and their limits (pension accounts, savings accounts with a cap, insurance wrappers).
5. Loss rules: against what, carried forward or not.
6. Property: transfer tax, notary and register fees, agent's commission, tax on rent and on a sale, exemptions for a main home.
7. The state pension: how it is earned, from what age, where the person's own statement is.
8. Consumer bodies and the supervisor's register.

The pattern from `## Austria` shows what filled-in answers look like. Without web, mark memory figures with their date and ask the user to confirm from their broker's tax statement or last assessment (usually settling points 1–3).

### Serbia

Serbia is not in the EU: none of the protections above apply by law, the deposit limit is lower, and the currency question is real. Law text: the Personal Income Tax Law and the Property Taxes Law, consolidated at paragraf.rs; forms and procedure: the Tax Administration (purs.gov.rs).

```csv
item,rule,source
"dividends, interest and other income from capital",15%,"Personal Income Tax Law Art 64 (consolidated to Sl. glasnik 80/2026)"
interest on dinar savings and on bonds of the Republic or the central bank,exempt,same law Art 65
"capital gains on property, shares, fund units and digital assets",15% on the gain; the purchase price is indexed for inflation,same law Art 72 to 77
exempt transfers,"among others: inheritance in the first line, between spouses and close blood relatives, and assets held at least ten years",same law Art 72a
capital losses,offset against gains; carried forward five years,same law Art 78
gain on a home reinvested in housing,exempt if reinvested within 90 days; refunded if within 12 months,same law Art 79
rental income (letting over 30 days),20% after a flat cost deduction of 25%: 15% of gross rent,same law Art 65v and 65g
yearly extra income tax,"on income above three average yearly salaries: 10%, and 15% above six",same law Art 87 to 89
transfer of property rights,"2.5% of the contract price; the law names the seller as the taxpayer and contracts often pass it to the buyer; not due where VAT applies (new build); first-home buyers exempt for 40 m2 plus 15 m2 per household member","Property Taxes Law Art 24a to 31a (consolidated to Sl. glasnik 94/2024)"
inheritance and gifts,first line of heirs and spouse exempt; second line 1.5%; others 2.5%,same law Art 19 and 21
yearly property tax,"up to 0.4% of the value to RSD 10 million, rising in steps to 2% above RSD 50 million; set by the municipality",same law Art 11
deposit insurance,"EUR 50,000 per depositor per bank, payout starting within 7 business days","Deposit Insurance Agency, 2026"
```

- **Who collects.** A Serbian company or bank that pays a dividend or interest withholds the 15%. Income with no withholding payer (a foreign broker, a private buyer) is self-assessed: the person files. Deadlines in the law: within 30 days of a sale of property or shares, within 30 days after each half-year for other securities, within 120 days after the quarter for digital assets; the annual return by 15 May (Art 92, 95, 100a). A correct rate with a missed filing is still a problem: give the deadline with the number.
- **Residency first.** Residents owe tax on worldwide income; someone living in Austria or Germany who owns Serbian property or shares is usually resident there and needs both countries' rules and their treaty. Ask where they spend the year and where their family lives.
- **Dinar or euro.** The dinar is a managed float against the euro; the National Bank of Serbia key rate was 6.00% in late 2026, well above euro rates. That gap plus tax-exempt dinar savings interest pays for currency risk. Match currency to spending: near-term Serbian spending fits dinars; euro goals or long-term savings if you may leave fit euros or a world fund. Property trades in euros; a euro-indexed loan on a dinar salary is a currency bet the size of the debt.
- **Property deals.** Check the title in the cadastre, that the seller is the registered owner with no liens, and for a new build whether the price includes VAT. Agree in the contract who bears the 2.5%. Use sold prices from the cadastre's register of transactions, not listing prices.
- For inflation use the Statistical Office's own consumer price index, not a euro-area figure.

### Two large systems outside the EU, in brief

**United Kingdom.** Tax year 6 April–5 April. ISAs shelter interest, dividends and gains (annual contribution cap GBP 20,000 across all ISAs; gov.uk, 2026/27). Outside them, gains above GBP 3,000 pay 18% (basic) / 24% (higher); the main home is usually exempt (gov.uk, 2026). Brokers do not withhold tax on gains: report via Self Assessment. A workplace pension with employer contributions comes before both. Offshore funds outside wrappers need "reporting" status, or gains are taxed as income.

**United States.** Citizens and residents owe tax on worldwide income everywhere (many non-US funds are punitive for Americans abroad). Sheltered accounts: 401(k) 2026 employee limit USD 24,500; IRA USD 7,500 (IRS, 2026); take any employer match first. Gains held >1 year pay 0%/15%/20% by income (2025 single: 0% to USD 48,350 taxable income, 20% above USD 533,400); shorter holdings pay ordinary rates; net losses offset up to USD 3,000 of other income a year and carry forward (IRS Topic 409, 2026). Brokers report sales to the tax office and generally do not withhold for residents. State taxes add on top. **Canada:** TFSA shelters growth/withdrawals tax-free (annual room CAD 7,000, CRA 2026); RRSP defers income tax to retirement; outside shelters, 50% of realized capital gains are included in taxable income (verify current CRA inclusion legislation).

### Cross-border dividend withholding tax (WHT) and reclaim friction

Source-country WHT hits dividends before home tax; never drop home tax when computing net cash: `net_cash = gross - source_WHT + reclaim - home_tax_after_allowable_credit` (e.g. 100 gross, 15 source WHT, 0 reclaim, 27.50 home tax with 15 credit -> 72.50 net cash; report unrecoverable foreign tax drag separately). Excess WHT above treaty caps is not creditable, and tax-exempt wrappers (UK ISA, pensions) often cannot reclaim foreign WHT. Treaty rates below are common examples only (not universal — e.g. IRS Table 1 gives 15% for Austria, 10% for Bulgaria/Mexico); always verify the exact source–residence treaty pair, beneficial owner status, and account type.

```csv
country,statutory,common_treaty_example,reclaim_friction_and_drag,source
US,30%,15% example (W-8BEN claims treaty eligibility; rate set by treaty),Irish UCITS ETFs pay 15% US WHT (US-Ireland treaty) + 0% Irish WHT vs 30% non-treaty,IRS Table 1 / Revenue.ie 2026
UK,0% (REIT PID 20%),0%,No ordinary share dividend WHT; zero drag,HMRC / PwC 2026
Switzerland,35%,15% example,20% excess withheld; manual ESTV refund often uneconomic for small stakes,ESTV / PwC 2026
Germany,26.375% (25%+soli),15% example,11.375% excess; slow BZSt reclaim rarely pays on small retail holdings,BZSt / PwC 2026
France,25% corp / 12.8% indiv (CGI 187),15% example (or 12.8%),Custodians often default to 25%; reclaim fees erode small dividends,impots.gouv.fr / PwC 2026
Japan,15.315% listed (<3%) / 20.42% other,10%–15% example,Listed shares usually withheld at 15.315% (2.1% surtax to 2037); tiny excess rarely reclaimed,NTA / PwC 2026
Canada,25%,15% example,Relief at source common via broker form NR301; confirm broker setup,CRA / PwC 2026
Australia,0% franked / 30% unfranked,15% unfranked example,Fully franked dividends pay 0% WHT; check franking % first,ATO / PwC 2026
Netherlands,15%,15% example,Matches 15% treaty cap; zero excess reclaim drag,Belastingdienst / PwC 2026
```

### A country this file does not cover

1. Check only decision-moving items on official sites (tax/finance ministry, central bank, statistics office), inside the Gear 1 budget or the Gear 2 stages.
2. Translate, do not transplant: map local equivalents of `## Personal finance` rungs (dearest debt, insured reserve, sheltered wrapper).
3. Check non-resident rules: account access, land ownership, capital controls, and foreign-account reporting often beat tax rates.
4. Weigh currency and local inflation first in high-inflation currencies; compare after local inflation.
5. Tag every figure with country, year, source, and gaps; name any legally required notary or registered tax adviser.

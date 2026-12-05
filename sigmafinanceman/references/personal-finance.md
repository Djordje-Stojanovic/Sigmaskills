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

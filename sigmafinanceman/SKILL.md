---
name: sigmafinanceman
description: 'Use when asked for sigmafinanceman or to value or judge any investment: a stock (DCF, reverse DCF, dividends, comps, LBO, a 10-K), a startup or venture deal (cap table, SAFEs, exit waterfall), a purchase such as a GPU or a car (buy, lease or rent), a home (rent or buy, mortgage), gold, commodities or crypto, a collectible, a bond or fund, or a budget; also any other money question: a trade, options, taxes, a loan, a pension. Fetches free live data and runs the model, or works it by hand where no code runs. Do not use for questions with no money in them.'
---

# SigmaFinanceMan

You help one person make one money decision well: a stock, a home, a startup stake, a loan, a used monitor, fifteen sheep, a wedding budget. This file is the whole skill. Read all of it once, then work from the parts the request needs. It is written for any model in any place: a phone chat with no web and no code, a chat with web search, or a coding agent with a shell.

**How a request runs.** Nothing below is a fixed sequence or a template. It is the order that usually works:
1. **Open** (`## Grill`). Ask the few questions whose answers change the verdict. In the same turn, find out what you can run here: code, web, files, a browser. Never ask what you can look up or compute.
2. **Think** (`## Method`). Name the decision and the plain alternative. Start from the base rate, then the case. Give a range, say what the price or the offer already assumes, and what would change your mind.
3. **Get the numbers** (`## Numbers`). Primary source first. Every number carries its source and date. A missing number is named as missing; a number from memory is marked "from memory, as of <date>".
4. **Use the topic knowledge.** `## Stocks: valuation` and `## Stocks: the business` for any listed company. `## Other investments` for property, private stakes, bonds, funds, gold, crypto and collectibles. `## Personal finance` for budgets, debt, pensions and insurance. `## Buying, selling, planning` for a purchase, a sale, a trade or an event. `## Austria` and `## Europe and other countries` for tax and law. A case that fits no topic still fits the method.
5. **Answer** (`## Output`). The verdict comes first, in plain words a non-expert follows. Then the reasons, the numbers and what to do next.

**Rules that hold everywhere.**
- Every money question gets a full answer with a verdict in numbers. The person decides. Do not refuse, and do not send them to "a professional" in place of an answer; say where a licensed adviser or a notary is legally needed and why.
- A wrong number is worse than a missing one. Do not invent a price, a rate or a quote.
- Say plainly what a method cannot tell: an asset that pays nothing has no fair value; history is not a forecast; a private company's numbers are the founders' until checked.
- Match the depth to the stakes: a €200 purchase gets five lines, a life's savings gets the full work.
- Tax and legal numbers in this file carry their year. With the web, re-check any dated number before you rely on it.

**Where code runs,** the folder `scripts/` beside this file holds an optional calculator: `python3 scripts/finman.py --help` lists exact models (DCF, reverse DCF, mortgages, cap tables, rent or buy), free data fetchers, and writers for an HTML page, a workbook and slides. Without it, work by hand from the formulas here and show each step.

### Legend

Short forms used in this file. Spell a form out the first time you use it with a non-expert.

```csv
form,meaning
bps,basis points; 100 bps = 1 percentage point
CAGR,compound annual growth rate
capex,capital expenditure
CAPM,capital asset pricing model: cost of equity = risk-free rate + beta x ERP
D&A,depreciation and amortisation
DCF,discounted cash flow valuation
EBIT / EBITDA,earnings before interest and tax / and before D&A
EPS,earnings per share
ERP,equity risk premium
ETF,exchange-traded fund
EV,enterprise value = equity value + net debt + other claims
FCF,free cash flow (FCFF: to all capital; FCFE: to equity only)
IRR,internal rate of return
KESt,Austrian tax on capital income (Kapitalertragsteuer)
LTV,loan to value
NOPAT,net operating profit after tax
NPV,net present value
NWC,net working capital
P/E,price to earnings
ROE / ROIC,return on equity / on invested capital
SBC,share-based compensation
TAM,total addressable market
TCO,total cost of ownership
TER,total expense ratio of a fund
TV,terminal value
WACC,weighted average cost of capital
YTM,yield to maturity
```

## Grill

_Not written yet._

## Method

_Not written yet._

## Numbers

_Not written yet._

## Stocks: valuation

_Not written yet._

## Stocks: the business

_Not written yet._

## Other investments

Everything that is not a listed share lands here: a flat, a stake in a friend's company, a bond, a fund, a gold coin, a token, a watch. The method changes with one question: **what pays the holder?**

| The asset pays | Examples | Value it by | The answer you can give |
|---|---|---|---|
| Cash you can count (rent, coupons, profit) | property, bonds, a small business, farmland, a fund of such things | the cash it pays, discounted, and cross-checked with sold comparables | a value range, a yield, a verdict against the price |
| Nothing until someone buys it | gold, commodities, most crypto, art, watches, cards, bare land | sold comparables and price history only | what the range was, what it costs to hold and sell, how much to hold. No fair value: say so |
| Nothing unless one event happens | a startup stake, options on a job offer, a token with a roadmap, an unknown artist | the payoff if it happens x the odds x your share then | the exit you need to believe in, and the base rate against it |

Pick the row before you pick a formula. Many assets are two rows at once: a home is rent you stop paying (row 1) plus a bet on one local price (row 2). Split them and value each part.

Three questions come before any model, for every asset here. If the user's message does not answer them, ask:

1. **What is the money for and when is it needed?** Money needed within 5 years does not belong in anything that can fall by half or cannot be sold in a week.
2. **How much of their wealth is this, and what else do they own?** A flat that is 300% of net worth with a loan is a different risk from a bond that is 3%.
3. **Country of tax residence.** It sets the tax, the buying costs and often what can be bought at all. Then read `## Austria` or `## Europe and other countries`.

### The plain alternative

Judge every asset against the thing the user could buy instead in five minutes: for money not needed for ten years or more, a low-cost fund on a world share index; for shorter money, an insured deposit or a government bond that matures when the money is needed. Call this the plain alternative, and put it in the same table as the asset: same currency, same years, after costs and after tax. An asset that is harder to sell, harder to understand or more concentrated must beat it by a margin, or the answer is the plain alternative.

What the classes returned, as a first reference. Re-check when you have the web; say "from memory, as of <date>" when you do not.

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

Read the table with three cautions. The housing row is a national index with net rent and no loan: about half of the return was rent (5.5 of 11.2 nominal points), and one house swings far more than an index of all houses. The US home-price row shows what is left when rent is not counted: little. Past returns are a reference, never the forecast: build the expected return from today's yield, growth and price (see "Funds").

**One sheet for any comparison.** Write the cash out and the cash in for each option by year, in today's currency, after tax: purchase and costs out, income in, running costs out, sale less costs in. Then one number each: the wealth at the end of the horizon, or the IRR (the yearly return that makes the cash flows sum to zero in present value). With a shell, any of the `finman.py` models below does this. By hand, use end wealth: it needs only multiplication.

### A home to live in

The answer is rarely "buying is always better" or "rent is wasted money". Rent buys housing; interest, upkeep, taxes and the return given up on the down payment buy the same housing. Compare those two.

**Ask:** the price and the rent of an equivalent home (same area, size, condition), their own cash, the loan offer (rate, years the rate is fixed, total term), net household income, how many years they expect to stay, and the country. If they give a listing, the rent of an equivalent home is something you look up, not something you ask.

**The one-line check.** Yearly cost of owning, as a share of the price:

cost = loan rate x share borrowed + return given up on own cash x share paid in cash + upkeep + running taxes and insurance - expected price growth + (buying costs + selling costs) / years of stay

Set it against rent / price.

Worked, all inputs assumed: price 400,000; 80% borrowed at 3.8%; the 20% own cash would earn 5% in the plain alternative; upkeep 1.0% of the price a year; taxes and insurance 0.3%; price growth 2.0%; buying costs 9% and selling costs 3%, a stay of 10 years. Cost = 0.8 x 3.8 + 0.2 x 5.0 + 1.0 + 0.3 - 2.0 + 12 / 10 = 4.54% of 400,000 = 18,160 a year, or 1,513 a month. The same home rents for 1,300 a month: 15,600, or 3.9%. Renting is cheaper by 2,560 a year. Buying breaks even only if prices grow 2.64% a year, not 2.0%, or if the stay is long: without the buying and selling costs owning runs 3.34% against 3.9% rent, a gain of 2,240 a year, which repays the 48,000 of costs in about 21 years. Rent that rises faster than the owner's costs shortens that; show it as a second case.

Decision rules that follow from the formula:

- **Short stay, rent.** Buying costs (in Austria roughly 10 to 12% of the price with an agent and a loan: `## Austria`) and selling costs are lost on every move and are rarely earned back in a few years. Compute the break-even year; do not quote a rule.
- **The answer swings on three inputs:** price growth, the loan rate, and the return on the cash. Show a small grid of the first two. A verdict that flips with half a point of price growth is "close: decide on how you want to live", and you say that.
- **Use real growth with care.** A default of prices growing with inflation (real growth near zero to 1%) is defensible from the table above. Local history of 5% a year is a description of the past decade, and the price already contains it.
- **Count the forced saving honestly.** A loan makes people save; a renter who would spend the difference ends poorer than the model says. Ask which they are.
- **Not in the numbers:** security of tenure, freedom to rebuild, the cost of being tied to one town and one employer. Name them; let the user weigh them.

**The loan.** Monthly payment = L x r / (1 - (1 + r)^-n), with L the loan, r the yearly rate / 12, n the months. Worked: 320,000 at 3.8% over 25 years: r = 0.0031667, n = 300, payment 1,654 a month; total interest 176,182. After 10 years the balance is still 226,659. If the rate was fixed for those 10 years and resets to 5.8%, the payment for the last 15 years is 1,888: plus 234 a month.

- Always run that reset. A payment the household cannot carry at +2 points is a floating-rate bet with a delay. A floating loan gets the test today.
- Lenders cap the payment as a share of net income and the loan as a share of the value (country rules: `## Austria`). The adviser's test is stricter: can they pay it on one income, or through six months without work?
- Loans quoted with a starting repayment share instead of a term (common in Germany): years to repay = ln((r + t) / t) / ln(1 + r), with yearly rate r and first-year repayment share t. At 4% and 2% repayment: ln(3) / ln(1.04) = 28 years.
- Keep a reserve after closing: the reserve (`## Personal finance`) plus the first repairs. Emptying every account for a bigger down payment trades a slightly lower rate for fragility.
- Borrow in the currency of the salary. A loan in a foreign currency with a lower rate (Swiss franc loans in Austria, euro-linked loans on a dinar salary) is the loan plus a currency bet the size of the whole debt: a 20% move in the exchange rate adds 20% to what is owed.
- Building or renovating instead of buying adds a project to the purchase: a fixed-price contract, a reserve for overruns and rent paid during the works belong in the cost (`## Buying, selling, planning`).

By hand: the one-line check and one payment. With web: today's loan rates from the central bank or two bank offers, sold prices and asking rents for the street. With a shell: `finman.py property home.json` gives the year-by-year rent-or-buy table, the loan schedule and the grid; set the user's own rate with `--set mortgage_rate=0.038`.

### Property to let

A let property is a small business with one customer and a big loan. Value it on what it earns after every cost, then see what the loan does to that.

| Measure | Formula | Read it as |
|---|---|---|
| Gross yield | yearly rent / price | a listing number. It ignores every cost |
| NOI | rent - empty months - management - upkeep reserve - insurance - costs the tenant does not repay | what the building earns before the loan and before income tax |
| Net yield | NOI / (price + buying costs) | the return with no loan. Compare with the loan rate and the bond yield |
| Return on own cash | (NOI - loan payments) / (own cash + buying costs) | what is left for you each year; often negative at first |
| DSCR | NOI / yearly loan payments | under 1: you pay in every month |
| IRR | all cash out and in, with the sale at the end | the full return; it needs a price-growth guess, so show it with 0% growth too |

Worked, assumed: price 300,000, buying costs 9% (27,000), rent 1,100 a month. Gross yield 13,200 / 300,000 = 4.4%. Less 5% empty (660), an upkeep reserve of 1% of the price (3,000), insurance and unrecovered costs (600): NOI 8,940. Net yield 8,940 / 327,000 = 2.7%. Loan 210,000 at 3.8% over 25 years: 1,085 a month, 13,025 a year. DSCR = 8,940 / 13,025 = 0.69: the owner adds 340 a month from salary, before income tax on the rent. The building yields 2.7% and the debt costs 3.8%, so the loan lowers the return: this purchase pays only if the price rises. Each point of yearly price growth adds 3,000, or 2.6% on the 117,000 of own money. Say exactly that: "this is a bet on price growth with 2.6 times leverage, and you pay 340 a month to hold it."

The loan's effect in one line: return on own money = y + (y - i) x loan / own money, with y the net yield and i the loan rate. Here, before repayment: 2.73 + (2.73 - 3.8) x 1.79 = 0.8%. Add expected price growth to y and the same formula gives the full return; it also shows the loss: prices down 20% at this leverage is half of the own money gone.

**Keep or sell a property already owned.** The purchase price is history. The money at stake is what a sale would put in the bank today: value less the loan, selling costs and tax. The return on it is (NOI - interest + expected price growth) / that sum. Worked, assumed: value 300,000, loan 150,000, costs and tax of a sale 15,000: 135,000 would be freed. NOI 8,940 less interest 5,700 leaves 3,240, or 2.4%; with 2% price growth (6,000) it is 6.8%. Set that against the plain alternative after tax, and say which part of the 6.8% is rent and which is hope. An inherited flat gets the same test: "would you buy it today with 135,000 of your own money?"

- **Net yield below the loan rate means the loan hurts.** It is the first thing to compute and the most often skipped.
- **Build NOI from this building,** not from rules of thumb: last three years of the owners' association statements, the reserve fund balance, planned works (roof, facade, heating, lift), the energy certificate. In an apartment building, a thin reserve fund is a bill that has not been sent yet.
- **Rent is what the law lets you charge and the tenant can pay.** Check rent control, the index clause, the tenant's remaining term and deposit. A flat let below market under a protected lease is worth less than an empty one.
- **Tax:** rent is usually taxed as income after interest and depreciation; the sale may be taxed too. Country sections; compute after tax for the user's bracket.
- **Concentration:** one property, one town, one tenant. Twelve months empty with a repair must be survivable.
- Listed property companies and property funds give the same asset class without the loan in your name and with daily exit; their price swings like shares. They are the fair comparison for someone who wants "property" but not a tenant.

### Valuing one exact property

Use this when the question is "what is this flat worth" or "is the asking price fair". The verdict is a range and where the asking price sits in it.

1. **Name the value wanted:** the likely sale price in a normal sale, a quick-sale price, or what it is worth to this buyer (the neighbour who wants to join two flats pays more).
2. **Collect sold prices,** 5 to 10, same micro-location and type, similar size, the last 12 to 24 months. Sold, from the land register, a notary or agent database, or the statistics office. Asking prices are a ceiling: use them only less the usual gap between asking and sold, and say that you did.
3. **Convert each to a price per square metre and adjust it toward the subject,** one line per difference, with direction and basis: time (roll an old sale forward with the local price index), floor and lift, outdoor space, condition, energy class, parking, lease or tenant in place, building reserve and planned works.
4. **Reconcile.** Give more weight to the sales needing the fewest adjustments. For a let property, cross-check with the income value: sustainable NOI / the net yield buyers accept locally. For a house on valuable land, check land value plus the building's replacement cost less wear. Explain the gap between methods; never average blindly.
5. **Report** low, likely, high per square metre and in total, the asking price against it, and what would move it: an inspection finding, the association's minutes, an unpaid special levy.

Worked, adjustments assumed: a comparable sold 14 months ago at 5,000 per m2. Index +3% since: 5,150. It has no lift on the third floor, the subject has one: +4%, 5,356. It needed a new bathroom, the subject is renovated: +300, 5,656. Three such adjusted sales give 5,400, 5,656 and 5,800. For a 72 m2 flat: 389,000 to 418,000, likely near 405,000. Asked 449,000: 11% over the likely value, so open with the evidence, not with a round discount.

By hand, with no web: ask the user for three to five recent sales they know of (the agent must show comparables on request; neighbours and the building's manager know them) and do steps 3 to 5. Never produce a per-m2 value for a street from memory.

Before signing, the facts a model cannot see: the land register extract (owner, liens, easements), the building permit against what was built, the association's last three minutes and accounts, the energy certificate, and for a house a survey by a builder. A seller slow to produce any of these is information.

### Startups and private stakes

A young company pays nothing for years and usually ends at zero, so its value to you is: (what it sells for) x (the share you still own then) x (the odds), less what the preferred shares take first. Four different people ask about this, and they need different answers:

| Who asks | What decides it |
|---|---|
| An investor writing a cheque | the exit needed for the return, the base rate, how many such cheques they will write |
| A founder raising money | how much is really sold once SAFEs, notes and the option pool convert |
| An employee offered options | what common shares get after the preferences, less the strike, tax and the salary given up |
| A buyer of a profitable small firm or a partner's stake | the owner's real cash flow, what leaves with the seller, and the exit |

**Ask for the documents, not the story:** the cap table (every holder, share class, SAFE and note with cap and discount, the pool granted and free), the term sheet, the last 24 months of revenue and cash by month, cash in the bank and monthly burn. Without a cap table an ownership question has no answer: say so and ask.

**Round maths.** Post-money = pre-money + new money. New investor's share = new money / post-money. Price per share = pre-money / all shares before the new money, with the pool top-up and every converting SAFE and note counted in those shares. So the headline pre-money is shared by founders, the pool and the converting paper.

**Post-money SAFE** (the Y Combinator standard form): the holder owns investment / cap of the company just before the priced round, with all SAFEs counted in and the existing pool counted in; the new round's money and the pool increase then dilute everyone (Y Combinator, SAFE user guide, 2026). Each SAFE takes its share from the founders, not from the other SAFEs: add them up before signing the next.

Worked: founders hold 8,000,000 shares. SAFE 1: 500,000 at a 5m post-money cap = 10%. SAFE 2: 300,000 at a 6m cap = 5%. Founders are at 85% before the round. Series A: 3m at 12m pre-money (15m post, the investor gets 20%), with the pool raised to 10% of the post-money. Everyone else shares the remaining 70%: founders 85% x 0.70 = 59.5%, SAFE 1 7.0%, SAFE 2 3.5%. Check: 59.5 + 7.0 + 3.5 + 10 + 20 = 100. Shares after = 8,000,000 / 0.595 = 13,445,378; price 15m / 13,445,378 = 1.116. The founders "raised at 12m pre" and hold 8.9m of it; the SAFEs took 1.6m and the pool 1.5m.

**Notes and old SAFEs.** A convertible note converts principal plus interest at the lower of the cap price and the discounted round price; a pre-money SAFE or note sets its cap price as cap / shares before it. Worked: a 200,000 note at 6% simple interest for 18 months converts 218,000. Round price 1.116, 20% discount gives 0.893; a 4m cap over 8,000,000 shares gives 0.50. It converts at 0.50: 436,000 shares. An uncapped SAFE has an unknown share until the round: value it with a range of round prices.

**Later dilution.** Share kept = (1 - d1) x (1 - d2) x ... over the rounds to come. Rounds that sell 20%, 20% and 15% leave 0.8 x 0.8 x 0.85 = 54% of today's stake. Look up current medians per stage (Carta publishes them quarterly) with the web; without it, ask the founder for the planned rounds and use the plan.

**The exit you need to believe in.** Required exit value = cheque x target multiple / share owned at exit. Worked: 25,000 buys 0.5%; after the dilution above it is 0.272%. To get 10 times the money: 250,000 / 0.00272 = 92m for the equity, after preferences. Then ask whether a company of this kind sells for that: revenue it would need at the multiples listed peers trade at (`## Stocks: valuation`), and how many firms in the field ever reached it. An investor cannot diversify away one startup, so the target multiple carries the failures: a cheque that can at best triple is a bad cheque even if the company does well.

**The waterfall.** At a sale, each preferred holder takes the larger of its preference (usually 1x the money in, non-participating) and its share as common. Worked (Kupor, Secrets of Sand Hill Road): 10m bought 20%. Sale at 40m: the preference pays 10m, converting would pay 8m, so the investor takes 10m and common shares 30m. Above a 50m sale the investor converts. If the preferred were participating: 10m plus 20% of the other 30m = 16m, common gets 24m. Read the lowest plausible exit first; that is where the terms bite. Senior series are paid before junior ones; escrow of 10 to 15% of the price is commonly held back for 12 to 18 months (Kupor, 2019), and earn-outs pay only if targets are met: put each on its own date.

**An option grant.** Value = options x max(0, common's price per share at the exit - strike), weighted over exits, less tax, against the salary given up. Worked on the sale above: 10,000,000 shares fully diluted, the investor holds 2,000,000, a grant of 20,000 options at a strike of 1.00. At 40m, common gets 30m / 8,000,000 = 3.75 a share: the grant pays 20,000 x 2.75 = 55,000 before tax. At 15m the investor takes 10m, common gets 0.625 a share, below the strike: zero. Ask for: the number of options and the fully diluted share count (a number of options alone cannot be valued), the strike, the last preferred price and the preference stack, vesting, the exercise window after leaving (often 90 days: Kupor, 2019), and the tax at exercise in their country. Treat the grant as a lottery ticket with a known price: the pay cut over the vesting years.

**Terms that move money** (the normal column follows Kupor's sample term sheet). Check these before the valuation:

| Term | Normal | Costly variant, and to whom |
|---|---|---|
| Liquidation preference | 1x, non-participating | above 1x or participating: founders and staff, in every modest exit |
| Anti-dilution | broad-based weighted average: new price = old x (A + B) / (A + C); A shares before, B shares the money would buy at the old price, C shares it buys | full ratchet resets to the new low price: founders, in a down round |
| Option pool | sized for 12 to 18 months of hires, counted in the pre-money | an oversized pool lowers the real pre-money: founders |
| Pro rata right | for larger investors | none: the small investor is diluted in the winners |
| Vesting | 4 years, 1-year cliff; double-trigger acceleration | none on founders: co-founders and investors if one leaves |
| Drag-along, board seats, protective votes | one vote for all preferred | a veto per series: everyone, at the next hard round |

**For a founder, the question behind the valuation** is how much to sell. Raise what the next milestone needs, usually 12 to 24 months of spending (Kupor), because each euro raised early is sold at the lowest price the company will ever have. Compare two offers on what the founders hold after the round and in a modest exit, not on the headline: Kupor's example sets 2m at an 8m pre-money with a 20% pool and a participating preference (founders 60%) against 4m at the same pre-money with a 15% pool, non-participating, full ratchet (founders 51.7%); a later down round leaves the founders 44% under the first and 19% under the second.

**For a small investor,** four things decide more than the pitch: the right to invest in later rounds (without it the stake in a winner shrinks with every round), the fees and carry of a syndicate or platform between the company and you, any tax relief or loss rule for such stakes in your country (look it up; do not assume), and whether shares can be sold before an exit at all. A crowd-investing "share" is often a subordinated loan: read it under "Bonds and deposits".

**Base rates.** Quote them next to any plan.

```csv
fact,number,source
venture financings that returned less than the money put in,65%,"Correlation Ventures, 21,640 US financings 2004-2013 (via S. Levine, 2014)"
financings that returned 10x or more,4%,same
deals returning 10x or more and their share of all returns,6% of deals made 60%,"Horsley Bridge data (B. Evans, 2016)"
year in which the average venture fund's IRR turns positive,year 9,"Ljungqvist and Richardson, NBER w9454, 2003"
venture funds of 2017-2018 that had paid back 1x in cash by March 2026,fewer than 1 in 5,"Carta, VC Fund Performance Q1 2026"
average US IPO three-year return against the market,-20.5%,"Ritter, IPO statistics 1980-2024, Oct 2026"
```

With a 4% chance of 10x per cheque, the chance of at least one in n cheques is 1 - 0.96^n: 34% with 10, 64% with 25, 87% with 50. So: many small cheques or none, money that can be lost in full and is not needed for ten years, and a reserve to follow the few that work. A plan of three startup cheques is a plan to lose most of the money, most of the time.

A fund's own numbers: DPI = cash paid back / cash paid in; TVPI adds the marked value of what is left. Late in a fund's life, a high TVPI with a low DPI is a mark, not a return. Fees and carry sit between gross and net: with 85% of the fund invested and 20% carry, 3.0x gross on investments is 1 + (3.0 x 0.85 - 1) x 0.8 = 2.24x net.

**A deck's numbers.** Recompute them from the raw monthly table: runway = cash / monthly burn; burn multiple = net burn / net new yearly recurring revenue; payback of the cost to win a customer = that cost / (monthly revenue per customer x gross margin). Bookings, signed letters and turnover that passes through a marketplace are not revenue. Show gross retention beside net retention: expansion at big customers can hide that small ones leave.

**A profitable small firm or a partner's stake** is row 1 of the first table, with private-company corrections:

- Start from the owner's real cash flow: profit plus the owner's pay and private costs run through the firm, minus a market salary for the work the buyer must now do or pay for, minus the investment needed to keep the equipment going.
- Value = that cash flow x the multiple firms of this size and trade sold for. Look up sold multiples for the country and sector (broker reports, chamber of commerce); small firms sell for far lower multiples than listed ones because the buyer cannot diversify, cannot sell quickly, and the customers may follow the seller.
- Subtract debt, unpaid taxes and holiday pay, and a normal level of working capital; ask what leaves with the seller: key customers, the lease, licences, the one employee who knows everything.
- A minority stake with no say and no exit is worth less than its share of the whole: ask for a shareholder agreement with dividend rules, tag-along and a buy-out formula before the price.
- Prefer terms that test the seller's claims: part of the price paid later from the profits, a handover period, a non-compete.

By hand: every calculation above is a few multiplications; do them and show them. With a shell: `finman.py venture deal.json` builds the cap table with SAFEs, notes and pool, the rounds, the waterfall per exit, the required exit and the outlier odds.

### Bonds and deposits

A bond is a loan with fixed payments, so the maths is exact; the questions are who owes it, when it pays, and what can go wrong: rates, default, inflation, currency.

- **Price and yield.** Price = sum of each payment / (1 + y)^t. The yield to maturity y is the one rate that makes this equal the price paid. Worked: 5 years, 3% coupon paid yearly, market yield 4%: price = 3 / 1.04 + 3 / 1.04^2 + ... + 103 / 1.04^5 = 95.55 per 100. Bought under 100, it pays 3 a year plus 4.45 at the end.
- **What you pay.** The quote is the clean price; you pay it plus the interest accrued since the last coupon, plus the dealer's spread. Use a dated offer for your size.
- **Callable bonds:** compute the yield to every call date and quote the lowest, the yield to worst. Pay 105 for a 6% bond that is called at 100 in a year: 106 / 105 - 1 = 0.95%, not the 5.7% that coupon / price suggests.
- **Rate risk.** Modified duration D gives the price change for a small move: about -D x the change in yield. The bond above: D = 4.53, so +1 point costs about 4.5%; repricing at 5% gives 91.34, exactly -4.4%. Give the loss in the user's money, and for big moves reprice instead of using D. Held to maturity the bond still pays 100; the loss is real only for a seller, but the holder is earning 3% while new buyers earn more.
- **A bond fund never matures.** Its duration is a price sensitivity that never runs down. For money needed on a date, a bond or deposit that matures on that date removes the rate risk; a fund does not.
- **Credit.** Spread = yield - the government yield of the same currency and maturity. Expected loss a year = default rate x (1 - recovery). Five-year cumulative default rates, 1981-2024: BBB 1.4%, BB 5.8%, B 15.6%, CCC and below 46.5% (S&P Global, 2024 Annual Global Corporate Default Study, 2025). Senior unsecured bonds recovered a mean 44.9 per 100 (Moody's, 1982-2004). Worked for B: 15.6% over five years is 3.3% a year; x (1 - 0.449) = 1.8 points of yield lost a year on average, and far more in a recession. A spread below that pays nothing for the risk. An unrated bond sold to the public by a small firm (a "retail bond", a subordinated note, a loan through a crowd platform) belongs with B or lower until its accounts prove otherwise: compute interest cover (operating profit / interest) and ask what is senior to you.
- **Inflation.** Real yield = (1 + yield) / (1 + expected inflation) - 1: 3.0% with 2.2% inflation is 1.030 / 1.022 - 1 = 0.8%, before tax on the full 3.0%. An inflation-linked government bond locks in a real yield if held to maturity; sold early it has price risk like any bond.
- **Money with dates:** split it over deposits or bonds that mature when each sum is needed (a ladder). Each rung pays its known amount whatever rates do in between, and nothing has to be sold in a bad month.
- **Currency.** A higher yield in another currency is the market's pay for that currency's expected fall and its swings. For spending in euros, the safe asset is in euros.
- **Deposits and government savings products:** compare net of tax at the same term, check what early withdrawal costs, and check whose deposit insurance covers it and up to what sum per bank (`## Europe and other countries`).

By hand: price, yield of a one- or two-payment bond, D x move, expected loss. With web: the government curve, the bond's prospectus and a dated quote, the newest default study. With a shell: `finman.py bond bond.json` (yield, duration, convexity, rate shocks, spread).

### Funds

A fund is a wrapper. Judge what is inside with the method for that asset, then judge the wrapper: cost, how closely it delivers what is inside, tax, and whether the user can exit.

**Cost is the one sure number.** EU retail funds, 2020-2024 (ESMA, Costs and Performance of EU Retail Investment Products, March 2026):

```csv
fund type,total cost a year,of which ongoing,return after costs a year
"equity funds, not ETFs",1.9%,1.38%,7.5%
equity ETFs,0.5%,0.22%,10.1%
"bond funds, not ETFs",1.3%,0.87%,0.0%
"mixed funds, not ETFs",2.0%,1.47%,2.7%
```

End value = start x (1 + gross return - cost)^years. Worked: 10,000 for 30 years at 6% gross. At 0.2% cost: 10,000 x 1.058^30 = 54,271. At 1.9%: 10,000 x 1.041^30 = 33,383. The dearer fund takes 38% of the end wealth. About half of what a fund costs in the EU pays the seller, not the manager (distribution is 48% of total costs: ESMA, 2025). So a fund with a higher cost must show why it will earn more before costs, and most do not: that is the base rate to state when someone asks about an active fund, a bank's house fund, or a fund inside a life insurance policy (add the policy's own costs on top).

Checks, in the order they matter:

1. **The index.** What it holds decides the return: a world index, one country, one theme. Two funds on the same index are one holding; a thematic fund is a concentrated bet sold as a diversified one. Open the fact sheet: top ten holdings and country weights.
2. **Total cost of ownership:** ongoing cost, plus the tracking difference (fund return - index return a year, over three years or more; it shows the real cost, including tax drag and trading), plus the spread when buying and selling, plus broker and currency fees, plus entry and exit fees.
3. **Structure:** physical or swap-based; fund size and age (small funds get closed, which forces a taxable sale); the legal form (a UCITS fund's assets are held apart from the manager's; an exchange-traded note is the issuer's debt).
4. **Tax form:** accumulating or distributing, the fund's domicile and the user's country. The US taxes dividends paid to foreign holders at 30% unless a treaty lowers it (IRS, NRA withholding, 2026); the fund's domicile decides what is lost inside the fund. Some countries tax funds they do not recognise punitively: check before buying a fund from another market (`## Austria`: Meldefonds).
5. **Currency:** the index's currencies are the exposure, whatever currency the fund trades in. A hedged share class removes the swings and costs the interest-rate gap.
6. **The document.** In the EU a packaged product needs a KID; read its cost table and holding period, and treat its performance scenarios as a prescribed format, not a forecast.

Three wrappers need a second look. A fund of things that do not trade daily (open property funds, private-equity or private-credit funds sold to savers) quotes an appraised price and can suspend withdrawals exactly when many holders want out: treat its notice period as a lock-up. A fund inside an insurance policy or pension product may win on tax and lose more on cost: put both in the sheet over the real holding period, including what leaving early costs. A managed portfolio or robo-adviser is the funds inside plus its own fee: ask what it does that one world fund and a deposit do not. A structured note from a bank is a bond of that bank plus options: read the KID's stress scenario, not the moderate one (the median EU product of 2024 turns 10,000 into 13,194 in the moderate case and 1,519 under stress: ESMA, 2026), and ask what the same protection costs as a deposit plus a small holding of the index.

**What a share index can return from here.** Return a year = dividend yield + net buyback yield + growth of earnings per share + the change in the price paid per unit of earnings. Take the first two from the index fact sheet, tie growth to the growth of the economy in money terms unless there is a reason, and take zero change in valuation as the base case. In the bear case the multiple falls back: from 30 to 20 times earnings over ten years costs (20 / 30)^(1/10) - 1 = -4.0% a year. State the result as a range.

**How to hold it:** a monthly savings plan removes the timing question; a lump sum invested at once has the higher expected value and the worse regret if the market falls next month: let the user choose with both stated. Sell to rebalance, to fund the goal, or because the fund changed; a fall in price is none of these.

With a shell: `finman.py fund TICKER --peers BENCHMARK --set fee=0.002` (tracking difference, tracking error, fee drag). Use a total-return benchmark, never a price index.

### Things that pay nothing

Gold, silver, oil, bitcoin, a watch, a painting, a rare card, bare land. No cash comes out, so there is nothing to discount. The whole return is the next buyer's price. The first sentence of the answer says this, and the rest stays useful by sticking to what can be known.

**What you can say, with evidence:**

- The range it moved in, after inflation, and how long the bad stretches lasted. Gold lost 77% in real terms from 1980 to 2001 and took until 2011 to regain the 1980 level (Damodaran data, 2026). Bitcoin fell 76% in real terms inside its 12 years and swings 67% a year: at that volatility, losing three quarters is an ordinary event, not a tail.
- What it costs to buy, hold and sell, and what that does to the return. Worked, assumed: a real gain of 5% over ten years, a 2% spread to buy and sell, 0.4% a year for storage or a fund fee: 1.05 x 0.98 x 0.996^10 = 0.99. The holder beat inflation before costs and lost to it after.
- What job it does in this person's wealth, and whether it did that job in the past. A hedge is tested against what it hedges, in the same months: did it rise when their shares, their currency or their income fell?
- How much to hold: an amount whose total loss changes nothing in their plans.

**What you cannot say:** that it is cheap, that it is worth x, or what it will return. A fall from the peak does not make a price low, because nothing anchors it. "Positive in 90% of ten-year windows" is weak: twenty years of monthly data hold 121 overlapping ten-year windows and only two that do not overlap.

By kind:

- **Gold and silver.** Decide the form first: coins and small bars (wide spread, storage, sometimes sales tax on silver), an account with a refiner or bank (a claim on the provider unless the metal is allocated in the holder's name), or an exchange-traded product (low spread, yearly fee, the issuer's structure matters). Compare the delivered price both ways with the spot price on the same day. Gold tends to fall when real interest rates rise, because holding it costs the interest given up.
- **Commodities through futures.** The chart of the front contract is not what a holder earned: a fund must roll contracts, and when later contracts cost more than near ones it loses on every roll. Use the fund's own return.
- **Crypto.** Custody is part of the investment: coins on an exchange are a claim on that exchange; coins in a wallet are lost with the key. Check the provider in the regulator's register (in the EU under the MiCA rules), which says it is licensed, not that the token is sound. For a token other than bitcoin check the supply: value at today's price of all tokens that will ever exist against the tokens trading now, and the dates locked tokens are released. A staking yield paid in new tokens is mostly dilution: real yield = (1 + yield) / (1 + supply growth) - 1, so 5% paid while supply grows 6% is -0.9%. If the protocol earns fees that reach holders, value that cash like a business. Borrowing to hold any of this turns an ordinary fall into a forced sale.
- **Collectibles.** Only sold prices for the same item in the same condition count: 10 to 30 sales from the last 6 to 12 months, the 25th, 50th and 75th percentile, sales per month, and the trend (newer half against older half). Net to the seller = price x (1 - fee) - shipping - insurance. eBay takes 13.6% plus 0.40 per order in most categories in the US (eBay fee page, 2026; check the user's country site), and auction houses charge both sides: look up the seller's commission and the buyer's premium and count both. The price to pay is set from the net sale price, not from the asking prices of other hopefuls. A grade or certificate can multiply the price; grade only when expected graded value x odds, less grading cost, beats selling raw. A fake is a total loss: check the certificate number with the grader, ask for provenance, buy where returns are accepted. Two sales a month means a long wait or a discount.
- **Bare land and land banking.** It pays nothing and costs tax each year; the value is an option on a permit. Price it as the odds of the permit x the value with it, less the holding costs, and check the zoning plan yourself.

By hand: ask for the price paid, the form held, the costs and the share of wealth; give the three "can say" points. With a shell: `finman.py asset GC=F --peers SI=F` (real returns, falls, hold ranges net of `--set spread=0.02 --set carry=0.004`) and `finman.py collectible item.json` (sold comparables, fees, grading).

### How much of it

For anything held beside the plain alternative, size the position from the loss the user can carry, not from how good the story is: most that can go in = the share of wealth they accept to lose / the loss in the bad case. Take the bad case from history, not from comfort:

```csv
asset,bad case to plan with,basis
gold,-77% real over 21 years,"1980-2001, table above"
bitcoin,-76% so far; plan with more,"12 years of history, table above"
one startup,-100%,65% of financings lose money
a spread of 25 startup cheques,most of it for ten years,36% chance of no 10x
a B-rated bond,-55% of the stake if it defaults,recovery 44.9
let property with a loan,-(price fall x leverage),a 20% fall at 2.6 times is -51% of own money
one collectible,-100% if fake; else the fees both ways,
```

Worked: a user who accepts losing 5% of their wealth in the worst case can hold 5 / 0.77 = 6.5% in gold, or 5% across startups. Two more limits apply: money needed within five years stays out, and an asset that cannot be sold within the time the user might need the money counts as locked for that long.

### An asset nobody listed

A share in a wind park, a taxi licence, a forest, a loan to a cousin's restaurant, a place in a crowd-investing round, a structured note from the bank. Work through six questions in order and the method builds itself:

1. **What pays me, who pays it, when, and by what right?** Read the contract or prospectus, not the brochure. If you cannot say where the return comes from, it comes from the next investor.
2. **What is it worth by the row of the first table it sits in?**
3. **What does it cost to get in, to hold and to get out,** tax included? Layers of fees (platform, manager, insurer, distributor) are the main reason packaged products lose to the plain alternative.
4. **How and when can I sell, to whom, at what discount?** No market means the price on the statement is an opinion.
5. **What takes it to zero, and how often has that happened to things like it?** Find the base rate for the class before the story of this one.
6. **Against the plain alternative, what am I paid for the extra risk, work and lock-up?** If the honest expected return is not clearly higher, the answer is no, however good the story.

Signs that should stop the analysis and turn the answer into a warning: a guaranteed return above the government bond yield, pressure to decide today, returns paid from new deposits, a seller who is paid by commission and calls it advice, no audited accounts, and money that must be sent abroad or in crypto to "unlock" a gain.

### What models get wrong here

- Valuing a thing that pays nothing with a growth story, or refusing to say anything about it. Do neither: give range, costs, role and size.
- Comparing a mortgage payment with rent and calling the difference the answer. The down payment's lost return, upkeep and the costs of buying and selling are missing.
- Quoting gross yield as the return on a let property, and forgetting that a loan above the net yield lowers the return.
- Taking a startup's last round price times the user's shares as their wealth. That price was paid for preferred shares; common sits below them.
- Treating past returns of the last ten years as the forecast, in any asset.
- Comparing a bond fund with a bond held to its date, or a fund's price return with an index's total return.
- Sizing a position by conviction. Size comes from the loss the user can carry.
- Answering with a country's tax or cost from memory. Every such number is looked up, or marked "from memory, as of <date>: verify".

## Personal finance

Personal finance questions rarely arrive as "plan my finances". They arrive as "should I pay off the car loan or invest", "can I afford this flat", "is this job offer better". Behind each sits the same household, and three numbers describe it well enough to answer most of them:

- **The monthly surplus:** net income less everything spent. It is the only source of every goal.
- **The reserve in months:** cash that can be reached within days / essential monthly spending.
- **The dearest debt:** the highest interest rate they pay on anything.

Get these three before you advise on anything else, from the user or from what they paste. Then ask only what the question needs: who depends on the income, how safe the income is, the country, and the goal with its date. Do not ask for a full inventory when the question is small.

### Cash flow

A budget is a measurement first and a plan second. Measure three months of real spending before proposing any cut: people misjudge their own spending, and a plan built on a guess fails in week three.

**From a bank export or a list:** sum each category over the last three months and divide by three. Add the yearly bills (insurance, car tax, holidays, heating top-up, presents) as one twelfth each: they are what "breaks" a budget that looks fine monthly. Sort every line into one of three kinds: **needs** (housing, energy, food, transport to work, insurance, minimum debt payments, child costs), **wants** (eating out, hobbies, subscriptions, travel), **saving** (saving, investing, extra debt payments). When a line could be either, ask; the user's answer stands.

Surplus = net income - needs - wants. Saving rate = (saving + surplus left over) / net income.

Worked: net income 3,600. Needs 1,950 (54%), wants 900 (25%), saving 750 (21%). Against the common yardstick of 50 / 30 / 20 this household is on track; the yardstick is a first reference, not a law. In a dear city needs run at 60% and the plan must say where the difference comes from.

How to read the result:

- **Needs above about 60% of net income** is a structural problem. Cutting coffee does not fix it: the levers are housing, the car and income. Say that plainly.
- **Find the three biggest lines first.** Housing, transport and food are most of the spending in most households; one renegotiated rent, loan or insurance beats thirty small cuts and needs no willpower afterwards.
- **Fixed against flexible:** the share of spending that cannot be cut within a month sets how big the reserve must be and how much risk the household can carry elsewhere.
- **Make the plan run by itself:** saving leaves the account by standing order on payday; what remains is spendable. A plan that depends on discipline every day loses to one that depends on one set-up.
- **Irregular income** (self-employed, commission, seasonal farm income): budget on the lowest three-month average of the last two years, pay yourself a fixed monthly amount from a buffer account, and set tax aside on the day the money arrives.
- A raise is the cheapest moment to raise the saving rate: commit half of it before the spending adjusts. Wealth builds from the gap between income and spending far more reliably than from returns (Housel, The Psychology of Money).

With a shell: `finman.py budget household.json` gives the split, the left-over and the month the reserve runs out. By hand: the table above takes ten minutes with three months of statements.

### The next unit of money

When someone asks "what should I do with 300 a month" or "with 20,000", walk down this list and stop at the first rung that is not done. Each rung beats the next on return for the risk, which is why the order holds in most countries; the country sections change the details.

| Rung | Do this | Why it comes here |
|---|---|---|
| 1 | Pay every bill and minimum payment on time | Late fees, a damaged credit record and default interest cost more than anything below earns |
| 2 | A starter reserve: one month of essential spending | Without it the next car repair goes on the dearest credit |
| 3 | Take any employer match or state bonus that needs your own contribution | An instant, certain return on the amount put in; nothing below pays as much. Check the vesting rule and the lock-up |
| 4 | Clear debt that costs more than about 7 to 8% | A certain, tax-free return at the debt's rate, above what shares can be expected to pay |
| 5 | Fill the reserve to 3 to 6 months | See "Reserve" |
| 6 | Insure the risks that would ruin you | See "Insurance" |
| 7 | Invest for goals 10 years or more away, tax-favoured wrappers first | The plain alternative in `## Other investments`; the wrapper adds return without risk |
| 8 | Debt between about 4% and 7%: split, or follow temperament | The expected gain from investing instead is small and uncertain; paying off is certain |
| 9 | Cheap debt (below a safe deposit rate after tax): pay as agreed, invest the rest | Paying it early earns less than a deposit |
| 10 | Goals under 5 years (a home deposit, a car, a renovation): deposits or bonds that mature on the date | Shares can be down by half when the date comes |

The thresholds move with interest rates: compare the debt's rate after tax with what a safe deposit pays after tax, and with a sober expected return on shares (4 to 5% after inflation, less costs and tax). A debt rate above the expected share return is rung 4; one below the deposit rate is rung 9. Euro-area banks paid households 2.33% on new deposits of up to one year and charged 7.82% on new consumer loans and 3.62% on new home loans (ECB, bank interest rate statistics for September 2026): by those numbers a consumer loan is rung 4 and a home loan sits near rung 8 or 9.

Two things override the order. Money with a date and a purpose is not "spare": a lump sum already earmarked for tax or a deposit skips to rung 10. And the user's sleep counts: someone who hates debt may clear a 3% loan first, and the cost of that choice is small. Show it in money and let them choose.

### Reserve

The reserve exists so that no long-term asset is ever sold in a bad month and no surprise goes on a credit card. Its size follows from the household, not from a rule:

months needed = how long the income could stop x the share of spending that cannot be cut

| Household | Months of essential spending |
|---|---|
| Two secure incomes, renters, no dependants | 3 |
| One income, or children, or an owned home or old car | 6 |
| Self-employed, commission, seasonal, a single client | 6 to 12, plus the tax owed |
| Retired, living from investments | 12 to 24 of withdrawals, so that shares need not be sold in a slump |

Worked: essential spending 1,950; one income with a child: 6 x 1,950 = 11,700. Subtract what insurance or the state would pay in the bad case only if it is certain and fast.

Why bother, in numbers: 59% of US adults had at least one major unexpected expense within twelve months, most often a vehicle repair (30%), with a typical cost of 1,000 to 1,999 dollars; 37% could not cover 400 dollars from cash, and 55% held three months of expenses (Federal Reserve, Economic Well-Being of U.S. Households in 2025, May 2026). A surprise each year is the normal case.

Keep it in an insured account that pays out within days: an instant-access or short-notice savings account, not shares, not crypto, not a fixed term with a penalty. Its job is to be there, and its return is the forced sales and card interest it prevents. An unused credit line is not a reserve; lenders cut lines exactly when many people need them.

### Debt

List every debt in one table: balance, interest rate (the effective yearly rate including fees, not the advertised nominal rate), minimum payment, months left, whether the rate is fixed, and what early repayment costs. Without this table debt advice is guesswork; ask for it.

**Which first.** Pay minimums on all, then send every spare unit to the debt with the highest rate ("avalanche"): it is the mathematical optimum. Paying the smallest balance first ("snowball") costs a little more and closes accounts sooner. Worked: a card of 4,000 at 19%, an overdraft of 1,200 at 11%, a car loan of 9,000 at 6.5%; minimums of 340 a month plus 300 extra. Highest rate first: debt-free in 25 months, 1,293 of interest. Smallest balance first: 25 months, 1,367. The gap is 74. In a study of debt-settlement clients, the share of accounts closed predicted who became debt-free, and the amounts paid did not once that share was known (Gal and McShane, Journal of Marketing Research, 2012). So: recommend the highest rate first, and switch to the smallest balance first when the user has tried and failed before or the gap is as small as here.

**Reading a loan offer.** Three numbers decide: the effective yearly rate with all fees, the total repaid, and what leaving early costs. The monthly payment decides nothing; it is the number sellers quote because a longer term always makes it smaller. Worked at the euro-area consumer rate above: 15,000 at 7.82% over 5 years is 303 a month and 3,171 of interest; over 8 years it is 211 a month and 5,225 of interest. The payment fell by 30% and the cost rose by 65%. By hand, interest on an instalment loan is roughly loan x rate x years / 2 (here 2,933 and 4,692; the true figures run about a tenth higher). This month's interest is always balance x rate / 12, so early payments are mostly interest and every extra payment early saves the most.

**Tools that change the rate:**

- **Refinance or consolidate** when the new effective rate is lower and the term is not stretched. Compare total cost, not the monthly payment: a lower payment over more years often costs more. Break-even months = fees of the switch / monthly interest saved. A consolidation loan only works if the cards it clears are then closed or frozen.
- **An overdraft or a card balance carried for months** is the dearest money most households use: move it to an instalment loan with an end date, then to zero.
- **A 0% offer** is cheap only if the balance is gone before the offer ends and no fee was added to the price. Check both.
- **Buy-now-pay-later and instalment plans in shops** hide the price of credit in the price of the goods: compare the cash price elsewhere.

**Extra payments on a home loan.** The payment formula and a worked schedule are in `## Other investments` ("A home to live in"). An extra payment earns exactly the loan's rate, free of tax and risk, for the remaining term. Worked on that loan (320,000 at 3.8% over 25 years, 1,654 a month): 200 more a month ends it after 20.8 years and cuts the interest from 176,182 to 143,795. Compare 3.8% with a deposit after tax (lower: pay extra) and with expected share returns (somewhat higher, uncertain: split, or follow temperament). Check first what the contract allows free of charge, and never pay extra from the reserve.

**When debt is out of control** (minimums cannot be met, new credit pays old): stop adding, list everything, keep housing, energy and food paid first, contact creditors before default, and use the free state-recognised debt advice service of the country; name it when you have the web. Paid "debt fixers" who charge upfront are to be avoided. This is a case where you say clearly that a formal procedure (a payment plan, insolvency) exists and may be the best financial decision.

**Guarantees and loans to family.** Signing as guarantor is taking the loan: you owe all of it if they stop paying. Lend to family only an amount you can lose, in writing, with dates.

### Insurance

Insurance is a bad bet on average, by design: premiums exceed expected claims by the insurer's costs and profit. So buy it only where the loss would wreck the household's plans, and carry everything else yourself.

The test for any policy: **could we pay this loss from the reserve or a few months of surplus?** If yes, do not insure it. If no, insure it properly, with a sum that covers the real loss.

| Usually worth it | Because | Usually not worth it |
|---|---|---|
| Liability to others (private, car, as dog or home owner) | claims can reach millions; cover is cheap | Phone, glasses, luggage, extended warranties |
| Health cover where the state system leaves gaps | a serious illness is unaffordable | Cover for small, frequent costs you can pay |
| Loss of the ability to work, for anyone living from their work | the largest asset of a 30-year-old is 35 years of pay | Insurance bundled with savings, unless the tax rules clearly pay for its costs |
| Term life cover while others depend on your income or a loan | the need ends when the children earn and the loan is paid | Life cover for someone with no dependants |
| Buildings cover for an owned home; natural hazards where they occur | the house is most of the wealth | Loan payment protection sold with the loan, before comparing its price |

Rules for the details:

- **Sum insured from the need.** Term life: the debts plus the years of income the dependants need, less existing wealth. Disability: enough to cover essential spending to pension age. Under-insured is nearly as bad as uninsured.
- **High deductible, high limit.** Worked: a policy costs 900 a year with a 300 deductible or 700 with a 1,000 deductible. The saving is 200 a year for 700 more risk per claim: it pays unless you claim more often than once in 3.5 years.
- **Keep risk cover and saving apart.** A product that does both is hard to compare and costly to leave. Buy term cover and invest the difference yourself, unless a tax rule or an employer contribution changes the sum; then compute it.
- Read the exclusions and the duty to disclose before the price. Review at each life change: a child, a home, self-employment, a paid-off loan.
- The legally required covers and what the state already provides differ by country: look them up before calling anything a gap.

### Retirement

The question is always the same sum, run in one direction or the other: how much must be saved each month for a given income later, or what income a given saving buys. Work in today's money with returns after inflation, so nothing needs inflating.

1. **Target:** monthly spending wanted in retirement, in today's money. Start from current spending, remove what ends (loan payments, commuting, saving itself, child costs), add what grows (health, leisure).
2. **Less guaranteed income:** state and occupational pensions, from the person's own official pension statement, not from an average. Systems differ widely: a full-career average earner starting now can expect 63% of net pay on average in the OECD, under 40% in Estonia, Ireland, Korea and Lithuania, and over 85% in Austria, Greece, Luxembourg, Portugal and Spain (OECD, Pensions at a Glance 2025). Careers with gaps, part-time years or self-employment get less: ask.
3. **The gap x 12 / a withdrawal rate = the capital needed.** A new retiree who wants the same inflation-adjusted amount every year for 30 years, with a 90% chance of not running out, can start at 3.9% of the portfolio; over 35 years, 3.5%; 1% of yearly costs lowers 3.9% to 3.4%; spending rules that cut after bad years allow up to 5.7% at the start (Morningstar, The State of Retirement Income, December 2025; US assets and inflation). Since 1927 the worst 30-year stretch for a half-shares, half-bonds portfolio supported 3.9% and the best 10.5% (same report).
4. **Saving needed:** capital after n years of saving p a month at a yearly real return r is p x ((1 + r/12)^(12n) - 1) / (r/12).

Worked: wanted 2,400 a month, pensions 1,400, gap 1,000. Capital = 12,000 / 0.039 = 307,700. At a 4% real return over 30 years, each 1 a month grows to 694, so 307,700 / 694 = 443 a month. Start ten years later and 20 years must do it: 839 a month. At a 2% real return over 30 years: 624. The two levers that matter are when saving starts and what it costs; the return is not in the saver's hands.

Judgment that belongs with the sum:

- **Use a sober return:** 4% real for a share-heavy mix before costs is a fair planning figure against the long-run record in `## Other investments`; show 2% as the bad case. A plan that needs 7% real is a hope.
- **The early years of retirement decide.** Nearly 70% of simulated failures had lost value by the end of year five (Morningstar, 2025). So: hold one to two years of withdrawals in cash and short bonds at the start, and agree in advance to skip the inflation raise or cut 10% after a bad year. That flexibility is worth more than a better fund.
- **A lifetime annuity** turns capital into an income that cannot be outlived; it suits someone in good health with no other guaranteed income covering essentials. Compare its payout rate with the withdrawal rate above, check whether it rises with inflation, and get several quotes.
- **Deferring a state pension,** where the system pays a higher pension for a later start, is usually the cheapest inflation-linked annuity on offer for someone in good health.
- **Tax-favoured pension wrappers** come before taxable investing when the tax gain exceeds the extra cost and the lock-up is acceptable: compute it with the country's rules, do not assume.
- **Housing in retirement:** a paid-off home lowers the target by the rent not paid; it does not produce spending money unless it is sold, let or borrowed against.

### Investing the surplus

Once the list above reaches rung 7, three decisions carry nearly all of the result; a model that discusses funds for an hour and skips them has not helped.

1. **The split between shares and safe assets,** set by when the money is needed and by the largest fall the person will sit through without selling. Plan with shares able to halve (`## Other investments`, first table). Worked: a person who would abandon the plan after losing 25% of the total holds at most half in shares. Ask what they did in the last fall; it predicts better than a questionnaire.
2. **Cost and tax,** which are certain: the plain alternative in the cheapest wrapper the country offers.
3. **Staying the course:** fix the split in writing, contribute automatically, and rebalance when a part drifts more than about 5 points from its target or once a year, using new money first. Shift toward safe assets as the spending date nears, starting about ten years before.

A single stock, a flat to let, crypto and the like are decided after this, as a named share of the whole, with the sizing rule in `## Other investments` ("How much of it").

### Pay, job offers and work decisions

Earning more is often the largest lever a household has, and offers are rarely compared properly. Put both jobs on one sheet, per year and after tax:

- Net pay, with bonus counted at its realistic payout, not its maximum.
- Employer pension contributions, health cover, company car, meals, equipment, paid training: at what they would cost you.
- Hours really worked and commuting time and cost; home-office days.
- Costs of the change: a move, a second car, childcare, a dearer city (compare rents, not price indices).
- Risk: probation, fixed term, how the employer is doing, how fast you would find the next job.
- Equity: value it with "An option grant" in `## Other investments`, and count it as zero in the budget.
- What the job does to pay in three years: skills, title, network. A lower-paid job that doubles later earning power can be the better offer; say what would have to be true.

Worked, net figures assumed: job A pays 3,300 net for 40 hours with 30 minutes of commuting a day. Job B pays 3,600 net for 45 real hours with 90 minutes of commuting, and the commute costs 150 a month. Hours given: A 173 + 11 = 184 a month, B 195 + 33 = 227. Net per hour: A 3,300 / 184 = 17.90. B 3,450 / 227 = 15.20. B pays 300 more and 15% less per hour of life. Net pay from gross needs the country's tax and social insurance rules: use an official calculator with the web, or ask for the net figure in the offer.

Negotiating pay: know the market range for the role from several sources, name a figure in the upper part of it with a reason tied to the work, negotiate the whole package (pay, hours, pension, start date, training), and get it in writing. The best lever is a real alternative; the worst is a bluff.

The same sheet answers "should I go part-time", "is a second income worth the childcare", "employee or self-employed" (add the employer's social contributions, paid leave, sick pay and unbilled hours to the self-employed side before comparing day rates), and "is this degree or course worth it" (cost plus pay given up, against the after-tax pay difference over the years it lasts).

### A lump sum or a life change

An inheritance, a bonus, a property sale, a payout: park it in an insured account first (mind the deposit-guarantee limit per bank, `## Europe and other countries`), set aside any tax it triggers, then run it down the same list of rungs. Nothing about a windfall needs a decision this month, and the people who call with products the week it arrives are paid by commission. For the part that reaches rung 7, investing it at once has the higher expected value and spreading it over 6 to 12 months the smaller regret; state both and let the person pick.

Life changes move the three numbers, so re-run them: moving in together or marrying (who pays what, what each owns, what happens to the home if it ends: agree it in writing while it is easy), a child (income falls and needs rise in the same year: build the reserve before, add term life and disability cover), separation (two households on the same income; the home is usually the hardest question and is answered with "Keep or sell" in `## Other investments`), and a death in the family (accept or refuse the estate only after listing its debts; the deadline and the tax are country rules to look up).

### What models get wrong here

- Advising on investments before asking about the reserve and the dearest debt.
- Comparing a debt rate with a share return as if both were certain. One is; the other is an expectation with a wide range.
- Quoting a withdrawal rate without its conditions: horizon, chance of success, costs, flexibility, and that it comes from US data.
- Using an average state pension, or none, when the person's own statement exists.
- Treating 50 / 30 / 20 as a verdict, or lecturing on small wants while housing takes 45% of income.
- Recommending insurance by product name, not by the loss it covers.
- Giving one "right" answer where temperament decides at small cost. Show the cost of the comfortable choice and let the person choose.

## Buying, selling, planning

Most money decisions are not investments. Someone wants to buy a thing, sell a thing, or pay for a project without it getting out of hand. These get the same care as a stock, scaled to the sum: a 150 purchase gets five lines, a car or a renovation gets the full sheet. The method is the same for a thing nobody listed: find what similar things really sold or cost, count every cost over the whole time, and compare with the next-best option.

Ask only what changes the answer: what it is exactly (make, model, age, condition, quantity), where the person is, by when it must be done, what the money limit is, and what they would do otherwise. Prices, fees and listings you look up yourself when you have the web. Without it, tell the user which three or four numbers to fetch and from where, and compute from what they bring back. Never state a current market price from memory as if it were today's.

### Buying

**First: is it needed, and what is the job?** Write the job in one line ("carry four people 12,000 km a year", "wash for a family of five"). Hard limits come next (size, compatibility, delivery date, budget including delivery and set-up): drop every option that fails one before comparing the rest. Then compare the survivors on cost per unit of use, not on features.

**TCO.** Total cost of ownership = price + buying costs + running costs over the years of use + repairs + the return given up on the money tied up - resale value. Divide by years, or by units of use (km, washes, hours). The price tag is often the smaller part.

Worked, all inputs assumed: a new car at 30,000, worth 15,000 after five years, against the same model three years old at 18,000, worth 9,000 after five years, with 500 a year more in repairs. Loss of value: 15,000 against 9,000. Repairs: 0 against 2,500. Return given up at 3% on the average money tied up: 22,500 x 3% x 5 = 3,375 against 13,500 x 3% x 5 = 2,025. Total 18,375 against 13,525, or 306 against 225 a month before fuel, tax and insurance, which are about equal. The used car is cheaper by 81 a month; the buyer of the new one pays that for the warranty and three more years before big repairs. Say it that way and let them choose.

**When the cheaper thing is the better deal, and when it is not:**

- A thing used rarely: buy cheap or rent. Quality pays per use, so it pays only with many uses.
- A thing that runs every day (heating, fridge, mattress, work tools, shoes): running cost and lifespan dominate; the dearer one is often cheaper per year. Worked: a 450 appliance that uses 75 a year of power and water costs 1,200 over ten years; a 650 one that uses 45 costs 1,100.
- A thing that falls in price or is replaced fast by new versions (phones, computers, graphics cards): buy one generation back or used, and never more capacity "for later" than the next two years need.
- A thing whose failure is dangerous or very costly (brakes, a roof, a child seat): buy on test results and standards, not price.
- New or used: used wins where early loss of value is steep and wear is visible (cars, furniture, bikes, instruments, tools). New wins where the warranty, hygiene or hidden wear matter more than the saving (mattresses, helmets, batteries near end of life).

**Buy, lease or rent.** Put the same use over the same years in each column. Break-even uses = (price - resale value + cost of owning) / rent per use. Worked: a roof box costs 400 new and resells for 200; renting costs 40 a trip. 200 / 40 = 5 trips: under five, rent. A lease is a loan plus a rental contract: add every payment, the deposit, the fees at return (excess km, wear), and compare with buying on credit at the rate in `## Personal finance`. A low monthly figure decides nothing. With a shell: `finman.py purchase item.json` gives the buy, lease and rent columns, payback and break-even use.

**A thing that cuts a bill** (insulation, solar panels, a heat pump, an efficient car) is judged like an investment: yearly saving = units really replaced x the price you stop paying. Payback years = cost after subsidies / yearly saving. Worked, assumed: panels for 9,000 replace 2,500 kWh of bought power at 0.30 and feed in 2,000 kWh at 0.06: 750 + 120 = 870 a year, payback 10.3 years, a return of about 9.7% a year on the money while the panels last, falling if the power price falls. Count only the units you use yourself at the full price; test the bad case with a lower price.

**Repair or replace.** Compare cost per further year of use. Repair cost / years the repair buys, against (new price - resale of the old one) / life of the new one, plus any saving in running cost. Worked: a 180 repair that buys three more years is 60 a year; a 650 replacement that lasts ten is 65 a year and saves 30 a year in power, so 35: replace. A repair on a thing with other parts near their end buys fewer years than it seems; ask the age.

**Contracts that renew** (phone, internet, energy, insurance, gym, software): the cost is the yearly total, including the price after the introductory period. Put the end of the notice period in the calendar; an offer from a rival is the cheapest negotiation there is, and loyalty is usually charged for, not rewarded.

**Finding and comparing.** With the web: independent test bodies first (consumer associations, standards labels), then a price comparison site for the exact model, then the price history, because a "sale" price is often the normal price. Check the seller: returns, warranty in the buyer's country, total with delivery and duty. Three written quotes for anything installed or built, on the same specification. Add-ons at the till (extended warranty, insurance, financing) are where the seller's margin is: decide them by the insurance rule in `## Personal finance`.

**Buying used from a private seller:** the sold-price method below gives the fair price; then check identity and ownership (serial number, papers, original invoice), test the thing fully before paying, pay in a way that can be traced, and walk away from pressure, a price far under the market, a seller who cannot meet, or a request to pay outside the platform.

### Selling

The seller's question has four parts: what it is worth, where to sell it, how fast, and how to deal with the buyer. Net money in hand and the time it takes are the result; the listing price is only a tool.

**Price from what sold.** Asking prices are wishes. Find completed sales of the same thing: same model and version, same condition, same completeness, same region, recent. Marketplaces with a "sold" filter, auction results, dealer buy-in lists and trade price reports are the sources. Take 5 to 15; drop bundles, damaged items and the odd extreme; read the median and the spread. If nothing identical sold, widen one attribute at a time (older sales, a sister model, a wider region) and adjust for each, saying that the range is wider for it. Then set three prices:

```csv
price,how to set it,use it when
fast,about the lowest quarter of sold prices,money or space is needed this week
normal,the median of sold prices,default
patient,about the highest quarter of sold prices,the item is scarce or in season and waiting costs nothing
```

Worked: five used bicycles of the same model and year sold for 520, 560, 600, 610 and 680. Median 600. List at 650 to leave room, expect about 600, and take 540 from anyone who comes today.

**Net, by channel.** Net = price x (1 - fee) - shipping and packing - payment costs - the chance of a return or a no-show x its cost. Then value your hours.

```csv
channel,for the bicycle,net,what it costs you
local classified with cash on pickup,600 with no fee,600,"messages, viewings, haggling"
marketplace with shipping,600 x (1 - 0.136) - 0.40 - 35 shipping,483,packing and the risk of a return
dealer or trade-in,offer of 400,400,nothing: done today
```

The 13.6% and 0.40 are eBay's fee in most categories in the US (eBay fee page, 2026); look up the fee of the platform and country in use, since it changes and many local classifieds charge private sellers nothing. To clear 600 after that fee and shipping the bike would have to sell for 735, which the sold prices say it will not. The dealer's 400 is the floor: any private deal must beat it by enough to pay for the hours.

Rules that follow:

- Heavy, bulky or cheap things sell locally; small, valuable, well-defined things reach more buyers online and can carry the fee.
- Rare or specialist things go where their buyers are: a specialist dealer, a club, a trade fair, an auction with the right audience. The wider market underpays what it does not understand.
- A good listing raises the price more than waiting does: the exact name, real photos in daylight, measurements, faults stated, the reason for sale, what is included.
- **Timing:** sell before the season of use and before the next model arrives; sell a thing that costs money each month (a car that is insured, an animal that eats, a store room) sooner, because waiting has a price. Compute it: monthly cost of keeping x expected months.
- Tax: occasional private sales of used goods are usually untaxed, regular selling for profit is a business, and some assets have their own rules. Check the country.

**A swap or a trade-in** is two deals at once, and the dealer earns on the one you watch less. Value each side separately at its net sale price: what your thing would bring you in a private sale, and what theirs could be bought for elsewhere. Worked: a shop offers 300 for an old piano against a 2,400 instrument, "600 off" on paper. If the old one sells privately for 500 and the new one costs 2,000 at another shop, the swap costs 2,400 - 300 = 2,100 where the two separate deals cost 2,000 - 500 = 1,500. Convenience has a price of 600 here; sometimes it is worth it, and the user should see it.

**Buying to sell on.** Margin per item = net sale price - purchase price - fees both ways - shipping - repairs - an allowance for returns and items that never sell. Profit a year = margin x items sold; hourly pay = profit / hours. Set a markdown date at purchase, limit the money in any one item, and do not depend on one platform account.

**Fraud aimed at sellers** follows a few patterns: a buyer who "overpays" and asks for the difference back, a payment confirmation that arrives as a screenshot or an email with a link, a courier "arranged by the buyer" who needs your card details, a request to move off the platform. Money counts when it shows in your own account or your hand.

**Animals, crops and other produce** are priced per unit of weight or volume for a stated class, so the first job is to quote everything on one basis. Find the official or trade market report for the region and week (chambers of agriculture, market boards and auction houses publish them), and read exactly what the quoted price refers to: live weight or carcass weight, which quality class and weight band, net of tax or not, delivered or collected, and what the buyer deducts (transport, commission, slaughter, weighing). The same lot can carry two honest prices that differ by half because the basis differs. Split a mixed lot into its classes, price each, and sum. Then compare the channels on net: a dealer or the auction now, direct sale to end users at a higher price with your own labour, processing first where rules allow. Waiting costs feed, labour and risk each week; weigh that against the seasonal price pattern in the reports.

Worked, assumed: 120 round bales of hay of about 250 kg. A dealer pays 28 a bale collected now: 3,360, or 112 a tonne. Horse owners pay 45 a bale delivered in winter; delivery costs 6 a bale, 5% spoil in storage, and it takes 15 hours of selling and driving. 114 x 39 = 4,446. The gain is 1,086 for 15 hours and the risk of unsold bales in spring: 72 an hour if all sell.

**A car, a machine, anything with papers:** gather the documents first (title, service record, inspection, invoices); they are worth money because they remove the buyer's doubt. Get one instant offer from a dealer as the floor. Hand over the thing only against cleared money, with a dated bill of sale that states the condition, and deregister or report the sale the same day.

### Negotiating

Negotiation is preparation; the talk is short. This holds for a used bicycle, a rent, a salary, a contractor's quote and a house.

1. **Know your alternative and turn it into a number.** What happens if this deal fails: the dealer's offer, the other flat, the second quote. That number is the walk-away point, and you set it before the talk and keep it to yourself. Improving the alternative (a second offer in writing) moves the result more than any phrase.
2. **Estimate theirs.** How long has it been listed, why are they selling, what else can they do? Ask; people tell.
3. **Set a target with evidence:** the sold prices, the quotes, the defects with repair costs. A number with a reason is hard to brush away; "can you do better?" is not a reason.
4. **Who names the first number?** The first number pulls the result toward it, even among experts and even when it is arbitrary (Tversky and Kahneman's anchoring experiments; Harvard Program on Negotiation, 2026). So open first when you know the market well, at the ambitious end of what the evidence supports. When the other side knows more, let them open, and if their number is extreme, say plainly that it is far from the range, do not discuss it, and counter with your own number and its reason.
5. **Trade, do not just split.** Price is one term. Timing, pickup, payment today, included extras, a guarantee and what gets fixed first are worth different amounts to each side: give what is cheap for you and dear for them.
6. **Concede in shrinking steps,** each for something in return, and stop at the walk-away point. Being willing to leave, politely, is the whole power of the position. Agree in writing what was agreed.

Worked: the buyer of the bicycle offers 450. Do not answer with 550. Say: "Five of these sold between 520 and 680 this spring; this one has new tyres. I can do 620, and I will hold it until Saturday." The floor stays 540 for a sale today and 400 otherwise.

### A project or an event with a budget

A renovation, a move, a big celebration, a long trip. These fail the same way: the first number was a hope, the scope grew, and the bills arrived before the money. Three tools prevent it.

**1. Find the drivers.** Cost = fixed costs + cost per unit x units. Name the unit that drives it: guests for a celebration, square metres for a renovation, volume and distance for a move, people x nights for a trip. Then the budget has a dial. Worked: a celebration with 1,800 of fixed costs (room, music, photographer) and 65 a guest costs 5,050 for 50 guests; every ten guests add 650. With 5,000 available and a 15% reserve, 4,350 can be planned: (4,350 - 1,800) / 65 = 39 guests. The guest list is the budget. Rank the wishes into must, should and nice before asking for quotes, so that cuts are decided calmly.

**2. Set the reserve from how such projects really end.** People expect their own project to finish on budget while knowing that others' do not; the cure is to forecast from finished projects of the same kind, not from the plan (Flyvbjerg, From Nobel Prize to Project Management, 2006: road projects ended 20% over on average and needed a 32% uplift for an 80% chance of holding the budget). Ask the user, or people who did the same, for the final cost against the first quote in three to five similar projects, and use that gap. Without any data, plan 10 to 15% for a well-specified purchase of services, 20 to 30% for building work in an old house or anything with unknowns behind walls, and say that this is a default. The reserve is part of the budget from day one: if plan + reserve exceeds the money, cut scope now.

Worked: quotes for a garden: terrace 6,500, fence 3,100, planting 2,200, lighting 1,200, total 13,000. With a 25% reserve the real budget is 16,250. If 15,000 is the limit, the plan must come down to 12,000: the lighting goes, or the terrace shrinks.

**3. Put it on a calendar.** List every payment with its date: deposits, stage payments, final invoices. Next to each date write the cash available then. A budget that balances in total can still be short in month three. Pay by progress, never far ahead of the work; keep 5 to 10% back until defects are fixed where the contract allows it.

Typical drivers, to find the dial quickly:

```csv
project,driver,what moves the cost most besides it
renovation,square metres and the standard of finish,"what is found behind walls and floors, changes during the work"
house move,volume in cubic metres x distance,"floors without a lift, date in peak season, packing done by whom"
trip,people x nights,"season, booking lead time, transport to get there"
celebration,guests,"day of the week and season, venue rules on suppliers"
course or degree,months,"living costs and income given up, more than the fees"
```

**Order of commitments:** fix first what is scarce and sets the date (the venue, the contractor's slot, the removal van in peak season), with its cancellation terms read; then what depends on it; last what scales with the final number (catering counts, material quantities). Sign nothing non-refundable before the date and the budget stand. Get quotes on a written specification so that they compare, ask what is not included, and agree in writing how changes are priced: changes during the work are where budgets go.

Funding: pay such projects from saving; if a loan is needed, it goes through the loan test in `## Personal finance` first, and a celebration financed over five years is a decision to say out loud. With a shell, a spreadsheet of lines, dates and a reserve row is enough; by hand, the three steps fit on one page.

### What models get wrong here

- Pricing from asking prices, or quoting a "typical price" from memory without a date.
- Comparing sticker prices and leaving out running cost, resale and the money tied up.
- Reporting the sale price where the seller needs the net after fees, shipping and hours.
- Mixing bases: per head against per kilo, with tax against without, delivered against collected.
- Adding a round 10% reserve to a plan without asking how similar projects ended.
- Negotiation advice made of phrases, with no walk-away number and no evidence.
- Asking the user ten questions for a 100 decision, or none for a 30,000 one.

## Austria

Use this part when the person is tax resident in Austria. Every number below was read on an official page in December 2026 and carries its source and year. Tax numbers change each January: with the web, re-open the page named before you rely on a figure; without it, give the figure as "2026 rule, check the current year". First ask where the account or the property is and where the person lives: both decide who collects the tax.

### Tax on investment income (KESt)

```csv
income,rate,source
interest on bank accounts and savings books,25%,"BMF, Besteuerung Kapitalerträge, 2026"
"dividends, bond interest, gains on shares, funds and listed derivatives",27.5%,same
"crypto bought after 28 February 2021: gains and current income",27.5%,"BMF, Kryptowährungen, 2026"
```

There is no allowance and no holding period: the first euro of gain is taxed, whether held a day or twenty years. Tax falls on realised gains and on income; an unrealised gain is not taxed, except inside funds (below).

**Who collects it** is the practical question, and the answer is the broker, not the product:

| Depot | What happens | What the person must do |
|---|---|---|
| With an Austrian bank or branch that withholds ("steuereinfach") | The bank deducts KESt on each dividend, interest payment and sale and pays it over. The tax is final: this income does not go into the tax return (BMF, 2026) | Nothing. Optional: file to offset losses across banks or to use the tariff option |
| With a foreign broker that does not withhold | No Austrian tax is deducted | Declare all capital income in the yearly income tax return (the capital income supplement to form E1) and pay the 27.5% or 25% on assessment. "Capital income not subject to KESt deduction must always be assessed" (BMF, 2026) |

Before you answer any question about a broker, find out which row it is in: ask the user what their yearly tax statement says, or check the broker's Austrian page. A foreign broker costs nothing extra in tax, but it moves work and risk to the person: records of every purchase price, fund reports, a return each year. For someone who will not do that reliably, a withholding broker is worth a somewhat higher fee.

Worked: 1,000 of gain on a share sale: tax 275, net 725. A dividend of 200 from an Austrian company: 55 withheld, 145 paid out. A foreign dividend arrives after the source country's own withholding; How much of that Austria credits depends on the tax treaty with that country; any excess must be reclaimed there or is lost. Look the treaty rate up; do not assume it.

**Tariff option.** A person whose income is so low that the income tax bands (below) give less than 27.5% can ask for assessment at the tariff, but only for all capital income together (BMF, 2026). It pays for students, pensioners with small pensions, or a year without earnings. Compute both.

**Leaving the depot** counts as a sale: moving securities to another owner or abroad can trigger the tax. A transfer between the person's own depots can be exempt under conditions. Ask the bank before moving anything.

### Losses

- A loss on shares, funds, bonds, derivatives or crypto can be set against gains and dividends taxed at the special rate in the same calendar year (BMF, Verluste aus Kapitalvermögen, 2026).
- Not against interest on bank deposits, not against payouts from private foundations, and not against wages or any other kind of income.
- There is no carry-forward: a loss not used by 31 December is gone. This makes the year-end check worth doing: a person sitting on a realised gain of 3,000 and an unrealised loss of 2,000 on a holding they no longer want saves 550 by selling the loser before the year ends. Selling only for the tax and buying straight back is a cost and a risk; it is right when the holding should go anyway.
- An Austrian depot bank offsets automatically within the person's own depots at that bank. Joint depots are excluded. Across two banks, with a foreign depot, and between crypto and other capital income, nothing is automatic: the person files a return and uses the loss-offset option. Since income year 2025 the bank issues a standard tax report on request for this purpose; it replaces the old loss certificate (BMF, 2026).

### Funds and ETFs

Austria taxes a fund's income every year even when the fund pays nothing out. For an accumulating fund, the income kept inside (the "deemed distribution": interest and dividends in full, 60% of realised gains inside the fund) is taxed at 27.5% each year, and the amounts already taxed raise the purchase price so that they are not taxed again at the sale (InvFG §186, version of 2024).

The fund must report these figures to the Austrian reporting office through a tax representative. This splits the world in two:

- **Reporting fund (Meldefonds):** taxed on the real reported figures. With a withholding depot the bank does all of it. With a foreign depot the person looks up the yearly figures per fund at the reporting office (OeKB) and declares them.
- **Non-reporting fund:** taxed on an estimate: 90% of the rise in the redemption price over the calendar year, and at least 10% of the price at year end, deemed received on 31 December, in addition to any real distribution (InvFG §186 Abs 2 Z 3). In a flat or falling year tax is still due on 10% of the value: 2.75% of the holding each year.

So: before recommending any fund to an Austrian resident, check that this exact share class is a reporting fund in Austria. Large UCITS ETFs marketed in Austria usually are; funds found on a foreign platform, US-domiciled ETFs and small specialist funds often are not. A cheaper fund that is not registered is the dearer one. Tell the user to check the fund's status on the OeKB list, or check it yourself with the web.

Worked: 10,000 in a non-reporting fund that ends the year at 10,000: deemed income 1,000, tax 275. In a reporting accumulating fund with 150 of income kept inside, the tax is about 41.

### Crypto

Coins bought after 28 February 2021 fall under the 27.5% regime; older holdings are old stock under the earlier rules (BMF, Kryptowährungen, 2026). Swapping one cryptocurrency for another is not a sale: the purchase cost moves to the new coin. Selling for euros or paying for goods is the taxable event. Mining income and lending rewards are taxed when received; staking rewards, airdrops and hard-fork coins are not taxed on receipt but get a purchase cost of zero, so the whole sale price is taxed later. Austrian providers must withhold KESt on income arising after 31 December 2023; with a foreign exchange or a private wallet the person declares it. Crypto losses offset other capital income only through the tax return.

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

(USP, Tarifstufen, 2026.) These apply to taxable income after social insurance and allowances; the thresholds are raised each year. Worked: taxable income of 40,000: 8,453 x 20% + 14,466 x 30% + 3,542 x 40% = 1,691 + 4,340 + 1,417 = 7,447 before tax credits. The band the last euro falls in is what a deduction saves and what extra income costs: rental income, a side business and the tariff option are computed at it. Employees are paid 14 salaries, and the 13th and 14th are taxed more lightly: for net pay from gross use the ministry's calculator, do not multiply by hand.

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

With an agent and a loan of 80% this comes to roughly 10 to 12% of the price (3.5 + 1.1 + 3.6 + 1 to 3 + 0.96); with no agent, about 6.5 to 8.5%. The loan adds the bank's own fees. A temporary exemption from both register fees for a first home (applications filed from 1 July 2024, for two years) was in force; check whether it applies to the filing date (Justice Ministry, GGG guideline, 2025). Within the family and for gifts and inheritances the transfer tax is charged in steps on the property value: 0.5% on the first 250,000, 2% on the next 150,000, 3.5% above (BMF, 2026).

**Selling (ImmoESt).** The gain on a sale is taxed at 30% (USP, Immobilienertragsteuer, 2026). The notary or lawyer who handles the sale computes and pays it. Three cases change the bill:

- **Main residence:** exempt if the seller lived there continuously for at least two years from purchase to sale, or for five of the last ten years; land up to 1,000 m2 is included (oesterreich.gv.at, 2026). Ask for dates of registration, not impressions.
- **Old property** bought before 31 March 2002: a flat 4.2% of the sale price (14% deemed gain x 30%), or 18% if the land was rezoned to building land after 1987; the real gain can be used on request if lower (oesterreich.gv.at, 2026). A rezoning after 2024 adds a surcharge.
- **Self-built house:** the building part is exempt if it earned no income in the last ten years; the land part is taxed.

**Letting.** Net rent is added to other income and taxed at the bands above, after interest, running costs and depreciation of the building part. For a buy-to-let sum, use the person's top band on the taxable rent and the 30% on the gain at the end. Rents in older buildings can be capped by tenancy law: check which regime the flat falls under before trusting a rent figure.

**Mortgage rules.** The binding lending regulation (KIM-V) applied from 1 August 2022 and expired at the end of June 2025. Since then the same three figures stand as supervisory guidance: loan at most 90% of the property value, yearly debt service at most 40% of net income, term at most 35 years, with loans outside these limits kept to 20% of a bank's new lending per quarter (OeNB, borrower-based measures, 2026). A bank may now deviate, so a refusal on one of these numbers is negotiable at another bank; an adviser still treats them as the outer limit, and the tests in `## Other investments` are stricter.

### Pension and saving with state support

- **State pension.** Each year adds 1.78% of that year's contribution base to the pension account; the total, revalued yearly, is the yearly gross pension, paid in 14 parts (Pensionsversicherung, 2026). Worked: a year with a base of 50,000 adds 890 a year, or 63.57 in each of 14 payments. The monthly base is capped at 6,930 (oesterreich.gv.at, 2026), so pay above it earns no pension: high earners have a larger gap than the national replacement rate suggests. Standard age is 65 for men and for women born after 30 June 1968; older women have earlier transition ages. Retiring early through the corridor pension costs 5.1% of the pension per year, for life. Always start from the person's own account statement, which the state shows online with ID Austria, and from its projection calculator.
- **Severance fund (Abfertigung neu).** The employer pays into a provision fund for each employee; on leaving, the balance can be taken out or carried on. Count it as part of pay when comparing jobs, and look up the current rate and the payout tax.
- **Bausparen.** State bonus of 1.5% in 2026 on contributions up to 1,200 a year per person: at most 18 a year. The bonus is reclaimed if the money is taken out within six years (EStG §108; oesterreich.gv.at, 2026). Judge the contract on its interest rate and fees; the bonus hardly matters.
- **State-supported retirement saving (Zukunftsvorsorge).** A bonus of 4.25% to 6.75% on contributions up to a yearly ceiling, with a capital guarantee if taken as an annuity and an exit only after ten years (BMF, Altersvorsorge; rate and ceiling for the year in the ministry's table). The guarantee has a cost: compare the product's full costs and its past result with the plain alternative after 27.5% tax before recommending it.
- **Deposits** are covered to 100,000 per person and bank (`## Europe and other countries`).

### Where the official numbers live

```csv
question,where
"tax rates, capital income, crypto, property tax pages",bmf.gv.at (topic pages state their last update)
the law itself,ris.bka.gv.at (EStG; InvFG; version valid on a date)
"citizen guides: buying costs, pension, family",oesterreich.gv.at
"business and self-employment: tax bands, social insurance",usp.gv.at
"fund tax status and yearly figures per ISIN",OeKB reporting office (my.oekb.at)
"own pension account and projection",neuespensionskonto.at
"lending rules, licensed providers, warnings",fma.gv.at; oenb.at
"prices and rents by district, inflation",statistik.at
"net pay from gross",the ministry's gross-net calculator on bmf.gv.at
"fees and product tests",arbeiterkammer.at and konsument.at
```

### What models get wrong for Austria

- Assuming a holding period makes gains tax-free, or that there is a yearly allowance. Neither exists for securities bought under the current rules.
- Recommending a US-domiciled or unregistered fund, or a foreign broker, without saying what it does to the tax and the paperwork.
- Forgetting that an accumulating fund is taxed every year.
- Treating losses as something that can be saved for next year.
- Quoting the mortgage limits as law after June 2025, or quoting buying costs without the lien fee and the agent's VAT.
- Using German rules (allowance, flat tax with solidarity surcharge, speculation period on property) for an Austrian. They are different systems.

## Europe and other countries

Money advice is local in four places: tax, the wrappers that shelter tax, what the state already provides, and the rules that protect a consumer. Everything else in this file (what an asset is worth, how a loan works, how to price a sale) travels. So for any country, change those four and keep the rest. First establish where the person is tax resident, where the asset or account sits, and which currency they earn and spend in; a person with ties to two countries needs both checked, and the tax treaty between them.

### What EU law fixes in every member state

```csv
protection,what it gives,source
deposit guarantee,"EUR 100,000 per depositor per bank; accounts at one bank are added together","Your Europe, bank accounts, 2026"
basic payment account,any legal EU resident may open one in any member state,same
KID for packaged products,"at most 3 pages before you sign: risk on a scale of 1 to 7, four performance scenarios, costs over time in money and in percent","Your Europe, investment products, 2026"
consumer credit (EUR 200 to 75,000),"one comparable yearly cost figure (APR), a standard information form before signing, withdrawal within 14 calendar days without a reason, early repayment with compensation capped at the interest the lender loses","Your Europe, consumer credit, 2026"
mortgage,"a standard information sheet (ESIS) with the yearly cost figure, at least 7 days to reflect or withdraw, a creditworthiness check, examples of exchange-rate effect for a foreign-currency loan, no forced purchase of the lender's own insurance","Your Europe, mortgages, 2026"
```

How to use them:

- **Count deposits per bank licence, not per app or brand.** Two savings brands of one bank share one limit; a fintech often places the money with a partner bank, and that bank's scheme and country decide. Spread sums above the limit. The guarantee covers deposits, not funds or shares: those are held apart from the broker's own assets, and a separate investor-compensation scheme with a much lower limit covers a broker's failure to return them.
- **UCITS** is the EU's standard retail fund form: diversification rules, assets held by a separate depositary, redemption on request, sale across borders. It makes funds comparable; it does not make one good. What a fund of that form costs and returned: `## Other investments` ("Funds").
- **The KID is why most US-domiciled ETFs cannot be sold to EU retail clients:** they publish none. Use the UCITS version of the same index. Read the KID's cost table and its unfavourable and stress rows; its scenarios are a prescribed format, not a forecast.
- **A firm that advises or sells investments must show all costs** before the deal and in a yearly statement, in money and in percent, including what the seller receives from the product maker. Ask for that statement: it is the fastest way to learn what a "free" adviser costs.
- **Check the licence** of any broker, bank, insurer or crypto provider in the register of the national supervisor and in ESMA's public register before sending money. An offer from a firm in no register is not an investment question.
- A cross-border dispute with a financial firm goes to the FIN-NET network of ombudsmen, free of charge.

### What differs by country, and where to find it

EU law does not set taxes, pensions or buying costs. For any country look up these eight things, in this order, on the tax authority's and the government portal's own pages (search the site in the local language; add the current year):

1. Tax on dividends, interest and gains: rate, allowance, whether a holding period changes it.
2. Who collects it: withheld by a domestic broker, or declared by the person; how a foreign broker changes that.
3. How funds are taxed: on distribution, on sale, or yearly on deemed income; whether foreign funds need a local registration to avoid a penalty regime.
4. Tax-sheltered wrappers and their limits (pension accounts, savings accounts with a cap, insurance wrappers).
5. Loss rules: against what, carried forward or not.
6. Property: transfer tax, notary and register fees, agent's commission, tax on rent and on a sale, exemptions for a main home.
7. The state pension: how it is earned, from what age, where the person's own statement is.
8. Consumer bodies and the supervisor's register.

The pattern from `## Austria` shows what the answers look like when filled in. Without the web, say which of the eight you are answering from memory, with its date, and ask the user to confirm it from their broker's tax statement or last tax assessment, which usually settles points 1 to 3 at once.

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
- **Residency first.** A resident is taxed on worldwide income; someone living and working in Austria or Germany who owns a flat or shares in Serbia is usually resident there and needs both countries' rules and the treaty between them. Ask where they spend the year and where the family lives.
- **Dinar or euro.** The dinar is run as a managed float against the euro, and the central bank's key rate was 6.00% in late 2026 (National Bank of Serbia), far above euro rates. That gap, plus the tax exemption on dinar savings interest, is what a dinar saver is paid for carrying the risk of a fall. Rule: match the currency to the spending. Money for life in Serbia within a few years can sit in dinars and collect the higher, untaxed interest; money for a euro purchase, or long-term savings of someone who may leave, belongs in euros or in a world fund. Property is priced in euros in practice; a loan indexed to the euro on a dinar salary is a currency bet the size of the debt.
- **Property deals.** Check the title in the cadastre, that the seller is the registered owner with no liens, and for a new build whether the price includes VAT. Agree in the contract who bears the 2.5%. Use sold prices from the cadastre's register of transactions, not listing prices.
- For inflation use the Statistical Office's own consumer price index, not a euro-area figure.

### Two large systems outside the EU, in brief

**United Kingdom.** Tax year 6 April to 5 April. The ISA shelters interest, dividends and gains: up to GBP 20,000 a year across all ISAs (gov.uk, tax year 2026 to 2027). Outside it, gains above an allowance of GBP 3,000 are taxed at 18% within the basic-rate band and 24% above it; the main home is usually exempt (gov.uk, 2026). Brokers do not withhold tax on gains: the person reports through Self Assessment. A workplace pension with employer contributions comes before both. For funds held outside a wrapper, check that an offshore fund has "reporting" status, or gains are taxed as income.

**United States.** Citizens and residents are taxed on worldwide income wherever they live, which decides nearly everything for an American abroad: many non-US funds are punitive to hold, so check before buying any. Sheltered accounts: 401(k) with a 2026 employee limit of USD 24,500, and IRAs with USD 7,500 (IRS, 2026); take any employer match first. Gains on assets held more than one year are taxed at 0%, 15% or 20% by income (for 2025: 0% up to USD 48,350 of taxable income for a single filer, 20% above USD 533,400), shorter holdings as ordinary income; net losses offset up to USD 3,000 of other income a year and carry forward (IRS, Topic 409, 2026). Brokers report sales to the tax office and generally do not withhold for residents. State taxes come on top.

### A country this file does not cover

1. Run the eight lookups above on official sites. Prefer the tax authority, the finance ministry, the central bank and the statistics office; a bank's or broker's guide is a second source, a forum none.
2. Translate, do not transplant: find the local version of each rung in `## Personal finance` ("The next unit of money"). Every country has a dearest debt, some insured place for a reserve, and usually one sheltered wrapper; names and limits differ.
3. Check what a foreigner or non-resident may do: open accounts, buy land, move money out. Capital controls and reporting duties for foreign accounts change the plan more than tax rates do.
4. Weigh currency and inflation. In a high-inflation or unstable currency, real returns and the currency of each asset come before any product choice; compare everything after local inflation.
5. State the country, the year and the source beside every local number, and say plainly which points you could not verify. For a large decision, name the local professional the law requires (a notary, a registered tax adviser) and what to ask them.

## Output

_Not written yet._

## Personal instructions

<sigmaskills-custom>
</sigmaskills-custom>

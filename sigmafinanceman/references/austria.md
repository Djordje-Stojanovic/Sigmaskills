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

/** Reference book for the dashboard. Levels are 11 Dec 2026 closes. Taxes are 2026 rules. */

export const FX = {
  eurUsd: 1.082,
  gbpPerEur: 0.873,
  asOf: "11 Dec 2026",
  eurUsdSource: "ECB euro reference rate",
};

export const SECTORS = [
  { id: "fin", name: "Financials", detail: "Banks, insurers, and holding companies." },
  { id: "health", name: "Healthcare", detail: "Pharmaceuticals, biotech, and health equipment." },
  { id: "ind", name: "Industrials", detail: "Capital goods, transport, and business services." },
  { id: "cons", name: "Consumer goods", detail: "Staples and discretionary consumer companies, combined." },
  { id: "tech", name: "Technology", detail: "Software, semiconductors, and hardware." },
  { id: "energy", name: "Energy", detail: "Oil, gas, and energy producers." },
  { id: "re", name: "Real estate", detail: "Listed property and REITs." },
  { id: "other", name: "Other", detail: "Materials, utilities, and communication services." },
];

const sector = (id, weight, ytd, pe) => ({ id, weight, ytd, pe });

export const markets = [
  {
    id: "BE",
    country: "Belgium",
    index: "BEL 20",
    exchange: "Euronext Brussels",
    level: 6169.2,
    day: -0.34,
    ytd: 21.48,
    ytdNote: "Price return, Euronext close 11 Dec 2026.",
    yield: 2.03,
    yieldNote: "Euronext factsheet, 30 Sep 2026. The index has risen since, so today's yield is a little lower.",
    valuation: { label: "Price / cash flow", value: "22.42", note: "Euronext factsheet, 30 Sep 2026. No official forward P/E on that sheet." },
    top10: 79.01,
    top10Note: "Amundi BEL 20 ETF holdings, 30 Nov 2026.",
    freeFloatBnEur: 134.27,
    freeFloatNote: "Free-float capitalisation, Euronext factsheet, 30 Sep 2026.",
    constituents: 20,
    leaders: "UCB, argenx, AB InBev, KBC",
    accent: "#e0b15a",
    sectors: [
      sector("fin", 24.62, 9.94, 11),
      sector("health", 28.58, 35.04, 32),
      sector("ind", 5.59, -0.85, 14),
      sector("cons", 19.32, 24.96, 20),
      sector("tech", 0.87, -18.26, 22),
      sector("energy", 0, 36.91, 9),
      sector("re", 7.9, -8.17, 15),
      sector("other", 13.12, 7.48, 16),
    ],
    sectorReturnNote: "Year-to-date price return of the Euronext Brussels sector index, 11 Dec 2026. Those indices are broader than the BEL 20. Energy has no BEL 20 weight; the return is the broader BEL Energy index. Consumer goods blends staples and discretionary by weight.",
    sectorWeightNote: "Grouped from Amundi BEL 20 UCITS ETF holdings, 30 Nov 2026. Melexis (0.78%) is counted as technology.",
    otherDetail: "Materials 8.60% and utilities 4.52%.",
    regions: [
      { id: "home", label: "Domestic (Belgium)" },
      { id: "eu", label: "Rest of Europe" },
      { id: "na", label: "North America" },
      { id: "em", label: "Emerging markets" },
    ],
    geo: {
      revenue: [16, 30, 34, 20],
      assets: [28, 34, 24, 14],
    },
    geoNote: "Estimate from the sales and balance-sheet footprint of the largest BEL 20 names (AB InBev, UCB, argenx, KBC, Ageas). Not an Euronext statistic.",
    ter: 0.005,
    terNote: "Amundi BEL 20 UCITS ETF, TER 0.50%.",
    brokerEur: 7.5,
    brokerNote: "A typical Belgian online broker is about €5 to €15 an order. Bank brokers are often higher.",
    custodyNote: "€0 at most online brokers. A traditional bank often charges custody near 0.20% a year.",
    instruments: [
      { id: "etf", label: "Equity ETF" },
      { id: "shares", label: "Belgian shares" },
      { id: "sicav", label: "Accumulating SICAV" },
    ],
    rules: [
      { rate: "0.12%", title: "TOB on EEA-listed ETFs and bonds", detail: "Buy and sell. Capped at €1,300 an order. This is the rate for a typical Ireland or Luxembourg equity ETF." },
      { rate: "0.35%", title: "TOB on shares", detail: "Buy and sell of shares, warrants, and similar securities. Capped at €1,600 an order." },
      { rate: "1.32%", title: "TOB on an FSMA-listed accumulating SICAV", detail: "Buy and sell. Capped at €4,000 an order. An EEA-listed ETF is not charged this rate." },
      { rate: "30%", title: "Withholding tax on dividends", detail: "Final for most private investors. The first €833 of dividends from shares is exempt. Fund dividends are excluded from that exemption." },
      { rate: "10%", title: "Capital gains tax", detail: "Since 1 Jan 2026, on gains on financial assets. The first €10,000 of gains a year is exempt. It is not in the simulator, because it depends on the gain you actually realise." },
      { rate: "30%", title: "Reynders tax", detail: "On the interest portion of a gain in a fund that invests at least 10% in bonds. A pure equity fund is outside it." },
    ],
  },
  {
    id: "NL",
    country: "Netherlands",
    index: "AEX",
    exchange: "Euronext Amsterdam",
    level: 1101.97,
    day: -0.61,
    ytd: 15.84,
    ytdNote: "Price return, Euronext close 11 Dec 2026. One-year price return to that date was +17.84%.",
    yield: 2.75,
    yieldNote: "Euronext factsheet, 30 Sep 2026.",
    valuation: { label: "Price / cash flow", value: "11.45", note: "Euronext factsheet, 30 Sep 2026. Price / book on the same sheet is 10.07." },
    top10: 73.9,
    top10Note: "VanEck AEX ETF holdings, 1 Dec 2026.",
    freeFloatBnEur: 972.24,
    freeFloatNote: "Free-float capitalisation, Euronext factsheet, 30 Sep 2026. Shell, Unilever, and ASML dominate it.",
    constituents: 30,
    leaders: "Shell, Unilever, ASML, ING",
    accent: "#e07a3d",
    sectors: [
      sector("fin", 19.18, null, 10),
      sector("health", 2.17, null, 18),
      sector("ind", 10.18, null, 22),
      sector("cons", 24.56, null, 18),
      sector("tech", 17.41, null, 32),
      sector("energy", 16.31, null, 8.5),
      sector("re", 0.38, null, 16),
      sector("other", 9.81, null, 14),
    ],
    sectorReturnNote: "No official AEX sector-return series is loaded, so the return cells are blank.",
    sectorWeightNote: "Grouped from VanEck AEX UCITS ETF holdings, 1 Dec 2026.",
    otherDetail: "Materials 5.67% and communication services 3.72%, plus a 0.42 point residual so the groups sum to 100.",
    regions: [
      { id: "home", label: "Domestic (Netherlands)" },
      { id: "eu", label: "Rest of Europe" },
      { id: "na", label: "North America" },
      { id: "em", label: "Emerging markets" },
    ],
    geo: { revenue: [8, 22, 24, 46], assets: [18, 30, 28, 24] },
    geoNote: "Estimate. ASML sells mostly to Asian chip makers, Shell and Unilever are global, and the banks are more European. Asia is in emerging markets here. Not an Euronext statistic.",
    ter: 0.003,
    terNote: "A typical AEX ETF such as VanEck AEX, TER about 0.30%.",
    brokerEur: 2,
    brokerNote: "Several Dutch online brokers charge about €0 to €2 an order on home-market shares.",
    custodyNote: "€0 at the large online brokers.",
    instruments: [
      { id: "etf", label: "Equity ETF" },
      { id: "shares", label: "Dutch shares" },
    ],
    rules: [
      { rate: "None", title: "Transaction tax", detail: "The Netherlands has no financial transaction tax on shares or ETFs." },
      { rate: "36%", title: "Box 3 tax on a deemed return", detail: "For 2026 the provisional deemed return on investments is 6.00%. The tax-free allowance is €59,357 a person. If your actual return is lower, you can use that instead." },
      { rate: "15%", title: "Dividend withholding", detail: "Usually credited in the income-tax return, so the simulator does not add it on top of Box 3." },
      { rate: "None", title: "Separate capital gains tax", detail: "A sale is not a taxable event by itself. Box 3 is the annual tax, whether or not you trade." },
    ],
  },
  {
    id: "FR",
    country: "France",
    index: "CAC 40",
    exchange: "Euronext Paris",
    level: 8230.29,
    day: -0.37,
    ytd: 0.99,
    ytdNote: "Price return, close 11 Dec 2026.",
    yield: 3.05,
    yieldNote: "Cap-weighted dividend yield, 8 Dec 2026.",
    valuation: { label: "Forward P/E", value: "13.9", note: "Published forward multiple, 8 Dec 2026." },
    top10: 61.2,
    top10Note: "Share of index capitalisation, 8 Dec 2026.",
    freeFloatBnEur: null,
    freeFloatNote: "",
    constituents: 40,
    leaders: "L'Oréal, LVMH, TotalEnergies, Airbus",
    accent: "#6ea2d4",
    sectors: [
      sector("fin", 12.3, null, 9),
      sector("health", 8.6, null, 15),
      sector("ind", 27.1, null, 14),
      sector("cons", 28.7, null, 17),
      sector("tech", 3.5, null, 18),
      sector("energy", 7.1, null, 7.4),
      sector("re", 0.6, null, 12),
      sector("other", 12.1, null, 11),
    ],
    sectorReturnNote: "No official CAC 40 sector-return series is loaded, so the return cells are blank.",
    sectorWeightNote: "Grouped from published sector weights, 8 Dec 2026. A 0.1 point residual was added to financials so the groups sum to 100.",
    otherDetail: "Materials 6.7%, communication services 2.7%, and utilities 2.7%.",
    regions: [
      { id: "home", label: "Domestic (France)" },
      { id: "eu", label: "Rest of Europe" },
      { id: "na", label: "North America" },
      { id: "em", label: "Emerging markets" },
    ],
    geo: { revenue: [20, 26, 28, 26], assets: [32, 30, 22, 16] },
    geoNote: "Estimate from L'Oréal, LVMH, TotalEnergies, Airbus, and the French banks. Luxury and energy pull sales abroad; bank assets stay more domestic.",
    ter: 0.0025,
    terNote: "A typical CAC 40 ETF, TER about 0.25%.",
    brokerEur: 1.99,
    brokerNote: "Online French brokers are often near €2 an order, or a small percentage at a bank.",
    custodyNote: "€0 at most online brokers.",
    instruments: [
      { id: "etf", label: "Equity ETF" },
      { id: "shares", label: "French shares" },
    ],
    rules: [
      { rate: "0.40%", title: "French financial transaction tax", detail: "On the purchase of listed shares in a French company with a market cap above €1 billion. The rate has been 0.40% since 1 Apr 2025. ETFs are outside it." },
      { rate: "31.4%", title: "PFU flat tax", detail: "Since 1 Jan 2026: 12.8% income tax plus 18.6% social levies. It hits dividends when they are paid and gains when you sell, on a regular securities account." },
      { rate: "PEA", title: "Plan d'épargne en actions", detail: "After five years the income-tax slice falls away and social levies remain. The simulator assumes a regular account, not a PEA." },
    ],
  },
  {
    id: "DE",
    country: "Germany",
    index: "DAX",
    exchange: "Xetra",
    level: 25315.6,
    day: -1.13,
    ytd: 3.37,
    ytdNote: "Published change in the DAX level, close 11 Dec 2026. The DAX itself is a performance index, so dividends are inside the level.",
    yield: 2.62,
    yieldNote: "Cap-weighted dividend yield, 8 Dec 2026.",
    valuation: { label: "Forward P/E", value: "14.1", note: "Published forward multiple, 8 Dec 2026." },
    top10: 58.8,
    top10Note: "Share of index capitalisation, 8 Dec 2026.",
    freeFloatBnEur: null,
    freeFloatNote: "",
    constituents: 40,
    leaders: "SAP, Siemens, Allianz, Airbus",
    accent: "#d6c27a",
    sectors: [
      sector("fin", 20.1, null, 11),
      sector("health", 10.3, null, 16),
      sector("ind", 30.8, null, 16),
      sector("cons", 9.6, null, 14),
      sector("tech", 13, null, 18),
      sector("energy", 0, null, 12),
      sector("re", 0.7, null, 11),
      sector("other", 15.5, null, 13),
    ],
    sectorReturnNote: "No official DAX sector-return series is loaded, so the return cells are blank.",
    sectorWeightNote: "Grouped from published sector weights, 8 Dec 2026.",
    otherDetail: "Communication services 6.3%, materials 4.6%, and utilities 4.5%. Energy producers are not a separate DAX weight; Siemens Energy sits in industrials.",
    regions: [
      { id: "home", label: "Domestic (Germany)" },
      { id: "eu", label: "Rest of Europe" },
      { id: "na", label: "North America" },
      { id: "em", label: "Emerging markets" },
    ],
    geo: { revenue: [23, 33, 27, 17], assets: [36, 34, 18, 12] },
    geoNote: "Estimate. Insurers and utilities are Europe-heavy. SAP, Siemens, and the carmakers sell further afield.",
    ter: 0.0016,
    terNote: "A typical DAX ETF such as iShares Core DAX, TER about 0.16%.",
    brokerEur: 1,
    brokerNote: "German neobrokers are often €0 to €1 an order. A house bank is usually more.",
    custodyNote: "€0 at most neobrokers. A bank custody account is often a flat annual fee.",
    instruments: [
      { id: "etf", label: "Equity ETF" },
      { id: "shares", label: "German shares" },
    ],
    rules: [
      { rate: "None", title: "Transaction tax", detail: "Germany does not charge stamp duty or a financial transaction tax on share trades." },
      { rate: "26.375%", title: "Abgeltungsteuer", detail: "25% wage-tax-style investment tax plus the 5.5% solidarity surcharge. Church tax, where it applies, is extra and is not in the simulator." },
      { rate: "30%", title: "Equity-fund partial exemption", detail: "Teilfreistellung. Thirty percent of an equity fund's taxable income is left out before the 26.375% rate." },
      { rate: "€1,000", title: "Saver's allowance", detail: "Sparerpauschbetrag, per person, set against investment income." },
      { rate: "3.20%", title: "Advance lump sum", detail: "Vorabpauschale on funds. The 2026 basis rate is 3.20%. The simulator applies it to an equity ETF after the 30% exemption and the €1,000 allowance. It is a prepayment, and it is charged only if the fund rises at least that much." },
    ],
  },
  {
    id: "GB",
    country: "United Kingdom",
    index: "FTSE 100",
    exchange: "London Stock Exchange",
    level: 10790.92,
    day: -0.79,
    ytd: 8.65,
    ytdNote: "Price return, close 11 Dec 2026. The index is quoted in pounds. Points are not converted.",
    yield: 3.13,
    yieldNote: "Cap-weighted dividend yield, 8 Dec 2026.",
    valuation: { label: "Forward P/E", value: "11.9", note: "Published forward multiple, 8 Dec 2026." },
    top10: 47.8,
    top10Note: "Share of index capitalisation, 8 Dec 2026.",
    freeFloatBnEur: null,
    freeFloatNote: "",
    constituents: 100,
    leaders: "AstraZeneca, HSBC, Shell",
    accent: "#d07a8a",
    sectors: [
      sector("fin", 23.8, null, 8.5),
      sector("health", 12.9, null, 16),
      sector("ind", 12.7, null, 16),
      sector("cons", 20.7, null, 15),
      sector("tech", 0.6, null, 22),
      sector("energy", 11.2, null, 8),
      sector("re", 1.1, null, 12),
      sector("other", 17, null, 12),
    ],
    sectorReturnNote: "No official FTSE 100 sector-return series is loaded, so the return cells are blank.",
    sectorWeightNote: "Grouped from published sector weights, 8 Dec 2026.",
    otherDetail: "Materials 9.3%, utilities 4.8%, and communication services 2.9%.",
    regions: [
      { id: "home", label: "Domestic (United Kingdom)" },
      { id: "eu", label: "Rest of Europe" },
      { id: "na", label: "North America" },
      { id: "em", label: "Emerging markets" },
    ],
    geo: { revenue: [18, 16, 30, 36], assets: [26, 18, 28, 28] },
    geoNote: "Estimate. The FTSE 100 is a global revenue book: Shell, HSBC, AstraZeneca, Unilever, and the miners earn most of their sales outside the UK.",
    ter: 0.0007,
    terNote: "A typical FTSE 100 ETF, TER about 0.07%.",
    brokerEur: 0,
    brokerNote: "Several UK platforms charge £0 an order. Others still charge a few pounds.",
    custodyNote: "£0 to a few pounds a month, depending on the platform. The simulator uses £0.",
    instruments: [
      { id: "etf", label: "Equity ETF" },
      { id: "shares", label: "UK shares" },
    ],
    rules: [
      { rate: "0.50%", title: "Stamp Duty Reserve Tax", detail: "On electronic purchases of UK company shares. Most ETFs are exempt. Paying inside an ISA does not remove SDRT on UK shares." },
      { rate: "18% / 24%", title: "Capital gains tax", detail: "Above the £3,000 annual exempt amount for 2026/27. Basic rate 18%, higher rate 24%. Due on a sale, so it is not in the annual total." },
      { rate: "10.75%", title: "Dividend tax, basic rate", detail: "Allowance £500 for 2026/27. Higher rate 35.75%, additional rate 39.35%. The simulator uses the basic rate. UK investors are taxed on fund reportable income even when the ETF accumulates." },
      { rate: "ISA", title: "Tax shelter", detail: "Dividends and gains inside an ISA are free of UK income tax and capital gains tax. SDRT on UK shares still applies. The simulator assumes a general investment account." },
    ],
  },
  {
    id: "US",
    country: "United States",
    index: "S&P 500",
    exchange: "NYSE and Nasdaq",
    level: 7066.17,
    day: 0.28,
    ytd: 3.22,
    ytdNote: "Price return in dollars, close 11 Dec 2026. A euro holder also takes the currency result. Points are not converted.",
    yield: 1.37,
    yieldNote: "Cap-weighted dividend yield, 8 Dec 2026. An equal-weighted average of members is higher, about 1.77%, because the mega-caps yield less.",
    valuation: { label: "Forward P/E", value: "17.3", note: "Published forward multiple, 8 Dec 2026." },
    top10: 37.7,
    top10Note: "Share of index capitalisation, 8 Dec 2026. Apple, Alphabet, Microsoft, and NVIDIA lead.",
    freeFloatBnEur: null,
    freeFloatNote: "",
    constituents: 500,
    leaders: "Apple, Alphabet, Microsoft, NVIDIA",
    accent: "#7dba9a",
    sectors: [
      sector("fin", 12.9, null, 15),
      sector("health", 10.5, null, 18),
      sector("ind", 8, null, 18),
      sector("cons", 16, null, 18),
      sector("tech", 33.3, null, 19),
      sector("energy", 3.5, null, 12),
      sector("re", 1.8, null, 16),
      sector("other", 14, null, 16),
    ],
    sectorReturnNote: "No official S&P 500 sector-return series is loaded, so the return cells are blank.",
    sectorWeightNote: "Grouped from published sector weights, 8 Dec 2026. Technology was trimmed by 0.1 point so the groups sum to 100.",
    otherDetail: "Communication services 10.2%, utilities 2.1%, and materials 1.7%.",
    regions: [
      { id: "home", label: "Domestic (United States)" },
      { id: "eu", label: "Europe" },
      { id: "na", label: "Other North America" },
      { id: "em", label: "Emerging markets" },
    ],
    geo: { revenue: [59, 14, 6, 21], assets: [72, 10, 8, 10] },
    geoNote: "Estimate of S&P 500 company sales. A majority is domestic. Other North America is Canada and Mexico, so it does not double-count the United States.",
    ter: 0.0003,
    terNote: "A US-listed S&P 500 ETF such as VOO, TER about 0.03%. The Ireland-listed iShares Core S&P 500 UCITS ETF is 0.07%.",
    brokerEur: 0,
    brokerNote: "Major US brokers charge $0 an order.",
    custodyNote: "$0 at major US brokers.",
    instruments: [
      { id: "etf", label: "Equity ETF" },
      { id: "shares", label: "US shares" },
    ],
    rules: [
      { rate: "None", title: "Federal transaction tax", detail: "No US stamp duty. The SEC fee on sales is a fraction of a basis point and is not modeled." },
      { rate: "15%", title: "Qualified dividends", detail: "2026 long-term rates are 0%, 15%, and 20% by taxable income. The simulator uses 15%, the middle bracket. The same schedule applies to long-term gains, which are not in the annual total." },
      { rate: "3.8%", title: "Net investment income tax", detail: "Extra tax above $200,000 of income for a single filer, or $250,000 for a joint filer. Not in the default total." },
      { rate: "State", title: "State income tax", detail: "Not included. It runs from nothing in some states to low double digits in others." },
    ],
  },
];

export const GLOBAL_SOURCES = [
  "BEL 20 and AEX levels, day change, and YTD: Euronext, close 11 Dec 2026.",
  "CAC 40, DAX, FTSE 100, and S&P 500 levels, day change, and YTD: Index Ledger, close 11 Dec 2026.",
  "BEL 20 free-float, dividend yield, and price / cash flow: Euronext factsheet, 30 Sep 2026. Sector weights: Amundi BEL 20 ETF, 30 Nov 2026. Sector returns: Euronext Brussels sector indices, 11 Dec 2026.",
  "AEX free-float and dividend yield: Euronext factsheet, 30 Sep 2026. Weights: VanEck AEX ETF, 1 Dec 2026.",
  "CAC 40, DAX, FTSE 100, and S&P 500 sector weights, forward P/E, dividend yield, and top-10 concentration: market data compiled as of 8–9 Dec 2026.",
  "Belgium: SPF Finances and Wikifin for the TOB caps and rates; SPF Finances for the 10% capital-gains tax and the €833 dividend exemption.",
  "Netherlands: Box 3 provisional 2026 deemed return of 6.00% and 36% tax rate, allowance €59,357.",
  "France: financial transaction tax 0.40% since 1 Apr 2025; PFU 31.4% since 1 Jan 2026.",
  "Germany: Abgeltungsteuer 26.375% including the solidarity surcharge; equity-fund partial exemption 30%; saver's allowance €1,000; Vorabpauschale basis rate 3.20% for 2026.",
  "United Kingdom: GOV.UK, 2026/27. SDRT 0.5%. Capital gains 18% and 24% above £3,000. Dividend allowance £500 and basic rate 10.75%.",
  "United States: long-term gains and qualified dividends at 0%, 15%, and 20% for 2026. NIIT 3.8%.",
  "EUR/USD 1.0820: ECB reference rate, 11 Dec 2026. Sterling allowances are converted at €1 = £0.873, a companion rate used only for the UK dividend allowance.",
  "Geographic mixes and the sector P/E column are estimates. Sector P/Es are set so a rough weight-average sits near the published index multiple. They are not exchange statistics.",
];

const round2 = (n) => Math.round(n * 100) / 100;

function perOrder(notional, rate, cap) {
  if (notional <= 0 || rate <= 0) return 0;
  const raw = notional * rate;
  return cap == null ? raw : Math.min(raw, cap);
}

function transactionLine(market, instrument, notional, trades) {
  const orders = Math.max(0, trades);
  if (market.id === "BE") {
    const table = {
      etf: { rate: 0.0012, cap: 1300, label: "TOB at 0.12%" },
      shares: { rate: 0.0035, cap: 1600, label: "TOB at 0.35%" },
      sicav: { rate: 0.0132, cap: 4000, label: "TOB at 1.32%" },
    };
    const spec = table[instrument] || table.etf;
    const eur = round2(perOrder(notional, spec.rate, spec.cap) * orders);
    return {
      label: spec.label,
      eur,
      note: `Each of the ${orders} orders is taxed, with the statutory cap applied per order.`,
    };
  }
  if (market.id === "FR" && instrument === "shares") {
    return {
      label: "French FTT at 0.40%",
      eur: round2(notional * 0.004 * orders),
      note: "Applied to every order, treated here as a purchase of a French large-cap share. ETFs are outside this tax.",
    };
  }
  if (market.id === "GB" && instrument === "shares") {
    return {
      label: "SDRT at 0.50%",
      eur: round2(notional * 0.005 * orders),
      note: "Applied to every order, treated here as a purchase of a UK company share. Most ETFs are exempt.",
    };
  }
  return {
    label: "Transaction tax",
    eur: 0,
    note: instrument === "shares"
      ? "No transaction tax on this market's shares in the model."
      : "No transaction tax on this ETF in the model.",
  };
}

function incomeLine(market, instrument, portfolio) {
  const gross = portfolio * (market.yield / 100);
  if (market.id === "BE") {
    if (instrument === "shares") {
      const taxable = Math.max(0, gross - 833);
      return {
        label: "Dividend withholding at 30%",
        eur: round2(taxable * 0.3),
        note: "The first €833 of share dividends is exempt. Fund dividends do not get that exemption.",
      };
    }
    return {
      label: "Dividend withholding",
      eur: 0,
      note: "An accumulating fund pays nothing out, so there is no 30% withholding this year. Selling at a gain can trigger the 10% capital-gains tax above €10,000. That tax is not in this total.",
    };
  }
  if (market.id === "NL") {
    return {
      label: "Dividend withholding",
      eur: 0,
      note: "Fifteen percent is generally credited against Box 3, so it is not added again.",
    };
  }
  if (market.id === "FR") {
    if (instrument === "shares") {
      return {
        label: "PFU at 31.4% on the dividend",
        eur: round2(gross * 0.314),
        note: "Regular securities account. A PEA after five years is taxed more lightly.",
      };
    }
    return {
      label: "PFU on distributions",
      eur: 0,
      note: "An accumulating ETF is not taxed each year on the dividend it reinvests. The 31.4% PFU applies when you sell. It is not in this total.",
    };
  }
  if (market.id === "DE") {
    if (instrument === "etf") {
      const taxable = Math.max(0, portfolio * 0.032 * 0.7 - 1000);
      return {
        label: "Advance lump sum",
        eur: round2(taxable * 0.26375),
        note: "Basis rate 3.20%, then the 30% equity-fund exemption, then the €1,000 allowance, then 26.375%. It is a prepayment and only arises if the fund rises enough.",
      };
    }
    const taxable = Math.max(0, gross - 1000);
    return {
      label: "Abgeltungsteuer at 26.375%",
      eur: round2(taxable * 0.26375),
      note: "On the index dividend after the €1,000 saver's allowance. Church tax is not included. No partial exemption on direct shares.",
    };
  }
  if (market.id === "GB") {
    const grossGbp = gross * FX.gbpPerEur;
    const taxGbp = Math.max(0, grossGbp - 500) * 0.1075;
    return {
      label: "Dividend tax at 10.75%",
      eur: round2(taxGbp / FX.gbpPerEur),
      note: "Basic rate for 2026/27, after the £500 allowance. Higher rates are 35.75% and 39.35%. Reportable income is taxed even if the ETF accumulates. An ISA would remove this line.",
    };
  }
  return {
    label: "Qualified-dividend tax at 15%",
    eur: round2(gross * 0.15),
    note: "Middle federal bracket. The 0% and 20% brackets, the 3.8% NIIT, and state tax are not included.",
  };
}

function box3Line(portfolio) {
  const base = Math.max(0, portfolio - 59357);
  return {
    label: "Box 3 at 36% of a 6% deemed return",
    eur: round2(base * 0.06 * 0.36),
    note: "Assumes this portfolio is the only Box 3 investment asset, and that the deemed return is used. Allowance €59,357. A lower actual return can replace the deemed one.",
  };
}

export function annualDrag(market, { portfolioEur, trades, instrument }) {
  const portfolio = Math.max(0, Number(portfolioEur) || 0);
  const orders = Math.max(0, Math.round(Number(trades) || 0));
  const notional = orders > 0 ? portfolio / orders : 0;
  const useTer = instrument !== "shares";
  const lines = [
    {
      label: useTer ? "Fund TER" : "Fund TER",
      eur: round2(portfolio * (useTer ? market.ter : 0)),
      note: useTer ? market.terNote : "A direct share portfolio pays no fund TER.",
    },
    {
      label: "Brokerage",
      eur: round2(orders * market.brokerEur),
      note: market.brokerNote,
    },
    {
      label: "Custody",
      eur: 0,
      note: market.custodyNote,
    },
    transactionLine(market, instrument, notional, orders),
    incomeLine(market, instrument, portfolio),
  ];
  if (market.id === "NL") lines.push(box3Line(portfolio));
  const totalEur = round2(lines.reduce((sum, line) => sum + line.eur, 0));
  return { lines, totalEur };
}

export function marketById(id) {
  return markets.find((market) => market.id === id) || markets[0];
}

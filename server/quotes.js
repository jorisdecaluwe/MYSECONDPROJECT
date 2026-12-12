const MARKETS = {
  BE: "^BFX",
  NL: "^AEX",
  FR: "^FCHI",
  DE: "^GDAXI",
  GB: "^FTSE",
  US: "^GSPC",
};

const headers = { "User-Agent": "Mozilla/5.0" };

async function chart(symbol) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?range=ytd&interval=1d`;
  const response = await fetch(url, { headers });
  if (!response.ok) throw new Error(`${symbol} ${response.status}`);
  const body = await response.json();
  const result = body.chart?.result?.[0];
  if (!result?.meta) throw new Error(body.chart?.error?.description || `${symbol} empty`);
  return result;
}

function sessionOf(meta) {
  const now = Date.now() / 1000;
  const regular = meta.currentTradingPeriod?.regular;
  if (!regular) return "closed";
  return now >= regular.start && now < regular.end ? "open" : "closed";
}

function quoteFrom(result) {
  const meta = result.meta;
  const price = meta.regularMarketPrice;
  const base = meta.chartPreviousClose;
  const ytd = base ? ((price / base) - 1) * 100 : null;
  const day = Number.isFinite(meta.regularMarketChangePercent) ? meta.regularMarketChangePercent : null;
  return {
    level: price,
    day,
    ytd,
    time: meta.regularMarketTime * 1000,
    tz: meta.exchangeTimezoneName || "UTC",
    session: sessionOf(meta),
  };
}

export async function fetchQuotes() {
  const jobs = Object.entries(MARKETS).map(async ([id, symbol]) => {
    try {
      return [id, quoteFrom(await chart(symbol))];
    } catch {
      return [id, null];
    }
  });
  const [eurUsd, eurGbp, ...marketRows] = await Promise.all([
    chart("EURUSD=X").then((result) => result.meta.regularMarketPrice).catch(() => null),
    chart("EURGBP=X").then((result) => result.meta.regularMarketPrice).catch(() => null),
    ...jobs,
  ]);
  const markets = Object.fromEntries(marketRows.filter(([, quote]) => quote));
  if (!Object.keys(markets).length && eurUsd == null) {
    throw new Error("Quote feed unavailable");
  }
  return {
    fetchedAt: Date.now(),
    fx: { eurUsd, gbpPerEur: eurGbp },
    markets,
  };
}

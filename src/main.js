import { FX, GLOBAL_SOURCES, SECTORS, annualDrag, marketById, markets } from "./data.js";

const GEO_COLORS = ["#e0b15a", "#7eadd4", "#7dba9a", "#d08b73"];
const SECTOR_COLORS = {
  fin: "#d7b56d",
  health: "#7dba9a",
  ind: "#8eb0c9",
  cons: "#d08b73",
  tech: "#6ec4c4",
  energy: "#d06a6a",
  re: "#a8b0be",
  other: "#6e7888",
};

const state = {
  market: "BE",
  compare: false,
  compareMarket: "NL",
  currency: "EUR",
  query: "",
  sortKey: "weight",
  sortDir: -1,
  instrument: "etf",
  portfolioText: "100000",
  tradesText: "12",
  geo: "revenue",
};

const app = document.querySelector("#app");

const esc = (value) =>
  String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[char]));

const parseAmount = (text) => {
  const match = String(text).replace(/,/g, "").match(/\d*\.?\d*/);
  const value = match ? Number(match[0]) : 0;
  return Number.isFinite(value) ? value : 0;
};

const portfolioEur = () => {
  const amount = parseAmount(state.portfolioText);
  return state.currency === "USD" ? amount / FX.eurUsd : amount;
};

const trades = () => Math.max(0, Math.round(parseAmount(state.tradesText)));

const moneyText = (eur) => {
  const value = state.currency === "USD" ? eur * FX.eurUsd : eur;
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: state.currency === "USD" ? "USD" : "EUR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};

const money = (eur) => `<span data-eur="${eur}">${moneyText(eur)}</span>`;

const billionsText = (bnEur) => {
  const value = state.currency === "USD" ? bnEur * FX.eurUsd : bnEur;
  const unit = state.currency === "USD" ? "$" : "€";
  return `${unit}${value.toFixed(1)}bn`;
};

const billions = (bnEur) => `<span data-bn="${bnEur}">${billionsText(bnEur)}</span>`;

const quoteState = { status: "loading", snapshot: !import.meta.env.DEV };
const quotesUrl = import.meta.env.DEV ? "/api/quotes" : `${import.meta.env.BASE_URL}quotes.json`;

const formatQuoteTime = (ms, timeZone) =>
  new Intl.DateTimeFormat("en-GB", {
    timeZone: timeZone || "Europe/Brussels",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(ms));

const statusLine = () => {
  if (quoteState.status === "loading") {
    return quoteState.snapshot ? "Loading the latest published prices…" : "Connecting to the live quote feed…";
  }
  if (quoteState.status === "offline") return "Live feed unavailable. Showing the last reference close.";
  const market = marketById(state.market);
  const when = market.quoteTime ? formatQuoteTime(market.quoteTime, market.quoteTz) : "";
  const mode = market.session === "open" && !quoteState.snapshot ? "Live" : market.session === "open" ? "Delayed" : "Market closed";
  const refresh = quoteState.snapshot ? " Published prices refresh about every 30 minutes." : "";
  return `${mode} · ${market.index} ${when}. Points stay in index points. Taxes, fees, and sector weights stay on the reference book.${refresh}`;
};

const fxLine = () => {
  const rates = quoteState.status !== "ok"
    ? "Reference rates until the feed connects."
    : quoteState.snapshot
      ? "Exchange rates follow the published snapshot."
      : "Exchange rates follow the live feed.";
  return `EUR/USD ${FX.eurUsd.toFixed(4)} · EUR/GBP ${FX.gbpPerEur.toFixed(4)}. ${rates} The UK dividend allowance uses the live euro–pound rate.`;
};

const dotClass = () => {
  if (quoteState.status === "offline") return "live-dot is-off";
  if (quoteState.status !== "ok") return "live-dot";
  if (quoteState.snapshot || marketById(state.market).session !== "open") return "live-dot is-closed";
  return "live-dot is-open";
};

const tipText = (lines) => lines.map(esc).join("&#10;");

const pct = (value, digits = 2, signed = false) => {
  if (value == null || Number.isNaN(value)) return "—";
  const body = `${Math.abs(value).toFixed(digits)}%`;
  if (!signed) return body;
  if (value > 0) return `+${body}`;
  if (value < 0) return `−${body}`;
  return body;
};

const tone = (value) => (value > 0 ? "up" : value < 0 ? "down" : "");

const points = (value) =>
  new Intl.NumberFormat("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);

const sectorName = (id) => SECTORS.find((sector) => sector.id === id)?.name || id;

const query = () => state.query.trim().toLowerCase();

const dimmed = (text) => query() && !text.toLowerCase().includes(query());

const instrumentOf = (market) =>
  market.instruments.some((item) => item.id === state.instrument) ? state.instrument : "etf";

const syncCompare = () => {
  if (state.compareMarket === state.market) {
    state.compareMarket = markets.find((market) => market.id !== state.market).id;
  }
};

const sortedSectors = (market) => {
  const rows = market.sectors.map((row) => ({ ...row, name: sectorName(row.id) }));
  const dir = state.sortDir;
  rows.sort((a, b) => {
    if (state.sortKey === "name") return a.name.localeCompare(b.name) * dir;
    const av = a[state.sortKey];
    const bv = b[state.sortKey];
    if (av == null && bv == null) return 0;
    if (av == null) return 1;
    if (bv == null) return -1;
    return (av - bv) * dir;
  });
  return rows;
};

const arc = (cx, cy, outer, inner, start, end) => {
  const span = end - start;
  if (span >= Math.PI * 2 - 0.0001) end = start + Math.PI * 2 - 0.0001;
  const large = end - start > Math.PI ? 1 : 0;
  const point = (radius, angle) => {
    const theta = angle - Math.PI / 2;
    return [cx + radius * Math.cos(theta), cy + radius * Math.sin(theta)];
  };
  const [x0, y0] = point(outer, start);
  const [x1, y1] = point(outer, end);
  const [x2, y2] = point(inner, end);
  const [x3, y3] = point(inner, start);
  return `M ${x0} ${y0} A ${outer} ${outer} 0 ${large} 1 ${x1} ${y1} L ${x2} ${y2} A ${inner} ${inner} 0 ${large} 0 ${x3} ${y3} Z`;
};

const donut = (market) => {
  const values = market.geo[state.geo];
  const total = values.reduce((sum, value) => sum + value, 0) || 1;
  let angle = 0;
  const paths = values.map((value, index) => {
    const slice = (value / total) * Math.PI * 2;
    const start = angle;
    angle += slice;
    const region = market.regions[index];
    const other = state.geo === "revenue" ? market.geo.assets[index] : market.geo.revenue[index];
    const otherLabel = state.geo === "revenue" ? "Assets" : "Revenue";
    const tip = tipText([
      region.label,
      `${state.geo === "revenue" ? "Revenue" : "Assets"} ${pct(value, 1)}`,
      `${otherLabel} ${pct(other, 1)}`,
    ]);
    const dim = dimmed(region.label) ? "is-dim" : "";
    return `<path class="${dim}" fill="${GEO_COLORS[index]}" d="${arc(100, 100, 78, 48, start, angle)}" data-tip="${tip}"><title>${tip}</title></path>`;
  });
  const label = state.geo === "revenue" ? "Revenue" : "Assets";
  return `
    <svg class="donut" viewBox="0 0 200 200" role="img" aria-label="${esc(label)} mix for ${esc(market.index)}">
      ${paths.join("")}
      <text x="100" y="96" text-anchor="middle" fill="#9a9286" font-size="11" font-family="IBM Plex Mono, monospace">${label}</text>
      <text x="100" y="116" text-anchor="middle" fill="#f3efe6" font-size="16" font-family="IBM Plex Mono, monospace">${esc(market.index)}</text>
    </svg>
    <ul class="legend">
      ${market.regions.map((region, index) => `<li class="${dimmed(region.label) ? "is-dim" : ""}"><i class="swatch" style="background:${GEO_COLORS[index]}"></i>${esc(region.label)} ${pct(values[index], 1)}</li>`).join("")}
    </ul>`;
};

const geoTable = (market) => `
  <table>
    <caption class="fine">${esc(market.country)} geographic mix, estimated</caption>
    <thead><tr><th>Region</th><th>Revenue</th><th>Assets</th></tr></thead>
    <tbody>
      ${market.regions.map((region, index) => `
        <tr class="${dimmed(region.label) ? "is-dim" : ""}">
          <td>${esc(region.label)}</td>
          <td class="num">${pct(market.geo.revenue[index], 1)}</td>
          <td class="num">${pct(market.geo.assets[index], 1)}</td>
        </tr>`).join("")}
    </tbody>
  </table>`;

const bars = (primary, secondary) => {
  const rows = SECTORS.map((sector) => {
    const a = primary.sectors.find((row) => row.id === sector.id);
    const b = secondary ? secondary.sectors.find((row) => row.id === sector.id) : null;
    return { sector, a, b };
  }).filter(({ a, b }) => a.weight > 0 || (b && b.weight > 0));
  return `<div class="bars">${rows.map(({ sector, a, b }) => {
    const line = (row, market, color) => {
      const tip = tipText([
        `${sector.name} · ${market.index}`,
        `Weight ${pct(row.weight)}`,
        `YTD ${pct(row.ytd, 2, true)}`,
        `Indicative P/E ${row.pe == null ? "—" : row.pe.toFixed(1)}`,
      ]);
      return `<div class="track"><div class="bar ${dim}" style="width:${Math.max(row.weight, 0)}%;background:${color}" data-tip="${tip}"></div></div>`;
    };
    const dim = dimmed(`${sector.name} ${sector.detail}`) ? "is-dim" : "";
    const colorA = secondary ? primary.accent : SECTOR_COLORS[sector.id];
    return `
      <div class="bar-row ${dim}">
        <span class="bar-name">${esc(sector.name)}</span>
        <div class="tracks">
          ${line(a, primary, colorA)}
          ${b ? line(b, secondary, secondary.accent) : ""}
        </div>
      </div>`;
  }).join("")}</div>`;
};

const sectorTable = (market) => {
  const arrow = (key) => (state.sortKey === key ? (state.sortDir < 0 ? " ↓" : " ↑") : "");
  const sortAttr = (key) => (state.sortKey === key ? `aria-sort="${state.sortDir < 0 ? "descending" : "ascending"}"` : "");
  const head = (key, label) => `<th><button class="sort" type="button" data-sort="${key}" ${sortAttr(key)}>${label}${arrow(key)}</button></th>`;
  return `
    <table>
      <caption class="fine">${esc(market.index)} sectors</caption>
      <thead><tr>${head("name", "Sector")}${head("weight", "Weight")}${head("ytd", "YTD")}${head("pe", "P/E")}</tr></thead>
      <tbody>
        ${sortedSectors(market).map((row) => `
          <tr class="${dimmed(`${row.name} ${SECTORS.find((sector) => sector.id === row.id).detail}`) ? "is-dim" : ""}">
            <td>${esc(row.name)}</td>
            <td>${pct(row.weight)}</td>
            <td class="${tone(row.ytd)}">${pct(row.ytd, 2, true)}</td>
            <td>${row.pe == null ? "—" : row.pe.toFixed(1)}</td>
          </tr>`).join("")}
      </tbody>
    </table>`;
};

const overview = (market) => `
  <article class="card" style="--accent:${market.accent}">
    <div class="card-head">
      <div>
        <p class="kicker">${esc(market.exchange)}</p>
        <h2>${esc(market.country)} · ${esc(market.index)}</h2>
      </div>
      <button class="badge" type="button" data-open-sources>Data reference</button>
    </div>
    <div class="level-row">
      <p class="level" data-level="${market.id}">${points(market.level)}</p>
      <p class="day ${tone(market.day)}" data-day="${market.id}">${pct(market.day, 2, true)} on the day</p>
    </div>
    <ul class="metrics">
      <li><span>YTD</span><strong class="${tone(market.ytd)}" data-ytd="${market.id}">${pct(market.ytd, 2, true)}</strong></li>
      <li><span>Dividend yield</span><strong>${pct(market.yield)}</strong></li>
      <li><span>${esc(market.valuation.label)}</span><strong>${esc(market.valuation.value)}</strong></li>
      <li><span>${market.freeFloatBnEur ? "Free-float cap" : "Top 10 weight"}</span><strong>${market.freeFloatBnEur ? billions(market.freeFloatBnEur) : pct(market.top10, 1)}</strong></li>
    </ul>
    <p class="leaders">${market.constituents} constituents. Largest names: ${esc(market.leaders)}. ${market.freeFloatBnEur ? `Top 10 is ${pct(market.top10, 1)} of the ETF book.` : `Top 10 is ${pct(market.top10, 1)} of capitalisation.`}</p>
  </article>`;

const rulesBlock = (market) => `
  <div>
    <div class="cost-top">
      <div class="stat"><span>Typical ETF TER</span><strong>${pct(market.ter * 100)}</strong></div>
      <div class="stat"><span>Broker, per order</span><strong>${money(market.brokerEur)}</strong></div>
      <div class="stat"><span>Custody, online</span><strong>${money(0)}</strong></div>
    </div>
    <ul class="rules">
      ${market.rules.map((rule) => `
        <li class="rule ${dimmed(`${rule.rate} ${rule.title} ${rule.detail}`) ? "is-dim" : ""}">
          <b>${esc(rule.rate)}</b>
          <span><strong>${esc(rule.title)}</strong><em>${esc(rule.detail)}</em></span>
        </li>`).join("")}
    </ul>
  </div>`;

const resultBlock = (market) => {
  const drag = annualDrag(market, {
    portfolioEur: portfolioEur(),
    trades: trades(),
    instrument: instrumentOf(market),
  });
  const base = portfolioEur();
  const ratio = base > 0 ? (drag.totalEur / base) * 100 : null;
  return `
    <div>
      <p class="kicker">${esc(market.country)} · ${esc(instrumentOf(market) === "shares" ? "shares" : instrumentOf(market) === "sicav" ? "SICAV" : "ETF")}</p>
      <ul class="lines">
        ${drag.lines.map((line) => `<li><span>${esc(line.label)}</span><strong>${money(line.eur)}</strong><p>${esc(line.note)}</p></li>`).join("")}
      </ul>
      <div class="total"><span>Estimated annual drag</span><strong>${money(drag.totalEur)}</strong></div>
      <p class="note">${ratio == null ? "Enter a portfolio size above zero." : `${pct(ratio)} of the portfolio, in this model's assumptions.`}</p>
    </div>`;
};

const costSection = (primary, secondary) => `
  <section class="card" id="costs">
    <div class="section-head">
      <div>
        <p class="kicker">04 · Costs</p>
        <h2>Annual costs and fee comparison</h2>
      </div>
      <button class="badge" type="button" data-open-sources>Data reference</button>
    </div>
    <p class="note">Taxes below are for a private investor resident in the selected country, on a regular brokerage account, using 2026 rules. The simulator is a reference, not a filing.</p>
    <div class="${secondary ? "split" : ""}">${rulesBlock(primary)}${secondary ? rulesBlock(secondary) : ""}</div>
    <div class="simulator">
      <div class="sim-grid">
        <label class="field"><span class="sim-label">Portfolio size (${state.currency === "USD" ? "USD" : "EUR"})</span><input class="text-input" id="portfolio" inputmode="decimal" value="${esc(state.portfolioText)}" /></label>
        <label class="field"><span class="sim-label">Orders this year</span><input class="text-input" id="trades" inputmode="numeric" value="${esc(state.tradesText)}" /></label>
        <label class="field"><span class="sim-label">Instrument</span>
          <select id="instrument">
            ${primary.instruments.map((item) => `<option value="${item.id}" ${item.id === instrumentOf(primary) ? "selected" : ""}>${esc(item.label)}</option>`).join("")}
          </select>
        </label>
      </div>
      <p class="assume">The orders together equal one full pass through the portfolio, split evenly. Transaction tax uses that notional and, where the law has a cap, the cap on each order. Fund TER is charged on an ETF or SICAV and not on direct shares. Dividend and wealth taxes use the index yield and the published annual rules. Capital gains are left out except for Dutch Box 3, which is an annual tax rather than a tax on a sale.</p>
      <div class="${secondary ? "split" : ""}" style="margin-top:12px">${resultBlock(primary)}${secondary ? resultBlock(secondary) : ""}</div>
      ${secondary ? `<p class="note">Same portfolio and the same orders, run through each country's rules. ${money(Math.abs(annualDrag(primary, { portfolioEur: portfolioEur(), trades: trades(), instrument: instrumentOf(primary) }).totalEur - annualDrag(secondary, { portfolioEur: portfolioEur(), trades: trades(), instrument: instrumentOf(secondary) }).totalEur))} separates the two totals.</p>` : ""}
    </div>
  </section>`;

const sourcesDialog = (primary, secondary) => `
  <dialog id="sources">
    <h3>Where these figures come from</h3>
    <p class="note">Index levels, yields, tax rates, and fund TERs are sourced. Geographic mixes and the sector P/E column are labeled estimates. This is not a live price, a tax opinion, or a recommendation.</p>
    <ul>
      ${GLOBAL_SOURCES.map((line) => `<li>${esc(line)}</li>`).join("")}
      <li>${esc(primary.ytdNote)} ${esc(primary.yieldNote)} ${esc(primary.valuation.note)}</li>
      <li>${esc(primary.sectorWeightNote)} ${esc(primary.sectorReturnNote)} ${esc(primary.otherDetail)}</li>
      <li>${esc(primary.geoNote)}</li>
      ${secondary ? `<li>${esc(secondary.country)}: ${esc(secondary.sectorWeightNote)} ${esc(secondary.geoNote)}</li>` : ""}
      <li>Free-float notes: ${esc(primary.freeFloatNote || primary.top10Note)}${secondary ? ` ${esc(secondary.freeFloatNote || secondary.top10Note)}` : ""}</li>
    </ul>
    <form method="dialog"><button class="icon-btn" type="submit">Close</button></form>
  </dialog>`;

const view = () => {
  syncCompare();
  const primary = marketById(state.market);
  const secondary = state.compare ? marketById(state.compareMarket) : null;
  const geoToggle = (id, label) => `<button type="button" aria-pressed="${state.geo === id}" data-geo="${id}">${label}</button>`;
  return `
    <div class="desk" style="--accent:${primary.accent}">
      <header class="topbar">
        <div class="brand">
          <p>Market desk</p>
          <h1>Financial Markets</h1>
        </div>
        <div class="controls">
          <label class="field"><span>Country / market</span>
            <select id="market">${markets.map((market) => `<option value="${market.id}" ${market.id === primary.id ? "selected" : ""}>${esc(market.country)} · ${esc(market.index)}</option>`).join("")}</select>
          </label>
          <button class="chip" id="compare-toggle" type="button" aria-pressed="${state.compare}">${state.compare ? "Comparing" : "Compare two markets"}</button>
          ${secondary ? `<label class="field"><span>Second market</span><select id="compare-market">${markets.map((market) => `<option value="${market.id}" ${market.id === secondary.id ? "selected" : ""} ${market.id === primary.id ? "disabled" : ""}>${esc(market.country)} · ${esc(market.index)}</option>`).join("")}</select></label>` : ""}
          <div class="chip-row" role="group" aria-label="Currency">
            <button class="chip" type="button" id="ccy-eur" aria-pressed="${state.currency === "EUR"}">EUR</button>
            <button class="chip" type="button" id="ccy-usd" aria-pressed="${state.currency === "USD"}">USD</button>
          </div>
          <label class="field"><span>Search / filter</span><input class="text-input" id="search" type="search" placeholder="Sectors, regions, taxes" value="${esc(state.query)}" /></label>
        </div>
      </header>
      <main class="layout">
        <section>
          <div class="section-head" style="margin-bottom:10px">
            <div>
              <p class="kicker">01 · Benchmark</p>
              <h2>Market overview</h2>
            </div>
            <p class="fine quote-status"><i id="quote-dot" class="${dotClass()}"></i><span id="quote-status">${esc(statusLine())}</span></p>
          </div>
          <div class="${secondary ? "split" : ""}">${overview(primary)}${secondary ? overview(secondary) : ""}</div>
        </section>
        <section class="card">
          <div class="section-head">
            <div>
              <p class="kicker">02 · Geography</p>
              <h2>Where the leading companies sit</h2>
            </div>
            <div class="seg">${geoToggle("revenue", "Revenue")}${geoToggle("assets", "Assets")}</div>
          </div>
          <p class="note">${esc(primary.geoNote)}</p>
          <div class="${secondary ? "split" : ""}">
            <div class="geo-layout">${donut(primary)}${geoTable(primary)}</div>
            ${secondary ? `<div class="geo-layout">${donut(secondary)}${geoTable(secondary)}</div>` : ""}
          </div>
        </section>
        <section class="card">
          <div class="section-head">
            <div>
              <p class="kicker">03 · Sectors</p>
              <h2>Allocation and valuation</h2>
            </div>
            <button class="badge" type="button" data-open-sources>Data reference</button>
          </div>
          <p class="note">${esc(primary.sectorWeightNote)} ${esc(primary.sectorReturnNote)} The P/E column is indicative, scaled near the published index multiple, and is not an exchange statistic. ${esc(primary.otherDetail)}</p>
          ${secondary ? `<p class="note"><i class="swatch" style="background:${primary.accent};display:inline-block"></i> ${esc(primary.index)} &nbsp; <i class="swatch" style="background:${secondary.accent};display:inline-block"></i> ${esc(secondary.index)}</p>` : ""}
          ${bars(primary, secondary)}
          <div class="${secondary ? "split" : ""}" style="margin-top:14px">${sectorTable(primary)}${secondary ? sectorTable(secondary) : ""}</div>
        </section>
        ${costSection(primary, secondary)}
        <p class="fine" id="fx-line">${esc(fxLine())} Educational reference only.</p>
      </main>
      ${sourcesDialog(primary, secondary)}
      <div class="tip" id="tip" hidden></div>
    </div>`;
};

let focusMemory = null;

const draw = ({ keepScroll = false } = {}) => {
  const scrollY = keepScroll ? window.scrollY : null;
  const active = document.activeElement;
  if (active && active.id && app.contains(active)) {
    focusMemory = { id: active.id, start: active.selectionStart, end: active.selectionEnd };
  } else {
    focusMemory = null;
  }
  app.innerHTML = view();
  if (scrollY != null) window.scrollTo(0, scrollY);
  if (keepScroll || !focusMemory) return;
  const next = document.getElementById(focusMemory.id);
  if (!next) return;
  next.focus();
  if (next.setSelectionRange && focusMemory.start != null) {
    try { next.setSelectionRange(focusMemory.start, focusMemory.end); } catch { /* number-like inputs */ }
  }
};

const paintLive = () => {
  for (const el of document.querySelectorAll("[data-level]")) {
    el.textContent = points(marketById(el.dataset.level).level);
  }
  for (const el of document.querySelectorAll("[data-day]")) {
    const market = marketById(el.dataset.day);
    el.textContent = `${pct(market.day, 2, true)} on the day`;
    el.classList.remove("up", "down");
    const dayTone = tone(market.day);
    if (dayTone) el.classList.add(dayTone);
  }
  for (const el of document.querySelectorAll("[data-ytd]")) {
    const market = marketById(el.dataset.ytd);
    el.textContent = pct(market.ytd, 2, true);
    el.classList.remove("up", "down");
    const ytdTone = tone(market.ytd);
    if (ytdTone) el.classList.add(ytdTone);
  }
  for (const el of document.querySelectorAll("[data-eur]")) el.textContent = moneyText(Number(el.dataset.eur));
  for (const el of document.querySelectorAll("[data-bn]")) el.textContent = billionsText(Number(el.dataset.bn));
  const status = document.getElementById("quote-status");
  if (status) status.textContent = statusLine();
  const dot = document.getElementById("quote-dot");
  if (dot) dot.className = dotClass();
  const fx = document.getElementById("fx-line");
  if (fx) fx.textContent = `${fxLine()} Educational reference only.`;
};

const applyQuotes = (payload) => {
  if (payload.fx?.eurUsd) FX.eurUsd = payload.fx.eurUsd;
  if (payload.fx?.gbpPerEur) FX.gbpPerEur = payload.fx.gbpPerEur;
  for (const market of markets) {
    const quote = payload.markets?.[market.id];
    if (!quote) continue;
    if (quote.level != null) market.level = quote.level;
    if (quote.day != null) market.day = quote.day;
    if (quote.ytd != null) market.ytd = quote.ytd;
    market.session = quote.session;
    market.quoteTime = quote.time;
    market.quoteTz = quote.tz;
  }
  quoteState.status = "ok";
  const typing = document.activeElement && ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName);
  const dialogOpen = Boolean(document.querySelector("dialog[open]"));
  if (typing || dialogOpen) paintLive();
  else draw({ keepScroll: true });
};

const refreshQuotes = async () => {
  try {
    const response = await fetch(quotesUrl, { cache: "no-store" });
    if (!response.ok) throw new Error(String(response.status));
    applyQuotes(await response.json());
  } catch {
    quoteState.status = "offline";
    paintLive();
  }
};

const setCurrency = (currency) => {
  if (currency === state.currency) return;
  const euros = portfolioEur();
  state.currency = currency;
  const shown = currency === "USD" ? euros * FX.eurUsd : euros;
  state.portfolioText = String(Math.round(shown));
  draw();
};

app.addEventListener("change", (event) => {
  const target = event.target;
  if (target.id === "market") state.market = target.value;
  if (target.id === "compare-market") state.compareMarket = target.value;
  if (target.id === "instrument") state.instrument = target.value;
  draw();
});

app.addEventListener("input", (event) => {
  const target = event.target;
  if (target.id === "search") state.query = target.value;
  else if (target.id === "portfolio") state.portfolioText = target.value;
  else if (target.id === "trades") state.tradesText = target.value;
  else return;
  draw();
});

app.addEventListener("click", (event) => {
  const sort = event.target.closest("[data-sort]");
  if (sort) {
    const key = sort.dataset.sort;
    if (state.sortKey === key) state.sortDir *= -1;
    else {
      state.sortKey = key;
      state.sortDir = key === "name" ? 1 : -1;
    }
    draw();
    return;
  }
  const geo = event.target.closest("[data-geo]");
  if (geo) {
    state.geo = geo.dataset.geo;
    draw();
    return;
  }
  if (event.target.closest("#compare-toggle")) {
    state.compare = !state.compare;
    draw();
    return;
  }
  if (event.target.closest("#ccy-eur")) setCurrency("EUR");
  if (event.target.closest("#ccy-usd")) setCurrency("USD");
  if (event.target.closest("[data-open-sources]")) {
    document.getElementById("sources")?.showModal();
  }
});

const tip = () => document.getElementById("tip");

app.addEventListener("pointerover", (event) => {
  const host = event.target.closest("[data-tip]");
  const node = tip();
  if (!host || !node) return;
  node.hidden = false;
  node.textContent = host.dataset.tip;
});

app.addEventListener("pointermove", (event) => {
  const node = tip();
  if (!node || node.hidden) return;
  const pad = 14;
  const width = node.offsetWidth;
  const height = node.offsetHeight;
  let x = event.clientX + pad;
  let y = event.clientY + pad;
  if (x + width > window.innerWidth - 8) x = event.clientX - width - pad;
  if (y + height > window.innerHeight - 8) y = event.clientY - height - pad;
  node.style.left = `${Math.max(8, x)}px`;
  node.style.top = `${Math.max(8, y)}px`;
});

app.addEventListener("pointerout", (event) => {
  if (event.target.closest("[data-tip]")) {
    const node = tip();
    if (node) node.hidden = true;
  }
});

draw();
refreshQuotes();
setInterval(refreshQuotes, 30000);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") refreshQuotes();
});

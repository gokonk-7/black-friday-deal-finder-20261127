// The pages: the deal list and one deal's evidence page. Templates only;
// the data comes from data.js and the filtering from filters.js.

import { checkedLabel, discountPct, money } from "./format.js";
import { savingLine, verdictBadge } from "./verdict.js";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function option(value, current, label) {
  return `<option value="${esc(value)}"${value === current ? " selected" : ""}>${esc(label)}</option>`;
}

export function filterBar(state, cats, storesList) {
  return `
  <section class="filters" aria-label="Search and filter deals">
    <input id="q" type="search" placeholder="Search deals, stores, categories…" value="${esc(state.q)}" aria-label="Search deals">
    <label>Category
      <select id="category">
        ${option("all", state.category, "All categories")}
        ${cats.map((c) => option(c, state.category, c)).join("")}
      </select>
    </label>
    <label>Store
      <select id="store">
        ${option("all", state.store, "All stores")}
        ${storesList.map((s) => option(s, state.store, s)).join("")}
      </select>
    </label>
    <label>Min. discount
      <select id="minDiscount">
        ${[0, 20, 40, 50, 60].map((n) => option(String(n), String(state.minDiscount), n === 0 ? "Any discount" : n + "% or more")).join("")}
      </select>
    </label>
    <label>Verdict
      <select id="verdict">
        ${option("all", state.verdict, "All verdicts")}
        ${option("real", state.verdict, "Real deals only")}
        ${option("strong", state.verdict, "Strong")}
        ${option("fake", state.verdict, "Caught fakes")}
      </select>
    </label>
    <label>Sort by
      <select id="sort">
        ${option("discount", state.sort, "Biggest % off")}
        ${option("savings", state.sort, "Biggest $ saved")}
        ${option("price-asc", state.sort, "Price: low to high")}
        ${option("price-desc", state.sort, "Price: high to low")}
      </select>
    </label>
  </section>`;
}

function dealCard(d) {
  const pct = discountPct(d);
  const priceLine =
    d.verdict === "fake"
      ? `<p class="price fake-price">${money(d.price)} <span class="was">list ${money(d.was)}</span></p>`
      : `<p class="price">${money(d.price)} <span class="was">${money(d.was)}</span> <span class="pct">−${pct}%</span></p>`;
  return `
  <li class="card card-${d.verdict}">
    <div class="card-top">
      ${verdictBadge(d)}
      <span class="store">${esc(d.store)}</span>
    </div>
    <h3><a href="#/deal/${esc(d.id)}">${esc(d.title)}</a></h3>
    <p class="cat">${esc(d.category)}</p>
    ${priceLine}
    <p class="saving">${esc(savingLine(d))}</p>
    <p class="checked">Checked ${checkedLabel(d.checked)}</p>
    <p class="card-links"><a class="deal-link" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)} ↗</a>
    <a class="evidence-link" href="#/deal/${esc(d.id)}">Why this verdict →</a></p>
  </li>`;
}

export function rows(list) {
  if (!list.length) return `<p class="empty">No deals match that sniff. Loosen a filter and try again.</p>`;
  return `<ul class="deals">${list.map(dealCard).join("")}</ul>`;
}

export function list(deals, state, cats, storesList, shown, counts) {
  const realTotal = counts.real + counts.strong;
  return `
  <section class="stats" aria-label="Sniffing results">
    <div><strong>${deals.length}</strong><span>deals checked</span></div>
    <div><strong>${realTotal}</strong><span>real deals</span></div>
    <div><strong>${counts.fake}</strong><span>fakes caught</span></div>
    <div><strong>${money(deals.filter((d) => d.verdict !== "fake").reduce((s, d) => s + (d.was - d.price), 0))}</strong><span>total savings if you bought them all</span></div>
  </section>
  ${filterBar(state, cats, storesList)}
  <p class="count" role="status">Showing <strong>${shown.length}</strong> of ${deals.length} deals · sorted by ${esc(state.sort === "discount" ? "biggest % off" : state.sort === "savings" ? "biggest $ saved" : state.sort === "price-asc" ? "price low to high" : "price high to low")}</p>
  <div class="deals-wrap">${rows(shown)}</div>
  <section class="method">
    <h2>How the Sniffer works</h2>
    <p>Every price above was read by the agent on <strong>27 Nov 2026 (Black Friday)</strong> in a deals roundup that names the store, or in the store's own sale announcement, and cross-checked against a second source. A deal earns <strong>REAL DEAL</strong> only when its sale price is genuinely below the usual price — a fake "was" price gets called out instead of listed as a bargain. Two entries on this page are caught fakes, kept on purpose: a sniffer that never says no is just an ad. Prices change fast; always confirm at checkout.</p>
  </section>`;
}

export function deal(d) {
  const pct = discountPct(d);
  const priceBlock =
    d.verdict === "fake"
      ? `<p class="price big">${money(d.price)} <span class="was">list price ${money(d.was)}</span></p>
         <p class="saving saving-fake">${esc(savingLine(d))}</p>`
      : `<p class="price big">${money(d.price)} <span class="was">usually ${money(d.was)}</span> <span class="pct">−${pct}%</span></p>
         <p class="saving">You save ${money(d.was - d.price)} (${pct}% off)</p>`;
  return `
  <article class="detail detail-${d.verdict}">
    <p><a href="#/">← All deals</a></p>
    <div class="card-top">${verdictBadge(d)}<span class="store">${esc(d.store)}</span></div>
    <h2>${esc(d.title)}</h2>
    <p class="cat">${esc(d.category)} · sold by ${esc(d.store)}</p>
    ${priceBlock}
    <h3>The evidence</h3>
    <p>${esc(d.evidence)}</p>
    <dl>
      <dt>Sale price</dt><dd>${money(d.price)}</dd>
      <dt>Usual price</dt><dd>${money(d.was)}</dd>
      <dt>Checked</dt><dd>${checkedLabel(d.checked)}</dd>
      <dt>Price read in</dt><dd>${esc(d.source)}</dd>
    </dl>
    <p><a class="deal-link big-link" href="${esc(d.url)}" target="_blank" rel="noopener">View this product at ${esc(d.store)} ↗</a></p>
    <p class="note">Prices move during Black Friday week. This page shows what the Sniffer verified on 27 Nov 2026 — confirm the price at checkout before you buy.</p>
  </article>`;
}

export function missing() {
  return `<p class="empty">That deal is not on the board. <a href="#/">Back to all deals</a></p>`;
}

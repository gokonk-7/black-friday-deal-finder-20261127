// The deal finder: hash routes, controls, rendering. One job: wire the
// data, the filters and the templates together, and tell a screenshot
// script when the page is ready.
//
//   #/            the list, with search and filters
//   #/deal/<id>   one deal and its evidence
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals } from "./data.js";
import { applyFilters, applySort, categories, stores, verdictCounts } from "./filters.js";
import { deal, filterBar, list, missing, rows } from "./views.js";

const app = document.getElementById("app");

const state = { q: "", category: "all", store: "all", minDiscount: 0, verdict: "all", sort: "discount" };

function currentList() {
  const filtered = applyFilters(deals, state.q, state.category, state.store, state.minDiscount, state.verdict);
  return applySort(filtered, state.sort);
}

function renderList() {
  document.title = "The Deal Sniffer — Real Black Friday deals, checked 27 Nov 2026";
  app.innerHTML = list(deals, state, categories(deals), stores(deals), currentList(), verdictCounts(deals));
  const q = app.querySelector("#q");
  const wrap = app.querySelector(".deals-wrap");
  const count = app.querySelector(".count");
  const refresh = () => {
    const shown = currentList();
    wrap.innerHTML = rows(shown);
    count.innerHTML = `Showing <strong>${shown.length}</strong> of ${deals.length} deals`;
  };
  q.addEventListener("input", () => {
    state.q = q.value;
    refresh();
  });
  for (const id of ["category", "store", "minDiscount", "verdict", "sort"]) {
    app.querySelector("#" + id).addEventListener("change", (e) => {
      state[id] = id === "minDiscount" ? Number(e.target.value) : e.target.value;
      refresh();
    });
  }
  q.focus();
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | The Deal Sniffer`;
    app.innerHTML = found ? deal(found) : missing();
  } else {
    renderList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();

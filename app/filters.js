// Search, filter and sort. Pure functions over the deals array: given the
// current controls, return the deals to show, in order. The list view calls
// this on every keystroke and every filter change.

import { discountPct } from "./format.js";

export const ALL = "all";

export function categories(deals) {
  return [...new Set(deals.map((d) => d.category))].sort();
}

export function stores(deals) {
  return [...new Set(deals.map((d) => d.store))].sort();
}

export function applyFilters(deals, q, category, store, minDiscount, verdict) {
  const needle = q.trim().toLowerCase();
  return deals.filter((d) => {
    if (needle && !(d.title + " " + d.store + " " + d.category).toLowerCase().includes(needle)) return false;
    if (category !== ALL && d.category !== category) return false;
    if (store !== ALL && d.store !== store) return false;
    if (verdict !== ALL && d.verdict !== verdict) return false;
    if (minDiscount > 0 && discountPct(d) < minDiscount) return false;
    return true;
  });
}

export function applySort(list, sort) {
  const out = [...list];
  if (sort === "discount") out.sort((a, b) => discountPct(b) - discountPct(a));
  else if (sort === "savings") out.sort((a, b) => (b.was - b.price) - (a.was - a.price));
  else if (sort === "price-asc") out.sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") out.sort((a, b) => b.price - a.price);
  return out;
}

// Count, per verdict, how many deals of the current list carry it.
export function verdictCounts(list) {
  const counts = { real: 0, strong: 0, meh: 0, fake: 0 };
  for (const d of list) counts[d.verdict] = (counts[d.verdict] ?? 0) + 1;
  return counts;
}

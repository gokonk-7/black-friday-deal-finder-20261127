// The Sniffer's verdicts: the whole point of the site. A deal is only
// "real" when the sale price is genuinely below the usual price on evidence
// the agent checked. Everything else gets called out in plain words.

import { discountPct, money, saved } from "./format.js";

export const VERDICTS = {
  real: { label: "REAL DEAL", mark: "✓", blurb: "Genuinely below the usual price" },
  strong: { label: "STRONG", mark: "✓", blurb: "A real cut, seen a little lower before" },
  meh: { label: "MEH", mark: "~", blurb: "A routine small cut, nothing special" },
  fake: { label: "NOT A DEAL", mark: "✕", blurb: "No saving at all — the 'sale' is the trick" },
};

export function verdictOf(deal) {
  return VERDICTS[deal.verdict] ?? VERDICTS.meh;
}

// The big number on a deal card. For a fake, the honest number is how much
// OVER the list price it sits, not a discount.
export function savingLine(deal) {
  if (deal.verdict === "fake") {
    const over = deal.price - deal.was;
    return over > 0 ? `${money(over)} OVER list price` : "No saving — everyday price";
  }
  const pct = discountPct(deal);
  return `${pct}% off · save ${money(saved(deal))}`;
}

export function verdictBadge(deal) {
  const v = verdictOf(deal);
  return `<span class="badge badge-${deal.verdict}" title="${v.blurb}">${v.mark} ${v.label}</span>`;
}

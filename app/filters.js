// Filtering and sorting for the deal list. Pure functions: given the deals
// and a state object, return a new ordered array. No DOM work here.

import { discountPct } from "./data.js";

export function defaultState() {
  return {
    query: "",
    category: "all",
    store: "all",
    minDiscount: 0,
    sort: "discount"
  };
}

export function applyFilters(deals, state) {
  const q = state.query.trim().toLowerCase();
  const kept = deals.filter((deal) => {
    if (state.category !== "all" && deal.category !== state.category) return false;
    if (state.store !== "all" && deal.store !== state.store) return false;
    if (discountPct(deal) < state.minDiscount) return false;
    if (q) {
      const hay = (deal.name + " " + deal.store + " " + deal.category).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  return sortDeals(kept, state.sort);
}

export function sortDeals(deals, sort) {
  const list = [...deals];
  if (sort === "discount") {
    list.sort((a, b) => discountPct(b) - discountPct(a) || a.sale - b.sale);
  } else if (sort === "price-low") {
    list.sort((a, b) => a.sale - b.sale);
  } else if (sort === "price-high") {
    list.sort((a, b) => b.sale - a.sale);
  } else if (sort === "saving") {
    list.sort((a, b) => b.usual - b.sale - (a.usual - a.sale));
  } else if (sort === "name") {
    list.sort((a, b) => a.name.localeCompare(b.name));
  }
  return list;
}

export function totals(deals) {
  let saved = 0;
  let pctSum = 0;
  for (const deal of deals) {
    saved += deal.usual - deal.sale;
    pctSum += discountPct(deal);
  }
  return {
    count: deals.length,
    saved: Math.round(saved * 100) / 100,
    avgDiscount: deals.length ? Math.round(pctSum / deals.length) : 0
  };
}

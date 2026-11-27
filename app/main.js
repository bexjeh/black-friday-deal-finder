// Wiring for Bargain Beacon: reads the controls, keeps the filter state,
// renders the grid or the detail page, and handles hash routes.
// Routes: "" or "#/" shows the deal grid; "#/deal/<id>" shows one deal.

import { CATEGORIES, CHECKED_AT, DEALS, STORES } from "./data.js";
import { applyFilters, defaultState, totals } from "./filters.js";
import { dealDetail, dealGrid, money } from "./views.js";

const state = defaultState();
const gridEl = document.getElementById("results");
const summaryEl = document.getElementById("summary");
const searchEl = document.getElementById("search");
const categoryEl = document.getElementById("category");
const storeEl = document.getElementById("store");
const discountEl = document.getElementById("min-discount");
const sortEl = document.getElementById("sort");
const detailEl = document.getElementById("detail");
const listEl = document.getElementById("list-view");

function fillSelect(el, values, label) {
  for (const value of values) {
    const opt = document.createElement("option");
    opt.value = value;
    opt.textContent = value;
    el.appendChild(opt);
  }
  el.insertAdjacentHTML("afterbegin", `<option value="all">${label}</option>`);
  // Appending options one by one selects the first appended one, so
  // inserting the "all" option at the front does not move the selection.
  // Set it explicitly.
  el.value = "all";
}

function renderSummary(shown) {
  const all = totals(DEALS);
  const part = totals(shown);
  summaryEl.innerHTML =
    `<strong>${part.count}</strong> of <strong>${all.count}</strong> deals shown &middot; ` +
    `<strong>${money(part.saved)}</strong> total savings on this page &middot; ` +
    `average discount <strong>${part.avgDiscount}%</strong> &middot; ` +
    `all ${all.count} deals together save <strong>${money(all.saved)}</strong>`;
}

function renderList() {
  const shown = applyFilters(DEALS, state);
  gridEl.innerHTML = dealGrid(shown);
  renderSummary(shown);
}

function renderRoute() {
  const hash = location.hash || "#/";
  const match = hash.match(/^#\/deal\/([\w-]+)$/);
  if (match) {
    const deal = DEALS.find((d) => d.id === match[1]);
    if (deal) {
      listEl.hidden = true;
      detailEl.hidden = false;
      detailEl.innerHTML = dealDetail(deal, DEALS.filter((d) => d.category === deal.category));
      window.scrollTo(0, 0);
      return;
    }
  }
  detailEl.hidden = true;
  detailEl.innerHTML = "";
  listEl.hidden = false;
  renderList();
}

fillSelect(categoryEl, CATEGORIES, "All categories");
fillSelect(storeEl, STORES, "All stores");

searchEl.addEventListener("input", () => {
  state.query = searchEl.value;
  renderList();
});
categoryEl.addEventListener("change", () => {
  state.category = categoryEl.value;
  renderList();
});
storeEl.addEventListener("change", () => {
  state.store = storeEl.value;
  renderList();
});
discountEl.addEventListener("change", () => {
  state.minDiscount = Number(discountEl.value);
  renderList();
});
sortEl.addEventListener("change", () => {
  state.sort = sortEl.value;
  renderList();
});

document.getElementById("clear-filters").addEventListener("click", () => {
  Object.assign(state, defaultState());
  searchEl.value = "";
  categoryEl.value = "all";
  storeEl.value = "all";
  discountEl.value = "0";
  sortEl.value = "discount";
  renderList();
});

document.getElementById("checked-note").textContent =
  "Every price on this page was checked " + CHECKED_AT +
  " in the TechRadar Black Friday roundup, which names each store. " +
  "Prices move fast in Black Friday week — confirm on the store page before you buy.";

window.addEventListener("hashchange", renderRoute);
renderRoute();

// Rendering for the deal grid and the deal detail page. Builds HTML
// strings from the deal records and hands them to main.js, which puts
// them on the page. Prices are formatted here, in one place.

import { CHECKED_AT, SOURCE_NAME, VERDICTS, discountPct, savedAmount } from "./data.js";

export function money(value) {
  return "$" + value.toFixed(2).replace(/\.00$/, "");
}

export function verdictBadge(deal) {
  const v = VERDICTS[deal.verdict];
  return `<span class="badge badge-${deal.verdict}" title="${v.hint}">${v.label}</span>`;
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  return `<article class="card" data-id="${deal.id}">
    <div class="card-top">
      <span class="category">${deal.category}</span>
      ${verdictBadge(deal)}
    </div>
    <h3 class="card-name"><a href="#/deal/${deal.id}">${deal.name}</a></h3>
    <p class="card-store">${deal.store}</p>
    <p class="card-prices">
      <span class="sale">${money(deal.sale)}</span>
      <span class="usual"><s>${money(deal.usual)}</s></span>
      <span class="pct">-${pct}%</span>
    </p>
    <p class="card-save">You save ${money(savedAmount(deal))}</p>
    <p class="card-check">Checked ${CHECKED_AT} &middot; ${SOURCE_NAME}</p>
    <p class="card-links">
      <a class="btn" href="${deal.url}" target="_blank" rel="noopener">View at ${deal.store} &rarr;</a>
      <a class="btn btn-ghost" href="#/deal/${deal.id}">Details</a>
    </p>
  </article>`;
}

export function dealGrid(deals) {
  if (!deals.length) {
    return `<p class="empty">No deals match those filters. Try clearing the search or lowering the discount filter.</p>`;
  }
  return `<div class="grid">${deals.map(dealCard).join("")}</div>`;
}

export function dealDetail(deal, related) {
  const pct = discountPct(deal);
  const v = VERDICTS[deal.verdict];
  const others = related
    .filter((d) => d.id !== deal.id)
    .slice(0, 3)
    .map((d) => `<li><a href="#/deal/${d.id}">${d.name}</a> &mdash; ${money(d.sale)} at ${d.store} (-${discountPct(d)}%)</li>`)
    .join("");
  return `<section class="detail">
    <p><a class="back" href="#/">&larr; All deals</a></p>
    <div class="detail-head">
      <span class="category">${deal.category}</span>
      ${verdictBadge(deal)}
    </div>
    <h2>${deal.name}</h2>
    <p class="detail-store">Sold by <strong>${deal.store}</strong></p>
    <p class="detail-prices">
      <span class="sale big">${money(deal.sale)}</span>
      <span class="usual big"><s>${money(deal.usual)}</s></span>
      <span class="pct big">-${pct}%</span>
    </p>
    <p class="detail-save">You save ${money(savedAmount(deal))} off the usual price.</p>
    <h3>Is it really a deal?</h3>
    <p><strong>${v.label}.</strong> ${v.hint}</p>
    <p>${deal.note}</p>
    <h3>Checked</h3>
    <p>Price read ${CHECKED_AT} from the ${SOURCE_NAME}, which names ${deal.store} as the seller. Prices can move during Black Friday week, so confirm the price on the store page before buying.</p>
    <p><a class="btn" href="${deal.url}" target="_blank" rel="noopener">View this deal at ${deal.store} &rarr;</a></p>
    ${others ? `<h3>More in ${deal.category}</h3><ul class="related">${others}</ul>` : ""}
  </section>`;
}

# Bargain Beacon — Black Friday 2026 Deal Finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/bexjeh/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/bexjeh/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Bargain Beacon is a static Black Friday deal finder: 32 real deals, checked on 27 November 2026, each with its product, store, sale price, usual price, discount, store link, check time and an honest verdict on whether it is really a deal.

## What it does

- **Search** deals by name, store or category
- **Filter** by category, store and minimum discount
- **Sort** by biggest discount, biggest saving, lowest or highest price, or name
- **Deal detail pages** (hash routes) with the full price story, the verdict and related deals
- **Totals line**: how many deals match, total savings and average discount
- **Phone layout**: the grid collapses to one column and the controls stack

## Deals

Prices were read on 27 Nov 2026 (WIB) from the TechRadar Black Friday roundup, which names each store and links to the product page there. Nothing is invented: a deal whose price could not be confirmed was left out. Each card shows when its price was checked and where it was read.

Categories: TVs, Audio, Smart home, Appliances, Gaming, Laptops, Phones & wearables, Streaming.
Stores: Amazon, Best Buy, Walmart, Lenovo, Apple, Paramount.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

---

Built for the [make.fun Black Friday deal finder bounty](https://make.fun/bounty/black-friday-deal-finder-01). Want to try make.fun yourself? [Sign up with my referral link](https://make.fun/r/feheg61h) — ref `feheg61h`.

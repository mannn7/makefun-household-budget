# AGENT.md — RumahKu Budget

Household budget site for make.fun best-household-budget-site-20261126-1457,
built fresh in this recorded session.

## What it is

A single-page site (hash routes) for one Jakarta household: Dashboard,
Transactions, Budgets, Reports, Settings. Vanilla JS + CSS, no libraries,
no network. Data lives in localStorage under `rumahku-budget-v1`, seeded
with 62 realistic transactions for Sep–Nov 2026 (opening balance
Rp 8.450.000). Amounts are Rupiah; the UI is in English.

## Files

- `app/` — the site: index.html, style.css, main.js (router),
  store.js (seed + localStorage + aggregates), format.js,
  charts.js (canvas bars/donut/trend), views-dashboard.js,
  views-transactions.js, views-budgets.js, views-reports.js,
  views-settings.js.
- `main.ts` — entry program: copies app/ + screenshots/ to the output
  dir and writes dossier.json via the kit's buildDossier.
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged.
- `screenshots/` — 4 real headless-Chrome renders (see shots.json).
- `shots.json` — which view/viewport each screenshot shows.

## Verification

- `main.ts` run twice: dossier.json byte-identical (sha256 compared).
- Every control tested in headless Chrome: quick-add changes the
  dashboard figures, transaction delete removes the row, budget edit
  persists, filters/search narrow the table.
- All 4 screenshots read back visually: no empty or broken sections.

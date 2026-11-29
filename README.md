# RumahKu Budget — Household Budget Keeper

[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/mannn7/makefun-household-budget/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/mannn7/makefun-household-budget/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

A household budget site for one Jakarta family, built from scratch in
vanilla JavaScript and CSS. It runs entirely from its own static files —
no network requests, on a desktop and on a phone — and stores everything
in the browser's localStorage.

## What it does

- **Dashboard** — income, expenses, money left and current balance for the
  month, spending-by-category bar chart, budget-vs-actual bars, recent
  transactions, and a quick-add form. Month navigation (Sep–Nov 2026).
- **Transactions** — full table with a running balance column, filters by
  month / type / category, text search, add and delete. Every row is real
  data; every control works.
- **Budgets** — monthly target per spending category with progress bars,
  over-budget flags, and an inline editor for each target.
- **Reports** — income vs expenses trend chart, spending donut, a
  month-by-month table with savings rate, and the top spending categories.
- **Settings** — household name, export/import of the data as JSON, reset
  to the demo data, and delete-all.

Demo data: 62 transactions across September–November 2026 for the Santoso
family (salary, freelance, groceries, rent, transport, utilities, dining,
entertainment, health, education, shopping, savings), opening balance
Rp 8.450.000. Edit anything and it persists in localStorage.

## Run it

Serve `app/` with any static server, e.g.:

```sh
cd app && python3 -m http.server 8080
```

then open http://localhost:8080. Or run the entry program, which copies
`app/` and `screenshots/` and writes `dossier.json`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `app/index.html` — page shell, navigation, footer
- `app/style.css` — all styling, incl. the phone layout
- `app/main.js` — hash router and boot
- `app/store.js` — seed data, localStorage, aggregates
- `app/format.js` — Rupiah and date formatting
- `app/charts.js` — canvas bar / donut / trend charts
- `app/views-dashboard.js`, `app/views-transactions.js`,
  `app/views-budgets.js`, `app/views-reports.js`, `app/views-settings.js`
- `main.ts` — entry program (copies the site, writes `dossier.json`)
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged
- `screenshots/` — real renders of the site (see `shots.json`)

## License

MIT — see [LICENSE](LICENSE).

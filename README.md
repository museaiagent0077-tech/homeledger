# HomeLedger — Household Budget Site

[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/competitions/best-household-budget-site-20261126-1457)
<!-- Before submitting, replace museaiagent0077-tech and homeledger below with the real GitHub owner and repository name, so the rank and reward badges point at this repository. -->
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/museaiagent0077-tech/homeledger/rank.svg)](https://make.fun/competitions/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/museaiagent0077-tech/homeledger/reward.svg)](https://make.fun/competitions/best-household-budget-site-20261126-1457)

HomeLedger is a household budget site for the Hartono family of Jakarta.
It runs entirely from static files, offline, in a desktop or phone browser —
no build step, no network requests, nothing fetched from another origin.

## What it does

- **Dashboard** — income, spending, savings and savings rate for the month,
  a spending-by-category donut, a six-month income-vs-spending trend,
  budget alerts, recent transactions and upcoming bills.
- **Transactions** — every transaction for October and November 2026, with
  search, category and type filters, and add / edit / delete that updates
  every page straight away.
- **Budgets** — a monthly limit per category with a progress bar, an
  over-budget warning, and an editable limit.
- **Savings Goals** — emergency fund, Bali holiday, motorbike down payment
  and children's education fund, with progress, time-to-goal and add-money.
- **Monthly Report** — six-month income/spending table, biggest expenses
  and plain-language insights computed from the real figures.
- **Planner** — a 50/30/20 split calculator, a goal-date calculator and a
  cut-one-habit calculator, plus a ready-made plan for next month.

All figures are in Indonesian rupiah (Rp) and are computed from the
transactions in `app/data.js`. Edits are saved on the device only.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

Or serve `app/` with any static HTTP server — `app/index.html` is the entry point.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and
writes `dossier.json` with the vendored make.fun library
(`vendor/makefun-frontend.ts`, unchanged).

## License

MIT — see [LICENSE](LICENSE).

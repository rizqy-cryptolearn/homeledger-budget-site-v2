# HomeLedger — The Alder Household Budget

A household budget site for one family — Maya & Tom, plus Leo (9) and June (6) — in
November 2026. Seven pages, all working in the browser with no account and no
network: Dashboard, Transactions, Budgets, Bills, Goals, Planner, Reports.

## What it shows

- **Dashboard** — income $4,720.00, spending $3,388.47, $831.53 left, $500.00 moved
  to savings; spending by category (donut + legend), spending by week, all eight
  December bills with days-until-due, all four savings goals, and the latest
  spending.
- **Transactions** — all 34 November entries; add one and every total on the site
  updates, delete one and it updates back; live search filter.
- **Budgets** — nine envelopes (total budgeted $3,610.00), each with its own bar and
  a form to set a new limit.
- **Bills** — eight December bills totalling $1,953.00, each with its due date, a
  days-until-due count from the latest recorded day, and a mark-paid toggle; a
  goals-at-a-glance panel sits beside the table.
- **Goals** — four savings goals, $7,570.00 saved toward $14,600.00, with
  contributions capped at each target.
- **Planner** — the 50 / 30 / 20 split on the household's real income, with a
  recalculator for any income and November's actual split beside it.
- **Reports** — spending by week, by category, and three things to know, every
  figure computed from the same transactions — plus a CSV export of the month.

## How it works

Static files under `app/` — no build step, no framework, no network request.
Every figure is computed from `app/data.js` (34 transactions, 8 bills, 4 goals),
so the dashboard, budgets and reports always agree. State is kept in the
browser's local storage; the reset button restores the November sample data.

Run it locally:

```sh
node serve.ts          # app/ on http://localhost:8080
```

Screenshots in `screenshots/` are real renders of the site in a browser:
dashboard, budgets, bills, and the dashboard on a phone.

## License

MIT — see `LICENSE`.

# Judge round 1 — HomeLedger v2 (budget-site-02-entry): FIX-FIRST

## What I checked
- Read all 4 screenshots visually; recomputed every headline figure from `app/data.js` by hand; read `views.js`, `store.js`, `data.js`, `format.js`, `charts.js`, `main.js`, `main.ts`, `index.html`, `style.css`, `README.md`, `shots.json`; compared `vendor/makefun-frontend.ts` byte-for-byte with the kit starter; grepped `app/` for network references.
- NOT run: `main.ts` twice for byte-identical output — an execution-risk flag on the tool output blocked running entry/kit code. By inspection `main.ts` is a pure copy + `buildDossier` (no clock, no randomness), so determinism is expected, but it is unverified by run; the grader runs the program twice anyway.

## The fix (one line + one re-shoot)
`spendingByWeek()` in `app/views.js` rounds the exact weekly sum (`Math.round(...)`) and the dashboard/Reports sentences then print it with cent precision via `money()`. Week 1 exact sum is **$1,683.50** (rent $1,450.00 + groceries $142.80 + transport $48.20 + dining $42.50), but screenshot 1 says **"First week is dearest at $1,684.00"** — a $0.50 overstatement in the cover screenshot, repeated in the Reports intro. The rounded bar labels also sum to $3,389 against the $3,388.47 total. Fix: drop `Math.round` in `spendingByWeek()` and return the exact sum. Bar labels use `money0()`, so they stay `$1,684 / $592 / $575 / $538`; the sentences then correctly print `$1,683.50`. Then re-shoot `1-dashboard.png` only (Reports is not screenshotted).

## Verified correct (no action)
- **Dashboard (cover):** income $4,720.00 (4300+420), spent $3,388.47 (9 categories sum exactly), left $831.53 (4720−3388.47−500), saved $500.00, 11% saved; all 8 December bills with days-until-due from 27 Nov (4/15/18/21/23/24/24/31) totalling $1,953.00; all 4 goals ($7,570/$14,600); latest 3 spending rows match the newest transactions; groceries $584.32 over 5 shops, avg $116.86. Everything visible, nothing cut or overlapping.
- **Budgets:** all 9 envelopes in one 3×3 frame; budgets total $3,610.00; every "left" and "% untouched" figure recomputes exactly (e.g. Groceries $35.68 left, 6%).
- **Bills:** all 8 bills + Goals-at-a-glance; goal percentages recompute (66/72/26/36%) and "to go" amounts match ($2,760/$340/$3,350/$580).
- **Phone:** nav wraps cleanly, cards stack 2-up, donut + legend readable; no overlap.
- **Gate basics:** 4 screenshots, all ≤256 KiB (largest 231,742 B), 1280×1280 ×3 and 390×1280 phone (short side 390 ≥ 360); vendor file byte-identical to kit starter; LICENSE MIT; no `http`/`fetch`/external reference anywhere in `app/`; `index.html` loads only local `style.css` + `main.js`; `app/` total 41.5 KB; `spendingByWeek()` is shared by dashboard and Reports; bills days count from the latest recorded day (27 Nov), computed, never typed; store key `homeledger-v2`.
- **Controls (by code read):** all 7 nav links map to real views; add/delete/filter transactions, set-budget, mark-paid, contribute-to-goal, planner recalculator, CSV export and reset are all wired in `main.js`. Reports/Planner/Goals/Transactions exist via links + outline only — acceptable, the 4 shots chosen are the highest-value ones.

## Nits (optional, not blocking)
- Phone shot cuts the spending-by-week date labels at the bottom edge (bars and values visible, labels below the fold). A taller phone viewport would fix it; not required.
- Planner's "about $105 a week" is a fair approximation (gap $444 ÷ ~4.22 weeks ≈ $105).

## Verdict
**FIX-FIRST** — apply the one-line `spendingByWeek()` fix, re-shoot screenshot 1, then ship. Everything else is ready: the v2 changes vs v1 (all 8 bills + all 4 goals on the dashboard, 3×3 budgets, Goals panel on Bills) all land as claimed, and the figures are otherwise exact.

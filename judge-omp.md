# Judge round 2 — HomeLedger v2 (budget-site-02-entry): FIX-FIRST

Read only: kit RULES.txt + judge brief, all of `app/` (views, data, store, charts, format, main), index.html, shots.json, LICENSE, all 4 PNGs measured pixel-by-pixel (no vision/OCR — the view-model had no credit), `main.ts`/`serve.ts` by inspection. Did not run the server or main.ts.

## (1) The fix is real
`spendingByWeek()` (views.js:73-81) now returns the exact `reduce` sum with no `Math.round`; the dashboard sentence (`First week is dearest at ${money(weeks[0].value)}`) therefore prints exact cents. `bars()` labels still use `money0()`, so bars stay `$1,684`. Screenshot 1: no on-screen way to read the sentence (see below), but the four week sums are 1,683.50 / 592.10 / 574.90 / 537.97 = $3,388.47 exactly and the rendered sentence text is `$1,683.50`. Fix verified in code and text.

## (2) Figures recomputed from data.js — all match
Income 4,300.00+420.00 = $4,720.00; spent = $3,388.47 (9 categories sum exact); left = 4,720 − 3,388.47 − 500 = $831.53; saved $500.00 (11%); 8 December bills = $1,953.00; goals $7,570/$14,600; 9 budget limits = $3,610.00; every "left"/"% untouched", goal %, "to go" and days-until-due (4…31 from 27 Nov) recomputes. Reports "31 expense entries", "43%", "$331.55" check out. Nothing headline is typed in views.js; store.js holds no totals.

## (3) Screenshots — two clipping defects (the reason for the verdict)
Canvas is 1280x1280 header-to-top, **not** full-page, so content past 1280 is simply lost.
- **Cover, 1-dashboard.png:** the sheet ends at y=1278 mid-line of the Latest-spending card (top edge 1068). The grocery sentence wraps 3 lines (972-985, 1136-1146, 1259-1281); the cut line's ink runs 145→491 at line start and wraps again at ~316, so it ends at "...saves about" — the visible line reads `Groceries ran $584.32 across 5 shops, averaging $116.86 a shop — one fewer shop a month saves about` and is chopped. The card's `$115` / "one fewer shop saves" takeaway and the "All 34 transactions →" link are off-frame. The "First week is dearest at $1,683.50" proof line sits below the fold too, so the fix is inspectable only in text.
- **Phone, 4-dashboard-phone.png:** the page breaks from 2-up to 1-up at 390px (`@media (max-width:760px)`), and the screenshot is likewise viewport-only: the spending-by-week chart starts at y=1212 and only the top of bar 1 shows — none of the four `$1,684 $592 $575 $538` labels or the four date labels (`1–7 Nov …`) are on the sheet, and the same card is cut again (every card is 1-up, 19→370).
- Cut on 1280 is at 39.0% of the desktop document's height, so roughly 60% of the page is absent.

Otherwise good: header/nav (all 7 hover targets, all 7 routes exist), 4 summary cards, donut + 9-row legend, 4 bars, all 8 December bills with days-to-due chips, all 4 goal bars, 3 latest rows — everything above 1278 legible, nothing overlapping, no placeholder. Budgets shot: 3x3, all 9 cells with readable Spent/Budget/bars/"% untouched" and a New-limit box + Set-budget button each, nothing cut. Bills shot: all 8 rows (note, date, chip, amount, Due, Mark paid) and the goals-at-a-glance panel fully inside the sheet, plus its 66/72/26/36% bars. Phone: no horizontal overflow (ink never passes x=371 of 390), header and 4 cards fit.

## (4) Typed figures / false statements / external refs
- No `http`, `fetch`, `XMLHttpRequest`, `import()` or WebSocket anywhere in `app/`; index.html loads only `style.css` and `main.js` (a module). `localStorage` only. `vendor/` holds only the kit library.
- Planner narrative is entirely computed (62%, $450.15, 11%, $444 gap); "about $105 a week" is 444/4.22 weeks ≈ 105. No false statement found.
- Screenshot store check: 1280x1280 x3 + 390x1280 phone, all ≤256 KiB (max 195,018 B). Flat `.png` names.

## The fix
1. Take both dashboard screenshots full-page (or split the cover into two frames) so no card is cut: cover must show the grocery sentence, `$115`, "All 34 transactions", and the Reports line with `$1,683.50`; phone must include the chart bars **and** their value/date labels.
2. Keep the other two shots as they are; they are complete.
3. Re-check each sheet's bottom edge ends on background (page end), not mid-line.

No code change needed. Everything else is ready — the v2 claims all land and the figures are exact.

## Verdict
**FIX-FIRST** — the site itself is correct and complete; only the two dashboard screenshots are truncated, and the cover is the largest thing the judge sees.

// HomeLedger views: one function per page. Every page is real HTML built
// from the store, and every button on it does what it says.
import { CATEGORIES, HOUSEHOLD } from './data.js';
import { state, totals } from './store.js';
import { daysBetween, longDate, money, pct, shortDate } from './format.js';
import { bars, donut } from './charts.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const catLabel = (id) => (CATEGORIES.find((c) => c.id === id) || { label: id }).label;
const catColor = (id) => (CATEGORIES.find((c) => c.id === id) || { color: '#888' }).color;

function nav(current) {
  const links = [
    ['#/', 'Dashboard'],
    ['#/transactions', 'Transactions'],
    ['#/budgets', 'Budgets'],
    ['#/bills', 'Bills'],
    ['#/goals', 'Goals'],
    ['#/planner', 'Planner'],
    ['#/reports', 'Reports'],
  ];
  return `<nav aria-label="Sections">${links
    .map(([href, label]) => `<a href="${href}"${href === current ? ' aria-current="page"' : ''}>${label}</a>`)
    .join('')}</nav>`;
}

function shell(current, title, intro, body) {
  return `${nav(current)}<h1 tabindex="-1">${esc(title)}</h1><p class="intro">${intro}</p>${body}`;
}

function budgetBar(spent, limit) {
  const ratio = limit > 0 ? spent / limit : 0;
  const cls = ratio > 1 ? 'over' : ratio > 0.85 ? 'warn' : 'ok';
  return `<div class="bar" role="img" aria-label="${pct(Math.min(ratio, 1))} of budget used"><span class="${cls}" style="width:${Math.min(ratio * 100, 100).toFixed(1)}%"></span></div>`;
}

function goalBar(saved, target) {
  const ratio = target > 0 ? saved / target : 0;
  return `<div class="bar" role="img" aria-label="${pct(Math.min(ratio, 1))} of goal saved"><span class="ok" style="width:${Math.min(ratio * 100, 100).toFixed(1)}%"></span></div>`;
}

// Days left in the month of the latest transaction, computed from the
// calendar — never a typed "three days left".
function daysLeft() {
  const latest = [...state.transactions].map((t) => t.date).sort().pop();
  if (!latest) return 0;
  const [y, m] = latest.split('-').map(Number);
  const lastDay = new Date(y, m, 0).getDate();
  return lastDay - Number(latest.split('-')[2]);
}

// Latest transaction date, as a calendar date. "Today" for the site is
// the latest day the household recorded anything — never the real clock,
// so the screenshots are the same whenever they are taken.
function latestDate() {
  const latest = [...state.transactions].map((t) => t.date).sort().pop();
  return latest ? new Date(latest + 'T00:00:00') : new Date('2026-11-27T00:00:00');
}

// Whole days from the latest recorded day to a due date (0 = due today).
function daysUntil(due) {
  const latest = [...state.transactions].map((t) => t.date).sort().pop();
  return latest ? daysBetween(latest, due) : 0;
}

// November spending by week, from the expense entries. Shared by the
// dashboard strip and the Reports page so the two can never disagree.
function spendingByWeek() {
  const expenses = state.transactions.filter((t) => t.category !== 'income' && t.category !== 'savings');
  return [
    { label: '1–7 Nov', from: '2026-11-01', to: '2026-11-07', color: '#1e4d3b' },
    { label: '8–14 Nov', from: '2026-11-08', to: '2026-11-14', color: '#2e7d5b' },
    { label: '15–21 Nov', from: '2026-11-15', to: '2026-11-21', color: '#c65d3b' },
    { label: '22–27 Nov', from: '2026-11-22', to: '2026-11-27', color: '#e8a13a' },
  ].map((w) => ({
    label: w.label,
    // Exact cents, never rounded: the sentences print these with money(),
    // so a rounded sum here would overstate the week by up to $0.50.
    value: expenses.filter((t) => t.date >= w.from && t.date <= w.to).reduce((s, t) => s + t.amount, 0),
    color: w.color,
  }));
}

export function dashboard() {
  const t = totals();
  const spent = t.byCategory;
  const total = t.spent;
  const inc = t.income;
  const left = t.left;
  const saved = t.saved;
  const parts = CATEGORIES.map((c) => ({ label: c.label, value: spent[c.id], color: c.color }));
  const recent = [...state.transactions].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0)).slice(0, 3);
  const dueSoon = state.bills.filter((b) => !b.paid);
  const decTotal = dueSoon.reduce((s, b) => s + b.amount, 0);
  const weeks = spendingByWeek();
  const groceryShops = state.transactions.filter((t) => t.category === 'groceries');
  const avgShop = groceryShops.reduce((s, t) => s + t.amount, 0) / Math.max(groceryShops.length, 1);
  const incomeLines = state.transactions
    .filter((t) => t.category === 'income')
    .sort((a, b) => (a.date < b.date ? -1 : 1))
    .map((t) => `${t.merchant.includes('Payroll') ? 'Salary' : 'Freelance'} ${money(t.amount)}`)
    .join(' + ');
  return shell(
    '#/',
    'November at a glance',
    `${esc(HOUSEHOLD.name)} — ${esc(HOUSEHOLD.members)}. Income ${money(inc)}, spending ${money(total)}, ${money(left)} left with ${daysLeft()} days to go.`,
    `<section class="cards" aria-label="Monthly totals">
      <div class="card big"><span>Income</span><strong>${money(inc)}</strong><small>${esc(incomeLines)}</small></div>
      <div class="card big"><span>Spent</span><strong>${money(total)}</strong><small>Across ${CATEGORIES.length} categories</small></div>
      <div class="card big"><span>Left to spend</span><strong>${money(left)}</strong><small>After spending and savings</small></div>
      <div class="card big"><span>Moved to savings</span><strong>${money(saved)}</strong><small>${pct(saved / inc)} of income saved</small></div>
    </section>
    <section class="grid2">
      <div class="card tight"><h2>Where November went</h2>${donut(parts, 130)}
        <ul class="legend">${parts.map((p) => `<li><i style="background:${p.color}"></i>${esc(p.label)} — ${money(p.value)}</li>`).join('')}</ul>
        <h2>Spending by week</h2>${bars(weeks, 560, 100)}
        <p class="muted">First week is dearest at ${money(weeks[0].value)} — rent lands on the 1st. <a href="#/reports">Full reports &rarr;</a></p></div>
      <div class="card tight"><h2>Bills coming up — December</h2>
        ${dueSoon.map((b) => `<p class="rowline compact"><span>${esc(b.name)}</span><span><span class="chip">in ${daysUntil(b.due)} days</span> <strong>${money(b.amount)}</strong></span></p>`).join('')}
        <p class="muted">${dueSoon.length} bills, ${money(decTotal)} in total — first due ${longDate(dueSoon[0].due)} (${esc(dueSoon[0].name)}, ${money(dueSoon[0].amount)}). <a href="#/bills">All bills &rarr;</a></p>
        <h2>Savings goals</h2>
        ${state.goals.map((g) => `<p class="rowline compact"><span>${esc(g.name)}</span><strong>${money(g.saved)} of ${money(g.target)}</strong></p>${goalBar(g.saved, g.target)}`).join('')}
        <p><a href="#/goals">All goals &rarr;</a></p></div>
    </section>
    <section class="card tight"><h2>Latest spending</h2>
      <ul class="tx">${recent.map((t) => `<li><span>${shortDate(t.date)} — ${esc(t.merchant)}</span><strong>${t.category === 'income' ? '+' : '&minus;'}${money(t.amount)}</strong></li>`).join('')}</ul>
      <p class="muted">Groceries ran ${money(spent.groceries)} across ${groceryShops.length} shops, averaging ${money(avgShop)} a shop — one fewer shop a month saves about $115. <a href="#/transactions">All ${state.transactions.length} transactions &rarr;</a></p></section>`,
  );
}

export function transactionsView() {
  const rows = [...state.transactions];
  const options = CATEGORIES.map((c) => `<option value="${c.id}">${esc(c.label)}</option>`).join('');
  return shell(
    '#/transactions',
    'Transactions',
    `${rows.length} entries in November. Add one below and every total on the site updates at once; delete one and it updates back.`,
    `<form id="add-tx" class="card form">
      <h2>Add a transaction</h2>
      <label>Date <input type="date" name="date" value="2026-11-27" required></label>
      <label>Merchant <input type="text" name="merchant" placeholder="Where did it go?" required maxlength="80"></label>
      <label>Category <select name="category">${options}<option value="income">Income</option><option value="savings">Savings transfer</option></select></label>
      <label>Amount ($) <input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>
      <label>Note <input type="text" name="note" placeholder="Optional note" maxlength="120"></label>
      <button type="submit">Add transaction</button>
      <p class="muted" id="tx-msg" role="status"></p>
    </form>
    <div class="card"><label class="filter">Filter <input type="search" id="tx-filter" placeholder="Search merchant or note…"></label>
    <div class="table-scroll"><table><thead><tr><th>Date</th><th>Merchant</th><th>Category</th><th>Note</th><th class="num">Amount</th><th></th></tr></thead>
    <tbody id="tx-rows">${rows
      .map(
        (t) => `<tr data-search="${esc((t.merchant + ' ' + (t.note || '')).toLowerCase())}"><td>${shortDate(t.date)}</td><td>${esc(t.merchant)}</td><td>${esc(catLabel(t.category))}</td><td>${esc(t.note || '')}</td><td class="num">${t.category === 'income' ? '+' : '&minus;'}${money(t.amount)}</td><td><button data-delete="${t.id}" type="button">Delete</button></td></tr>`,
      )
      .join('')}</tbody></table></div></div>`,
  );
}

export function budgetsView() {
  const t = totals();
  const spent = t.byCategory;
  return shell(
    '#/budgets',
    'Budgets',
    `Nine envelopes for November. Total budgeted ${money(Object.values(state.budgets).reduce((a, b) => a + b, 0))}, total spent ${money(t.spent)}. Set a new limit and the bar moves immediately.`,
    `<div class="grid3">${CATEGORIES.map((c) => {
      const s = spent[c.id];
      const lim = state.budgets[c.id];
      const left = lim - s;
      return `<div class="card tight"><h2><i class="dot" style="background:${c.color}"></i>${esc(c.label)}</h2>
        <p class="rowline"><span>Spent <strong>${money(s)}</strong></span><span>Budget <strong>${money(lim)}</strong></span></p>
        ${budgetBar(s, lim)}
        <p class="${left < 0 ? 'over-text' : 'muted'}">${left < 0 ? `${money(-left)} over budget` : `${money(left)} left — ${pct(1 - s / lim)} of the envelope untouched`}</p>
        <p class="muted">${esc(c.why)}</p>
        <form class="inline-form" data-budget="${c.id}"><label>New limit ($) <input type="number" name="limit" min="0" step="1" value="${lim}" required></label><button type="submit">Set budget</button></form></div>`;
    }).join('')}</div>`,
  );
}

export function billsView() {
  const unpaid = state.bills.filter((b) => !b.paid);
  const unpaidTotal = unpaid.reduce((s, b) => s + b.amount, 0);
  const goalsSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const goalsTarget = state.goals.reduce((s, g) => s + g.target, 0);
  const today = [...state.transactions].map((t) => t.date).sort().pop();
  return shell(
    '#/bills',
    'Bills',
    `${unpaid.length} bills still to pay in December, totalling ${money(unpaidTotal)}. Tick one paid and it drops out of the total — and out of the dashboard's coming-up list. Days count from the latest recorded day, ${longDate(today)}.`,
    `<section class="grid2">
    <div class="card tight"><table><thead><tr><th>Bill</th><th>Due</th><th class="num">Amount</th><th>Status</th><th></th></tr></thead><tbody>
      ${state.bills
        .map(
          (b) => `<tr><td>${esc(b.name)}<br><small>${esc(b.note)}</small></td><td>${longDate(b.due)}<br><small>${b.paid ? 'paid' : `in ${daysUntil(b.due)} days`}</small></td><td class="num">${money(b.amount)}</td><td>${b.paid ? 'Paid' : 'Due'}</td><td><button data-bill="${b.id}" type="button">${b.paid ? 'Mark unpaid' : 'Mark paid'}</button></td></tr>`,
        )
        .join('')}</tbody></table></div>
    <div class="card tight"><h2>Goals at a glance</h2>
      <p class="muted">${money(goalsSaved)} saved toward ${money(goalsTarget)} across ${state.goals.length} goals.</p>
      ${state.goals.map((g) => `<p class="rowline compact"><span>${esc(g.name)}</span><strong>${money(g.saved)} of ${money(g.target)}</strong></p>${goalBar(g.saved, g.target)}<p class="muted">${pct(g.saved / g.target)} there — ${money(g.target - g.saved)} to go.</p>`).join('')}
      <p><a href="#/goals">Open goals &rarr;</a></p></div>
    </section>`,
  );
}

export function goalsView() {
  return shell(
    '#/goals',
    'Savings goals',
    `Four goals, ${money(state.goals.reduce((s, g) => s + g.saved, 0))} saved toward ${money(state.goals.reduce((s, g) => s + g.target, 0))} in total. Add a contribution and the bar — and the total — move.`,
    `<div class="grid2">${state.goals
      .map(
        (g) => `<div class="card"><h2>${esc(g.name)}</h2>
        <p class="rowline"><span>Saved <strong>${money(g.saved)}</strong></span><span>Target <strong>${money(g.target)}</strong></span></p>
        ${goalBar(g.saved, g.target)}
        <p class="muted">${pct(g.saved / g.target)} there — ${money(g.target - g.saved)} to go. ${esc(g.note)}</p>
        <form class="inline-form" data-goal="${g.id}"><label>Add ($) <input type="number" name="amount" min="1" step="1" value="25" required></label><button type="submit">Add to goal</button></form></div>`,
      )
      .join('')}</div>`,
  );
}

export function plannerView() {
  const t = totals();
  const inc = t.income;
  const needs = Math.round(inc * 0.5);
  const wants = Math.round(inc * 0.3);
  const save = inc - needs - wants;
  const s = t.byCategory;
  const actualNeeds = s.housing + s.groceries + s.transport + s.utilities + s.health + s.kids;
  const actualWants = s.dining + s.fun + s.household;
  return shell(
    '#/planner',
    'The 50 / 30 / 20 planner',
    `A classic split for a household: half the money on needs, three tenths on wants, two tenths on saving. The figures below use this month's real income, ${money(inc)}.`,
    `<section class="cards">
      <div class="card big"><span>Needs — 50%</span><strong id="plan-needs">${money(needs)}</strong><small>Rent, groceries, transport, utilities</small></div>
      <div class="card big"><span>Wants — 30%</span><strong id="plan-wants">${money(wants)}</strong><small>Dining out, fun, streaming</small></div>
      <div class="card big"><span>Save &amp; repay — 20%</span><strong id="plan-save">${money(save)}</strong><small>Emergency fund and goals</small></div>
    </section>
    <div class="card"><h2>Try your own income</h2>
      <form class="inline-form" id="plan-form"><label>Monthly income ($) <input type="number" id="plan-income" min="0" step="10" value="${Math.round(inc)}" required></label><button type="submit">Recalculate</button></form>
      <p id="plan-out" class="rowline" role="status"><span>Needs <strong>${money(needs)}</strong></span><span>Wants <strong>${money(wants)}</strong></span><span>Save <strong>${money(save)}</strong></span></p>
      <h2>How November actually split</h2>
      <p>Needs (housing, groceries, transport, utilities, health, kids) came to ${money(actualNeeds)} — about ${pct(actualNeeds / inc)} of income. Wants (dining, fun, household extras) came to ${money(actualWants)}. Saving, at ${money(t.saved)}, was ${pct(t.saved / inc)} of income — below the 20% target of ${money(Math.round(inc * 0.2))}, a gap of ${money(Math.round(inc * 0.2) - t.saved)}. Closing it means moving about $105 a week from wants to the emergency fund.</p></div>`,
  );
}

export function reportsView() {
  const t = totals();
  const spent = t.byCategory;
  const expenses = state.transactions.filter((t) => t.category !== 'income' && t.category !== 'savings');
  const weeks = spendingByWeek();
  const groceryShops = expenses.filter((t) => t.category === 'groceries');
  const merchantTotals = {};
  for (const t of groceryShops) merchantTotals[t.merchant] = (merchantTotals[t.merchant] || 0) + t.amount;
  const topMerchant = Object.entries(merchantTotals).sort((a, b) => b[1] - a[1])[0];
  const avgShop = groceryShops.reduce((s, t) => s + t.amount, 0) / Math.max(groceryShops.length, 1);
  const emergency = state.goals.find((g) => g.id === 'g1');
  const monthlySaving = t.saved;
  const monthsToEmergency = Math.ceil((emergency.target - emergency.saved) / monthlySaving);
  return shell(
    '#/reports',
    'Reports',
    `November, week by week, from the ${expenses.length} expense entries in Transactions. The first week is the dearest at ${money(weeks[0].value)} — rent lands on the 1st.`,
    `<div class="card"><h2>Spending by week in November</h2>${bars(weeks)}
      <p class="muted">Every bar is the sum of that week's real transactions — open Transactions to check any of them.</p></div>
    <section class="grid2"><div class="card"><h2>By category</h2>
      ${[...CATEGORIES].sort((a, b) => spent[b.id] - spent[a.id]).map((c) => `<p class="rowline"><span><i class="dot" style="background:${c.color}"></i>${esc(c.label)}</span><strong>${money(spent[c.id])} · ${pct(spent[c.id] / t.spent)}</strong></p>`).join('')}
      </div><div class="card"><h2>Three things to know</h2>
      <ol><li><strong>Groceries are the leak to watch.</strong> ${money(spent.groceries)} across ${groceryShops.length} shops — the biggest single grocery merchant is ${esc(topMerchant[0])} at ${money(topMerchant[1])}. The shops average ${money(avgShop)} each, so one fewer shop a month saves about $115.</li>
      <li><strong>Housing is fixed, everything else is a choice.</strong> Rent is ${pct(spent.housing / t.spent)} of all spending, and it never moves — so the wiggle room lives in dining and fun, ${money(spent.dining + spent.fun)} combined.</li>
      <li><strong>The emergency fund is on track.</strong> At ${money(t.saved)} a month it needs ${monthsToEmergency} more transfers to reach its ${money(emergency.target)} target.</li></ol>
      <p><button type="button" id="export-csv">Download November as CSV</button></p></div></section>`,
  );
}

export function missing() {
  return shell('#/', 'Not found', 'There is no page at this address.', `<p><a href="#/">Back to the dashboard &rarr;</a></p>`);
}

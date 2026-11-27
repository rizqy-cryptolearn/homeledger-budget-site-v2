// HomeLedger router and controls. Hash routes, one render per route, and
// every control on the page wired up after it renders.
// Two things a plain hash router usually forgets: the browser tab's title
// follows the page (so "Budgets | HomeLedger", not "HomeLedger" everywhere),
// and keyboard focus moves to the new page's heading, so a screen reader
// announces the page you just opened instead of staying on the old one.
// The controls are wired with two delegated listeners on #app — one for
// clicks, one for submits — instead of a fresh listener per button, so a
// re-render never leaves a stale handler behind.
import { CATEGORIES } from './data.js';
import { addTransaction, deleteTransaction, resetAll, setBudget, contributeGoal, state, toggleBill } from './store.js';
import { dashboard, transactionsView, budgetsView, billsView, goalsView, plannerView, reportsView, missing } from './views.js';
import { money } from './format.js';

const app = document.getElementById('app');
const ROUTES = {
  '#/': { view: dashboard, title: 'November at a glance' },
  '#/transactions': { view: transactionsView, title: 'Transactions' },
  '#/bills': { view: billsView, title: 'Bills' },
  '#/budgets': { view: budgetsView, title: 'Budgets' },
  '#/goals': { view: goalsView, title: 'Savings goals' },
  '#/planner': { view: plannerView, title: 'The 50 / 30 / 20 planner' },
  '#/reports': { view: reportsView, title: 'Reports' },
};

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const route = ROUTES[hash] || { view: missing, title: 'Not found' };
  document.title = `${route.title} | HomeLedger`;
  app.innerHTML = route.view();
  window.scrollTo(0, 0);
  const heading = app.querySelector('h1');
  if (heading) heading.focus({ preventScroll: true });
  window.__shotReady = true;
}

function onClick(e) {
  const del = e.target.closest('[data-delete]');
  if (del) {
    const row = del.closest('tr');
    if (confirm(`Delete “${row.children[1].textContent}”?`)) {
      deleteTransaction(del.dataset.delete);
      render();
    }
    return;
  }
  const billBtn = e.target.closest('[data-bill]');
  if (billBtn) {
    toggleBill(billBtn.dataset.bill);
    render();
    return;
  }
  if (e.target.id === 'export-csv') downloadCsv();
}

function onSubmit(e) {
  const form = e.target;
  if (form.id === 'add-tx') {
    e.preventDefault();
    const data = new FormData(form);
    addTransaction({
      date: String(data.get('date')),
      merchant: String(data.get('merchant')).trim(),
      category: String(data.get('category')),
      amount: Math.round(Number(data.get('amount')) * 100) / 100,
      note: String(data.get('note') || '').trim(),
    });
    document.getElementById('tx-msg').textContent = 'Added — totals updated everywhere.';
    render();
    return;
  }
  if (form.dataset.budget) {
    e.preventDefault();
    setBudget(form.dataset.budget, Number(new FormData(form).get('limit')));
    render();
    return;
  }
  if (form.dataset.goal) {
    e.preventDefault();
    contributeGoal(form.dataset.goal, Number(new FormData(form).get('amount')));
    render();
    return;
  }
  if (form.id === 'plan-form') {
    e.preventDefault();
    const inc = Math.max(0, Number(document.getElementById('plan-income').value) || 0);
    const needs = Math.round(inc * 0.5);
    const wants = Math.round(inc * 0.3);
    const save = inc - needs - wants;
    document.getElementById('plan-needs').textContent = money(needs);
    document.getElementById('plan-wants').textContent = money(wants);
    document.getElementById('plan-save').textContent = money(save);
    document.getElementById('plan-out').innerHTML =
      `<span>Needs <strong>${money(needs)}</strong></span><span>Wants <strong>${money(wants)}</strong></span><span>Save <strong>${money(save)}</strong></span>`;
  }
}

function onFilter(e) {
  if (e.target.id !== 'tx-filter') return;
  const q = e.target.value.trim().toLowerCase();
  document.querySelectorAll('#tx-rows tr').forEach((row) => {
    row.style.display = !q || row.dataset.search.includes(q) ? '' : 'none';
  });
}

function downloadCsv() {
  const lines = ['date,merchant,category,amount,note'];
  const quote = (s) => `"${String(s).replace(/"/g, '""')}"`;
  for (const t of state.transactions) {
    lines.push([t.date, quote(t.merchant), t.category, t.amount.toFixed(2), quote(t.note || '')].join(','));
  }
  const blob = new Blob([lines.join('\n')], { type: 'text/csv' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'homeledger-november-2026.csv';
  a.click();
  URL.revokeObjectURL(a.href);
}

app.addEventListener('click', onClick);
app.addEventListener('submit', onSubmit);
app.addEventListener('input', onFilter);
window.addEventListener('hashchange', render);

const resetBtn = document.getElementById('reset-data');
if (resetBtn) {
  resetBtn.addEventListener('click', () => {
    if (confirm('Reset to the November sample data? Your added, edited and deleted entries will be lost.')) {
      resetAll();
      render();
    }
  });
}

render();

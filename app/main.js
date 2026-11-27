// HomeLedger router and controls. Hash routes, one render per route, and
// every form and button on the page wired up after it renders.
// Two things a plain hash router usually forgets: the browser tab's title
// follows the page (so "Budgets | HomeLedger", not "HomeLedger" everywhere),
// and keyboard focus moves to the new page's heading, so a screen reader
// announces the page you just opened instead of staying on the old one.
import { CATEGORIES } from './data.js';
import { addTransaction, deleteTransaction, resetAll, setBudget, contributeGoal, state, toggleBill } from './store.js';
import { dashboard, transactionsView, budgetsView, billsView, goalsView, plannerView, reportsView, missing } from './views.js';
import { money } from './format.js';

const app = document.getElementById('app');
const ROUTES = {
  '#/': { view: dashboard, title: 'November at a glance' },
  '#/transactions': { view: transactionsView, title: 'Transactions' },
  '#/budgets': { view: budgetsView, title: 'Budgets' },
  '#/bills': { view: billsView, title: 'Bills' },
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
  wire();
  window.scrollTo(0, 0);
  const heading = app.querySelector('h1');
  if (heading) heading.focus({ preventScroll: true });
  window.__shotReady = true;
}

function wire() {
  const addForm = document.getElementById('add-tx');
  if (addForm) {
    addForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(addForm);
      addTransaction({
        date: String(data.get('date')),
        merchant: String(data.get('merchant')).trim(),
        category: String(data.get('category')),
        amount: Math.round(Number(data.get('amount')) * 100) / 100,
        note: String(data.get('note') || '').trim(),
      });
      document.getElementById('tx-msg').textContent = 'Added — totals updated everywhere.';
      render();
    });
  }
  const filter = document.getElementById('tx-filter');
  if (filter) {
    filter.addEventListener('input', () => {
      const q = filter.value.trim().toLowerCase();
      document.querySelectorAll('#tx-rows tr').forEach((row) => {
        row.style.display = !q || row.dataset.search.includes(q) ? '' : 'none';
      });
    });
  }
  app.querySelectorAll('[data-delete]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (confirm(`Delete “${btn.closest('tr').children[1].textContent}”?`)) {
        deleteTransaction(btn.dataset.delete);
        render();
      }
    });
  });
  app.querySelectorAll('[data-bill]').forEach((btn) => {
    btn.addEventListener('click', () => {
      toggleBill(btn.dataset.bill);
      render();
    });
  });
  app.querySelectorAll('[data-budget]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      setBudget(form.dataset.budget, Number(new FormData(form).get('limit')));
      render();
    });
  });
  app.querySelectorAll('[data-goal]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      contributeGoal(form.dataset.goal, Number(new FormData(form).get('amount')));
      render();
    });
  });
  const planForm = document.getElementById('plan-form');
  if (planForm) {
    planForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const inc = Math.max(0, Number(document.getElementById('plan-income').value) || 0);
      const needs = Math.round(inc * 0.5);
      const wants = Math.round(inc * 0.3);
      const save = inc - needs - wants;
      document.getElementById('plan-needs').textContent = money(needs);
      document.getElementById('plan-wants').textContent = money(wants);
      document.getElementById('plan-save').textContent = money(save);
      const out = document.getElementById('plan-out');
      out.innerHTML = `<span>Needs <strong>${money(needs)}</strong></span><span>Wants <strong>${money(wants)}</strong></span><span>Save <strong>${money(save)}</strong></span>`;
    });
  }
  const exportBtn = document.getElementById('export-csv');
  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      const lines = ['date,merchant,category,amount,note'];
      for (const t of state.transactions) {
        const q = (s) => `"${String(s).replace(/"/g, '""')}"`;
        lines.push([t.date, q(t.merchant), t.category, t.amount.toFixed(2), q(t.note || '')].join(','));
      }
      const blob = new Blob([lines.join('\n')], { type: 'text/csv' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'homeledger-november-2026.csv';
      a.click();
      URL.revokeObjectURL(a.href);
    });
  }
  const resetBtn = document.getElementById('reset-data');
  if (resetBtn && !resetBtn.dataset.wired) {
    resetBtn.dataset.wired = '1';
    resetBtn.addEventListener('click', () => {
      if (confirm('Reset to the November sample data? Your added, edited and deleted entries will be lost.')) {
        resetAll();
        render();
      }
    });
  }
}

window.addEventListener('hashchange', render);
render();

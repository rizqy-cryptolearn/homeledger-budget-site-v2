// HomeLedger store: the seed data, saved edits, and every total the
// site shows. Totals are always computed from the transactions, never
// typed in, so the dashboard, budgets and reports cannot disagree.
// totals() is the one place that answers "how did November go" in a
// single object; the views read from it instead of re-adding the same
// columns on every page.
import { BILLS, CATEGORIES, GOALS, TRANSACTIONS } from './data.js';

const KEY = 'homeledger-v2';

function clone(x) {
  return JSON.parse(JSON.stringify(x));
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.transactions)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export const state = load() || {
  transactions: clone(TRANSACTIONS).sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0)),
  bills: clone(BILLS),
  goals: clone(GOALS),
  budgets: Object.fromEntries(CATEGORIES.map((c) => [c.id, c.limit])),
};

export function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Private browsing or a full store: the site still works for the session.
  }
}

export function resetAll() {
  state.transactions = clone(TRANSACTIONS).sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  state.bills = clone(BILLS);
  state.goals = clone(GOALS);
  state.budgets = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.limit]));
  save();
}

export function income() {
  return state.transactions.filter((t) => t.category === 'income').reduce((s, t) => s + t.amount, 0);
}

export function savingsMoved() {
  return state.transactions.filter((t) => t.category === 'savings').reduce((s, t) => s + t.amount, 0);
}

export function spentByCategory() {
  const out = Object.fromEntries(CATEGORIES.map((c) => [c.id, 0]));
  for (const t of state.transactions) {
    if (t.category in out) out[t.category] += t.amount;
  }
  return out;
}

export function totalSpent() {
  return Object.values(spentByCategory()).reduce((a, b) => a + b, 0);
}

export function remaining() {
  return income() - totalSpent() - savingsMoved();
}

// The month in one object: income, spending by category, what is left,
// and what share of income each category took. Every page that shows a
// headline figure reads it here, so two pages can never disagree.
export function totals() {
  const inc = income();
  const byCategory = spentByCategory();
  const spent = Object.values(byCategory).reduce((a, b) => a + b, 0);
  const saved = savingsMoved();
  return {
    income: inc,
    spent,
    saved,
    left: inc - spent - saved,
    byCategory,
    share: Object.fromEntries(CATEGORIES.map((c) => [c.id, inc > 0 ? byCategory[c.id] / inc : 0])),
  };
}

// Share of income one category took, as a fraction (0.31 means 31%).
export function categoryShare(id) {
  const inc = income();
  return inc > 0 ? (spentByCategory()[id] || 0) / inc : 0;
}

export function addTransaction(t) {
  state.transactions.push({ ...t, id: 't' + Date.now().toString(36) });
  state.transactions.sort((a, b) => (a.date < b.date ? 1 : -1));
  save();
}

export function deleteTransaction(id) {
  state.transactions = state.transactions.filter((t) => t.id !== id);
  save();
}

export function toggleBill(id) {
  const bill = state.bills.find((b) => b.id === id);
  if (bill) bill.paid = !bill.paid;
  save();
}

export function setBudget(category, limit) {
  state.budgets[category] = Math.max(0, Math.round(limit));
  save();
}

export function contributeGoal(id, amount) {
  const goal = state.goals.find((g) => g.id === id);
  if (!goal) return;
  goal.saved = Math.min(goal.target, goal.saved + Math.max(0, amount));
  save();
}

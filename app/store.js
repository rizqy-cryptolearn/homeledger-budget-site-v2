// HomeLedger store: the seed data, saved edits, and every total the
// site shows. Totals are always computed from the transactions, never
// typed in, so the dashboard, budgets and reports cannot disagree.
// totals() is the one place that answers "how did November go" in a
// single object; the views read from it instead of re-adding the same
// columns on every page.
import { BILLS, CATEGORIES, GOALS, TRANSACTIONS } from './data.js';

const KEY = 'homeledger-v2';

// Newest first: the transactions list and the dashboard's "latest" rows
// both want the most recent day on top.
function byDateDesc(a, b) {
  if (a.date === b.date) return 0;
  return a.date < b.date ? 1 : -1;
}

function deepClone(value) {
  return JSON.parse(JSON.stringify(value));
}

function readSaved() {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY));
    if (!parsed || !Array.isArray(parsed.transactions)) return null;
    return parsed;
  } catch {
    return null;
  }
}

// Write the state back to the browser. Returns false when the store is
// unavailable (private browsing, full quota) — the site still works for
// the session, it just cannot remember the edits.
function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

function freshState() {
  return {
    transactions: deepClone(TRANSACTIONS).sort(byDateDesc),
    bills: deepClone(BILLS),
    goals: deepClone(GOALS),
    budgets: Object.fromEntries(CATEGORIES.map((c) => [c.id, c.limit])),
  };
}

export const state = readSaved() || freshState();

export function resetAll() {
  Object.assign(state, freshState());
  persist();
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
  state.transactions.sort(byDateDesc);
  persist();
}

export function deleteTransaction(id) {
  state.transactions = state.transactions.filter((t) => t.id !== id);
  persist();
}

export function toggleBill(id) {
  const bill = state.bills.find((b) => b.id === id);
  if (bill) bill.paid = !bill.paid;
  persist();
}

export function setBudget(category, limit) {
  state.budgets[category] = Math.max(0, Math.round(limit));
  persist();
}

export function contributeGoal(id, amount) {
  const goal = state.goals.find((g) => g.id === id);
  if (!goal) return;
  goal.saved = Math.min(goal.target, goal.saved + Math.max(0, amount));
  persist();
}

// HomeLedger state: the household's transactions, budgets and savings
// goals, plus every calculation the pages share. Changes are kept in
// memory and, where the browser allows it, saved to localStorage so the
// household's edits survive a reload. Nothing is ever sent anywhere.

import { CATEGORIES, GOALS, MONTHLY_SUMMARY, SEED_TRANSACTIONS } from './data.js';

const KEY = 'homeledger-v1';

function loadSaved() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.transactions)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function load() {
  const saved = loadSaved();
  if (saved) {
    return {
      transactions: saved.transactions,
      budgets: { ...Object.fromEntries(CATEGORIES.map((c) => [c.id, c.budget])), ...(saved.budgets || {}) },
      goals: saved.goals && saved.goals.length ? saved.goals : GOALS.map((g) => ({ ...g })),
      month: saved.month || '2026-11',
    };
  }
  return {
    transactions: SEED_TRANSACTIONS.map((t) => ({ ...t })),
    budgets: Object.fromEntries(CATEGORIES.map((c) => [c.id, c.budget])),
    goals: GOALS.map((g) => ({ ...g })),
    month: '2026-11',
  };
}

export const state = load();

export function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify({
      transactions: state.transactions,
      budgets: state.budgets,
      goals: state.goals,
      month: state.month,
    }));
  } catch {
    // Private mode or a host that blocks storage: the site still works,
    // edits just last until the page is closed.
  }
}

export function resetAll() {
  state.transactions = SEED_TRANSACTIONS.map((t) => ({ ...t }));
  state.budgets = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.budget]));
  state.goals = GOALS.map((g) => ({ ...g }));
  state.month = '2026-11';
  save();
}

export function monthTransactions(month) {
  return state.transactions
    .filter((t) => t.date.startsWith(month))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function monthTotals(month) {
  let income = 0;
  let spent = 0;
  for (const t of state.transactions) {
    if (!t.date.startsWith(month)) continue;
    if (t.type === 'income') income += t.amount;
    else spent += t.amount;
  }
  return { income, spent, saved: income - spent, rate: income > 0 ? (income - spent) / income : 0 };
}

export function categorySpent(month) {
  const out = Object.fromEntries(CATEGORIES.map((c) => [c.id, 0]));
  for (const t of state.transactions) {
    if (t.type === 'expense' && t.date.startsWith(month) && t.category in out) out[t.category] += t.amount;
  }
  return out;
}

export function categoryName(id) {
  if (id === 'income') return 'Income';
  const found = CATEGORIES.find((c) => c.id === id);
  return found ? found.name : id;
}

export function categoryColor(id) {
  const found = CATEGORIES.find((c) => c.id === id);
  return found ? found.color : '#6c757d';
}

export function addTransaction(t) {
  const id = 'u' + Date.now().toString(36) + Math.floor(Math.random() * 1000);
  state.transactions.push({ id, ...t });
  save();
  return id;
}

export function updateTransaction(id, patch) {
  const found = state.transactions.find((t) => t.id === id);
  if (!found) return false;
  Object.assign(found, patch);
  save();
  return true;
}

export function deleteTransaction(id) {
  const i = state.transactions.findIndex((t) => t.id === id);
  if (i === -1) return false;
  state.transactions.splice(i, 1);
  save();
  return true;
}

export function setBudget(categoryId, limit) {
  state.budgets[categoryId] = limit;
  save();
}

export function addToGoal(goalId, amount) {
  const goal = state.goals.find((g) => g.id === goalId);
  if (!goal) return false;
  goal.saved = Math.min(goal.target, Math.max(0, goal.saved + amount));
  save();
  return true;
}

export function addGoal(goal) {
  const id = 'g' + Date.now().toString(36);
  state.goals.push({ id, ...goal });
  save();
  return id;
}

export function trend() {
  // The six-month trend follows the live November and October totals and
  // the closed months before them.
  return MONTHLY_SUMMARY.map((m) => {
    if (m.month === state.month || m.month === '2026-10' || m.month === '2026-11') {
      const live = monthTotals(m.month);
      return { ...m, income: live.income, spent: live.spent };
    }
    return m;
  });
}

export function topCategory(month) {
  const spent = categorySpent(month);
  let best = null;
  for (const c of CATEGORIES) {
    if (!best || spent[c.id] > spent[best.id]) best = c;
  }
  return { category: best, amount: spent[best.id] };
}

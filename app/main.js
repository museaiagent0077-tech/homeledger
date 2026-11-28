// HomeLedger router and wiring: hash routes, month switching, filters,
// transaction add/edit/delete, budget limits, savings goals and the three
// planner calculators. Every control on the page is wired here.
//
//   #/                Dashboard
//   #/transactions    Transactions
//   #/budgets         Budgets
//   #/goals           Savings goals
//   #/report          Monthly report
//   #/planner         Budget planner
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { CATEGORIES } from './data.js';
import { state, save, resetAll, monthTotals, categorySpent, addTransaction, updateTransaction, deleteTransaction, setBudget, addToGoal, addGoal, trend } from './store.js';
import { money } from './format.js';
import { drawDonut, drawBars } from './charts.js';
import { dashboard, transactionsPage, budgetsPage, goalsPage, reportPage, plannerPage, notFound } from './views.js';

const app = document.getElementById('app');
let editingTx = null;
let editingBudget = null;

function currentRoute() {
  const hash = location.hash || '#/';
  const path = hash.slice(1);
  if (path === '/' || path === '') return 'dashboard';
  if (path === '/transactions') return 'transactions';
  if (path === '/budgets') return 'budgets';
  if (path === '/goals') return 'goals';
  if (path === '/report') return 'report';
  if (path === '/planner') return 'planner';
  return 'missing';
}

function markNav(route) {
  document.querySelectorAll('.nav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.route === route);
  });
}

function drawCharts(route) {
  const donut = document.getElementById('donutChart');
  if (donut) {
    const spent = categorySpent(state.month);
    drawDonut(donut, CATEGORIES.map((c) => ({ value: spent[c.id], color: c.color })));
  }
  const bars = document.getElementById('barChart');
  if (bars) drawBars(bars, trend());
}

function render() {
  window.__shotReady = false;
  const route = currentRoute();
  markNav(route);
  if (route === 'dashboard') {
    app.innerHTML = dashboard();
    document.title = 'HomeLedger — Household Budget Dashboard';
  } else if (route === 'transactions') {
    app.innerHTML = transactionsPage(editingTx);
    document.title = 'Transactions | HomeLedger';
  } else if (route === 'budgets') {
    app.innerHTML = budgetsPage(editingBudget);
    document.title = 'Budgets | HomeLedger';
  } else if (route === 'goals') {
    app.innerHTML = goalsPage();
    document.title = 'Savings Goals | HomeLedger';
  } else if (route === 'report') {
    app.innerHTML = reportPage();
    document.title = 'Monthly Report | HomeLedger';
  } else if (route === 'planner') {
    app.innerHTML = plannerPage();
    document.title = 'Budget Planner | HomeLedger';
  } else {
    app.innerHTML = notFound();
    document.title = 'Not found | HomeLedger';
  }
  drawCharts(route);
  wirePage(route);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function wirePage(route) {
  const monthSelect = document.getElementById('monthSelect');
  if (monthSelect) {
    monthSelect.addEventListener('change', () => {
      state.month = monthSelect.value;
      save();
      render();
    });
  }

  const addForm = document.getElementById('addTxForm');
  if (addForm) {
    addForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(addForm);
      const amount = Number(data.get('amount'));
      const msg = document.getElementById('addTxMsg');
      if (!data.get('description').trim() || !(amount > 0) || !data.get('date')) {
        msg.textContent = 'Please fill in a date, a description and an amount above Rp 0.';
        return;
      }
      addTransaction({
        date: String(data.get('date')),
        description: String(data.get('description')).trim(),
        category: String(data.get('category')),
        type: String(data.get('type')),
        amount,
      });
      editingTx = null;
      render();
      const after = document.getElementById('addTxMsg');
      if (after) after.textContent = 'Added. The dashboard, budgets and report already include it.';
    });
  }

  const goalForm = document.getElementById('goalForm');
  if (goalForm) {
    goalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(goalForm);
      addGoal({
        name: String(data.get('name')).trim(),
        note: 'A goal the family just started.',
        saved: 0,
        target: Number(data.get('target')),
        monthly: Number(data.get('monthly')),
        due: String(data.get('due')).trim(),
      });
      render();
      const after = document.getElementById('goalMsg');
      if (after) after.textContent = 'Goal created — it is now listed above.';
    });
  }

  const search = document.getElementById('txSearch');
  const catFilter = document.getElementById('txCategory');
  const typeFilter = document.getElementById('txType');
  if (search || catFilter || typeFilter) {
    const applyFilters = () => {
      const q = (search ? search.value : '').toLowerCase();
      const cat = catFilter ? catFilter.value : '';
      const type = typeFilter ? typeFilter.value : '';
      document.querySelectorAll('#txBody tr').forEach((row) => {
        const text = row.textContent.toLowerCase();
        const rowCat = row.querySelector('.tx-cat');
        const catName = rowCat ? rowCat.textContent : '';
        const isIncome = row.textContent.includes('+Rp');
        const matchQ = !q || text.includes(q);
        const matchCat = !cat || catName === (CATEGORIES.find((c) => c.id === cat)?.name || (cat === 'income' ? 'Income' : ''));
        const matchType = !type || (type === 'income' ? isIncome : !isIncome);
        row.style.display = matchQ && matchCat && matchType ? '' : 'none';
      });
    };
    if (search) search.addEventListener('input', applyFilters);
    if (catFilter) catFilter.addEventListener('change', applyFilters);
    if (typeFilter) typeFilter.addEventListener('change', applyFilters);
  }
}

document.addEventListener('click', (e) => {
  const button = e.target.closest('[data-action]');
  if (!button) return;
  const action = button.dataset.action;
  const id = button.dataset.id;

  if (action === 'delete-tx') {
    const row = button.closest('tr');
    const desc = row ? row.cells[1].textContent : 'this transaction';
    if (window.confirm(`Delete “${desc}”? This cannot be undone.`)) {
      deleteTransaction(id);
      render();
    }
  } else if (action === 'edit-tx') {
    editingTx = id;
    render();
  } else if (action === 'save-tx') {
    const patch = {
      date: document.getElementById('editDate').value,
      description: document.getElementById('editDesc').value.trim(),
      category: document.getElementById('editCat').value,
      type: document.getElementById('editType').value,
      amount: Number(document.getElementById('editAmount').value),
    };
    if (patch.description && patch.amount > 0 && patch.date) {
      updateTransaction(id, patch);
    }
    editingTx = null;
    render();
  } else if (action === 'cancel-edit') {
    editingTx = null;
    editingBudget = null;
    render();
  } else if (action === 'edit-budget') {
    editingBudget = id;
    render();
  } else if (action === 'save-budget') {
    const limit = Number(document.getElementById('budgetInput').value);
    if (Number.isFinite(limit) && limit >= 0) setBudget(id, limit);
    editingBudget = null;
    render();
  } else if (action === 'add-goal') {
    const input = document.getElementById(`goalAdd-${id}`);
    const amount = Number(input.value);
    if (amount > 0) {
      addToGoal(id, amount);
      render();
    } else {
      input.focus();
      input.placeholder = 'Enter an amount above Rp 0';
    }
  } else if (action === 'calc-split') {
    const income = Number(document.getElementById('splitIncome').value) || 0;
    document.getElementById('splitResult').textContent =
      `With a monthly income of ${money(income)}: needs ${money(income * 0.5)}, wants ${money(income * 0.3)}, savings ${money(income * 0.2)}.`;
  } else if (action === 'calc-goal') {
    const target = Number(document.getElementById('goalTarget').value) || 0;
    const saved = Number(document.getElementById('goalSaved').value) || 0;
    const monthly = Number(document.getElementById('goalMonthly').value) || 0;
    const el = document.getElementById('goalResult');
    if (saved >= target) {
      el.textContent = `You have already reached ${money(target)} — well done.`;
    } else if (monthly <= 0) {
      el.textContent = 'Enter a monthly saving above Rp 0 to work out a date.';
    } else {
      const months = Math.ceil((target - saved) / monthly);
      const finish = new Date(2026, 10 + months, 1);
      const names = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
      el.textContent = `Saving ${money(monthly)} a month reaches ${money(target)} in ${months} month${months === 1 ? '' : 's'} — around ${names[finish.getMonth()]} ${finish.getFullYear()}.`;
    }
  } else if (action === 'calc-habit') {
    const times = Number(document.getElementById('habitTimes').value) || 0;
    const cost = Number(document.getElementById('habitCost').value) || 0;
    const monthly = (times * cost * 52) / 12;
    document.getElementById('habitResult').textContent =
      `That habit costs ${money(monthly)} a month — ${money(monthly * 12)} a year. Cutting it in half saves ${money(monthly * 6)} a year.`;
  } else if (action === 'reset-data') {
    if (window.confirm('Reset HomeLedger to the Hartono family’s original November data? Your edits will be lost.')) {
      resetAll();
      editingTx = null;
      editingBudget = null;
      render();
    }
  }
});

window.addEventListener('hashchange', () => {
  editingTx = null;
  editingBudget = null;
  render();
});

window.addEventListener('resize', () => drawCharts(currentRoute()));

render();

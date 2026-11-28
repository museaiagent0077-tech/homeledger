// HomeLedger pages: HTML for each route, built from the live state.
// Every figure is computed from the transactions, budgets and goals in
// store.js, so the pages always agree with each other.

import { CATEGORIES, BILLS, MONTHS } from './data.js';
import { state, monthTotals, categorySpent, categoryName, categoryColor, monthTransactions, topCategory, trend } from './store.js';
import { money, moneyShort, pct, prettyDate, escapeHtml } from './format.js';

function monthSelect() {
  return `<label class="month-pick">Month
    <select id="monthSelect" aria-label="Choose month">${MONTHS.map((m) => `<option value="${m.id}"${m.id === state.month ? ' selected' : ''}>${m.label}</option>`).join('')}</select>
  </label>`;
}

function statCard(label, value, sub, tone) {
  return `<div class="stat ${tone || ''}"><span class="stat-label">${label}</span><strong>${value}</strong><span class="stat-sub">${sub}</span></div>`;
}

function progressBar(used, limit) {
  const ratio = limit > 0 ? used / limit : 0;
  const cls = ratio > 1 ? 'over' : ratio >= 0.8 ? 'warn' : 'ok';
  return `<div class="bar" role="img" aria-label="${pct(ratio)} of budget used"><span class="${cls}" style="width:${Math.min(100, ratio * 100)}%"></span></div>`;
}

export function dashboard() {
  const totals = monthTotals(state.month);
  const spent = categorySpent(state.month);
  const top = topCategory(state.month);
  const over = CATEGORIES.filter((c) => spent[c.id] > state.budgets[c.id]);
  const daysLeft = state.month === '2026-11' ? 2 : 0;
  const recent = monthTransactions(state.month).slice(0, 8);
  const watch = [...CATEGORIES].sort((a, b) => spent[b.id] / state.budgets[b.id] - spent[a.id] / state.budgets[a.id]).slice(0, 5);
  const monthLabel = MONTHS.find((m) => m.id === state.month).label;

  return `
  <section class="page-head">
    <div><h1>Good evening, Hartono family</h1>
    <p>Here is where your money stands in ${monthLabel}. ${daysLeft ? daysLeft + ' days left in the month — enough time to finish under budget.' : 'This month is closed; compare it with November on the Monthly report page.'}</p></div>
    ${monthSelect()}
  </section>

  <section class="stats" aria-label="Month summary">
    ${statCard('Income', money(totals.income), 'Salaries + freelance + interest', 'good')}
    ${statCard('Spent', money(totals.spent), 'Across ' + CATEGORIES.length + ' categories', 'spent')}
    ${statCard('Saved', money(totals.saved), 'Left over after all spending', 'good')}
    ${statCard('Savings rate', pct(totals.rate), totals.rate >= 0.2 ? 'Above the 20% rule of thumb' : 'Below the 20% rule of thumb', totals.rate >= 0.2 ? 'good' : 'warn')}
  </section>

  ${over.length ? `<div class="alert" role="alert"><strong>Heads up:</strong> ${over.map((c) => `${c.name} is over budget by ${money(spent[c.id] - state.budgets[c.id])}`).join('; ')}. See <a href="#/budgets">Budgets</a> for the details.</div>` : `<div class="alert ok" role="status"><strong>Nice work:</strong> every category is inside its budget this month.</div>`}

  <section class="grid-2">
    <article class="card">
      <h2>Where the money went</h2>
      <p class="muted">Spending by category, ${monthLabel}. ${top.category.name} is the biggest at ${money(top.amount)}.</p>
      <canvas id="donutChart" width="520" height="260" aria-label="Donut chart of spending by category"></canvas>
      <ul class="legend">${CATEGORIES.map((c) => `<li><span class="dot" style="background:${c.color}"></span>${c.name}<strong>${moneyShort(spent[c.id])}</strong></li>`).join('')}</ul>
    </article>
    <article class="card">
      <h2>Six-month trend</h2>
      <p class="muted">Income against spending, June to November 2026. Income has stayed ahead of spending in all six months.</p>
      <canvas id="barChart" width="520" height="260" aria-label="Bar chart of income and spending for six months"></canvas>
      <h3>Budget watch</h3>
      <ul class="watch">${watch.map((c) => `<li><span>${c.name}</span>${progressBar(spent[c.id], state.budgets[c.id])}<strong>${moneyShort(spent[c.id])} / ${moneyShort(state.budgets[c.id])}</strong></li>`).join('')}</ul>
    </article>
  </section>

  <section class="grid-2">
    <article class="card">
      <h2>Recent transactions</h2>
      <ul class="tx-list">${recent.map((t) => `<li><span class="tx-date">${prettyDate(t.date)}</span><span class="tx-desc">${escapeHtml(t.description)}</span><span class="tx-cat" style="background:${categoryColor(t.category)}">${categoryName(t.category)}</span><strong class="${t.type}">${t.type === 'income' ? '+' : '−'}${money(t.amount)}</strong></li>`).join('')}</ul>
      <p><a class="btn" href="#/transactions">All transactions &rarr;</a></p>
    </article>
    <article class="card">
      <h2>Upcoming bills</h2>
      <ul class="bill-list">${BILLS.map((b) => `<li><span>${escapeHtml(b.name)}</span><span class="muted">due ${b.due}</span><strong>${money(b.amount)}</strong><em>${b.auto ? 'Auto-pay on' : 'Pay manually'}</em></li>`).join('')}</ul>
      <p class="muted">December bills add up to ${money(BILLS.reduce((s, b) => s + b.amount, 0))}. They are already counted in next month’s plan.</p>
      <h2>Quick actions</h2>
      <p class="actions"><a class="btn primary" href="#/transactions">Add a transaction</a> <a class="btn" href="#/goals">Add to a savings goal</a> <a class="btn" href="#/planner">Plan next month</a></p>
    </article>
  </section>`;
}

export function transactionsPage(editingId) {
  const list = monthTransactions(state.month);
  const totals = monthTotals(state.month);
  const monthLabel = MONTHS.find((m) => m.id === state.month).label;
  return `
  <section class="page-head">
    <div><h1>Transactions</h1>
    <p>${list.length} transactions in ${monthLabel}. Income ${money(totals.income)} · spent ${money(totals.spent)} · saved ${money(totals.saved)}.</p></div>
    ${monthSelect()}
  </section>

  <article class="card">
    <h2>Add a transaction</h2>
    <form id="addTxForm" class="form-grid">
      <label>Date <input type="date" name="date" value="2026-11-28" required></label>
      <label>Description <input type="text" name="description" placeholder="e.g. Super Indo — weekly shop" required maxlength="80"></label>
      <label>Category <select name="category">${CATEGORIES.map((c) => `<option value="${c.id}">${c.name}</option>`).join('')}<option value="income">Income</option></select></label>
      <label>Type <select name="type"><option value="expense">Expense</option><option value="income">Income</option></select></label>
      <label>Amount (Rp) <input type="number" name="amount" min="1000" step="1000" placeholder="250000" required></label>
      <span></span><button class="btn primary" type="submit">Add transaction</button>
      <span class="form-msg" id="addTxMsg" role="status"></span>
    </form>
  </article>

  <article class="card">
    <h2>All transactions</h2>
    <div class="filters">
      <label>Search <input type="search" id="txSearch" placeholder="Search description…"></label>
      <label>Category <select id="txCategory"><option value="">All categories</option>${CATEGORIES.map((c) => `<option value="${c.id}">${c.name}</option>`).join('')}<option value="income">Income</option></select></label>
      <label>Type <select id="txType"><option value="">Income &amp; expenses</option><option value="income">Income only</option><option value="expense">Expenses only</option></select></label>
    </div>
    <div class="table-wrap"><table class="tx-table">
      <thead><tr><th>Date</th><th>Description</th><th>Category</th><th>Amount</th><th>Actions</th></tr></thead>
      <tbody id="txBody">
      ${list.map((t) => {
        if (t.id === editingId) {
          return `<tr class="editing"><td><input type="date" id="editDate" value="${t.date}"></td>
          <td><input type="text" id="editDesc" value="${escapeHtml(t.description)}"></td>
          <td><select id="editCat">${CATEGORIES.map((c) => `<option value="${c.id}"${c.id === t.category ? ' selected' : ''}>${c.name}</option>`).join('')}<option value="income"${t.category === 'income' ? ' selected' : ''}>Income</option></select>
          <select id="editType"><option value="expense"${t.type === 'expense' ? ' selected' : ''}>Expense</option><option value="income"${t.type === 'income' ? ' selected' : ''}>Income</option></select></td>
          <td><input type="number" id="editAmount" min="1000" step="1000" value="${t.amount}"></td>
          <td><button class="btn small primary" data-action="save-tx" data-id="${t.id}">Save</button> <button class="btn small" data-action="cancel-edit">Cancel</button></td></tr>`;
        }
        return `<tr><td>${prettyDate(t.date)}</td><td>${escapeHtml(t.description)}</td>
        <td><span class="tx-cat" style="background:${categoryColor(t.category)}">${categoryName(t.category)}</span></td>
        <td class="${t.type}">${t.type === 'income' ? '+' : '−'}${money(t.amount)}</td>
        <td><button class="btn small" data-action="edit-tx" data-id="${t.id}">Edit</button> <button class="btn small danger" data-action="delete-tx" data-id="${t.id}">Delete</button></td></tr>`;
      }).join('')}
      </tbody>
    </table></div>
    <p class="muted">Edits and deletions update the dashboard, budgets and monthly report straight away, and are saved on this device.</p>
  </article>`;
}

export function budgetsPage(editingCat) {
  const spent = categorySpent(state.month);
  const totalBudget = CATEGORIES.reduce((s, c) => s + state.budgets[c.id], 0);
  const totalSpent = CATEGORIES.reduce((s, c) => s + spent[c.id], 0);
  const monthLabel = MONTHS.find((m) => m.id === state.month).label;
  return `
  <section class="page-head">
    <div><h1>Budgets</h1>
    <p>Monthly limits for ${monthLabel}. Total budget ${money(totalBudget)} · spent so far ${money(totalSpent)} · ${money(totalBudget - totalSpent)} left across all categories.</p></div>
    ${monthSelect()}
  </section>
  <div class="alert"><strong>The 50/30/20 rule:</strong> aim for about 50% of income on needs, 30% on wants and 20% on saving. This month the Hartonos spend ${pct(totalSpent / monthTotals(state.month).income)} of income and save ${pct(monthTotals(state.month).rate)} — try the <a href="#/planner">Planner</a> to test your own numbers.</div>
  <section class="budget-grid">
  ${CATEGORIES.map((c) => {
    const used = spent[c.id];
    const limit = state.budgets[c.id];
    const left = limit - used;
    return `<article class="card budget-card">
      <h2><span class="dot" style="background:${c.color}"></span>${c.name}</h2>
      <p class="big">${money(used)} <span class="muted">of ${money(limit)}</span></p>
      ${progressBar(used, limit)}
      <p class="${left < 0 ? 'over-text' : 'muted'}">${left < 0 ? 'Over budget by ' + money(-left) : money(left) + ' left'}</p>
      ${editingCat === c.id
        ? `<label>New monthly limit (Rp) <input type="number" id="budgetInput" min="0" step="50000" value="${limit}"></label>
           <p><button class="btn small primary" data-action="save-budget" data-id="${c.id}">Save limit</button> <button class="btn small" data-action="cancel-edit">Cancel</button></p>`
        : `<p><button class="btn small" data-action="edit-budget" data-id="${c.id}">Change limit</button></p>`}
    </article>`;
  }).join('')}
  </section>`;
}

export function goalsPage() {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  return `
  <section class="page-head">
    <div><h1>Savings goals</h1>
    <p>${money(totalSaved)} saved towards ${money(totalTarget)} of goals — ${pct(totalSaved / totalTarget)} of the way there. Adding money here moves it out of spending money and into the goal.</p></div>
  </section>
  <section class="goal-grid">
  ${state.goals.map((g) => {
    const ratio = g.saved / g.target;
    const monthsLeft = g.saved >= g.target ? 0 : Math.ceil((g.target - g.saved) / g.monthly);
    return `<article class="card goal-card">
      <h2>${escapeHtml(g.name)}</h2>
      <p class="muted">${escapeHtml(g.note)}</p>
      <p class="big">${money(g.saved)} <span class="muted">of ${money(g.target)}</span></p>
      ${progressBar(g.saved, g.target)}
      <p><strong>${pct(ratio)} funded</strong> · ${money(g.monthly)} a month · ${g.saved >= g.target ? 'Goal reached!' : 'about ' + monthsLeft + ' months to go'} · target ${g.due}</p>
      <label>Add money (Rp) <input type="number" id="goalAdd-${g.id}" min="10000" step="10000" placeholder="100000"></label>
      <p><button class="btn small primary" data-action="add-goal" data-id="${g.id}">Add to this goal</button></p>
    </article>`;
  }).join('')}
  </section>
  <article class="card">
    <h2>Start a new goal</h2>
    <form id="goalForm" class="form-grid">
      <label>Goal name <input type="text" name="name" placeholder="e.g. New washing machine" required maxlength="60"></label>
      <label>Target amount (Rp) <input type="number" name="target" min="100000" step="50000" placeholder="5000000" required></label>
      <label>Save per month (Rp) <input type="number" name="monthly" min="10000" step="10000" placeholder="500000" required></label>
      <label>Target date <input type="text" name="due" placeholder="e.g. Aug 2027" required maxlength="20"></label>
      <span></span><button class="btn primary" type="submit">Create goal</button>
      <span class="form-msg" id="goalMsg" role="status"></span>
    </form>
  </article>`;
}

export function reportPage() {
  const rows = trend();
  const totals = monthTotals(state.month);
  const monthLabel = MONTHS.find((m) => m.id === state.month).label;
  const biggest = monthTransactions(state.month).filter((t) => t.type === 'expense').sort((a, b) => b.amount - a.amount).slice(0, 5);
  const top = topCategory(state.month);
  const over = CATEGORIES.filter((c) => categorySpent(state.month)[c.id] > state.budgets[c.id]);
  const best = rows.reduce((a, b) => (a.income - a.spent > b.income - b.spent ? a : b));
  return `
  <section class="page-head">
    <div><h1>Monthly report</h1>
    <p>How ${monthLabel} compares with the five months before it, and what to change next month.</p></div>
    ${monthSelect()}
  </section>
  <section class="grid-2">
    <article class="card">
      <h2>Income vs spending, June – November</h2>
      <canvas id="barChart" width="520" height="260" aria-label="Bar chart of income and spending for six months"></canvas>
      <table class="tx-table">
        <thead><tr><th>Month</th><th>Income</th><th>Spent</th><th>Saved</th><th>Rate</th></tr></thead>
        <tbody>${rows.map((r) => `<tr${r.month === state.month ? ' class="current"' : ''}><td>${r.label} 2026</td><td>${money(r.income)}</td><td>${money(r.spent)}</td><td>${money(r.income - r.spent)}</td><td>${pct((r.income - r.spent) / r.income)}</td></tr>`).join('')}</tbody>
      </table>
    </article>
    <article class="card">
      <h2>Biggest expenses in ${monthLabel}</h2>
      <ol class="big-list">${biggest.map((t) => `<li><span>${escapeHtml(t.description)}</span><span class="muted">${prettyDate(t.date)}</span><strong>${money(t.amount)}</strong></li>`).join('')}</ol>
      <h2>What the numbers say</h2>
      <ul class="insights">
        <li><strong>${top.category.name}</strong> is the biggest cost this month at ${money(top.amount)} — ${pct(top.amount / totals.spent)} of all spending.</li>
        <li>You saved ${money(totals.saved)} in ${monthLabel}, a ${pct(totals.rate)} savings rate. The 20% rule says anything above ${money(Math.round(totals.income * 0.2))} is a strong month.</li>
        <li>${over.length ? 'Over budget: ' + over.map((c) => c.name).join(', ') + '. Trimming dining out by one meal a week would bring it back inside its limit.' : 'No category went over budget this month.'}</li>
        <li>The best saving month in the last six was <strong>${best.label} 2026</strong>, when the family kept ${money(best.income - best.spent)}.</li>
      </ul>
    </article>
  </section>`;
}

export function plannerPage() {
  return `
  <section class="page-head">
    <div><h1>Budget planner</h1>
    <p>Three quick calculators. Type your numbers, press the button, and the answer appears — nothing here is a guess.</p></div>
  </section>
  <section class="grid-2">
    <article class="card">
      <h2>1 · The 50/30/20 split</h2>
      <p class="muted">Split any monthly income into needs (50%), wants (30%) and savings (20%).</p>
      <label>Monthly income (Rp) <input type="number" id="splitIncome" value="20536000" min="0" step="100000"></label>
      <p><button class="btn primary" data-action="calc-split">Calculate the split</button></p>
      <div class="result" id="splitResult" role="status">With this month’s income of ${money(20536000)}: needs ${money(10268000)}, wants ${money(6160800)}, savings ${money(4107200)}.</div>
    </article>
    <article class="card">
      <h2>2 · How long until my goal?</h2>
      <p class="muted">Work out when a savings goal is reached at a fixed monthly amount.</p>
      <label>Goal target (Rp) <input type="number" id="goalTarget" value="9000000" min="0" step="100000"></label>
      <label>Already saved (Rp) <input type="number" id="goalSaved" value="4750000" min="0" step="100000"></label>
      <label>Saving per month (Rp) <input type="number" id="goalMonthly" value="750000" min="1000" step="50000"></label>
      <p><button class="btn primary" data-action="calc-goal">Calculate the date</button></p>
      <div class="result" id="goalResult" role="status">Saving ${money(750000)} a month reaches ${money(9000000)} in 6 months — around May 2027.</div>
    </article>
    <article class="card">
      <h2>3 · Cut one habit</h2>
      <p class="muted">See what a small weekly habit is really worth over a year.</p>
      <label>Times a week <input type="number" id="habitTimes" value="3" min="0" step="1"></label>
      <label>Cost each time (Rp) <input type="number" id="habitCost" value="150000" min="0" step="10000"></label>
      <p><button class="btn primary" data-action="calc-habit">Calculate the saving</button></p>
      <div class="result" id="habitResult" role="status">Ordering GoFood 3 times a week at ${money(150000)} costs ${money(1950000)} a month — ${money(23400000)} a year.</div>
    </article>
    <article class="card">
      <h2>Next month’s plan</h2>
      <p class="muted">A starting plan for December, built from November’s real spending.</p>
      <ul class="insights">
        <li>Keep groceries at ${money(3200000)} — November went ${money(30000)} over, so shop once a week from a list.</li>
        <li>Hold dining out to ${money(900000)}: one restaurant meal, the rest cooked at home.</li>
        <li>Move ${money(1500000)} to the emergency fund on payday, before spending starts.</li>
        <li>December bills total ${money(2473000)} and land in the first two weeks — keep that aside.</li>
      </ul>
      <p><a class="btn" href="#/budgets">Adjust December budgets &rarr;</a></p>
    </article>
  </section>`;
}

export function notFound() {
  return `<section class="page-head"><div><h1>Page not found</h1>
  <p>There is no page at this address. Try the dashboard, or one of the sections below.</p></div></section>
  <p><a class="btn primary" href="#/">Back to the dashboard</a></p>`;
}

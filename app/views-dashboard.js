// Dashboard view: month summary cards, spending-by-category chart,
// budget-vs-actual bars, recent transactions, and a quick-add form.
// The month shown is the latest month in the data, with prev/next navigation.

import { fmtIDR, fmtMonth, fmtDate, esc, monthOf } from './format.js';
import {
  loadState, months, latestMonth, monthSummary, currentBalance,
  budgetProgress, categoryName, addTransaction, CATEGORIES,
} from './store.js';
import { drawBars } from './charts.js';

export function monthNav(state, month) {
  const all = months(state);
  const at = all.indexOf(month);
  const prev = at > 0 ? all[at - 1] : null;
  const next = at >= 0 && at < all.length - 1 ? all[at + 1] : null;
  return `
    <div class="month-nav">
      ${prev ? `<a class="btn ghost" href="#/?month=${prev}" data-month-link="${prev}">← ${fmtMonth(prev)}</a>` : '<span></span>'}
      <h2>${fmtMonth(month)}</h2>
      ${next ? `<a class="btn ghost" href="#/?month=${next}" data-month-link="${next}">${fmtMonth(next)} →</a>` : '<span></span>'}
    </div>`;
}

function summaryCards(summary, balance) {
  const rate = summary.income > 0 ? Math.round(((summary.income - summary.expense) / summary.income) * 100) : 0;
  return `
    <section class="cards" aria-label="Month summary">
      <div class="card income"><span class="card-label">Income</span><strong class="card-value">${fmtIDR(summary.income)}</strong><span class="card-sub">${summary.count} transactions this month</span></div>
      <div class="card expense"><span class="card-label">Expenses</span><strong class="card-value">${fmtIDR(summary.expense)}</strong><span class="card-sub">${rate}% of income saved</span></div>
      <div class="card net"><span class="card-label">Left this month</span><strong class="card-value">${fmtIDR(summary.net)}</strong><span class="card-sub">Income minus expenses</span></div>
      <div class="card balance"><span class="card-label">Current balance</span><strong class="card-value">${fmtIDR(balance)}</strong><span class="card-sub">All accounts, incl. opening balance</span></div>
    </section>`;
}

function categoryChartSection(summary) {
  const rows = Object.entries(summary.byCategory)
    .map(([id, value]) => ({ label: categoryName(id), value }))
    .sort((a, b) => b.value - a.value);
  if (rows.length === 0) return '<section class="panel"><h3>Spending by category</h3><p class="muted">No expenses this month yet.</p></section>';
  return `
    <section class="panel">
      <h3>Spending by category</h3>
      <canvas id="chart-category" width="640" height="320" role="img" aria-label="Bar chart of spending by category"></canvas>
    </section>`;
}

function budgetBarsSection(progress) {
  const rows = progress.map((p) => {
    const over = p.pct > 100;
    const width = Math.min(100, p.pct);
    return `
      <div class="budget-row ${over ? 'over' : ''}">
        <div class="budget-head"><span>${esc(p.name)}</span><span>${fmtIDR(p.spent)} of ${fmtIDR(p.target)}</span></div>
        <div class="budget-bar"><span style="width:${width.toFixed(0)}%"></span></div>
        <div class="budget-foot"><span>${Math.round(p.pct)}% used</span><span>${over ? `Over by ${fmtIDR(p.spent - p.target)}` : `${fmtIDR(p.left)} left`}</span></div>
      </div>`;
  }).join('');
  return `
    <section class="panel">
      <h3>Budget vs actual</h3>
      ${rows}
      <p><a href="#/budgets">Manage budgets →</a></p>
    </section>`;
}

function recentSection(state, month) {
  const rows = state.transactions
    .filter((t) => t.date.slice(0, 7) === month)
    .sort((a, b) => (a.date === b.date ? (a.id < b.id ? 1 : -1) : (a.date < b.date ? 1 : -1)))
    .slice(0, 6);
  const items = rows.map((t) => `
      <li class="tx ${t.type}">
        <span class="tx-date">${fmtDate(t.date)}</span>
        <span class="tx-note">${esc(t.note)}</span>
        <span class="tx-cat">${esc(categoryName(t.category))}</span>
        <span class="tx-amount">${t.type === 'income' ? '+' : '−'}${fmtIDR(t.amount)}</span>
      </li>`).join('');
  return `
    <section class="panel">
      <h3>Recent transactions</h3>
      <ul class="tx-list">${items}</ul>
      <p><a href="#/transactions">See all transactions →</a></p>
    </section>`;
}

function quickAddForm(month) {
  const options = CATEGORIES.map((c) => `<option value="${c.id}">${esc(c.name)} (${c.kind})</option>`).join('');
  return `
    <section class="panel">
      <h3>Quick add</h3>
      <form id="quick-add" class="form-grid">
        <label>Date <input type="date" name="date" value="${month}-15" required></label>
        <label>Type
          <select name="type"><option value="expense">Expense</option><option value="income">Income</option></select>
        </label>
        <label>Category <select name="category">${options}</select></label>
        <label>Note <input type="text" name="note" placeholder="e.g. Weekly groceries" maxlength="80" required></label>
        <label>Amount (Rp) <input type="number" name="amount" min="1" step="1" placeholder="250000" required></label>
        <button class="btn primary" type="submit">Add transaction</button>
      </form>
      <p id="quick-add-msg" class="form-msg" role="status"></p>
    </section>`;
}

export function renderDashboard(query) {
  const state = loadState();
  const month = query.month && months(state).includes(query.month) ? query.month : latestMonth(state);
  const summary = monthSummary(state, month);
  const balance = currentBalance(state);
  const progress = budgetProgress(state, month);
  document.getElementById('view').innerHTML = `
    ${monthNav(state, month)}
    ${summaryCards(summary, balance)}
    <div class="grid-2">
      ${categoryChartSection(summary)}
      ${budgetBarsSection(progress)}
    </div>
    <div class="grid-2">
      ${recentSection(state, month)}
      ${quickAddForm(month)}
    </div>`;
  const canvas = document.getElementById('chart-category');
  if (canvas) {
    const rows = Object.entries(summary.byCategory)
      .map(([id, value]) => ({ label: categoryName(id), value }))
      .sort((a, b) => b.value - a.value);
    drawBars(canvas, rows, 640, 32);
  }
  const form = document.getElementById('quick-add');
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const data = new FormData(form);
    const tx = {
      date: String(data.get('date')),
      type: String(data.get('type')),
      category: String(data.get('category')),
      note: String(data.get('note')).trim(),
      amount: Math.round(Number(data.get('amount')) || 0),
    };
    if (!tx.note || tx.amount <= 0 || !/^\d{4}-\d{2}-\d{2}$/.test(tx.date)) {
      document.getElementById('quick-add-msg').textContent = 'Please fill in every field with a valid amount.';
      return;
    }
    const fresh = loadState();
    const added = addTransaction(fresh, tx);
    document.getElementById('quick-add-msg').textContent =
      `Added: ${added.note} — ${fmtIDR(added.amount)} on ${fmtDate(added.date)}.`;
    form.reset();
    window.setTimeout(() => { window.location.hash = `#/?month=${monthOf(added.date)}`; window.location.reload(); }, 600);
  });
}

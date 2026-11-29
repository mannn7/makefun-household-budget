// Transactions view: full table with running balance, filters by month,
// type and category, text search, and delete per row. Additions happen
// from the Dashboard quick-add form and the form below the table.

import { fmtIDR, fmtDate, fmtMonth, esc } from './format.js';
import {
  loadState, months, latestMonth, withRunningBalance, deleteTransaction,
  addTransaction, CATEGORIES,
} from './store.js';

export function renderTransactions(query) {
  const state = loadState();
  const allMonths = months(state);
  const month = query.month && allMonths.includes(query.month) ? query.month : latestMonth(state);
  const typeFilter = query.type === 'income' || query.type === 'expense' ? query.type : 'all';
  const catFilter = query.category || 'all';
  const search = (query.q || '').trim().toLowerCase();

  const rows = withRunningBalance(state)
    .filter((t) => t.date.slice(0, 7) === month)
    .filter((t) => (typeFilter === 'all' ? true : t.type === typeFilter))
    .filter((t) => (catFilter === 'all' ? true : t.category === catFilter))
    .filter((t) => (!search || t.note.toLowerCase().includes(search) || t.category.toLowerCase().includes(search)))
    .sort((a, b) => (a.date === b.date ? (a.id < b.id ? 1 : -1) : (a.date < b.date ? 1 : -1)));

  const totals = rows.reduce(
    (acc, t) => {
      if (t.type === 'income') acc.income += t.amount;
      else acc.expense += t.amount;
      return acc;
    },
    { income: 0, expense: 0 },
  );

  const monthOptions = allMonths.map((m) => `<option value="${m}" ${m === month ? 'selected' : ''}>${fmtMonth(m)}</option>`).join('');
  const catOptions = ['all', ...CATEGORIES.map((c) => c.id)].map((id) =>
    `<option value="${id}" ${id === catFilter ? 'selected' : ''}>${id === 'all' ? 'All categories' : esc(CATEGORIES.find((c) => c.id === id).name)}</option>`,
  ).join('');

  const body = rows.length === 0
    ? '<tr><td colspan="6" class="empty">No transactions match these filters.</td></tr>'
    : rows.map((t) => `
      <tr class="${t.type}">
        <td>${fmtDate(t.date)}</td>
        <td>${esc(t.note)}</td>
        <td>${esc(t.category === 'other-income' ? 'Other income' : t.category[0].toUpperCase() + t.category.slice(1))}</td>
        <td class="num ${t.type}">${t.type === 'income' ? '+' : '−'}${fmtIDR(t.amount)}</td>
        <td class="num">${fmtIDR(t.balanceAfter)}</td>
        <td><button class="btn danger small" data-delete="${t.id}" type="button">Delete</button></td>
      </tr>`).join('');

  document.getElementById('view').innerHTML = `
    <h2>Transactions — ${fmtMonth(month)}</h2>
    <form id="tx-filter" class="filter-bar" method="get" action="#/transactions">
      <label>Month <select name="month">${monthOptions}</select></label>
      <label>Type
        <select name="type">
          <option value="all" ${typeFilter === 'all' ? 'selected' : ''}>All</option>
          <option value="income" ${typeFilter === 'income' ? 'selected' : ''}>Income</option>
          <option value="expense" ${typeFilter === 'expense' ? 'selected' : ''}>Expense</option>
        </select>
      </label>
      <label>Category <select name="category">${catOptions}</select></label>
      <label>Search <input type="search" name="q" value="${esc(query.q || '')}" placeholder="note or category"></label>
      <button class="btn primary" type="submit">Apply filters</button>
      <a class="btn ghost" href="#/transactions">Clear</a>
    </form>
    <p class="totals-line"><strong>${rows.length} transactions</strong> · Income ${fmtIDR(totals.income)} · Expenses ${fmtIDR(totals.expense)} · Net ${fmtIDR(totals.income - totals.expense)}</p>
    <div class="table-wrap">
      <table class="tx-table">
        <thead><tr><th>Date</th><th>Note</th><th>Category</th><th>Amount</th><th>Balance after</th><th></th></tr></thead>
        <tbody>${body}</tbody>
      </table>
    </div>
    <section class="panel">
      <h3>Add a transaction</h3>
      <form id="tx-add" class="form-grid">
        <label>Date <input type="date" name="date" value="${month}-15" required></label>
        <label>Type
          <select name="type"><option value="expense">Expense</option><option value="income">Income</option></select>
        </label>
        <label>Category
          <select name="category">${CATEGORIES.map((c) => `<option value="${c.id}">${esc(c.name)} (${c.kind})</option>`).join('')}</select>
        </label>
        <label>Note <input type="text" name="note" placeholder="e.g. Weekly groceries" maxlength="80" required></label>
        <label>Amount (Rp) <input type="number" name="amount" min="1" step="1" placeholder="250000" required></label>
        <button class="btn primary" type="submit">Add transaction</button>
      </form>
      <p id="tx-add-msg" class="form-msg" role="status"></p>
    </section>`;

  document.getElementById('tx-filter').addEventListener('submit', (ev) => {
    ev.preventDefault();
    const data = new FormData(ev.target);
    const params = new URLSearchParams();
    if (data.get('month')) params.set('month', String(data.get('month')));
    if (data.get('type') && data.get('type') !== 'all') params.set('type', String(data.get('type')));
    if (data.get('category') && data.get('category') !== 'all') params.set('category', String(data.get('category')));
    if (data.get('q')) params.set('q', String(data.get('q')));
    const qs = params.toString();
    window.location.hash = `#/transactions${qs ? `?${qs}` : ''}`;
  });

  document.getElementById('tx-add').addEventListener('submit', (ev) => {
    ev.preventDefault();
    const data = new FormData(ev.target);
    const tx = {
      date: String(data.get('date')),
      type: String(data.get('type')),
      category: String(data.get('category')),
      note: String(data.get('note')).trim(),
      amount: Math.round(Number(data.get('amount')) || 0),
    };
    if (!tx.note || tx.amount <= 0 || !/^\d{4}-\d{2}-\d{2}$/.test(tx.date)) {
      document.getElementById('tx-add-msg').textContent = 'Please fill in every field with a valid amount.';
      return;
    }
    const fresh = loadState();
    const added = addTransaction(fresh, tx);
    document.getElementById('tx-add-msg').textContent =
      `Added: ${added.note} — ${fmtIDR(added.amount)} on ${fmtDate(added.date)}.`;
    ev.target.reset();
    window.setTimeout(() => { window.location.hash = `#/transactions?month=${added.date.slice(0, 7)}`; window.location.reload(); }, 600);
  });

  document.querySelectorAll('[data-delete]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const fresh = loadState();
      if (deleteTransaction(fresh, btn.getAttribute('data-delete'))) {
        window.location.reload();
      }
    });
  });
}

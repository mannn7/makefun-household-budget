// Reports view: month-by-month income vs expense (table + trend chart),
// a donut of this month's spending, and the top spending categories.
// The month shown is the latest month in the data.

import { fmtIDR, fmtMonth, esc } from './format.js';
import {
  loadState, months, latestMonth, monthSummary, categoryName,
} from './store.js';
import { drawDonut, drawTrend } from './charts.js';

const SHORT_MONTH = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function shortLabel(key) {
  const [y, m] = key.split('-').map(Number);
  return `${SHORT_MONTH[m - 1]} ${String(y).slice(2)}`;
}

export function renderReports(query) {
  const state = loadState();
  const allMonths = months(state);
  const month = query.month && allMonths.includes(query.month) ? query.month : latestMonth(state);
  const summaries = allMonths.map((m) => monthSummary(state, m));
  const current = summaries.find((s) => s.month === month) || summaries[summaries.length - 1];

  const donutSlices = Object.entries(current.byCategory)
    .map(([id, value]) => ({ label: categoryName(id), value }))
    .sort((a, b) => b.value - a.value);
  const top = donutSlices.slice(0, 5);

  const tableRows = summaries.map((s) => `
      <tr>
        <td>${fmtMonth(s.month)}</td>
        <td class="num income">+${fmtIDR(s.income)}</td>
        <td class="num expense">−${fmtIDR(s.expense)}</td>
        <td class="num ${s.net >= 0 ? 'income' : 'expense'}">${s.net >= 0 ? '+' : '−'}${fmtIDR(Math.abs(s.net))}</td>
        <td class="num">${s.income > 0 ? `${Math.round(((s.income - s.expense) / s.income) * 100)}%` : '—'}</td>
      </tr>`).join('');

  const topRows = top.map((t, i) => `
      <tr><td>${i + 1}</td><td>${esc(t.label)}</td><td class="num">${fmtIDR(t.value)}</td>
      <td class="num">${current.expense > 0 ? `${Math.round((t.value / current.expense) * 100)}%` : '—'}</td></tr>`).join('');

  const monthOptions = allMonths.map((m) => `<option value="${m}" ${m === month ? 'selected' : ''}>${fmtMonth(m)}</option>`).join('');

  document.getElementById('view').innerHTML = `
    <h2>Reports</h2>
    <form id="report-month" class="filter-bar">
      <label>Month <select name="month">${monthOptions}</select></label>
      <button class="btn primary" type="submit">Show month</button>
    </form>
    <div class="grid-2">
      <section class="panel">
        <h3>Income vs expenses — ${fmtMonth(month)}</h3>
        <canvas id="chart-trend" width="640" height="260" role="img" aria-label="Bar chart of income versus expenses by month"></canvas>
      </section>
      <section class="panel">
        <h3>Where the money went — ${fmtMonth(month)}</h3>
        <canvas id="chart-donut" width="640" height="260" role="img" aria-label="Donut chart of spending by category"></canvas>
      </section>
    </div>
    <section class="panel">
      <h3>Month by month</h3>
      <div class="table-wrap">
        <table class="tx-table">
          <thead><tr><th>Month</th><th>Income</th><th>Expenses</th><th>Net</th><th>Saved</th></tr></thead>
          <tbody>${tableRows}</tbody>
        </table>
      </div>
    </section>
    <section class="panel">
      <h3>Top spending — ${fmtMonth(month)}</h3>
      <div class="table-wrap">
        <table class="tx-table">
          <thead><tr><th>#</th><th>Category</th><th>Spent</th><th>Share</th></tr></thead>
          <tbody>${topRows}</tbody>
        </table>
      </div>
    </section>`;

  const trendData = summaries.map((s) => ({
    label: shortLabel(s.month),
    income: s.income,
    expense: s.expense,
  }));
  drawTrend(document.getElementById('chart-trend'), trendData, 640, 260);
  drawDonut(document.getElementById('chart-donut'), donutSlices, 640, 260);

  document.getElementById('report-month').addEventListener('submit', (ev) => {
    ev.preventDefault();
    const picked = new FormData(ev.target).get('month');
    window.location.hash = `#/reports?month=${picked}`;
  });
}

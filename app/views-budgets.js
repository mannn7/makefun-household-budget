// Budgets view: monthly target per category with progress bars, over-budget
// warnings, and an inline editor for each target. Amounts persist in
// localStorage and the Dashboard reads the same numbers.

import { fmtIDR, fmtMonth, esc } from './format.js';
import { loadState, months, latestMonth, budgetProgress, setBudget } from './store.js';

export function renderBudgets(query) {
  const state = loadState();
  const allMonths = months(state);
  const month = query.month && allMonths.includes(query.month) ? query.month : latestMonth(state);
  const progress = budgetProgress(state, month);
  const totalTarget = progress.reduce((s, p) => s + p.target, 0);
  const totalSpent = progress.reduce((s, p) => s + p.spent, 0);
  const over = progress.filter((p) => p.pct > 100);

  const rows = progress.map((p) => {
    const isOver = p.pct > 100;
    const width = Math.min(100, p.pct);
    return `
      <div class="budget-row ${isOver ? 'over' : ''}" id="budget-${p.id}">
        <div class="budget-head">
          <span><strong>${esc(p.name)}</strong>${isOver ? ' <span class="badge-over">Over budget</span>' : ''}</span>
          <span>${fmtIDR(p.spent)} of ${fmtIDR(p.target)}</span>
        </div>
        <div class="budget-bar"><span style="width:${width.toFixed(0)}%"></span></div>
        <div class="budget-foot">
          <span>${Math.round(p.pct)}% used</span>
          <span>${isOver ? `Over by ${fmtIDR(p.spent - p.target)}` : `${fmtIDR(p.left)} left`}</span>
        </div>
        <form class="budget-edit" data-budget-form="${p.id}">
          <label>Monthly target (Rp)
            <input type="number" name="target" min="0" step="1000" value="${p.target}" required>
          </label>
          <button class="btn small" type="submit">Save target</button>
          <span class="form-msg" data-budget-msg="${p.id}" role="status"></span>
        </form>
      </div>`;
  }).join('');

  document.getElementById('view').innerHTML = `
    <h2>Budgets — ${fmtMonth(month)}</h2>
    <p class="lead">Set a monthly target for each spending category. The bars compare what you
    actually spent this month against the target, and over-budget categories are flagged.</p>
    <section class="cards">
      <div class="card"><span class="card-label">Total budgeted</span><strong class="card-value">${fmtIDR(totalTarget)}</strong><span class="card-sub">All categories, ${fmtMonth(month)}</span></div>
      <div class="card"><span class="card-label">Total spent</span><strong class="card-value">${fmtIDR(totalSpent)}</strong><span class="card-sub">${Math.round(totalTarget > 0 ? (totalSpent / totalTarget) * 100 : 0)}% of budget used</span></div>
      <div class="card ${over.length ? 'expense' : 'income'}"><span class="card-label">Over budget</span><strong class="card-value">${over.length ? `${over.length} categor${over.length === 1 ? 'y' : 'ies'}` : 'None — on track'}</strong><span class="card-sub">${over.length ? over.map((p) => esc(p.name)).join(', ') : 'Every category is within its target'}</span></div>
    </section>
    <section class="panel">
      <h3>Category budgets</h3>
      ${rows}
    </section>
    <p><a href="#/">← Back to Dashboard</a></p>`;

  document.querySelectorAll('[data-budget-form]').forEach((form) => {
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const id = form.getAttribute('data-budget-form');
      const amount = Number(new FormData(form).get('target'));
      if (!Number.isFinite(amount) || amount < 0) return;
      const fresh = loadState();
      setBudget(fresh, id, amount);
      const msg = document.querySelector(`[data-budget-msg="${id}"]`);
      if (msg) msg.textContent = `Saved: target is now ${fmtIDR(Math.round(amount))}.`;
    });
  });
}

// Router and boot for RumahKu Budget.
// Hash routes: #/ (Dashboard), #/transactions, #/budgets, #/reports,
// #/settings. Query strings carry filters, e.g. #/transactions?month=2026-11.

import { loadState } from './store.js';
import { renderDashboard } from './views-dashboard.js';
import { renderTransactions } from './views-transactions.js';
import { renderBudgets } from './views-budgets.js';
import { renderReports } from './views-reports.js';
import { renderSettings } from './views-settings.js';

const ROUTES = {
  '': renderDashboard,
  transactions: renderTransactions,
  budgets: renderBudgets,
  reports: renderReports,
  settings: renderSettings,
};

const NAV = [
  { route: '', label: 'Dashboard' },
  { route: 'transactions', label: 'Transactions' },
  { route: 'budgets', label: 'Budgets' },
  { route: 'reports', label: 'Reports' },
  { route: 'settings', label: 'Settings' },
];

/** Parse "#/transactions?month=2026-11" into { route, query }. */
export function parseHash(hash) {
  const raw = (hash || '').replace(/^#\/?/, '');
  const [path, qs] = raw.split('?');
  const route = (path || '').replace(/\/$/, '');
  const query = {};
  if (qs) {
    for (const [k, v] of new URLSearchParams(qs)) query[k] = v;
  }
  return { route, query };
}

function renderNav(active) {
  const nav = document.getElementById('main-nav');
  nav.innerHTML = NAV.map((item) => {
    const href = `#/${item.route}`;
    const isActive = item.route === active;
    return `<a href="${href}" ${isActive ? 'aria-current="page" class="active"' : ''}>${item.label}</a>`;
  }).join('');
}

function render() {
  const { route, query } = parseHash(window.location.hash);
  const view = ROUTES[route] || renderDashboard;
  renderNav(ROUTES[route] ? route : '');
  const household = loadState().household;
  const title = document.getElementById('household-name');
  if (title) title.textContent = household;
  view(query);
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();

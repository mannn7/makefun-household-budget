// Settings view: household name, data tools (export / import / reset /
// clear), and a plain explanation of where the data lives. Everything
// works offline; export downloads a JSON file, import reads one back.

import { fmtIDR, esc } from './format.js';
import { loadState, saveState, resetToSeed, currentBalance, STORAGE_KEY } from './store.js';

export function renderSettings() {
  const state = loadState();
  const balance = currentBalance(state);

  document.getElementById('view').innerHTML = `
    <h2>Settings</h2>
    <section class="panel">
      <h3>Household</h3>
      <form id="household-form" class="form-grid">
        <label>Household name
          <input type="text" name="household" value="${esc(state.household)}" maxlength="60" required>
        </label>
        <button class="btn primary" type="submit">Save name</button>
      </form>
      <p id="household-msg" class="form-msg" role="status"></p>
      <p class="muted">Currency: Indonesian Rupiah (Rp). Opening balance: ${fmtIDR(state.openingBalance)}.
      Current balance: <strong>${fmtIDR(balance)}</strong> across ${state.transactions.length} transactions.</p>
    </section>
    <section class="panel">
      <h3>Your data</h3>
      <p>Everything is stored only in this browser (localStorage key <code>${esc(STORAGE_KEY)}</code>).
      Nothing is sent anywhere — the site makes no network requests at all.</p>
      <div class="btn-row">
        <button class="btn" id="export-btn" type="button">Export data (JSON)</button>
        <label class="btn" for="import-file">Import data (JSON)</label>
        <input type="file" id="import-file" accept="application/json,.json" hidden>
        <button class="btn" id="reset-btn" type="button">Reset to demo data</button>
        <button class="btn danger" id="clear-btn" type="button">Delete all data</button>
      </div>
      <p id="data-msg" class="form-msg" role="status"></p>
    </section>
    <section class="panel">
      <h3>About this site</h3>
      <p>RumahKu Budget is a household budget keeper for one family: record income and
      spending, watch each category against its monthly target, and review the month
      in reports. It runs entirely from its own files, on a desktop and on a phone.</p>
      <p><a href="#/">← Back to Dashboard</a></p>
    </section>`;

  document.getElementById('household-form').addEventListener('submit', (ev) => {
    ev.preventDefault();
    const name = String(new FormData(ev.target).get('household')).trim();
    if (!name) return;
    const fresh = loadState();
    fresh.household = name;
    saveState(fresh);
    document.getElementById('household-msg').textContent = `Saved: household is now “${name}”.`;
    const title = document.getElementById('household-name');
    if (title) title.textContent = name;
  });

  document.getElementById('export-btn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(loadState(), null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'rumahku-budget-export.json';
    a.click();
    URL.revokeObjectURL(url);
    document.getElementById('data-msg').textContent = 'Exported rumahku-budget-export.json.';
  });

  document.getElementById('import-file').addEventListener('change', (ev) => {
    const file = ev.target.files && ev.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || !Array.isArray(parsed.transactions) || typeof parsed.openingBalance !== 'number') {
          throw new Error('bad file');
        }
        saveState(parsed);
        document.getElementById('data-msg').textContent =
          `Imported ${parsed.transactions.length} transactions. Reloading…`;
        window.setTimeout(() => window.location.reload(), 600);
      } catch {
        document.getElementById('data-msg').textContent =
          'That file is not a RumahKu Budget export — nothing was changed.';
      }
    };
    reader.readAsText(file);
  });

  document.getElementById('reset-btn').addEventListener('click', () => {
    resetToSeed();
    document.getElementById('data-msg').textContent = 'Demo data restored. Reloading…';
    window.setTimeout(() => window.location.reload(), 600);
  });

  document.getElementById('clear-btn').addEventListener('click', () => {
    const fresh = loadState();
    fresh.transactions = [];
    fresh.budgets = {};
    saveState(fresh);
    document.getElementById('data-msg').textContent = 'All transactions and budgets deleted. Reloading…';
    window.setTimeout(() => window.location.reload(), 600);
  });
}

// Store for RumahKu Budget: seed data, localStorage persistence,
// transactions, budgets, and the monthly aggregates the views need.
// All figures are plain numbers (Rupiah); nothing here touches the network.

export const STORAGE_KEY = 'rumahku-budget-v1';

export const CATEGORIES = [
  { id: 'salary', name: 'Salary', kind: 'income' },
  { id: 'freelance', name: 'Freelance', kind: 'income' },
  { id: 'other-income', name: 'Other income', kind: 'income' },
  { id: 'groceries', name: 'Groceries', kind: 'expense' },
  { id: 'rent', name: 'Rent', kind: 'expense' },
  { id: 'transport', name: 'Transport', kind: 'expense' },
  { id: 'utilities', name: 'Utilities', kind: 'expense' },
  { id: 'dining', name: 'Dining out', kind: 'expense' },
  { id: 'entertainment', name: 'Entertainment', kind: 'expense' },
  { id: 'health', name: 'Health', kind: 'expense' },
  { id: 'education', name: 'Education', kind: 'expense' },
  { id: 'shopping', name: 'Shopping', kind: 'expense' },
  { id: 'savings', name: 'Savings', kind: 'expense' },
];

export function categoryName(id) {
  const found = CATEGORIES.find((c) => c.id === id);
  return found ? found.name : id;
}

export function categoryKind(id) {
  const found = CATEGORIES.find((c) => c.id === id);
  return found ? found.kind : 'expense';
}

// Monthly budget targets (Rupiah) for the expense categories.
export const DEFAULT_BUDGETS = {
  groceries: 2800000,
  rent: 2500000,
  transport: 1200000,
  utilities: 800000,
  dining: 450000,
  entertainment: 500000,
  health: 600000,
  education: 1000000,
  shopping: 700000,
  savings: 2000000,
};

// Realistic demo data for one Jakarta household, Sep–Nov 2026.
// Dates are fixed strings so every fresh load shows the same figures.
export const SEED = {
  household: 'The Santoso Family',
  openingBalance: 8450000,
  budgets: { ...DEFAULT_BUDGETS },
  transactions: [
    // ---- September 2026 ----
    { id: 't001', date: '2026-09-01', type: 'income', category: 'salary', note: 'Salary — PT Boswell', amount: 12500000 },
    { id: 't002', date: '2026-09-01', type: 'expense', category: 'rent', note: 'House rent', amount: 2500000 },
    { id: 't003', date: '2026-09-03', type: 'expense', category: 'groceries', note: 'Super Indo weekly shop', amount: 512000 },
    { id: 't004', date: '2026-09-05', type: 'expense', category: 'utilities', note: 'Electricity PLN', amount: 398000 },
    { id: 't005', date: '2026-09-07', type: 'expense', category: 'transport', note: 'Petrol — Pertamina', amount: 180000 },
    { id: 't006', date: '2026-09-09', type: 'expense', category: 'groceries', note: 'Pasar Cakung vegetables', amount: 276500 },
    { id: 't007', date: '2026-09-11', type: 'income', category: 'freelance', note: 'Freelance design work', amount: 950000 },
    { id: 't008', date: '2026-09-12', type: 'expense', category: 'education', note: 'Kids school fee', amount: 1000000 },
    { id: 't009', date: '2026-09-14', type: 'expense', category: 'dining', note: 'Family dinner — Sate Khas', amount: 198000 },
    { id: 't010', date: '2026-09-15', type: 'expense', category: 'utilities', note: 'Water bill PAM', amount: 174000 },
    { id: 't011', date: '2026-09-17', type: 'expense', category: 'groceries', note: 'Super Indo weekly shop', amount: 468000 },
    { id: 't012', date: '2026-09-19', type: 'expense', category: 'health', note: 'Pharmacy — Kimia Farma', amount: 128000 },
    { id: 't013', date: '2026-09-21', type: 'expense', category: 'entertainment', note: 'Netflix + Spotify', amount: 186000 },
    { id: 't014', date: '2026-09-23', type: 'expense', category: 'transport', note: 'TransJakarta bus pass', amount: 150000 },
    { id: 't015', date: '2026-09-25', type: 'expense', category: 'savings', note: 'Transfer to savings', amount: 2000000 },
    { id: 't016', date: '2026-09-26', type: 'expense', category: 'groceries', note: 'Pasar Cakung fish & fruit', amount: 301200 },
    { id: 't017', date: '2026-09-28', type: 'income', category: 'other-income', note: 'Sold old bicycle', amount: 1500000 },
    { id: 't018', date: '2026-09-28', type: 'expense', category: 'shopping', note: 'Kids shoes', amount: 285000 },
    // ---- October 2026 ----
    { id: 't019', date: '2026-10-01', type: 'income', category: 'salary', note: 'Salary — PT Boswell', amount: 12500000 },
    { id: 't020', date: '2026-10-01', type: 'expense', category: 'rent', note: 'House rent', amount: 2500000 },
    { id: 't021', date: '2026-10-02', type: 'expense', category: 'groceries', note: 'Super Indo weekly shop', amount: 496500 },
    { id: 't022', date: '2026-10-04', type: 'expense', category: 'utilities', note: 'Electricity PLN', amount: 421000 },
    { id: 't023', date: '2026-10-06', type: 'expense', category: 'dining', note: 'Lunch with colleagues', amount: 156000 },
    { id: 't024', date: '2026-10-08', type: 'expense', category: 'transport', note: 'Gojek rides', amount: 94000 },
    { id: 't025', date: '2026-10-09', type: 'expense', category: 'groceries', note: 'Pasar Cakung vegetables', amount: 289000 },
    { id: 't026', date: '2026-10-11', type: 'expense', category: 'health', note: 'Dentist check-up', amount: 350000 },
    { id: 't027', date: '2026-10-13', type: 'income', category: 'freelance', note: 'Freelance design work', amount: 1200000 },
    { id: 't028', date: '2026-10-14', type: 'expense', category: 'education', note: 'Kids school fee', amount: 1000000 },
    { id: 't029', date: '2026-10-16', type: 'expense', category: 'groceries', note: 'Super Indo weekly shop', amount: 534000 },
    { id: 't030', date: '2026-10-18', type: 'expense', category: 'entertainment', note: 'Movie night — CGV', amount: 175000 },
    { id: 't031', date: '2026-10-20', type: 'expense', category: 'utilities', note: 'Water bill PAM + internet', amount: 342000 },
    { id: 't032', date: '2026-10-22', type: 'expense', category: 'shopping', note: 'Winter jackets (online)', amount: 412000 },
    { id: 't033', date: '2026-10-24', type: 'expense', category: 'transport', note: 'Petrol — Pertamina', amount: 210000 },
    { id: 't034', date: '2026-10-25', type: 'expense', category: 'savings', note: 'Transfer to savings', amount: 2000000 },
    { id: 't035', date: '2026-10-26', type: 'expense', category: 'groceries', note: 'Pasar Cakung fish & fruit', amount: 318400 },
    { id: 't036', date: '2026-10-28', type: 'expense', category: 'dining', note: 'Family dinner — Warung Padang', amount: 142000 },
    // ---- November 2026 ----
    { id: 't037', date: '2026-11-01', type: 'income', category: 'salary', note: 'Salary — PT Boswell', amount: 12500000 },
    { id: 't038', date: '2026-11-01', type: 'expense', category: 'rent', note: 'House rent', amount: 2500000 },
    { id: 't039', date: '2026-11-02', type: 'expense', category: 'groceries', note: 'Super Indo weekly shop', amount: 486500 },
    { id: 't040', date: '2026-11-03', type: 'expense', category: 'utilities', note: 'Electricity PLN', amount: 412000 },
    { id: 't041', date: '2026-11-04', type: 'expense', category: 'transport', note: 'Gojek rides', amount: 86000 },
    { id: 't042', date: '2026-11-05', type: 'expense', category: 'dining', note: 'Dinner — Warung Padang', amount: 124000 },
    { id: 't043', date: '2026-11-06', type: 'expense', category: 'education', note: 'Kids school fee', amount: 1000000 },
    { id: 't044', date: '2026-11-07', type: 'expense', category: 'groceries', note: 'Pasar Cakung vegetables', amount: 312750 },
    { id: 't045', date: '2026-11-08', type: 'expense', category: 'entertainment', note: 'Netflix + Spotify', amount: 186000 },
    { id: 't046', date: '2026-11-09', type: 'expense', category: 'health', note: 'Pharmacy — Kimia Farma', amount: 142500 },
    { id: 't047', date: '2026-11-10', type: 'expense', category: 'transport', note: 'Petrol — Pertamina', amount: 200000 },
    { id: 't048', date: '2026-11-12', type: 'expense', category: 'groceries', note: 'Super Indo weekly shop', amount: 528000 },
    { id: 't049', date: '2026-11-13', type: 'expense', category: 'dining', note: 'Lunch with friends', amount: 210000 },
    { id: 't050', date: '2026-11-14', type: 'income', category: 'freelance', note: 'Freelance design work', amount: 1850000 },
    { id: 't051', date: '2026-11-15', type: 'expense', category: 'utilities', note: 'Water bill PAM', amount: 186000 },
    { id: 't052', date: '2026-11-16', type: 'expense', category: 'shopping', note: 'New running shoes', amount: 349000 },
    { id: 't053', date: '2026-11-17', type: 'expense', category: 'groceries', note: 'Sayurbox delivery', amount: 265400 },
    { id: 't054', date: '2026-11-18', type: 'expense', category: 'transport', note: 'TransJakarta bus pass', amount: 150000 },
    { id: 't055', date: '2026-11-20', type: 'expense', category: 'health', note: 'Doctor visit — clinic', amount: 275000 },
    { id: 't056', date: '2026-11-21', type: 'expense', category: 'groceries', note: 'Super Indo weekly shop', amount: 445800 },
    { id: 't057', date: '2026-11-22', type: 'expense', category: 'entertainment', note: 'Movie night — CGV', amount: 165000 },
    { id: 't058', date: '2026-11-23', type: 'expense', category: 'dining', note: 'Dinner — Sate Khas Senayan', amount: 186500 },
    { id: 't059', date: '2026-11-25', type: 'expense', category: 'savings', note: 'Transfer to savings', amount: 2000000 },
    { id: 't060', date: '2026-11-26', type: 'expense', category: 'groceries', note: 'Pasar Cakung fish & fruit', amount: 298600 },
    { id: 't061', date: '2026-11-27', type: 'expense', category: 'utilities', note: 'Phone credit — Telkomsel', amount: 100000 },
    { id: 't062', date: '2026-11-28', type: 'expense', category: 'groceries', note: 'Super Indo weekly shop', amount: 512300 },
  ],
};

function cloneSeed() {
  return JSON.parse(JSON.stringify(SEED));
}

function readStorage() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.transactions)) return null;
    return parsed;
  } catch {
    return null;
  }
}

/** Load the state: localStorage when present, otherwise the seed data. */
export function loadState() {
  return readStorage() || cloneSeed();
}

/** Persist the whole state to localStorage. */
export function saveState(state) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

/** Throw away all edits and restore the seed data. */
export function resetToSeed() {
  const fresh = cloneSeed();
  saveState(fresh);
  return fresh;
}

/** Next free transaction id ("t063", "t064", ...). */
export function nextId(state) {
  let max = 0;
  for (const t of state.transactions) {
    const n = parseInt(String(t.id).slice(1), 10);
    if (Number.isFinite(n) && n > max) max = n;
  }
  return `t${String(max + 1).padStart(3, '0')}`;
}

/** Add a transaction and persist. Returns the new record. */
export function addTransaction(state, tx) {
  const record = { id: nextId(state), ...tx };
  state.transactions.push(record);
  saveState(state);
  return record;
}

/** Delete a transaction by id; returns true when one was removed. */
export function deleteTransaction(state, id) {
  const at = state.transactions.findIndex((t) => t.id === id);
  if (at < 0) return false;
  state.transactions.splice(at, 1);
  saveState(state);
  return true;
}

/** Change one category's monthly budget target and persist. */
export function setBudget(state, categoryId, amount) {
  state.budgets[categoryId] = Math.max(0, Math.round(Number(amount) || 0));
  saveState(state);
}

/** All "YYYY-MM" keys present in the data, oldest first. */
export function months(state) {
  const keys = new Set(state.transactions.map((t) => t.date.slice(0, 7)));
  return [...keys].sort();
}

/** The latest month in the data — the dashboard's default view. */
export function latestMonth(state) {
  const all = months(state);
  return all.length ? all[all.length - 1] : '2026-11';
}

/** Income, expense and net for one month, plus spending by category. */
export function monthSummary(state, month) {
  const rows = state.transactions.filter((t) => t.date.slice(0, 7) === month);
  let income = 0;
  let expense = 0;
  const byCategory = {};
  for (const t of rows) {
    if (t.type === 'income') income += t.amount;
    else {
      expense += t.amount;
      byCategory[t.category] = (byCategory[t.category] || 0) + t.amount;
    }
  }
  return { month, income, expense, net: income - expense, byCategory, count: rows.length };
}

/** Current balance: opening balance plus every transaction so far. */
export function currentBalance(state) {
  let balance = state.openingBalance;
  for (const t of state.transactions) {
    balance += t.type === 'income' ? t.amount : -t.amount;
  }
  return balance;
}

/** Transactions sorted by date (then id), each with its running balance. */
export function withRunningBalance(state) {
  const sorted = [...state.transactions].sort((a, b) =>
    a.date === b.date ? (a.id < b.id ? -1 : 1) : (a.date < b.date ? -1 : 1),
  );
  let balance = state.openingBalance;
  return sorted.map((t) => {
    balance += t.type === 'income' ? t.amount : -t.amount;
    return { ...t, balanceAfter: balance };
  });
}

/** Budget progress for one month: spent vs target per expense category. */
export function budgetProgress(state, month) {
  const summary = monthSummary(state, month);
  return CATEGORIES.filter((c) => c.kind === 'expense').map((c) => {
    const target = state.budgets[c.id] || 0;
    const spent = summary.byCategory[c.id] || 0;
    return {
      id: c.id,
      name: c.name,
      target,
      spent,
      left: target - spent,
      pct: target > 0 ? (spent / target) * 100 : 0,
    };
  });
}

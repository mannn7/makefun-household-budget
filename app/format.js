// Formatting helpers for RumahKu Budget: Rupiah amounts and dates.
// No network, no dependencies; pure functions only.

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

/** Format an amount of Rupiah as "Rp 1.250.000" (negative as "-Rp 250.000"). */
export function fmtIDR(amount) {
  const n = Math.round(Number(amount) || 0);
  const sign = n < 0 ? '-' : '';
  const digits = String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${sign}Rp ${digits}`;
}

/** Format an amount compactly for chart labels, e.g. 1250000 -> "1,25 jt". */
export function fmtIDRShort(amount) {
  const n = Number(amount) || 0;
  if (Math.abs(n) >= 1000000) {
    const v = n / 1000000;
    return `Rp ${v.toFixed(v % 1 === 0 ? 0 : 2).replace('.', ',')} jt`;
  }
  if (Math.abs(n) >= 1000) return `Rp ${Math.round(n / 1000)} rb`;
  return fmtIDR(n);
}

/** "2026-11-05" -> "5 Nov 2026". */
export function fmtDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTH_NAMES[m - 1].slice(0, 3)} ${y}`;
}

/** "2026-11" -> "November 2026". */
export function fmtMonth(key) {
  const [y, m] = key.split('-').map(Number);
  return `${MONTH_NAMES[m - 1]} ${y}`;
}

/** "2026-11-05" -> "2026-11". */
export function monthOf(iso) {
  return iso.slice(0, 7);
}

/** Escape text for safe insertion into HTML. */
export function esc(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Canvas charts for RumahKu Budget: horizontal bars, donut, and trend bars.
// Plain 2D canvas, no libraries. Every chart draws from the numbers it is
// given, so the same data always draws the same picture.

import { fmtIDRShort } from './format.js';

const PALETTE = [
  '#2e7d32', '#1565c0', '#ef6c00', '#6a1b9a', '#c62828',
  '#00838f', '#f9a825', '#5d4037', '#455a64', '#ad1457',
];

/** Device-pixel-ratio aware canvas setup; returns the 2D context. */
export function setupCanvas(canvas, width, height) {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);
  return ctx;
}

/**
 * Horizontal bar chart: rows of { label, value, color? }.
 * Draws value labels at the bar ends; returns nothing.
 */
export function drawBars(canvas, rows, width = 640, rowHeight = 30) {
  const height = Math.max(60, rows.length * rowHeight + 16);
  const ctx = setupCanvas(canvas, width, height);
  const max = Math.max(1, ...rows.map((r) => r.value));
  const labelW = 110;
  const barX = labelW + 8;
  const barW = width - barX - 90;
  ctx.font = '13px system-ui, sans-serif';
  rows.forEach((row, i) => {
    const y = 10 + i * rowHeight;
    const w = Math.max(2, (row.value / max) * barW);
    ctx.fillStyle = '#334155';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(row.label, labelW, y + 10);
    ctx.fillStyle = row.color || PALETTE[i % PALETTE.length];
    ctx.fillRect(barX, y, w, 18);
    ctx.fillStyle = '#0f172a';
    ctx.textAlign = 'left';
    ctx.fillText(fmtIDRShort(row.value), barX + w + 6, y + 10);
  });
}

/**
 * Donut chart: slices of { label, value, color? } with a legend at right.
 * The centre shows the total.
 */
export function drawDonut(canvas, slices, width = 640, height = 260) {
  const ctx = setupCanvas(canvas, width, height);
  const total = slices.reduce((s, x) => s + x.value, 0) || 1;
  const cx = 130;
  const cy = height / 2;
  const rOuter = 100;
  const rInner = 58;
  let angle = -Math.PI / 2;
  slices.forEach((s, i) => {
    const frac = s.value / total;
    const next = angle + frac * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, rOuter, angle, next);
    ctx.closePath();
    ctx.fillStyle = s.color || PALETTE[i % PALETTE.length];
    ctx.fill();
    angle = next;
  });
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath();
  ctx.arc(cx, cy, rInner, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Total', cx, cy - 10);
  ctx.font = '13px system-ui, sans-serif';
  ctx.fillText(fmtIDRShort(total), cx, cy + 10);
  // Legend.
  ctx.textAlign = 'left';
  slices.forEach((s, i) => {
    const y = 24 + i * 24;
    ctx.fillStyle = s.color || PALETTE[i % PALETTE.length];
    ctx.fillRect(280, y - 6, 12, 12);
    ctx.fillStyle = '#334155';
    ctx.font = '13px system-ui, sans-serif';
    const pct = Math.round((s.value / total) * 100);
    ctx.fillText(`${s.label} — ${fmtIDRShort(s.value)} (${pct}%)`, 300, y + 2);
  });
}

/**
 * Grouped vertical bars: months of { label, income, expense }.
 * Green bars are income, red bars are expense.
 */
export function drawTrend(canvas, months, width = 640, height = 260) {
  const ctx = setupCanvas(canvas, width, height);
  const max = Math.max(1, ...months.flatMap((m) => [m.income, m.expense]));
  const padL = 70;
  const padB = 28;
  const plotW = width - padL - 16;
  const plotH = height - 20 - padB;
  // Gridlines.
  ctx.strokeStyle = '#e2e8f0';
  ctx.fillStyle = '#64748b';
  ctx.font = '12px system-ui, sans-serif';
  ctx.textAlign = 'right';
  for (let g = 0; g <= 4; g += 1) {
    const y = 10 + (plotH * g) / 4;
    const value = max * (1 - g / 4);
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(width - 16, y);
    ctx.stroke();
    ctx.fillText(fmtIDRShort(value), padL - 8, y + 4);
  }
  const slot = plotW / months.length;
  const barW = Math.min(34, slot / 3.4);
  months.forEach((m, i) => {
    const x0 = padL + i * slot + (slot - barW * 2 - 8) / 2;
    const hI = (m.income / max) * plotH;
    const hE = (m.expense / max) * plotH;
    ctx.fillStyle = '#2e7d32';
    ctx.fillRect(x0, 10 + plotH - hI, barW, hI);
    ctx.fillStyle = '#c62828';
    ctx.fillRect(x0 + barW + 8, 10 + plotH - hE, barW, hE);
    ctx.fillStyle = '#334155';
    ctx.textAlign = 'center';
    ctx.fillText(m.label, padL + i * slot + slot / 2, height - 8);
  });
  // Legend.
  ctx.textAlign = 'left';
  ctx.fillStyle = '#2e7d32';
  ctx.fillRect(width - 170, 8, 12, 12);
  ctx.fillStyle = '#334155';
  ctx.fillText('Income', width - 152, 18);
  ctx.fillStyle = '#c62828';
  ctx.fillRect(width - 96, 8, 12, 12);
  ctx.fillStyle = '#334155';
  ctx.fillText('Expense', width - 78, 18);
}

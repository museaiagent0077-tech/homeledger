// HomeLedger charts: small canvas charts drawn by hand, no library.
// A donut for spending by category and grouped bars for the six-month
// income-versus-spending trend. Both redraw when the data changes.

import { moneyShort } from './format.js';

function setupCanvas(canvas) {
  const ratio = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(1, Math.round(rect.width));
  const h = Math.max(1, Math.round(rect.height));
  canvas.width = w * ratio;
  canvas.height = h * ratio;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  return { ctx, w, h };
}

export function drawDonut(canvas, slices) {
  const { ctx, w, h } = setupCanvas(canvas);
  const total = slices.reduce((s, x) => s + x.value, 0);
  const cx = w / 2;
  const cy = h / 2;
  const outer = Math.min(w, h) / 2 - 8;
  const inner = outer * 0.62;
  ctx.clearRect(0, 0, w, h);
  if (total <= 0) {
    ctx.fillStyle = '#94a3a8';
    ctx.font = '14px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('No spending yet', cx, cy);
    return;
  }
  let angle = -Math.PI / 2;
  for (const slice of slices) {
    const sweep = (slice.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, outer, angle, angle + sweep);
    ctx.closePath();
    ctx.fillStyle = slice.color;
    ctx.fill();
    angle += sweep;
  }
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#123332';
  ctx.font = 'bold 17px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(moneyShort(total), cx, cy - 2);
  ctx.fillStyle = '#5b6b68';
  ctx.font = '12px system-ui, sans-serif';
  ctx.fillText('spent this month', cx, cy + 16);
}

export function drawBars(canvas, rows) {
  const { ctx, w, h } = setupCanvas(canvas);
  const padL = 8;
  const padB = 22;
  const padT = 10;
  const max = Math.max(...rows.flatMap((r) => [r.income, r.spent]), 1);
  const plotH = h - padT - padB;
  const groupW = (w - padL * 2) / rows.length;
  const barW = Math.min(22, (groupW - 14) / 2);
  ctx.clearRect(0, 0, w, h);
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'center';
  rows.forEach((row, i) => {
    const x = padL + i * groupW + groupW / 2;
    const incomeH = (row.income / max) * plotH;
    const spentH = (row.spent / max) * plotH;
    ctx.fillStyle = '#2e933c';
    ctx.fillRect(x - barW - 2, padT + plotH - incomeH, barW, incomeH);
    ctx.fillStyle = '#e4572e';
    ctx.fillRect(x + 2, padT + plotH - spentH, barW, spentH);
    ctx.fillStyle = '#5b6b68';
    ctx.fillText(row.label, x, h - 6);
  });
  ctx.fillStyle = '#2e933c';
  ctx.fillRect(padL, 4, 10, 10);
  ctx.fillStyle = '#5b6b68';
  ctx.textAlign = 'left';
  ctx.fillText('Income', padL + 14, 13);
  ctx.fillStyle = '#e4572e';
  ctx.fillRect(padL + 66, 4, 10, 10);
  ctx.fillStyle = '#5b6b68';
  ctx.fillText('Spent', padL + 80, 13);
}

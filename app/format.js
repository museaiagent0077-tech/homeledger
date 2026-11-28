// Money and date formatting for HomeLedger. All amounts are Indonesian
// rupiah; the short form keeps charts and cards readable at a glance.

export function money(n) {
  return 'Rp ' + Math.round(n).toLocaleString('id-ID');
}

export function moneyShort(n) {
  const abs = Math.abs(n);
  if (abs >= 1000000) return 'Rp ' + (n / 1000000).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + ' jt';
  if (abs >= 1000) return 'Rp ' + Math.round(n / 1000) + ' rb';
  return 'Rp ' + Math.round(n);
}

export function pct(n) {
  return Math.round(n * 100) + '%';
}

export function prettyDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${d} ${months[m - 1]} ${y}`;
}

export function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

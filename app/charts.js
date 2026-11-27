// HomeLedger charts: small inline SVG, drawn from the site's own figures.
// No library, no network, no canvas — the charts are in the page's markup.
import { money0 } from './format.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function donut(parts, size = 180) {
  const total = parts.reduce((s, p) => s + p.value, 0) || 1;
  const r = 70;
  const cx = size / 2;
  const cy = size / 2;
  let angle = -Math.PI / 2;
  const slices = parts
    .filter((p) => p.value > 0)
    .map((p) => {
      const frac = p.value / total;
      const a0 = angle;
      const a1 = angle + frac * Math.PI * 2;
      angle = a1;
      const large = frac > 0.5 ? 1 : 0;
      const x0 = cx + r * Math.cos(a0);
      const y0 = cy + r * Math.sin(a0);
      const x1 = cx + r * Math.cos(a1);
      const y1 = cy + r * Math.sin(a1);
      return `<path d="M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${p.color}"/>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Spending by category chart">${slices}<circle cx="${cx}" cy="${cy}" r="42" fill="#fff"/><text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="15" font-weight="700" fill="#22302a">${money0(total)}</text><text x="${cx}" y="${cy + 14}" text-anchor="middle" font-size="10" fill="#6b7a72">spent in Nov</text></svg>`;
}

export function bars(rows, width = 560, height = 200) {
  const max = Math.max(...rows.map((r) => r.value), 1);
  const gap = 10;
  const bw = (width - gap * (rows.length - 1)) / rows.length;
  const top = 14;
  const bottom = height - 24;
  const body = rows
    .map((r, i) => {
      const h = Math.max(4, ((bottom - top) * r.value) / max);
      const x = i * (bw + gap);
      const y = bottom - h;
      return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="4" fill="${r.color || '#1e4d3b'}"/><text x="${(x + bw / 2).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="10" fill="#22302a">${money0(r.value)}</text><text x="${(x + bw / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#6b7a72">${esc(r.label)}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Monthly spending trend chart">${body}</svg>`;
}

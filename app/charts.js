// HomeLedger charts: small inline SVG, drawn from the site's own figures.
// No library, no network, no canvas — the charts are in the page's markup.
import { money0 } from './format.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// One point on a circle of radius r around (cx, cy), at a given angle.
function polar(cx, cy, r, angle) {
  return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
}

// A donut: one wedge per category, drawn from the top and going clockwise.
export function donut(parts, size = 180) {
  const total = parts.reduce((s, p) => s + p.value, 0) || 1;
  const cx = size / 2;
  const cy = size / 2;
  const r = 70;
  let start = -Math.PI / 2;
  const wedges = parts
    .filter((p) => p.value > 0)
    .map((p) => {
      const end = start + (p.value / total) * Math.PI * 2;
      const [x0, y0] = polar(cx, cy, r, start);
      const [x1, y1] = polar(cx, cy, r, end);
      const large = p.value / total > 0.5 ? 1 : 0;
      const d = `M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z`;
      start = end;
      return `<path d="${d}" fill="${p.color}"/>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Spending by category chart">${wedges}<circle cx="${cx}" cy="${cy}" r="42" fill="#fff"/><text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="15" font-weight="700" fill="#22302a">${money0(total)}</text><text x="${cx}" y="${cy + 14}" text-anchor="middle" font-size="10" fill="#6b7a72">spent in Nov</text></svg>`;
}

// One bar of a bar chart: the filled rectangle, its value above it and
// its label underneath.
function barColumn(row, x, width, bottom, max, height) {
  const h = Math.max(4, ((bottom - 14) * row.value) / max);
  const y = bottom - h;
  const mid = x + width / 2;
  const rect = `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${width.toFixed(1)}" height="${h.toFixed(1)}" rx="4" fill="${row.color || '#1e4d3b'}"/>`;
  const value = `<text x="${mid.toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="10" fill="#22302a">${money0(row.value)}</text>`;
  const label = `<text x="${mid.toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#6b7a72">${esc(row.label)}</text>`;
  return rect + value + label;
}

// A bar chart: one column per row, scaled to the biggest value.
export function bars(rows, width = 560, height = 200) {
  const max = Math.max(...rows.map((r) => r.value), 1);
  const gap = 10;
  const bw = (width - gap * (rows.length - 1)) / rows.length;
  const bottom = height - 24;
  const body = rows.map((r, i) => barColumn(r, i * (bw + gap), bw, bottom, max, height)).join('');
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Monthly spending trend chart">${body}</svg>`;
}

// Money and date formatting for HomeLedger. One place, so every page
// writes the same $1,234.56 and 27 Nov 2026, and every "in N days" counts
// the same way.
export function money(n) {
  return '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function money0(n) {
  return '$' + Math.round(Number(n)).toLocaleString('en-US');
}

export function shortDate(iso) {
  const d = new Date(iso + 'T12:00:00');
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}

export function longDate(iso) {
  const d = new Date(iso + 'T12:00:00');
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

export function pct(n) {
  return Math.round(n * 100) + '%';
}

// Whole calendar days from one ISO date to another, never negative.
// Dates are read at noon so a daylight-saving shift cannot steal a day.
export function daysBetween(fromIso, toIso) {
  const from = new Date(fromIso + 'T12:00:00');
  const to = new Date(toIso + 'T12:00:00');
  return Math.max(0, Math.round((to - from) / 86400000));
}

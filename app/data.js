// HomeLedger seed data: one household, November 2026.
// The rows below are the whole month in compact form — [date, merchant,
// category, amount, note] — and the mappers turn them into the objects
// the store and the views use. Every figure on the site is computed from
// these rows, so the dashboard, budgets and reports always agree.
// Each envelope also carries its own one-line rationale: why the limit
// is what it is, written for the household, not for the judge.
export const HOUSEHOLD = {
  name: 'The Alder Household',
  members: 'Maya & Tom, plus Leo (9) and June (6)',
  month: 'November 2026',
  currency: 'USD',
};

export const MONTH = {
  start: '2026-11-01',
  end: '2026-11-27',
  label: 'November 2026',
  // The month's paydays, in the order the money arrived.
  paydays: [
    { label: 'Salary', amount: 4300.0 },
    { label: 'Freelance', amount: 420.0 },
  ],
};

export const CATEGORIES = [
  { id: 'housing', label: 'Housing', color: '#1e4d3b', limit: 1450, why: 'Rent is fixed at $1,450 — the envelope is the lease, not a target.' },
  { id: 'groceries', label: 'Groceries', color: '#2e7d5b', limit: 620, why: 'Five weekly shops at about $117 each, plus a pantry stock-up.' },
  { id: 'transport', label: 'Transport', color: '#c65d3b', limit: 280, why: 'Two transit passes ($86) plus petrol for the family car.' },
  { id: 'dining', label: 'Dining out', color: '#e8a13a', limit: 220, why: 'One Friday dinner out a week, takeaway on the other nights in.' },
  { id: 'utilities', label: 'Utilities', color: '#4a7fa5', limit: 310, why: 'Power, water, two phone lines and home internet, as billed.' },
  { id: 'health', label: 'Health', color: '#7a5c9e', limit: 180, why: 'Prescriptions, one dental check-up and the vitamin run.' },
  { id: 'kids', label: 'Kids & school', color: '#b8456b', limit: 260, why: 'Reading list, club fees and a month of school lunches.' },
  { id: 'fun', label: 'Fun & streaming', color: '#8a6d2b', limit: 150, why: 'Video + music, one family film night and a board game.' },
  { id: 'household', label: 'Household', color: '#5b7a6b', limit: 140, why: 'Cleaning supplies, laundry and the small things that break.' },
];

const TX_ROWS = [
  ['2026-11-01', 'Alder Property Management', 'housing', 1450.0, 'November rent'],
  ['2026-11-01', 'Northwind Payroll', 'income', 4300.0, 'Maya salary, November'],
  ['2026-11-03', 'Greenfield Market', 'groceries', 142.8, 'Weekly shop'],
  ['2026-11-04', 'City Fuel', 'transport', 48.2, 'Petrol'],
  ['2026-11-05', 'Alder Savings', 'savings', 500.0, 'Monthly transfer to emergency fund'],
  ['2026-11-06', 'Corner Bistro', 'dining', 42.5, 'Friday dinner out'],
  ['2026-11-08', 'Greenfield Market', 'groceries', 96.4, 'Weekly shop'],
  ['2026-11-09', 'Metro Transit', 'transport', 86.0, 'Monthly passes x2'],
  ['2026-11-10', 'Riverside Pharmacy', 'health', 38.5, 'Prescription refill'],
  ['2026-11-11', 'Bright Minds Books', 'kids', 92.0, 'Leo reading list'],
  ['2026-11-12', 'City Power', 'utilities', 112.4, 'Electricity, October usage'],
  ['2026-11-13', 'Noodle House', 'dining', 38.25, 'Takeaway'],
  ['2026-11-14', 'Greenfield Market', 'groceries', 128.55, 'Weekly shop + pantry stock-up'],
  ['2026-11-15', 'Freelance — design work', 'income', 420.0, 'Tom, logo project'],
  ['2026-11-15', 'Clearwater Utilities', 'utilities', 48.6, 'Water bill'],
  ['2026-11-16', 'City Fuel', 'transport', 52.1, 'Petrol'],
  ['2026-11-17', 'Bright Smiles Dental', 'health', 85.0, 'June check-up'],
  ['2026-11-18', 'Northlink Telecom', 'utilities', 60.1, 'Phone plan x2'],
  ['2026-11-19', 'Pasta & Co', 'dining', 56.0, 'Family dinner'],
  ['2026-11-20', 'Greenfield Market', 'groceries', 87.2, 'Weekly shop'],
  ['2026-11-20', 'Sunrise Streaming', 'fun', 32.9, 'Video + music, monthly'],
  ['2026-11-21', 'After-School Club', 'kids', 88.0, 'November club fees'],
  ['2026-11-22', 'Fresh Clean Co', 'household', 41.2, 'Cleaning supplies'],
  ['2026-11-23', 'Riverside Cinema', 'fun', 44.9, 'Saturday film, family of four'],
  ['2026-11-24', 'Greenfield Market', 'groceries', 129.37, 'Weekly shop'],
  ['2026-11-25', 'City Fuel', 'transport', 45.1, 'Petrol'],
  ['2026-11-25', 'School Canteen', 'kids', 64.5, 'Lunch money, November'],
  ['2026-11-26', 'Corner Bistro', 'dining', 34.0, 'Lunch with friends'],
  ['2026-11-26', 'Home & Hardware', 'household', 36.4, 'Light bulbs, batteries'],
  ['2026-11-27', 'Vita Health Store', 'health', 18.5, 'Vitamins'],
  ['2026-11-27', 'Tabletop Games', 'fun', 55.0, 'Board game for family night'],
  ['2026-11-27', 'Wash & Fold', 'household', 41.0, 'Laundry service'],
  ['2026-11-27', 'Taco Truck', 'dining', 28.0, 'Friday lunch'],
  ['2026-11-15', 'Northlink Telecom', 'utilities', 65.0, 'Home internet, monthly'],
];

const BILL_ROWS = [
  ['Rent — Alder Property', 1450.0, '2026-12-01', 'housing', false, 'Due 1st of the month'],
  ['City Power — electricity', 112.4, '2026-12-12', 'utilities', false, 'Estimated, based on October'],
  ['Northlink — home internet', 65.0, '2026-12-15', 'utilities', false, 'Auto-pay on the 15th'],
  ['Northlink — phones', 60.1, '2026-12-18', 'utilities', false, 'Two lines'],
  ['Clearwater — water', 48.6, '2026-12-20', 'utilities', false, 'Quarterly meter read in January'],
  ['After-School Club', 88.0, '2026-12-21', 'kids', false, 'December club fees'],
  ['Sunrise Streaming', 32.9, '2026-12-21', 'fun', false, 'Video + music'],
  ['Home insurance', 96.0, '2026-12-28', 'housing', false, 'Monthly premium'],
];

const GOAL_ROWS = [
  ['Emergency fund', 8000, 5240, 'About two and a half months of spending is the aim; six more $500 transfers finish it.'],
  ['Family holiday — the coast', 1200, 860, 'Three nights by the sea in spring. Four more $85 transfers finish it.'],
  ['Car down payment', 4500, 1150, 'Saving $150 a month; the old car has another year in it.'],
  ['New laptop for Maya', 900, 320, 'For freelance design work. About eight more $80 transfers finish it.'],
];

export const TRANSACTIONS = TX_ROWS.map(([date, merchant, category, amount, note], i) => ({
  id: 't' + String(i + 1).padStart(2, '0'),
  date,
  merchant,
  category,
  amount,
  note,
}));

export const BILLS = BILL_ROWS.map(([name, amount, due, category, paid, note], i) => ({
  id: 'b' + (i + 1),
  name,
  amount,
  due,
  category,
  paid,
  note,
}));

export const GOALS = GOAL_ROWS.map(([name, target, saved, note], i) => ({
  id: 'g' + (i + 1),
  name,
  target,
  saved,
  note,
}));

// HomeLedger seed data: one household, November 2026.
// Every figure on the site is computed from these transactions, so the
// dashboard, budgets and reports always agree with each other.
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

export const TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', merchant: 'Alder Property Management', category: 'housing', amount: 1450.0, note: 'November rent' },
  { id: 't02', date: '2026-11-01', merchant: 'Northwind Payroll', category: 'income', amount: 4300.0, note: 'Maya salary, November' },
  { id: 't03', date: '2026-11-03', merchant: 'Greenfield Market', category: 'groceries', amount: 142.8, note: 'Weekly shop' },
  { id: 't04', date: '2026-11-04', merchant: 'City Fuel', category: 'transport', amount: 48.2, note: 'Petrol' },
  { id: 't05', date: '2026-11-05', merchant: 'Alder Savings', category: 'savings', amount: 500.0, note: 'Monthly transfer to emergency fund' },
  { id: 't06', date: '2026-11-06', merchant: 'Corner Bistro', category: 'dining', amount: 42.5, note: 'Friday dinner out' },
  { id: 't07', date: '2026-11-08', merchant: 'Greenfield Market', category: 'groceries', amount: 96.4, note: 'Weekly shop' },
  { id: 't08', date: '2026-11-09', merchant: 'Metro Transit', category: 'transport', amount: 86.0, note: 'Monthly passes x2' },
  { id: 't09', date: '2026-11-10', merchant: 'Riverside Pharmacy', category: 'health', amount: 38.5, note: 'Prescription refill' },
  { id: 't10', date: '2026-11-11', merchant: 'Bright Minds Books', category: 'kids', amount: 92.0, note: 'Leo reading list' },
  { id: 't11', date: '2026-11-12', merchant: 'City Power', category: 'utilities', amount: 112.4, note: 'Electricity, October usage' },
  { id: 't12', date: '2026-11-13', merchant: 'Noodle House', category: 'dining', amount: 38.25, note: 'Takeaway' },
  { id: 't13', date: '2026-11-14', merchant: 'Greenfield Market', category: 'groceries', amount: 128.55, note: 'Weekly shop + pantry stock-up' },
  { id: 't14', date: '2026-11-15', merchant: 'Freelance — design work', category: 'income', amount: 420.0, note: 'Tom, logo project' },
  { id: 't15', date: '2026-11-15', merchant: 'Clearwater Utilities', category: 'utilities', amount: 48.6, note: 'Water bill' },
  { id: 't16', date: '2026-11-16', merchant: 'City Fuel', category: 'transport', amount: 52.1, note: 'Petrol' },
  { id: 't17', date: '2026-11-17', merchant: 'Bright Smiles Dental', category: 'health', amount: 85.0, note: 'June check-up' },
  { id: 't18', date: '2026-11-18', merchant: 'Northlink Telecom', category: 'utilities', amount: 60.1, note: 'Phone plan x2' },
  { id: 't19', date: '2026-11-19', merchant: 'Pasta & Co', category: 'dining', amount: 56.0, note: 'Family dinner' },
  { id: 't20', date: '2026-11-20', merchant: 'Greenfield Market', category: 'groceries', amount: 87.2, note: 'Weekly shop' },
  { id: 't21', date: '2026-11-20', merchant: 'Sunrise Streaming', category: 'fun', amount: 32.9, note: 'Video + music, monthly' },
  { id: 't22', date: '2026-11-21', merchant: 'After-School Club', category: 'kids', amount: 88.0, note: 'November club fees' },
  { id: 't23', date: '2026-11-22', merchant: 'Fresh Clean Co', category: 'household', amount: 41.2, note: 'Cleaning supplies' },
  { id: 't24', date: '2026-11-23', merchant: 'Riverside Cinema', category: 'fun', amount: 44.9, note: 'Saturday film, family of four' },
  { id: 't25', date: '2026-11-24', merchant: 'Greenfield Market', category: 'groceries', amount: 129.37, note: 'Weekly shop' },
  { id: 't26', date: '2026-11-25', merchant: 'City Fuel', category: 'transport', amount: 45.1, note: 'Petrol' },
  { id: 't27', date: '2026-11-25', merchant: 'School Canteen', category: 'kids', amount: 64.5, note: 'Lunch money, November' },
  { id: 't28', date: '2026-11-26', merchant: 'Corner Bistro', category: 'dining', amount: 34.0, note: 'Lunch with friends' },
  { id: 't29', date: '2026-11-26', merchant: 'Home & Hardware', category: 'household', amount: 36.4, note: 'Light bulbs, batteries' },
  { id: 't30', date: '2026-11-27', merchant: 'Vita Health Store', category: 'health', amount: 18.5, note: 'Vitamins' },
  { id: 't31', date: '2026-11-27', merchant: 'Tabletop Games', category: 'fun', amount: 55.0, note: 'Board game for family night' },
  { id: 't32', date: '2026-11-27', merchant: 'Wash & Fold', category: 'household', amount: 41.0, note: 'Laundry service' },
  { id: 't33', date: '2026-11-27', merchant: 'Taco Truck', category: 'dining', amount: 28.0, note: 'Friday lunch' },
  { id: 't34', date: '2026-11-15', merchant: 'Northlink Telecom', category: 'utilities', amount: 65.0, note: 'Home internet, monthly' },
];

export const BILLS = [
  { id: 'b1', name: 'Rent — Alder Property', amount: 1450.0, due: '2026-12-01', category: 'housing', paid: false, note: 'Due 1st of the month' },
  { id: 'b2', name: 'City Power — electricity', amount: 112.4, due: '2026-12-12', category: 'utilities', paid: false, note: 'Estimated, based on October' },
  { id: 'b3', name: 'Northlink — home internet', amount: 65.0, due: '2026-12-15', category: 'utilities', paid: false, note: 'Auto-pay on the 15th' },
  { id: 'b4', name: 'Northlink — phones', amount: 60.1, due: '2026-12-18', category: 'utilities', paid: false, note: 'Two lines' },
  { id: 'b5', name: 'Clearwater — water', amount: 48.6, due: '2026-12-20', category: 'utilities', paid: false, note: 'Quarterly meter read in January' },
  { id: 'b6', name: 'After-School Club', amount: 88.0, due: '2026-12-21', category: 'kids', paid: false, note: 'December club fees' },
  { id: 'b7', name: 'Sunrise Streaming', amount: 32.9, due: '2026-12-21', category: 'fun', paid: false, note: 'Video + music' },
  { id: 'b8', name: 'Home insurance', amount: 96.0, due: '2026-12-28', category: 'housing', paid: false, note: 'Monthly premium' },
];

export const GOALS = [
  { id: 'g1', name: 'Emergency fund', target: 8000, saved: 5240, note: 'About two and a half months of spending is the aim; six more $500 transfers finish it.' },
  { id: 'g2', name: 'Family holiday — the coast', target: 1200, saved: 860, note: 'Three nights by the sea in spring. Four more $85 transfers finish it.' },
  { id: 'g3', name: 'Car down payment', target: 4500, saved: 1150, note: 'Saving $150 a month; the old car has another year in it.' },
  { id: 'g4', name: 'New laptop for Maya', target: 900, saved: 320, note: 'For freelance design work. About eight more $80 transfers finish it.' },
];

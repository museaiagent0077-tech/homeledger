// HomeLedger seed data: the Hartono household, Jakarta.
// Every figure here is the site's real starting data. Totals on every page
// are computed from these transactions, so the dashboard, budgets and
// monthly report always agree with each other.

export const HOUSEHOLD = {
  name: 'The Hartono Family',
  members: 'Budi & Sari Hartono, with Raka (12) and Dina (9)',
  home: 'Jakarta, Indonesia',
  currency: 'IDR',
  month: '2026-11',
};

export const CATEGORIES = [
  { id: 'housing', name: 'Housing', color: '#0f5257', budget: 4500000 },
  { id: 'groceries', name: 'Groceries', color: '#2e933c', budget: 3200000 },
  { id: 'transport', name: 'Transport', color: '#e4572e', budget: 1400000 },
  { id: 'utilities', name: 'Utilities', color: '#b97d10', budget: 950000 },
  { id: 'dining', name: 'Dining Out', color: '#c44569', budget: 900000 },
  { id: 'entertainment', name: 'Entertainment', color: '#7b5ea7', budget: 600000 },
  { id: 'health', name: 'Health', color: '#2a9d8f', budget: 700000 },
  { id: 'education', name: 'Education', color: '#4361ee', budget: 1500000 },
  { id: 'clothing', name: 'Clothing', color: '#8a6d4b', budget: 500000 },
  { id: 'household', name: 'Household', color: '#6c757d', budget: 600000 },
  { id: 'personal', name: 'Personal', color: '#e07a5f', budget: 500000 },
];

export const MONTHS = [
  { id: '2026-10', label: 'October 2026' },
  { id: '2026-11', label: 'November 2026' },
];

// Six-month trend. October and November match the transactions below;
// June to September are the household's closed months.
export const MONTHLY_SUMMARY = [
  { month: '2026-06', label: 'Jun', income: 19800000, spent: 13240000 },
  { month: '2026-07', label: 'Jul', income: 20100000, spent: 14020000 },
  { month: '2026-08', label: 'Aug', income: 20350000, spent: 13680000 },
  { month: '2026-09', label: 'Sep', income: 20200000, spent: 14510000 },
  { month: '2026-10', label: 'Oct', income: 20200000, spent: 10818000 },
  { month: '2026-11', label: 'Nov', income: 20536000, spent: 14051000 },
];

export const GOALS = [
  { id: 'emergency', name: 'Emergency fund', note: 'Six months of essential spending, kept in a separate savings account.', saved: 18400000, target: 30000000, monthly: 1500000, due: 'Jun 2027' },
  { id: 'holiday', name: 'Bali family holiday', note: 'Five days in Ubud next school break: flights, a villa and meals.', saved: 4750000, target: 9000000, monthly: 750000, due: 'Jun 2027' },
  { id: 'motorbike', name: 'Motorbike down payment', note: 'A new motorbike for Budi’s commute, replacing the 2016 one.', saved: 3200000, target: 8000000, monthly: 800000, due: 'Mar 2027' },
  { id: 'education', name: 'Children’s education fund', note: 'Raka and Dina’s school and course fees for next year.', saved: 7500000, target: 15000000, monthly: 1000000, due: 'Dec 2027' },
];

export const BILLS = [
  { name: 'School fees — Raka & Dina', due: '3 Dec 2026', amount: 1100000, auto: false },
  { name: 'Netflix', due: '5 Dec 2026', amount: 186000, auto: true },
  { name: 'PLN electricity', due: '10 Dec 2026', amount: 612000, auto: true },
  { name: 'BPJS Kesehatan', due: '10 Dec 2026', amount: 300000, auto: true },
  { name: 'IndiHome internet', due: '12 Dec 2026', amount: 275000, auto: true },
];

export const SEED_TRANSACTIONS = [
  // ---- November 2026: income ----
  { id: 't01', date: '2026-11-01', description: 'Monthly rent — 3-bedroom house, Tebet', category: 'housing', type: 'expense', amount: 4000000 },
  { id: 't02', date: '2026-11-02', description: 'Super Indo — weekly grocery shop', category: 'groceries', type: 'expense', amount: 685000 },
  { id: 't03', date: '2026-11-03', description: 'Salary — Budi Hartono, PT Nusantara', category: 'income', type: 'income', amount: 12500000 },
  { id: 't04', date: '2026-11-03', description: 'School fees — Raka & Dina', category: 'education', type: 'expense', amount: 1100000 },
  { id: 't05', date: '2026-11-04', description: 'Pertamina fuel — Pertamax', category: 'transport', type: 'expense', amount: 250000 },
  { id: 't06', date: '2026-11-05', description: 'Salary — Sari Hartono, PT Cakrawala', category: 'income', type: 'income', amount: 6800000 },
  { id: 't07', date: '2026-11-05', description: 'Netflix — premium plan', category: 'entertainment', type: 'expense', amount: 186000 },
  { id: 't08', date: '2026-11-06', description: 'Gojek rides — school run and errands', category: 'transport', type: 'expense', amount: 86000 },
  { id: 't09', date: '2026-11-07', description: 'Pasar Santa — fresh market vegetables and fish', category: 'groceries', type: 'expense', amount: 245000 },
  { id: 't10', date: '2026-11-07', description: 'Pharmacy — vitamins and first-aid kit', category: 'health', type: 'expense', amount: 132000 },
  { id: 't11', date: '2026-11-08', description: 'Warung makan — family dinner', category: 'dining', type: 'expense', amount: 185000 },
  { id: 't12', date: '2026-11-09', description: 'Super Indo — weekly grocery shop', category: 'groceries', type: 'expense', amount: 712000 },
  { id: 't13', date: '2026-11-09', description: 'Tokopedia — cleaning supplies', category: 'household', type: 'expense', amount: 186000 },
  { id: 't14', date: '2026-11-10', description: 'PLN electricity bill', category: 'utilities', type: 'expense', amount: 612000 },
  { id: 't15', date: '2026-11-10', description: 'English course — Raka', category: 'education', type: 'expense', amount: 250000 },
  { id: 't16', date: '2026-11-11', description: 'Pertamina fuel — Pertamax', category: 'transport', type: 'expense', amount: 250000 },
  { id: 't17', date: '2026-11-12', description: 'IndiHome internet', category: 'utilities', type: 'expense', amount: 275000 },
  { id: 't18', date: '2026-11-12', description: 'Uniqlo — school uniforms', category: 'clothing', type: 'expense', amount: 320000 },
  { id: 't19', date: '2026-11-13', description: 'TransJakarta & KRL card top-up', category: 'transport', type: 'expense', amount: 150000 },
  { id: 't20', date: '2026-11-14', description: 'Alfamart — top-up groceries', category: 'groceries', type: 'expense', amount: 128000 },
  { id: 't21', date: '2026-11-14', description: 'Cinema XXI — family movie night', category: 'entertainment', type: 'expense', amount: 210000 },
  { id: 't22', date: '2026-11-15', description: 'GoFood — weekend dinner', category: 'dining', type: 'expense', amount: 142000 },
  { id: 't23', date: '2026-11-15', description: 'Salon — haircut, Sari', category: 'personal', type: 'expense', amount: 150000 },
  { id: 't24', date: '2026-11-16', description: 'Super Indo — weekly grocery shop', category: 'groceries', type: 'expense', amount: 668000 },
  { id: 't25', date: '2026-11-16', description: 'Dental check-up — Dina', category: 'health', type: 'expense', amount: 350000 },
  { id: 't26', date: '2026-11-17', description: 'Kopi & lunch with friends', category: 'dining', type: 'expense', amount: 96000 },
  { id: 't27', date: '2026-11-18', description: 'Freelance design — Sari, logo project', category: 'income', type: 'income', amount: 1150000 },
  { id: 't28', date: '2026-11-18', description: 'Pertamina fuel — Pertamax', category: 'transport', type: 'expense', amount: 250000 },
  { id: 't29', date: '2026-11-19', description: 'Spotify — family plan', category: 'entertainment', type: 'expense', amount: 54000 },
  { id: 't30', date: '2026-11-19', description: 'Ace Hardware — light bulbs and fittings', category: 'household', type: 'expense', amount: 145000 },
  { id: 't31', date: '2026-11-20', description: 'Gojek rides — school run and errands', category: 'transport', type: 'expense', amount: 94000 },
  { id: 't32', date: '2026-11-21', description: 'Pasar Santa — fresh market vegetables and fish', category: 'groceries', type: 'expense', amount: 198000 },
  { id: 't33', date: '2026-11-21', description: 'Barbershop — Budi', category: 'personal', type: 'expense', amount: 80000 },
  { id: 't34', date: '2026-11-22', description: 'Restaurant — birthday dinner for Dina', category: 'dining', type: 'expense', amount: 385000 },
  { id: 't35', date: '2026-11-23', description: 'Super Indo — weekly grocery shop', category: 'groceries', type: 'expense', amount: 594000 },
  { id: 't36', date: '2026-11-24', description: 'Car wash and parking', category: 'transport', type: 'expense', amount: 120000 },
  { id: 't37', date: '2026-11-25', description: 'Pertamina fuel — Pertamax', category: 'transport', type: 'expense', amount: 250000 },
  { id: 't38', date: '2026-11-26', description: 'Building maintenance fee', category: 'housing', type: 'expense', amount: 180000 },
  { id: 't39', date: '2026-11-26', description: 'Water bill — PAM Jaya', category: 'housing', type: 'expense', amount: 165000 },
  { id: 't40', date: '2026-11-27', description: 'GoFood — late dinner', category: 'dining', type: 'expense', amount: 168000 },
  { id: 't41', date: '2026-11-30', description: 'Bank interest — savings account', category: 'income', type: 'income', amount: 86000 },
  // ---- October 2026 ----
  { id: 'o01', date: '2026-10-01', description: 'Monthly rent — 3-bedroom house, Tebet', category: 'housing', type: 'expense', amount: 4000000 },
  { id: 'o02', date: '2026-10-03', description: 'Salary — Budi Hartono, PT Nusantara', category: 'income', type: 'income', amount: 12500000 },
  { id: 'o03', date: '2026-10-03', description: 'Super Indo — weekly grocery shop', category: 'groceries', type: 'expense', amount: 690000 },
  { id: 'o04', date: '2026-10-05', description: 'Salary — Sari Hartono, PT Cakrawala', category: 'income', type: 'income', amount: 6800000 },
  { id: 'o05', date: '2026-10-05', description: 'School fees — Raka & Dina', category: 'education', type: 'expense', amount: 1100000 },
  { id: 'o06', date: '2026-10-07', description: 'Pertamina fuel — Pertamax', category: 'transport', type: 'expense', amount: 250000 },
  { id: 'o07', date: '2026-10-10', description: 'Super Indo — weekly grocery shop', category: 'groceries', type: 'expense', amount: 640000 },
  { id: 'o08', date: '2026-10-11', description: 'PLN electricity bill', category: 'utilities', type: 'expense', amount: 598000 },
  { id: 'o09', date: '2026-10-12', description: 'IndiHome internet', category: 'utilities', type: 'expense', amount: 275000 },
  { id: 'o10', date: '2026-10-14', description: 'Pertamina fuel — Pertamax', category: 'transport', type: 'expense', amount: 250000 },
  { id: 'o11', date: '2026-10-15', description: 'English course — Raka', category: 'education', type: 'expense', amount: 250000 },
  { id: 'o12', date: '2026-10-17', description: 'Super Indo — weekly grocery shop', category: 'groceries', type: 'expense', amount: 655000 },
  { id: 'o13', date: '2026-10-18', description: 'GoFood — family dinner', category: 'dining', type: 'expense', amount: 185000 },
  { id: 'o14', date: '2026-10-19', description: 'Netflix — premium plan', category: 'entertainment', type: 'expense', amount: 186000 },
  { id: 'o15', date: '2026-10-20', description: 'Freelance design — Sari, poster project', category: 'income', type: 'income', amount: 900000 },
  { id: 'o16', date: '2026-10-21', description: 'Pertamina fuel — Pertamax', category: 'transport', type: 'expense', amount: 250000 },
  { id: 'o17', date: '2026-10-22', description: 'Gojek rides — school run and errands', category: 'transport', type: 'expense', amount: 120000 },
  { id: 'o18', date: '2026-10-24', description: 'Super Indo — weekly grocery shop', category: 'groceries', type: 'expense', amount: 610000 },
  { id: 'o19', date: '2026-10-25', description: 'Pharmacy — flu medicine', category: 'health', type: 'expense', amount: 210000 },
  { id: 'o20', date: '2026-10-26', description: 'Tokopedia — household supplies', category: 'household', type: 'expense', amount: 260000 },
  { id: 'o21', date: '2026-10-27', description: 'Restaurant — dinner with grandparents', category: 'dining', type: 'expense', amount: 235000 },
  { id: 'o22', date: '2026-10-28', description: 'Spotify — family plan', category: 'entertainment', type: 'expense', amount: 54000 },
];

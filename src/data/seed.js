export const seedTransactions = [
  { id: 1, title: 'Salary Deposit', date: '2026-03-28', amount: 4200, category: 'Salary', type: 'income', account: 'Primary Checking' },
  { id: 2, title: 'Freelance Branding', date: '2026-03-25', amount: 760, category: 'Side Hustle', type: 'income', account: 'Primary Checking' },
  { id: 3, title: 'Rent Payment', date: '2026-03-02', amount: 1450, category: 'Housing', type: 'expense', account: 'Primary Checking' },
  { id: 4, title: 'Morning Cart Coffee', date: '2026-03-29', amount: 18, category: 'Food', type: 'expense', account: 'Daily Card' },
  { id: 5, title: 'Groceries', date: '2026-03-30', amount: 126, category: 'Food', type: 'expense', account: 'Daily Card' },
  { id: 6, title: 'Metro Top Up', date: '2026-03-27', amount: 42, category: 'Transport', type: 'expense', account: 'Daily Card' },
  { id: 7, title: 'Streaming Bundle', date: '2026-03-16', amount: 29, category: 'Subscriptions', type: 'expense', account: 'Rewards Credit' },
  { id: 8, title: 'Pharmacy', date: '2026-03-12', amount: 54, category: 'Health', type: 'expense', account: 'Daily Card' },
  { id: 9, title: 'Investment Transfer', date: '2026-03-22', amount: 380, category: 'Savings', type: 'expense', account: 'Primary Checking' },
  { id: 10, title: 'Utilities', date: '2026-03-08', amount: 164, category: 'Housing', type: 'expense', account: 'Primary Checking' },
  { id: 11, title: 'Design Course Refund', date: '2026-02-18', amount: 120, category: 'Education', type: 'income', account: 'Rewards Credit' },
  { id: 12, title: 'Client Dinner', date: '2026-02-23', amount: 86, category: 'Food', type: 'expense', account: 'Rewards Credit' },
  { id: 13, title: 'Gym Membership', date: '2026-02-07', amount: 62, category: 'Health', type: 'expense', account: 'Daily Card' },
  { id: 14, title: 'Bookshop', date: '2026-02-19', amount: 37, category: 'Education', type: 'expense', account: 'Daily Card' },
  { id: 15, title: 'Quarterly Bonus', date: '2026-02-01', amount: 950, category: 'Salary', type: 'income', account: 'Primary Checking' },
]

export const categoryOptions = [
  'All categories',
  'Salary',
  'Side Hustle',
  'Housing',
  'Food',
  'Transport',
  'Subscriptions',
  'Health',
  'Savings',
  'Education',
]

export const roleOptions = ['viewer', 'admin']

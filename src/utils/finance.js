const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

const fullDateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
})

const shortMonthFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
})

export const formatCurrency = (value) => currencyFormatter.format(value)

export const formatDate = (value) => fullDateFormatter.format(new Date(value))

export const getSummary = (transactions) => {
  const income = transactions
    .filter((item) => item.type === 'income')
    .reduce((sum, item) => sum + item.amount, 0)

  const expenses = transactions
    .filter((item) => item.type === 'expense')
    .reduce((sum, item) => sum + item.amount, 0)

  return {
    income,
    expenses,
    balance: income - expenses,
  }
}

export const getCategoryBreakdown = (transactions) => {
  const categoryTotals = transactions
    .filter((item) => item.type === 'expense')
    .reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + item.amount
      return acc
    }, {})

  return Object.entries(categoryTotals)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
}

export const getMonthlyComparison = (transactions) => {
  const monthly = transactions.reduce((acc, item) => {
    const date = new Date(item.date)
    const key = `${date.getFullYear()}-${date.getMonth()}`
    const label = `${shortMonthFormatter.format(date)} ${String(date.getFullYear()).slice(-2)}`

    if (!acc[key]) {
      acc[key] = { key, label, income: 0, expenses: 0 }
    }

    acc[key][item.type === 'income' ? 'income' : 'expenses'] += item.amount
    return acc
  }, {})

  return Object.values(monthly).sort((a, b) => a.key.localeCompare(b.key))
}

export const getBalanceTrend = (transactions) => {
  const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date))
  let runningBalance = 0

  return sorted.map((item) => {
    runningBalance += item.type === 'income' ? item.amount : -item.amount
    return {
      date: formatDate(item.date),
      balance: runningBalance,
      amount: item.amount,
      type: item.type,
    }
  })
}

export const getInsights = (transactions) => {
  const summary = getSummary(transactions)
  const categoryBreakdown = getCategoryBreakdown(transactions)
  const monthlyComparison = getMonthlyComparison(transactions)
  const topCategory = categoryBreakdown[0]
  const currentMonth = monthlyComparison[monthlyComparison.length - 1]
  const previousMonth = monthlyComparison[monthlyComparison.length - 2]

  const expenseDelta = currentMonth && previousMonth
    ? currentMonth.expenses - previousMonth.expenses
    : 0

  return [
    {
      id: 'top-category',
      title: 'Highest spending category',
      body: topCategory
        ? `${topCategory.name} leads your spending at ${formatCurrency(topCategory.value)}.`
        : 'No expense categories yet. Add spending data to unlock this insight.',
    },
    {
      id: 'month-comparison',
      title: 'Monthly comparison',
      body: currentMonth && previousMonth
        ? `${expenseDelta > 0 ? 'Spending increased' : 'Spending dropped'} by ${formatCurrency(Math.abs(expenseDelta))} compared with last month.`
        : 'Add another month of activity to compare spending trends.',
    },
    {
      id: 'savings-pulse',
      title: 'Cash flow signal',
      body: summary.balance >= 0
        ? `You are net positive by ${formatCurrency(summary.balance)} across the tracked period.`
        : `Expenses are ahead by ${formatCurrency(Math.abs(summary.balance))}; this month may need a tighter budget.`,
    },
  ]
}

export const filterTransactions = (transactions, filters) => {
  const query = filters.search.trim().toLowerCase()

  return transactions.filter((item) => {
    const matchesCategory =
      filters.category === 'All categories' || item.category === filters.category
    const matchesType = filters.type === 'all' || item.type === filters.type
    const matchesQuery =
      query.length === 0 ||
      item.title.toLowerCase().includes(query) ||
      item.account.toLowerCase().includes(query)

    return matchesCategory && matchesType && matchesQuery
  })
}

export const sortTransactions = (transactions, sortBy) => {
  const items = [...transactions]

  if (sortBy === 'date-desc') {
    return items.sort((a, b) => new Date(b.date) - new Date(a.date))
  }

  if (sortBy === 'date-asc') {
    return items.sort((a, b) => new Date(a.date) - new Date(b.date))
  }

  if (sortBy === 'amount-desc') {
    return items.sort((a, b) => b.amount - a.amount)
  }

  if (sortBy === 'amount-asc') {
    return items.sort((a, b) => a.amount - b.amount)
  }

  return items.sort((a, b) => a.title.localeCompare(b.title))
}

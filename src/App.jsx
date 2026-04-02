import { useEffect, useRef, useState } from 'react'
import { ChartsSection } from './components/ChartsSection'
import { Header } from './components/Header'
import { InsightsPanel } from './components/InsightsPanel'
import { SummaryCards } from './components/SummaryCards'
import { TransactionForm } from './components/TransactionForm'
import { TransactionsSection } from './components/TransactionsSection'
import { useFinanceStore } from './store/useFinanceStore'
import { exportTransactionsAsCsv, exportTransactionsAsPdf } from './utils/export'
import {
  filterTransactions,
  getBalanceTrend,
  getCategoryBreakdown,
  getInsights,
  getMonthlyComparison,
  getSummary,
  sortTransactions,
} from './utils/finance'

const defaultFilters = {
  search: '',
  category: 'All categories',
  type: 'all',
  sortBy: 'date-desc',
}

function App() {
  const {
    transactions,
    role,
    theme,
    isLoading,
    isSyncing,
    error,
    apiMode,
    setRole,
    setTheme,
    clearError,
    loadTransactions,
    addTransaction,
    updateTransaction,
    deleteTransaction,
  } = useFinanceStore()

  const [filters, setFilters] = useState(defaultFilters)
  const [editingTransaction, setEditingTransaction] = useState(null)
  const transactionFormRef = useRef(null)

  const sortedTransactions = sortTransactions(filterTransactions(transactions, filters), filters.sortBy)
  const summary = getSummary(transactions)
  const categoryBreakdown = getCategoryBreakdown(transactions)
  const balanceTrend = getBalanceTrend(transactions)
  const monthlyComparison = getMonthlyComparison(transactions)
  const insights = getInsights(transactions)
  const accountOptions = [...new Set(transactions.map((item) => item.account).filter(Boolean))]

  const handleFilterChange = (key, value) => {
    setFilters((current) => ({ ...current, [key]: value }))
  }

  const handleAddTransaction = async (transaction) => {
    const result = await addTransaction(transaction)

    if (result) {
      setEditingTransaction(null)
    }
  }

  const handleUpdateTransaction = async (id, transaction) => {
    const result = await updateTransaction(id, transaction)

    if (result) {
      setEditingTransaction(null)
    }
  }

  const handleDeleteTransaction = async (transaction) => {
    const deleted = await deleteTransaction(transaction.id)

    if (deleted && editingTransaction?.id === transaction.id) {
      setEditingTransaction(null)
    }
  }

  useEffect(() => {
    document.body.classList.toggle('theme-light', theme === 'light')
  }, [theme])

  useEffect(() => {
    loadTransactions()
  }, [loadTransactions])

  useEffect(() => {
    if (!editingTransaction || !transactionFormRef.current) {
      return
    }

    requestAnimationFrame(() => {
      transactionFormRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'end',
      })
    })
  }, [editingTransaction])

  return (
    <div className="app-shell min-h-screen bg-ink-950 px-4 py-6 text-cream transition-colors duration-300 sm:px-6 lg:px-8 lg:py-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <Header
          role={role}
          onRoleChange={setRole}
          theme={theme}
          onThemeToggle={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          apiMode={apiMode}
          isSyncing={isSyncing}
        />

        {error ? (
          <div className="panel-soft flex items-center justify-between gap-4 px-4 py-3 text-sm text-coral">
            <span>{error}</span>
            <button
              className="rounded-full border border-coral/30 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em]"
              type="button"
              onClick={clearError}
            >
              Dismiss
            </button>
          </div>
        ) : null}

        {isLoading ? (
          <section className="panel flex min-h-[360px] items-center justify-center p-6 text-center">
            <div>
              <p className="pill bg-sky/10 text-sky">Fetching data</p>
              <h2 className="mt-4 font-display text-3xl text-white">Connecting to the mock API</h2>
              <p className="mt-3 text-sm text-cream/60">
                Transactions are being loaded through a simulated async service layer.
              </p>
            </div>
          </section>
        ) : (
          <>
            <SummaryCards summary={summary} />

            <ChartsSection trendData={balanceTrend} categoryData={categoryBreakdown} />

            <InsightsPanel insights={insights} monthlyComparison={monthlyComparison} />

            <TransactionsSection
              filters={filters}
              onFilterChange={handleFilterChange}
              transactions={sortedTransactions}
              role={role}
              onEdit={setEditingTransaction}
              onDelete={handleDeleteTransaction}
              onExportCsv={() => exportTransactionsAsCsv(sortedTransactions)}
              onExportPdf={() => exportTransactionsAsPdf(sortedTransactions)}
            />

            <TransactionForm
              containerRef={transactionFormRef}
              role={role}
              isSyncing={isSyncing}
              editingTransaction={editingTransaction}
              accountOptions={accountOptions}
              onAdd={handleAddTransaction}
              onUpdate={handleUpdateTransaction}
              onCancelEdit={() => setEditingTransaction(null)}
            />
          </>
        )}
      </div>
    </div>
  )
}

export default App

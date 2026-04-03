import { create } from 'zustand'
import { seedTransactions } from '../data/seed'
import { mockFinanceApi } from '../services/mockApi'

const STORAGE_KEY = 'pulse-ledger-state'

const loadInitialPreferences = () => {
  if (typeof window === 'undefined') {
    return { role: 'viewer', theme: 'dark' }
  }

  const saved = window.localStorage.getItem(STORAGE_KEY)

  if (!saved) {
    return { role: 'viewer', theme: 'dark' }
  }

  try {
    return {
      role: 'viewer',
      theme: 'dark',
      ...JSON.parse(saved),
    }
  } catch {
    return { role: 'viewer', theme: 'dark' }
  }
}

const initialPreferences = loadInitialPreferences()

export const useFinanceStore = create((set, get) => ({
  transactions: seedTransactions,
  role: initialPreferences.role,
  theme: initialPreferences.theme,
  isLoading: false,
  isSyncing: false,
  error: '',
  apiMode: 'Mock API',

  setRole: (role) => {
    set({ role })
    persistPreferences(get())
  },

  setTheme: (theme) => {
    set({ theme })
    persistPreferences(get())
  },

  clearError: () => set({ error: '' }),

  loadTransactions: async () => {
    set({ isLoading: true, error: '' })

    try {
      const transactions = await mockFinanceApi.fetchTransactions()
      set({ transactions, isLoading: false })
      persistPreferences(get())
    } catch {
      set({
        error: 'Unable to load transactions from the mock API.',
        isLoading: false,
      })
    }
  },

  addTransaction: async (transaction) => {
    set({ isSyncing: true, error: '' })

    try {
      const createdTransaction = await mockFinanceApi.createTransaction(transaction)
      set((state) => ({
        transactions: [createdTransaction, ...state.transactions],
        isSyncing: false,
      }))
      persistPreferences(get())
      return createdTransaction
    } catch {
      set({ error: 'Unable to add the transaction right now.', isSyncing: false })
      return null
    }
  },

  updateTransaction: async (transactionId, nextTransaction) => {
    set({ isSyncing: true, error: '' })

    try {
      const updatedTransaction = await mockFinanceApi.updateTransaction(transactionId, nextTransaction)

      set((state) => ({
        transactions: state.transactions.map((item) =>
          item.id === transactionId ? updatedTransaction : item,
        ),
        isSyncing: false,
      }))
      persistPreferences(get())
      return updatedTransaction
    } catch {
      set({ error: 'Unable to update the transaction right now.', isSyncing: false })
      return null
    }
  },

  deleteTransaction: async (transactionId) => {
    set({ isSyncing: true, error: '' })

    try {
      await mockFinanceApi.deleteTransaction(transactionId)
      set((state) => ({
        transactions: state.transactions.filter((item) => item.id !== transactionId),
        isSyncing: false,
      }))
      persistPreferences(get())
      return true
    } catch {
      set({ error: 'Unable to delete the transaction right now.', isSyncing: false })
      return false
    }
  },
}))

function persistPreferences(state) {
  if (typeof window === 'undefined') {
    return
  }

  window.localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      role: state.role,
      theme: state.theme,
    }),
  )
}

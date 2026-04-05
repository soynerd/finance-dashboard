import { seedTransactions } from '../data/seed'

const API_STORAGE_KEY = 'pulse-ledger-api-transactions'
const API_LATENCY_MS = 450

function delay(ms = API_LATENCY_MS) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms)
  })
}

function readTransactions() {
  const saved = window.localStorage.getItem(API_STORAGE_KEY)

  if (!saved) {
    window.localStorage.setItem(API_STORAGE_KEY, JSON.stringify(seedTransactions))
    return seedTransactions
  }

  try {
    return JSON.parse(saved)
  } catch {
    window.localStorage.setItem(API_STORAGE_KEY, JSON.stringify(seedTransactions))
    return seedTransactions
  }
}

function writeTransactions(transactions) {
  window.localStorage.setItem(API_STORAGE_KEY, JSON.stringify(transactions))
}

export const mockFinanceApi = {
  async fetchTransactions() {
    await delay()
    return readTransactions()
  },

  async createTransaction(transaction) {
    await delay()
    const nextTransaction = {
      ...transaction,
      id: crypto.randomUUID(),
    }
    const nextTransactions = [nextTransaction, ...readTransactions()]
    writeTransactions(nextTransactions)
    return nextTransaction
  },

  async updateTransaction(transactionId, transaction) {
    await delay()
    const nextTransactions = readTransactions().map((item) =>
      item.id === transactionId ? { ...item, ...transaction, id: transactionId } : item,
    )
    writeTransactions(nextTransactions)
    return nextTransactions.find((item) => item.id === transactionId)
  },

  async deleteTransaction(transactionId) {
    await delay()
    const nextTransactions = readTransactions().filter((item) => item.id !== transactionId)
    writeTransactions(nextTransactions)
    return { success: true, id: transactionId }
  },
}

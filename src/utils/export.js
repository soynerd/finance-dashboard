import { formatCurrency, formatDate } from './finance'

function escapeCsvValue(value) {
  const text = String(value ?? '')
  return `"${text.replaceAll('"', '""')}"`
}

export function exportTransactionsAsCsv(transactions) {
  const headers = ['Title', 'Date', 'Amount', 'Category', 'Type', 'Account']
  const rows = transactions.map((item) => [
    item.title,
    item.date,
    item.amount,
    item.category,
    item.type,
    item.account,
  ])

  const csv = [headers, ...rows]
    .map((row) => row.map(escapeCsvValue).join(','))
    .join('\n')

  downloadFile(csv, 'pulse-ledger-transactions.csv', 'text/csv;charset=utf-8;')
}

export function exportTransactionsAsPdf(transactions) {
  const printWindow = window.open('', '_blank', 'width=960,height=720')

  if (!printWindow) {
    return
  }

  const rows = transactions
    .map(
      (item) => `
        <tr>
          <td>${item.title}</td>
          <td>${formatDate(item.date)}</td>
          <td>${item.type === 'income' ? '+' : '-'}${formatCurrency(item.amount)}</td>
          <td>${item.category}</td>
          <td>${item.type}</td>
          <td>${item.account}</td>
        </tr>
      `,
    )
    .join('')

  printWindow.document.write(`
    <!doctype html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <title>Pulse Ledger Transactions</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            padding: 32px;
            color: #0f172a;
          }
          h1 {
            margin: 0 0 8px;
            font-size: 28px;
          }
          p {
            margin: 0 0 24px;
            color: #475569;
          }
          table {
            width: 100%;
            border-collapse: collapse;
          }
          th, td {
            border: 1px solid #cbd5e1;
            padding: 10px;
            text-align: left;
            font-size: 13px;
          }
          th {
            background: #e2e8f0;
          }
          tbody tr:nth-child(even) {
            background: #f8fafc;
          }
        </style>
      </head>
      <body>
        <h1>Pulse Ledger Transactions</h1>
        <p>Generated from the current filtered dashboard view.</p>
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Category</th>
              <th>Type</th>
              <th>Account</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </body>
    </html>
  `)

  printWindow.document.close()
  printWindow.focus()
  printWindow.print()
}

function downloadFile(content, filename, type) {
  const blob = new Blob([content], { type })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

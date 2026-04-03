import { formatCurrency } from '../utils/finance'

const cardConfig = [
  { key: 'balance', label: 'Total Balance', accent: 'text-sky', chip: 'Net position' },
  { key: 'income', label: 'Income', accent: 'text-mint', chip: 'Money in' },
  { key: 'expenses', label: 'Expenses', accent: 'text-coral', chip: 'Money out' },
]

export function SummaryCards({ summary }) {
  return (
    <section className="grid gap-4 md:grid-cols-3">
      {cardConfig.map((card) => (
        <article key={card.key} className="stat-card">
          <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-white/10 blur-3xl" />
          <div className="relative space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-cream/65">{card.label}</span>
              <span className="pill bg-white/5 text-cream/55">{card.chip}</span>
            </div>
            <div>
              <p className={`font-display text-3xl font-bold ${card.accent}`}>
                {formatCurrency(summary[card.key])}
              </p>
            </div>
          </div>
        </article>
      ))}
    </section>
  )
}

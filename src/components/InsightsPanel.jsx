export function InsightsPanel({ insights, monthlyComparison }) {
  return (
    <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <article className="panel p-6">
        <div className="mb-6">
          <p className="text-sm text-cream/60">Insights</p>
          <h2 className="font-display text-2xl text-white">Signals worth noticing</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {insights.map((item) => (
            <div key={item.id} className="panel-soft p-4">
              <p className="text-sm font-semibold text-white">{item.title}</p>
              <p className="mt-3 text-sm leading-6 text-cream/65">{item.body}</p>
            </div>
          ))}
        </div>
      </article>

      <article className="panel p-6">
        <div className="mb-6">
          <p className="text-sm text-cream/60">Monthly snapshot</p>
          <h2 className="font-display text-2xl text-white">Income vs expenses</h2>
        </div>
        <div className="space-y-4">
          {monthlyComparison.map((month) => (
            <div key={month.label} className="panel-soft p-4">
              <div className="mb-3 flex items-center justify-between text-sm">
                <span className="font-semibold text-white">{month.label}</span>
                <span className="text-cream/55">
                  Net {(month.income - month.expenses).toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })}
                </span>
              </div>
              <div className="space-y-2">
                <div>
                  <div className="mb-1 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-cream/45">
                    <span>Income</span>
                    <span>{month.income.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })}</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/5">
                    <div className="h-2 rounded-full bg-mint" style={{ width: `${Math.min(100, (month.income / 5000) * 100)}%` }} />
                  </div>
                </div>
                <div>
                  <div className="mb-1 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-cream/45">
                    <span>Expenses</span>
                    <span>{month.expenses.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })}</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/5">
                    <div className="h-2 rounded-full bg-coral" style={{ width: `${Math.min(100, (month.expenses / 5000) * 100)}%` }} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </article>
    </section>
  )
}

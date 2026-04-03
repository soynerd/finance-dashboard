import { categoryOptions } from "../data/seed";
import { formatCurrency, formatDate } from "../utils/finance";

export function TransactionsSection({
  filters,
  onFilterChange,
  transactions,
  role,
  onEdit,
  onDelete,
  onExportCsv,
  onExportPdf,
}) {
  return (
    <section className="panel overflow-hidden p-6">
      <div className="mb-6 grid gap-4 border-b border-white/10 pb-6 xl:items-end">
        <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm text-cream/60">Transactions</p>
            <h2 className="font-display text-2xl text-white">
              Explore your ledger
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-cream/60">
              Search fast, narrow the view, and export exactly what is on screen
              without losing space to a long side column.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {role != "admin" ? (
              <span className="pill bg-white/5 text-cream/55">
                Read-only mode
              </span>
            ) : null}
            <div className="pill flex items-center gap-2 bg-white/5 rounded-2xl">
              <span className="text-sm uppercase tracking-[0.18em]  text-cream/55">
                Visible
              </span>
              <span className="font-display text-lg text-white">
                {" "}
                {transactions.length}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-start gap-3 xl:justify-end">
            <button
              className="action-button"
              type="button"
              onClick={onExportCsv}
              disabled={transactions.length === 0}
            >
              Export CSV
            </button>
            <button
              className="action-button"
              type="button"
              onClick={onExportPdf}
              disabled={transactions.length === 0}
            >
              Export PDF
            </button>
          </div>
        </div>
      </div>

      <div className="mb-6 grid gap-3 md:grid-cols-2 xl:grid-cols-[1.3fr_repeat(3,minmax(0,0.7fr))]">
        <label className="filter-block">
          <span className="filter-label">Search</span>
          <input
            className="field"
            placeholder="Search title or account"
            value={filters.search}
            onChange={(event) => onFilterChange("search", event.target.value)}
          />
        </label>
        <label className="filter-block">
          <span className="filter-label">Category</span>
          <select
            className="field"
            value={filters.category}
            onChange={(event) => onFilterChange("category", event.target.value)}
          >
            {categoryOptions.map((category) => (
              <option key={category} value={category} className="bg-ink-900">
                {category}
              </option>
            ))}
          </select>
        </label>
        <label className="filter-block">
          <span className="filter-label">Type</span>
          <select
            className="field"
            value={filters.type}
            onChange={(event) => onFilterChange("type", event.target.value)}
          >
            <option value="all" className="bg-ink-900">
              All types
            </option>
            <option value="income" className="bg-ink-900">
              Income
            </option>
            <option value="expense" className="bg-ink-900">
              Expense
            </option>
          </select>
        </label>
        <label className="filter-block">
          <span className="filter-label">Sort</span>
          <select
            className="field"
            value={filters.sortBy}
            onChange={(event) => onFilterChange("sortBy", event.target.value)}
          >
            <option value="date-desc" className="bg-ink-900">
              Newest first
            </option>
            <option value="date-asc" className="bg-ink-900">
              Oldest first
            </option>
            <option value="amount-desc" className="bg-ink-900">
              Largest amount
            </option>
            <option value="amount-asc" className="bg-ink-900">
              Smallest amount
            </option>
            <option value="title-asc" className="bg-ink-900">
              Alphabetical
            </option>
          </select>
        </label>
      </div>

      <article>
        <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm text-cream/60">Ledger</p>
            <h2 className="font-display text-2xl text-white">
              {transactions.length} transaction
              {transactions.length === 1 ? "" : "s"}
            </h2>
          </div>
        </div>

        {transactions.length > 0 ? (
          <div className="space-y-3">
            {transactions.map((item) => (
              <div
                key={item.id}
                className="panel-soft flex flex-col gap-4 p-4 md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="font-semibold text-white">{item.title}</p>
                    <span
                      className={`pill ${item.type === "income" ? "bg-mint/10 text-mint" : "bg-coral/10 text-coral"}`}
                    >
                      {item.type}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-cream/60">
                    {formatDate(item.date)} · {item.category} · {item.account}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <p
                    className={`font-display text-2xl font-bold ${item.type === "income" ? "text-mint" : "text-coral"}`}
                  >
                    {item.type === "income" ? "+" : "-"}
                    {formatCurrency(item.amount)}
                  </p>
                  {role === "admin" ? (
                    <div className="flex items-center gap-2">
                      <button
                        className="rounded-2xl border border-white/10 px-4 py-2 text-sm font-semibold text-cream/75 transition hover:bg-white/5"
                        type="button"
                        onClick={() => onEdit(item)}
                      >
                        Edit
                      </button>
                      <button
                        className="rounded-2xl border border-coral/30 bg-coral/10 px-4 py-2 text-sm font-semibold text-coral transition hover:bg-coral/20"
                        type="button"
                        onClick={() => onDelete(item)}
                      >
                        Delete
                      </button>
                    </div>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="panel-soft flex h-56 items-center justify-center p-6 text-center">
            <div>
              <p className="font-semibold text-white">
                No transactions match your filters.
              </p>
              <p className="mt-2 text-sm text-cream/60">
                Try a broader search, or switch to admin mode and add a new
                transaction.
              </p>
            </div>
          </div>
        )}
      </article>
    </section>
  );
}

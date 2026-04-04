import { useEffect, useState } from "react";
import { categoryOptions } from "../data/seed";

const blankForm = {
  title: "",
  date: "",
  amount: "",
  category: "Food",
  type: "expense",
  account: "",
};

export function TransactionForm({
  containerRef,
  role,
  isSyncing,
  editingTransaction,
  accountOptions,
  onAdd,
  onUpdate,
  onCancelEdit,
}) {
  const [form, setForm] = useState(blankForm);

  useEffect(() => {
    if (editingTransaction) {
      setForm({
        ...editingTransaction,
        amount: String(editingTransaction.amount),
      });
      return;
    }

    setForm(blankForm);
  }, [editingTransaction]);

  const isDisabled = role !== "admin" || isSyncing;

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isDisabled) return;

    const payload = {
      ...form,
      amount: Number(form.amount),
    };

    if (editingTransaction) {
      onUpdate(editingTransaction.id, payload);
    } else {
      onAdd(payload);
    }

    setForm(blankForm);
  };

  const setField = (key, value) =>
    setForm((current) => ({ ...current, [key]: value }));

  return (
    <article ref={containerRef} className="panel p-6">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-cream/60">Admin actions</p>
          <h2 className="font-display text-2xl text-white">
            {editingTransaction ? "Edit transaction" : "Add transaction"}
          </h2>
        </div>
        <span
          className={`pill ${isDisabled ? "bg-white/5 text-cream/50" : "bg-mint/10 text-mint"}`}
        >
          {role !== "admin"
            ? "Viewer locked"
            : isSyncing
              ? "Syncing..."
              : "Admin enabled"}
        </span>
      </div>

      <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
        <input
          className="field md:col-span-2"
          placeholder="Transaction Title"
          value={form.title}
          disabled={isDisabled}
          onChange={(event) => setField("title", event.target.value)}
          required
        />
        <input
          className="field uppercase"
          type="date"
          value={form.date}
          disabled={isDisabled}
          onChange={(event) => setField("date", event.target.value)}
          required
        />
        <input
          className="field"
          type="number"
          min="1"
          value={form.amount}
          disabled={isDisabled}
          onChange={(event) => setField("amount", event.target.value)}
          placeholder="Amount"
          required
        />
        <select
          className="field"
          value={form.category}
          disabled={isDisabled}
          onChange={(event) => setField("category", event.target.value)}
        >
          {categoryOptions
            .filter((item) => item !== "All categories")
            .map((category) => (
              <option key={category} value={category} className="bg-ink-900">
                {category}
              </option>
            ))}
        </select>
        <select
          className="field"
          value={form.type}
          disabled={isDisabled}
          onChange={(event) => setField("type", event.target.value)}
        >
          <option value="income" className="bg-ink-900">
            Income
          </option>
          <option value="expense" className="bg-ink-900">
            Expense
          </option>
        </select>
        <div className="md:col-span-2 space-y-3">
          <div>
            <input
              className="field"
              list="account-options"
              placeholder="Type or Choose an Account"
              value={form.account}
              disabled={isDisabled}
              onChange={(event) => setField("account", event.target.value)}
              required
            />
            <datalist id="account-options">
              {accountOptions.map((account) => (
                <option key={account} value={account} />
              ))}
            </datalist>
          </div>

          {accountOptions.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {accountOptions.map((account) => (
                <button
                  key={account}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-cream/65 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
                  type="button"
                  disabled={isDisabled}
                  onClick={() => setField("account", account)}
                >
                  {account}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="flex flex-wrap gap-3 md:col-span-2">
          <button
            className="rounded-2xl border bg-white px-5 py-3 text-sm font-semibold text-ink-950 transition hover:bg-cream disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-cream/40 "
            type="submit"
            disabled={isDisabled}
          >
            {isSyncing
              ? "Saving..."
              : editingTransaction
                ? "Save changes"
                : "Add transaction"}
          </button>
          {editingTransaction ? (
            <button
              className="rounded-2xl border border-white/10 px-5 py-3 text-sm font-semibold text-cream/75 transition hover:bg-white/5"
              type="button"
              onClick={() => {
                onCancelEdit();
                setForm(blankForm);
              }}
            >
              Cancel edit
            </button>
          ) : null}
        </div>
      </form>
    </article>
  );
}

import { roleOptions } from "../data/seed";

export function Header({
  role,
  onRoleChange,
  theme,
  onThemeToggle,
  apiMode,
  isSyncing,
}) {
  return (
    <header className="panel overflow-hidden p-6 lg:p-8">
      <div className="absolute inset-0 bg-mesh opacity-80" />
      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl space-y-4">
          <div className="flex flex-wrap gap-3">
            <span className="pill bg-sky/10 text-sky">
              Personal Finance Dashboard
            </span>
            <span className="pill bg-white/5 text-cream/60">
              {apiMode} {isSyncing ? "· Syncing" : "· Live"}
            </span>
          </div>
          <div className="space-y-3">
            <h1 className="font-display text-4xl font-bold tracking-tight text-white lg:text-5xl">
              Pulse Ledger keeps your money story readable.
            </h1>
            <p className="max-w-xl text-sm leading-6 text-cream/70 lg:text-base">
              Review your balance, scan spending behavior, and switch roles to
              preview how viewers and admins experience the same financial
              workspace.
            </p>
          </div>
        </div>

        <div className="grid gap-4 lg:min-w-[320px]">
          <div className="panel-soft relative z-10 py-2 px-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.22em] text-cream/45">
                  Appearance
                </label>
                {/* <p className="text-sm text-cream/60">Dark | Light</p> */}
              </div>
              <button
                className="theme-toggle"
                type="button"
                onClick={onThemeToggle}
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              >
                <span
                  className={`theme-toggle__thumb ${theme === "light" ? "translate-x-12" : "translate-x-0"}`}
                />
                {theme === "dark" ? (
                  <span className="theme-toggle__label text-2xl pr-0">☀️</span>
                ) : null}
                {theme === "light" ? (
                  <span className="theme-toggle__label text-2xl pr-10 rounded-full">
                    🌙
                  </span>
                ) : null}
              </button>
            </div>
          </div>

          <div className="panel-soft relative z-10 px-4 py-2">
            <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.22em] text-cream/45">
              Active role
            </label>
            <select
              className="field uppercase"
              value={role}
              onChange={(event) => onRoleChange(event.target.value)}
            >
              {roleOptions.map((option) => (
                <option key={option} value={option} className="bg-ink-900">
                  {option}
                </option>
              ))}
            </select>
            <p className="mt-3 text-sm text-cream/60">
              {role === "admin"
                ? "Admins can add and edit transactions."
                : "Viewers can explore data, but inputs stay locked."}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

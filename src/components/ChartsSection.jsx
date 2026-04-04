import { formatCurrency } from "../utils/finance";

const pieColors = [
  "#ff7a59",
  "#f1c75b",
  "#7ce3bf",
  "#7ac6ff",
  "#d6b4ff",
  "#9fd3c7",
];

function TrendChart({ data }) {
  if (data.length === 0) {
    return (
      <div className="panel-soft flex h-72 items-center justify-center p-6 text-center text-sm text-cream/60">
        No transactions yet. The balance line will appear once activity is
        added.
      </div>
    );
  }

  const width = 760;
  const height = 280;
  const padding = 24;
  const balances = data.map((item) => item.balance);
  const min = Math.min(...balances);
  const max = Math.max(...balances);
  const range = max - min || 1;

  const points = data.map((item, index) => {
    const x =
      padding + (index * (width - padding * 2)) / Math.max(1, data.length - 1);
    const y =
      height -
      padding -
      ((item.balance - min) / range) * (height - padding * 2);
    return { x, y, ...item };
  });

  const linePath = points
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`)
    .join(" ");
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${height - padding} L ${points[0].x} ${height - padding} Z`;

  return (
    <div className="space-y-4">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-72 w-full overflow-visible"
      >
        <defs>
          <linearGradient id="trendArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7ac6ff" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#7ac6ff" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <path d={areaPath} fill="url(#trendArea)" />
        <path
          d={linePath}
          fill="none"
          stroke="#7ac6ff"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {points.map((point) => (
          <g key={point.date}>
            <circle
              cx={point.x}
              cy={point.y}
              r="5"
              fill="#08111f"
              stroke="#7ac6ff"
              strokeWidth="3"
            />
            <title>{`${point.date}: ${formatCurrency(point.balance)}`}</title>
          </g>
        ))}
      </svg>
      <div className="grid gap-3 sm:grid-cols-3">
        {data.slice(-3).map((item) => (
          <div key={item.date} className="panel-soft p-3">
            <p className="text-xs uppercase tracking-[0.18em] text-cream/45">
              {item.date}
            </p>
            <p className="mt-2 text-lg font-semibold text-white">
              {formatCurrency(item.balance)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function DoughnutChart({ data }) {
  const total = data.reduce((sum, item) => sum + item.value, 0);

  if (total === 0) {
    return (
      <div className="panel-soft flex h-64 items-center justify-center p-6 text-center text-sm text-cream/60">
        No expense data yet. Add transactions to reveal the category mix.
      </div>
    );
  }

  const radius = 84;
  const strokeWidth = 34;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className="flex items-center justify-center">
      <svg viewBox="0 0 240 240" className="h-64 w-64">
        <circle
          cx="120"
          cy="120"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth={strokeWidth}
        />
        {data.map((item, index) => {
          const segment = (item.value / total) * circumference;
          const dashArray = `${segment} ${circumference - segment}`;
          const circle = (
            <circle
              key={item.name}
              cx="120"
              cy="120"
              r={radius}
              fill="none"
              stroke={pieColors[index % pieColors.length]}
              strokeWidth={strokeWidth}
              strokeDasharray={dashArray}
              strokeDashoffset={-offset}
              strokeLinecap="round"
              transform="rotate(-90 120 120)"
            >
              <title>{`${item.name}: ${formatCurrency(item.value)}`}</title>
            </circle>
          );
          offset += segment;
          return circle;
        })}
        <text
          x="120"
          y="108"
          textAnchor="middle"
          fill="#d3d8df"
          fontSize="12"
          letterSpacing="2"
        >
          TOTAL
        </text>
        <text
          x="120"
          y="132"
          textAnchor="middle"
          fill="#d3d3d3"
          fontSize="22"
          fontWeight="700"
        >
          {formatCurrency(total)}
        </text>
      </svg>
    </div>
  );
}

export function ChartsSection({ trendData, categoryData }) {
  return (
    <section className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
      <article className="panel p-6">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-cream/60">Balance trend</p>
            <h2 className="font-display text-2xl text-white">
              How cash moves over time
            </h2>
          </div>
          <span className="pill bg-sky/10 text-sky">Timeline</span>
        </div>
        <TrendChart data={trendData} />
      </article>

      <article className="panel p-6">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-cream/60">Spending breakdown</p>
            <h2 className="font-display text-2xl text-white">
              Where your money goes
            </h2>
          </div>
          <span className="pill bg-coral/10 text-coral">Categories</span>
        </div>

        {categoryData.length > 0 ? (
          <div className="grid gap-4 lg:grid-cols-[1fr_0.95fr] xl:grid-cols-1 2xl:grid-cols-[1fr_0.95fr]">
            <DoughnutChart data={categoryData} />
            <div className="space-y-3">
              {categoryData.map((item, index) => (
                <div
                  key={item.name}
                  className="panel-soft flex items-center justify-between p-3"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{
                        backgroundColor: pieColors[index % pieColors.length],
                      }}
                    />
                    <span className="text-sm text-cream/80">{item.name}</span>
                  </div>
                  <span className="text-sm font-semibold text-white">
                    {formatCurrency(item.value)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </article>
    </section>
  );
}

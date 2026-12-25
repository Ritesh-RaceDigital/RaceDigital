import type { Comparison, MonthlySeries } from "@/lib/case-studies-content";

/** Real HTML table (indexable, readable on mobile) for before/after comparisons. */
export function ComparisonTable({ data }: { data: Comparison }) {
  return (
    <figure className="min-w-0">
      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full text-left text-sm" style={{ minWidth: `${Math.max(32, data.head.length * 8)}rem` }}>
          <caption className="border-b border-border px-5 py-4 text-left font-display text-lg font-extrabold tracking-tight">
            {data.caption}
          </caption>
          <thead>
            <tr className="text-xs uppercase tracking-[0.12em] text-muted-foreground">
              {data.head.map((h) => (
                <th key={h || "metric"} scope="col" className="px-5 py-3 font-semibold">
                  {h || <span className="sr-only">Metric</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.rows.map((row) => (
              <tr key={row[0]} className="border-t border-border">
                {row.map((cell, i) =>
                  i === 0 ? (
                    <th key={cell} scope="row" className="px-5 py-3 font-semibold">
                      {cell}
                    </th>
                  ) : (
                    <td key={`${row[0]}-${i}`} className="px-5 py-3 tabular-nums">
                      {cell}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {data.note && <figcaption className="mt-3 text-sm text-muted-foreground">{data.note}</figcaption>}
    </figure>
  );
}

const toneClass = {
  muted: "fill-stone-400",
  brand: "fill-g-blue-ink",
  flag: "fill-red-700",
} as const;
const swatchClass = { muted: "bg-stone-400", brand: "bg-g-blue-ink", flag: "bg-red-700" } as const;

/** Monthly bar chart drawn as inline SVG, with an accessible data summary. */
export function MonthlyChart({ data }: { data: MonthlySeries }) {
  const n = data.points.length;
  const slot = n > 8 ? 46 : 110;
  const W = Math.max(n * slot + 24, 360);
  const H = 280;
  const pad = { t: 30, b: 50 };
  const max = Math.max(...data.points.map((p) => p.value), 1);
  const bar = Math.min(56, slot * 0.62);
  const fmt = (v: number) => `${data.prefix ?? ""}${v.toLocaleString("en-US")}${data.suffix ?? ""}`;
  const summary = data.points.map((p) => `${p.label}: ${fmt(p.value)}`).join(", ");

  return (
    <figure className="min-w-0">
      <h3 className="font-display text-lg font-extrabold tracking-tight">{data.title}</h3>
      {data.legend && (
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted-foreground">
          {data.legend.map((l) => (
            <li key={l.label} className="flex items-center gap-2">
              <span className={`inline-block size-3 rounded-sm ${swatchClass[l.tone]}`} aria-hidden />
              {l.label}
            </li>
          ))}
        </ul>
      )}
      <div className="mt-4 overflow-x-auto">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width={W}
          height={H}
          role="img"
          aria-label={`${data.title}. ${summary}`}
          className="h-auto w-full"
          style={{ minWidth: Math.min(W, 560) }}
        >
          <line x1={0} x2={W} y1={H - pad.b} y2={H - pad.b} className="stroke-border" />
          {data.points.map((p, i) => {
            const h = ((H - pad.t - pad.b) * p.value) / max;
            const cx = 12 + slot * i + slot / 2;
            const y = H - pad.b - h;
            const tone = p.tone ?? "brand";
            return (
              <g key={p.label}>
                {p.value === 0 ? (
                  <circle cx={cx} cy={H - pad.b - 5} r={5} className="fill-red-700" />
                ) : (
                  <rect x={cx - bar / 2} y={y} width={bar} height={h} rx={4} className={toneClass[tone]} />
                )}
                <text
                  x={cx}
                  y={(p.value === 0 ? H - pad.b - 5 : y) - 10}
                  textAnchor="middle"
                  className="fill-foreground text-[12px] font-semibold"
                >
                  {fmt(p.value)}
                </text>
                <text x={cx} y={H - 24} textAnchor="middle" className="fill-muted-foreground text-[12px]">
                  {p.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      {data.note && <figcaption className="mt-2 text-sm text-muted-foreground">{data.note}</figcaption>}
    </figure>
  );
}

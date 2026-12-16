import type { CaseStudy } from "@/lib/case-studies-content";

/** Real HTML table (indexable, readable on mobile) for before/after comparisons. */
export function ComparisonTable({ data }: { data: NonNullable<CaseStudy["comparison"]> }) {
  return (
    <figure>
      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full min-w-[32rem] text-left text-sm">
          <caption className="border-b border-border px-5 py-4 text-left font-display text-lg font-extrabold tracking-tight">
            {data.caption}
          </caption>
          <thead>
            <tr className="text-xs uppercase tracking-[0.12em] text-muted-foreground">
              {data.head.map((h) => (
                <th key={h} scope="col" className="px-5 py-3 font-semibold">
                  {h}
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

/** Monthly bar chart drawn as inline SVG, with an accessible data summary. */
export function MonthlyChart({ data }: { data: NonNullable<CaseStudy["monthly"]> }) {
  const W = 640;
  const H = 260;
  const pad = { t: 24, r: 12, b: 44, l: 12 };
  const max = Math.max(...data.points.map((p) => p.value), 1);
  const slot = (W - pad.l - pad.r) / data.points.length;
  const bar = Math.min(56, slot * 0.6);
  const unit = data.unit ?? "";
  const summary = data.points.map((p) => `${p.label}: ${p.value}${unit}`).join(", ");

  return (
    <figure>
      <h3 className="font-display text-lg font-extrabold tracking-tight">{data.title}</h3>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`${data.title}. ${summary}`}
        className="mt-4 h-auto w-full"
      >
        {data.points.map((p, i) => {
          const h = ((H - pad.t - pad.b) * p.value) / max;
          const x = pad.l + slot * i + (slot - bar) / 2;
          const y = H - pad.b - h;
          return (
            <g key={p.label}>
              <rect
                x={x}
                y={y}
                width={bar}
                height={Math.max(h, 2)}
                rx={4}
                className={p.flag ? "fill-red-700" : "fill-g-blue-ink"}
              />
              <text x={x + bar / 2} y={y - 6} textAnchor="middle" className="fill-foreground text-[13px] font-semibold">
                {p.value}
                {unit}
              </text>
              <text x={x + bar / 2} y={H - 18} textAnchor="middle" className="fill-muted-foreground text-[13px]">
                {p.label}
              </text>
            </g>
          );
        })}
      </svg>
      {data.note && <figcaption className="mt-2 text-sm text-muted-foreground">{data.note}</figcaption>}
    </figure>
  );
}

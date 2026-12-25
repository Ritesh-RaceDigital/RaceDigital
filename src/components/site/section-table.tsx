/** Bordered data table used in blog posts and service pages. Scrolls sideways on phones. */
export function SectionTable({ table, label }: { table: { head: string[]; rows: string[][] }; label: string }) {
  return (
    <div className="mt-6 overflow-x-auto rounded-2xl border border-border" tabIndex={0} role="region" aria-label={label}>
      {table.head.length > 2 && (
        <p className="px-4 pt-3 text-xs text-muted-foreground sm:hidden">Swipe to see the full table →</p>
      )}
      <table className={`w-full text-left text-[0.82rem] sm:text-sm ${table.head.length > 2 ? "min-w-[26rem] sm:min-w-0" : ""}`}>
        <thead className="bg-paper-deep">
          <tr>
            {table.head.map((h) => (
              <th key={h} scope="col" className="px-4 py-3 font-semibold text-foreground">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row[0]} className="border-t border-border align-top">
              {row.map((cell, i) => (
                <td
                  key={`${i}-${cell}`}
                  className={`px-4 py-3 leading-relaxed ${i === 0 ? "font-medium text-foreground" : "text-muted-foreground"}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

import { Link } from "@tanstack/react-router";

import { Reveal } from "./reveal";
import { SectionTable } from "./section-table";
import type { ServiceContent } from "@/lib/services-content";

type Findings = NonNullable<ServiceContent["auditFindings"]>;

/** What one real audit found: client vs market leader, then an extract from the report. */
export function AuditFindings({ findings }: { findings: Findings }) {
  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-8 md:py-28">
        <Reveal>
          <h2 className="max-w-2xl text-[2.1rem] leading-[1.05] sm:text-[2.6rem]">
            {findings.heading}
          </h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">{findings.intro}</p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-12 md:mt-14 lg:grid-cols-2 lg:gap-16">
          <Reveal className="min-w-0 space-y-10">
            {findings.comparisons.map((c) => (
              <div key={c.title}>
                <h3 className="text-lg tracking-tight">{c.title}</h3>
                <dl className="mt-4 space-y-3">
                  {c.rows.map((r) => (
                    <div
                      key={r.label}
                      className="grid grid-cols-[6.5rem_minmax(0,1fr)_3.5rem] items-center gap-3 text-sm"
                    >
                      <dt className="text-muted-foreground">{r.label}</dt>
                      <dd aria-hidden className="h-6 bg-paper-deep">
                        <span
                          className={`block h-full ${r.client ? "bg-g-blue" : "bg-foreground/35"}`}
                          style={{ width: `${(r.value / c.total) * 100}%` }}
                        />
                      </dd>
                      <dd className="text-right font-medium tabular-nums">
                        {r.value}
                        <span className="sr-only"> of {c.total}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
            <p className="text-sm leading-relaxed text-muted-foreground">{findings.source}</p>
          </Reveal>

          <Reveal delay={60} className="min-w-0">
            <h3 className="text-lg tracking-tight">{findings.tableTitle}</h3>
            <SectionTable table={findings.table} label={findings.tableTitle} />
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{findings.note}</p>
            <Link
              to="/case-studies/$slug"
              params={{ slug: findings.caseStudySlug }}
              className="tap link-draw mt-5 inline-block text-sm font-medium"
            >
              Read the full case study
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

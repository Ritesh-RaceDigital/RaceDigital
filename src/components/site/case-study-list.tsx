import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

import { Reveal } from "@/components/site/reveal";
import { caseStudies, type CaseStudy } from "@/lib/case-studies-content";
import { caseStudyCategories, caseStudiesInCategory } from "@/lib/case-study-categories";

/** Category filter: "All work" plus one link per category, with case counts. */
export function CaseStudyCategoryNav({ active }: { active?: string }) {
  const base =
    "inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-300";
  const on = "border-foreground bg-foreground text-background";
  const off = "border-border bg-background hover:border-foreground";
  const count = "text-xs opacity-60";

  return (
    <nav aria-label="Case study categories">
      <ul className="flex flex-wrap gap-2">
        <li>
          <Link to="/case-studies" className={`${base} ${active ? off : on}`}>
            All work <span className={count}>{caseStudies.length}</span>
          </Link>
        </li>
        {caseStudyCategories.map((cat) => (
          <li key={cat.slug}>
            <Link
              to="/case-studies/category/$category"
              params={{ category: cat.slug }}
              className={`${base} ${active === cat.slug ? on : off}`}
            >
              {cat.label} <span className={count}>{caseStudiesInCategory(cat).length}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function CaseStudyList({ studies }: { studies: CaseStudy[] }) {
  return (
    <div>
      {studies.map((c, i) => (
        <Reveal key={c.slug} delay={(i % 3) * 60}>
          <Link
            to="/case-studies/$slug"
            params={{ slug: c.slug }}
            className="group grid gap-5 border-t border-border py-10 last:border-b md:grid-cols-[16rem_minmax(0,1fr)_minmax(0,1.15fr)_auto] md:items-start md:gap-10"
          >
            <img
              src={c.image}
              alt={`${c.client} — ${c.industry}`}
              loading={i < 2 ? "eager" : "lazy"}
              width={800}
              height={600}
              style={c.imageFocus ? { objectPosition: c.imageFocus } : undefined}
              className={`aspect-[4/3] w-full rounded-2xl ${c.imageContain ? "bg-black object-contain" : "object-cover"}`}
            />
            <div>
              <span className="font-display text-sm font-bold tracking-widest text-muted-foreground">
                {String(i + 1).padStart(2, "0")} / {c.industry}
              </span>
              <h2 className="mt-3 font-display text-[1.7rem] font-extrabold leading-[1.05] tracking-tight transition-colors duration-300 group-hover:text-g-blue sm:text-[2.1rem]">
                {c.client}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                {c.location}{c.duration ? ` · ${c.duration}` : ""}
                {c.anonymized && " · Client name withheld under NDA"}
              </p>
            </div>

            <div>
              <p className="text-[1.05rem] leading-relaxed">
                {c.headline} <span className="text-g-blue-ink">{c.accent}</span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.summary}</p>
              <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
                {c.results.map((r) => (
                  <span key={r.label} className="block">
                    <span className="font-display text-xl font-extrabold tracking-tight">
                      {r.value}
                    </span>
                    <span className="ml-2 text-xs text-muted-foreground">
                      {r.was ? `${r.label} (was ${r.was})` : r.label}
                    </span>
                  </span>
                ))}
              </div>
            </div>

            <span className="pill-chip mt-1 shrink-0 transition-transform duration-300 group-hover:translate-x-1">
              <ChevronRight className="size-4" strokeWidth={2.4} />
            </span>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

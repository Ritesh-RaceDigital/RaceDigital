import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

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

/** The result to show beside the headline: the first one the headline does not already state. */
function supportingResult(c: CaseStudy) {
  const headline = `${c.headline} ${c.accent}`;
  const mainFigure = c.accent.match(/\d[\d,.]*[%x]?/)?.[0];
  const isRepeat = (value: string) =>
    headline.includes(value.replace(/^[+−-]/, "")) || (!!mainFigure && value.includes(mainFigure));
  return c.results.find((r) => !isRepeat(r.value)) ?? c.results[0];
}

export function CaseStudyList({ studies }: { studies: CaseStudy[] }) {
  return (
    <div className="border-b border-border">
      {studies.map((c, i) => {
        const result = supportingResult(c);
        return (
          <Link
            key={c.slug}
            to="/case-studies/$slug"
            params={{ slug: c.slug }}
            className="group grid grid-cols-[5.5rem_minmax(0,1fr)] items-start gap-x-4 border-t border-border py-5 md:grid-cols-[10rem_minmax(0,1.6fr)_minmax(0,1fr)_auto] md:items-center md:gap-x-10 md:py-6"
          >
            <img
              src={c.image}
              alt=""
              loading={i < 4 ? "eager" : "lazy"}
              width={800}
              height={600}
              style={c.imageFocus ? { objectPosition: c.imageFocus } : undefined}
              className={`aspect-square w-full rounded-xl md:aspect-[4/3] ${c.imageContain ? "bg-black object-contain" : "object-cover"}`}
            />
            <div className="min-w-0">
              <h2 className="text-lg leading-snug tracking-tight transition-colors duration-200 group-hover:text-g-blue-ink md:text-2xl">
                {c.client}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {c.industry}, {c.location}
                {c.anonymized && ". Client name withheld"}
              </p>
              <p className="mt-2 text-[0.95rem] leading-snug md:text-base md:leading-relaxed">
                {c.headline} <span className="text-g-blue-ink">{c.accent}</span>
              </p>
              <p className="mt-2 text-sm text-muted-foreground md:hidden">
                <span className="font-medium text-foreground">{result.value}</span> {result.label}
              </p>
            </div>
            <div className="hidden md:block">
              <p className="font-display text-2xl tracking-tight">{result.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{result.label}</p>
            </div>
            <span className="pill-chip hidden shrink-0 md:grid">
              <ChevronRight className="size-4" strokeWidth={2.4} />
            </span>
          </Link>
        );
      })}
    </div>
  );
}

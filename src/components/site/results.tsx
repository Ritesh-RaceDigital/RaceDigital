import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

import { Reveal } from "./reveal";
import { getCaseStudy, type CaseStudy } from "@/lib/case-studies-content";

const featured = [
  "google-ads-albionshire",
  "google-ad-grants-american-go-foundation",
  "naan-kabob",
  "warranty67",
]
  .map((slug) => getCaseStudy(slug))
  .filter((c): c is CaseStudy => Boolean(c));

export function Results() {
  return (
    <section id="results" className="border-y border-border bg-paper-deep">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-8 md:py-32">
        <Reveal className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="tag">case studies</p>
            <h2 className="display-lg mt-7 max-w-[20ch]">
              Problem, strategy, number.{" "}
              <span className="text-muted-foreground">In that order.</span>
            </h2>
          </div>
          <p className="hand max-w-[230px] text-base lg:pb-2">
            Experience the tangible results of our digital marketing efforts.
          </p>
        </Reveal>

        <div className="mt-16 md:mt-20">
          {/* column headers — desktop only */}
          <div className="hidden grid-cols-12 gap-10 pb-4 lg:grid">
            <p className="tag col-span-3">client</p>
            <p className="tag col-span-3">the story</p>
            <p className="tag col-span-3">what we did</p>
            <p className="tag col-span-3 text-right">the number</p>
          </div>

          {featured.map((c) => (
            <Reveal
              key={c.slug}
              as="article"
              delay={40}
              className="hairline grid gap-6 py-10 lg:grid-cols-12 lg:gap-10 lg:py-12"
            >
              <div className="lg:col-span-3">
                <h3 className="font-display text-[1.45rem] leading-tight tracking-tight">
                  <Link
                    to="/case-studies/$slug"
                    params={{ slug: c.slug }}
                    className="transition-colors hover:text-g-blue"
                  >
                    {c.client}
                  </Link>
                </h3>
                <p className="mt-2 text-xs uppercase tracking-[0.14em] text-muted-foreground">
                  {c.industry} · {c.location}
                </p>
              </div>

              <p className="text-[0.95rem] leading-relaxed text-muted-foreground lg:col-span-3">
                <span className="tag mb-2 block lg:hidden">the story</span>
                {c.summary}
              </p>

              <p className="text-[0.95rem] leading-relaxed text-muted-foreground lg:col-span-3">
                <span className="tag mb-2 block lg:hidden">what we did</span>
                {c.approach.length > 0 ? c.approach.map((a) => a.title).join(" · ") : c.challenge[0] ?? ""}
              </p>

              <div className="lg:col-span-3 lg:text-right">
                <p className="font-display text-[2.6rem] leading-none tracking-tight text-g-blue-ink">
                  {c.results[0].value}
                </p>
                <p className="mt-2 text-[0.95rem]">{c.results[0].label}</p>
                {c.results[0].was && (
                  <p className="mt-1.5 text-xs text-muted-foreground">was {c.results[0].was}</p>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={80} className="mt-12">
          <Link to="/case-studies" className="pill group">
            Read the full case studies
            <span className="pill-chip group-hover:translate-x-0.5">
              <ChevronRight className="size-4" strokeWidth={2.4} />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

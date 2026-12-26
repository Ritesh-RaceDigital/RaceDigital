import { ChevronRight } from "lucide-react";

import { AuditLink, CHIP_PRIMARY, PILL_PRIMARY } from "./audit-link";
import { Reveal } from "./reveal";

export function PageHero({
  eyebrow,
  title,
  accent,
  intro,
  bullets,
  aside,
  image,
  imageAlt,
  crumbs,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  intro: string;
  bullets?: string[];
  aside?: string;
  image?: string;
  imageAlt?: string;
  /** Breadcrumb trail. The last item is the current page. */
  crumbs?: { name: string; path: string }[];
}) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-background">
      <span className="pointer-events-none absolute -right-40 -top-32 size-[440px] rounded-full bg-g-yellow-soft blur-3xl" />
      <span className="pointer-events-none absolute -left-44 top-56 size-[360px] rounded-full bg-g-blue-soft blur-3xl" />

      <div className="relative mx-auto max-w-[1440px] px-5 pb-20 pt-14 md:px-8 md:pb-28 md:pt-20">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap gap-x-2 gap-y-1 text-sm text-muted-foreground">
              {crumbs.map((c, i) => (
                <li key={c.path} className="flex gap-2">
                  {i < crumbs.length - 1 ? (
                    <>
                      <a href={c.path} className="link-draw">
                        {c.name}
                      </a>
                      <span aria-hidden="true">/</span>
                    </>
                  ) : (
                    <span aria-current="page" className="text-foreground">
                      {c.name}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <p className="letter-in tag" style={{ animationDelay: "40ms" }}>
          {eyebrow}
        </p>

        <div className="mt-8 grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:items-end">
          <div>
            <h1 className="display-lg max-w-[17ch]">
              {title} {accent && <span className="text-muted-foreground">{accent}</span>}
            </h1>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <AuditLink className={`pill group ${PILL_PRIMARY}`}>
                Get your free audit
                <span className={`pill-chip ${CHIP_PRIMARY} group-hover:translate-x-0.5`}>
                  <ChevronRight className="size-4" strokeWidth={2.4} />
                </span>
              </AuditLink>
              <a href="tel:+916353663006" className="pill group border-transparent bg-secondary">
                Call +91 63536 63006
                <span className="pill-chip bg-foreground text-background group-hover:translate-x-0.5">
                  <ChevronRight className="size-4" strokeWidth={2.4} />
                </span>
              </a>
            </div>
          </div>

          <Reveal delay={80}>
            <p className="max-w-md text-[1.05rem] leading-relaxed text-muted-foreground">{intro}</p>
            {bullets && (
              <ul className="mt-7 space-y-3">
                {bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-g-blue" />
                    <span className="text-foreground">{b}</span>
                  </li>
                ))}
              </ul>
            )}
            {aside && <p className="hand mt-7 max-w-[260px] text-base">{aside}</p>}
          </Reveal>
        </div>

        {image && (
          <Reveal delay={120} className="mt-16">
            <img
              src={image}
              alt={imageAlt ?? ""}
              aria-hidden={!imageAlt}
              width={1200}
              height={528}
              className="h-[16rem] w-full rounded-[2rem] object-cover md:h-[22rem]"
            />
          </Reveal>
        )}
      </div>
    </section>
  );
}

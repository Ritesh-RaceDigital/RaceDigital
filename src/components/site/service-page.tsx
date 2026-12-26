import { ChevronRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { CHIP_PRIMARY, PILL_PRIMARY } from "./audit-link";
import { AuditFindings } from "./audit-findings";
import { PageShell } from "./page-shell";
import { PageHero } from "./page-hero";
import { FaqList } from "./faq-list";
import { Reveal } from "./reveal";
import { ServiceQuotes } from "./service-quotes";
import { Ticker } from "./ticker";
import type { ServiceContent } from "@/lib/services-content";
import { getRelatedServices, serviceNotes, serviceTrail } from "@/lib/services-content";
import { approvedPortfolio } from "@/lib/portfolio";
import { SectionTable } from "@/components/site/section-table";
import { caseStudies, getCaseStudy, type CaseStudy } from "@/lib/case-studies-content";

export function ServicePage({ service }: { service: ServiceContent }) {
  const relatedServices = getRelatedServices(service.slug);
  const shown = new Set(relatedServices.map((s) => `/services/${s.slug}`));
  const usefulNext = service.related?.filter((l) => !shown.has(l.href)) ?? [];
  const proofs: CaseStudy[] = service.proofSlugs
    ? service.proofSlugs.map((slug) => getCaseStudy(slug)).filter((c): c is CaseStudy => Boolean(c))
    : caseStudies.filter((c) => c.serviceSlugs.includes(service.slug)).slice(0, 1);

  return (
    <PageShell>
      <PageHero
        eyebrow={service.eyebrow}
        title={service.title}
        accent={service.accent}
        intro={service.intro}
        bullets={service.bullets}
        aside={service.aside}
        crumbs={serviceTrail(service)}
      />

      <Ticker />

      {/* Lead narrative */}
      <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <p className="tag">The approach</p>
            <h2 className="mt-4 max-w-[14ch] text-[2.2rem] leading-[1.04] sm:text-[2.8rem]">
              {service.lead.heading}
            </h2>
          </Reveal>
          <Reveal delay={80} className="space-y-6 lg:pt-14">
            {service.lead.body.map((p) => (
              <p
                key={p.slice(0, 24)}
                className="max-w-2xl text-[1.05rem] leading-relaxed text-muted-foreground"
              >
                {p}
              </p>
            ))}
            <Link to="/contact" className={`pill group mt-2 inline-flex ${PILL_PRIMARY}`}>
              Get your free audit
              <span className={`pill-chip ${CHIP_PRIMARY} group-hover:translate-x-0.5`}>
                <ChevronRight className="size-4" strokeWidth={2.4} />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      {service.auditFindings && <AuditFindings findings={service.auditFindings} />}

      {/* Offerings — editorial numbered ledger */}
      <section className="border-y border-border bg-paper-deep">
        <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-8 md:py-28">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <Reveal>
              <p className="tag">Scope of work</p>
              <h2 className="mt-4 max-w-xl text-[2.2rem] leading-[1.04] sm:text-5xl">
                {service.offeringsHeading}
              </h2>
            </Reveal>
            <Reveal delay={60}>
              <p className="hand max-w-[240px] text-base">{service.offeringsAside}</p>
            </Reveal>
          </div>

          <div className="mt-14">
            {service.offerings.map((o, i) => (
              <Reveal key={o.title} delay={(i % 4) * 60}>
                <div className="group grid gap-2 border-t border-border py-5 md:py-7 last:border-b md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:items-baseline md:gap-8">
                  <h3 className="text-xl font-medium tracking-tight transition-colors duration-300 group-hover:text-g-blue sm:text-2xl">
                    {o.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{o.note}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Reasons */}
      <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <p className="tag">Why us</p>
            <h2 className="mt-4 max-w-[13ch] text-[2.1rem] leading-[1.04] sm:text-[2.6rem]">
              {service.reasonsHeading}
            </h2>
          </Reveal>
          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {service.reasons.map((r, i) => (
              <Reveal key={r.title} delay={i * 70}>
                <span className="block h-px w-10 bg-g-blue" />
                <h3 className="mt-5 text-lg font-medium tracking-tight">{r.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{r.note}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Proof: case studies for this service */}
      {proofs.length > 0 && (
        <section className="border-y border-border bg-paper-deep">
          <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-8 md:py-28">
            <Reveal>
              <p className="tag">Proof it works</p>
              <h2 className="mt-4 max-w-xl text-[2.1rem] leading-[1.05] sm:text-[2.6rem]">
                {service.proofHeading ?? "Results from real accounts."}
              </h2>
              <a
                href="https://clutch.co/profile/race-digital"
                target="_blank"
                rel="noreferrer"
                className="tap link-draw mt-5 inline-block text-sm font-medium"
              >
                Independent reviews: 5.0 on Clutch (2 reviews) →
              </a>
            </Reveal>
            <ServiceQuotes slug={service.slug} />
            <div
              className={`mt-12 grid gap-6 ${
                proofs.length === 3
                  ? "lg:grid-cols-3"
                  : proofs.length === 2
                    ? "md:grid-cols-2"
                    : ""
              }`}
            >
              {proofs.map((proof, i) => {
                const wide = proofs.length === 1;
                return (
                  <Reveal
                    key={proof.slug}
                    delay={i * 70}
                    className={`rounded-2xl border border-border bg-background p-7 md:p-9 ${
                      wide ? "grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-14" : ""
                    }`}
                  >
                    <div>
                      <p className="tag">{proof.client}</p>
                      <p
                        className={`mt-3 font-medium leading-snug tracking-tight ${
                          wide ? "text-2xl md:text-[1.7rem]" : "text-lg"
                        }`}
                      >
                        {proof.headline} <span className="text-g-blue-ink">{proof.accent}</span>
                      </p>
                      <Link
                        to="/case-studies/$slug"
                        params={{ slug: proof.slug }}
                        className="tap link-draw mt-6 inline-block text-sm font-medium"
                      >
                        Read the full case study →
                      </Link>
                    </div>
                    <dl
                      className={`${wide ? "" : "mt-6 border-t border-border pt-6"} grid gap-4 ${
                        wide ? (proof.results.length >= 3 ? "sm:grid-cols-3" : proof.results.length === 2 ? "sm:grid-cols-2" : "") : ""
                      }`}
                    >
                      {proof.results.slice(0, 3).map((r) => (
                        <div
                          key={r.label}
                          className={
                            wide
                              ? "rounded-xl bg-paper-deep p-5"
                              : "flex items-baseline gap-3"
                          }
                        >
                          <dt className="sr-only">{r.label}</dt>
                          <dd>
                            <span className="font-display text-3xl font-medium tracking-tight text-g-blue-ink">
                              {r.value}
                            </span>
                            <span className={`text-xs text-muted-foreground ${wide ? "mt-1 block" : "ml-2"}`}>
                              {r.label}
                            </span>
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Portfolio: hidden until a site is approved in src/lib/portfolio.ts */}
      {service.showPortfolio && approvedPortfolio.length > 0 && (
        <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-8 md:py-28">
          <Reveal>
            <p className="tag">Recent work</p>
            <h2 className="mt-4 max-w-xl text-[2.1rem] leading-[1.05] sm:text-[2.6rem]">
              Websites we&apos;ve built.
            </h2>
          </Reveal>
          <ul className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {approvedPortfolio.map((site) => (
              <li key={site.url} className="border-t border-border py-6">
                <a
                  href={site.url}
                  target="_blank"
                  rel="noreferrer"
                  className="link-draw text-lg font-medium tracking-tight"
                >
                  {site.name}
                </a>
                {site.note && <p className="mt-2 text-sm text-muted-foreground">{site.note}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Pricing, process and other detail sections */}
      {service.details?.map((d) => (
        <section key={d.heading} className="mx-auto max-w-[1440px] px-5 py-20 md:px-8 md:py-24">
          <Reveal>
            <p className="tag">{d.eyebrow}</p>
            <h2 className="mt-4 max-w-2xl text-[2.1rem] leading-[1.05] sm:text-[2.6rem]">
              {d.heading}
            </h2>
            {d.intro && (
              <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">{d.intro}</p>
            )}
          </Reveal>
          {d.table && (
            <div className="mt-8 max-w-5xl">
              <SectionTable table={d.table} label={d.heading} />
            </div>
          )}
          <div
            className={`${d.items.length ? "mt-12" : ""} grid gap-x-10 gap-y-10 sm:grid-cols-2 ${
              d.items.length === 3 ? "lg:grid-cols-3" : d.items.length > 3 ? "lg:grid-cols-4" : ""
            }`}
          >
            {d.items.map((item, i) => (
              <Reveal key={item.title} delay={i * 70} className="border-t border-border pt-6">
                <h3 className="text-lg font-medium tracking-tight">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.note}</p>
              </Reveal>
            ))}
          </div>
        </section>
      ))}

      <FaqList items={service.faqs} heading="Questions, answered plainly." note={service.faqNote} />

      {usefulNext.length > 0 && (
        <section className="mx-auto max-w-[1440px] px-5 pt-20 md:px-8 md:pt-24">
          <p className="tag">Useful next</p>
          <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
            {usefulNext.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="tap link-draw text-[1.05rem] font-medium">
                  {l.label} →
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Related services, each with the reason to pick it over this page */}
      <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-8 md:py-24">
        <h2 className="text-[2.1rem] leading-[1.05] sm:text-[2.6rem]">Related services</h2>
        <ul className="mt-10 border-b border-border">
          {relatedServices.map((s) => (
            <li key={s.slug} className="border-t border-border">
              <Link
                to="/services/$slug"
                params={{ slug: s.slug }}
                className="group grid gap-2 py-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:items-baseline md:gap-8"
              >
                <span className="font-display text-[1.4rem] font-medium tracking-tight transition-colors duration-300 group-hover:text-g-blue-ink sm:text-[1.7rem]">
                  {s.nav}
                </span>
                <span className="leading-relaxed text-muted-foreground">{serviceNotes[s.slug]}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link to="/services" className="tap link-draw mt-8 inline-block text-sm font-medium">
          See all services
        </Link>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-paper-deep">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 py-16 md:flex-row md:items-center md:justify-between md:px-8 md:py-20">
          <Reveal>
            <h2 className="max-w-[16ch] text-[2rem] leading-[1.05] sm:text-[2.6rem]">
              Tell us what growth should look like this year.
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <Link to="/contact" className={`pill group ${PILL_PRIMARY}`}>
              Get your free audit
              <span className={`pill-chip ${CHIP_PRIMARY} group-hover:translate-x-0.5`}>
                <ChevronRight className="size-4" strokeWidth={2.4} />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}

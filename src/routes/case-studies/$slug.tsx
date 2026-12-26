import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

import { PageShell } from "@/components/site/page-shell";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { FinalCta } from "@/components/site/final-cta";
import { caseStudies, getCaseStudy } from "@/lib/case-studies-content";
import { iceBeanieAudit } from "@/lib/icebeanie-audit";
import { services } from "@/lib/services-content";
import { ComparisonTable, MonthlyChart } from "@/components/site/case-study-blocks";
import { isoDate, pageHead, breadcrumbLd, SITE_URL } from "@/lib/seo";

const CALENDLY = "https://calendly.com/ritesh-p-racedigital/30min";

export const Route = createFileRoute("/case-studies/$slug")({
  loader: ({ params }) => {
    const study = getCaseStudy(params.slug);
    if (!study) throw notFound();
    return { study };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Case study unavailable — Race Digital" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { metaTitle, metaDescription, client, published, modified, image } = loaderData.study;
    const url = `${SITE_URL}/case-studies/${params.slug}`;
    const absImage = image.startsWith("/") ? `${SITE_URL}${image}` : undefined;
    return {
      ...pageHead({
        title: metaTitle,
        description: metaDescription,
        path: `/case-studies/${params.slug}`,
        type: "article",
        image: absImage,
      }),
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: metaTitle,
            description: metaDescription,
            // TODO(owner): older case studies have no confirmed publish date. Add `published`/`modified`
            // in case-studies-content.ts when known; dates are omitted rather than invented.
            ...(published ? { datePublished: isoDate(published), dateModified: isoDate(modified ?? published) } : {}),
            mainEntityOfPage: url,
            ...(absImage ? { image: absImage } : {}),
            author: { "@id": `${SITE_URL}/#organization` },
            publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "Race Digital", url: SITE_URL },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify(
            breadcrumbLd([
              { name: "Home", path: "/" },
              { name: "Case studies", path: "/case-studies" },
              { name: client, path: `/case-studies/${params.slug}` },
            ]),
          ),
        },
      ],
    };
  },
  component: CaseStudyRoute,
});

function CaseStudyRoute() {
  const { study } = Route.useLoaderData();
  const related = services.filter((s) => study.serviceSlugs.includes(s.slug));
  // Related: same service first, then fill with anything else.
  const pool = caseStudies.filter((c) => c.slug !== study.slug);
  const sameService = pool.filter((c) => c.serviceSlugs.some((s) => study.serviceSlugs.includes(s)));
  const others = [...sameService, ...pool.filter((c) => !sameService.includes(c))].slice(0, 3);
  const tables = study.comparison ? [study.comparison].flat() : [];
  const charts = study.monthly ? [study.monthly].flat() : [];
  const snap = study.snapshot;
  const snapRows = snap
    ? ([
        ["Started", snap.start],
        ["Duration", snap.duration],
        ["Channels", snap.channels],
        ["Data source", snap.source],
        ["Team", snap.team],
      ] as const).filter(([, v]) => Boolean(v))
    : [];

  return (
    <PageShell>
      <PageHero
        eyebrow={`${study.industry}, ${study.location}`}
        title={study.headline}
        accent={study.accent}
        intro={study.summary}
        bullets={[
          `Client: ${study.client}`,
          ...(study.duration ? [`Engagement: ${study.duration}`] : []),
          `Channels: ${related.map((r) => r.nav).join(", ")}`,
          ...(study.anonymized ? ["Client name withheld"] : []),
        ]}
        aside="Numbers pulled from the client's own analytics, not ours."
      />

      {study.statsOnCover ? (
        /* Cover photo with the headline results on top */
        <div className="mx-auto max-w-[1440px] px-5 pb-4 md:px-8">
          <div className="relative isolate flex min-h-[32rem] flex-col justify-end overflow-hidden rounded-3xl bg-ink md:min-h-[34rem]">
            <img
              src={study.image}
              alt={`${study.client} — ${study.industry}`}
              fetchPriority="high"
              width={1600}
              height={800}
              style={study.imageFocus ? { objectPosition: study.imageFocus } : undefined}
              className="absolute inset-0 -z-20 size-full object-cover"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/60 via-45% to-transparent to-85%" />
            <dl
              className={`grid grid-cols-2 gap-x-5 gap-y-8 p-6 sm:p-8 md:p-12 lg:gap-x-8 ${study.results.length > 2 ? "lg:grid-cols-4" : "max-w-3xl"}`}
            >
              {study.results.map((r) => (
                <div key={r.label} className="flex min-w-0 flex-col-reverse justify-end border-t-2 border-g-blue pt-4">
                  <dt className="mt-2 text-sm leading-snug text-white/90">
                    {r.label}
                    {r.was && ` (was ${r.was})`}
                    {r.range && `, ${r.range}`}
                  </dt>
                  <dd className="font-display text-[2.1rem] sm:text-[2.6rem] font-medium leading-none tracking-tight text-white md:text-[3.6rem]">
                    {r.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      ) : (
        <>
          {/* Featured image */}
          <div className="mx-auto max-w-[1440px] px-5 pb-4 md:px-8">
            <img
              src={study.image}
              alt={`${study.client} — ${study.industry}`}
              fetchPriority="high"
              width={1600}
              height={800}
              style={study.imageFocus ? { objectPosition: study.imageFocus } : undefined}
              className={`aspect-[16/8] w-full rounded-3xl ${study.imageContain ? "bg-black object-contain" : "object-cover"}`}
            />
          </div>

          {/* Key stats: centred cards that share the row, whatever the count */}
          <section className="border-b border-border bg-paper-deep">
            <div className="mx-auto flex max-w-[1100px] flex-wrap justify-center gap-4 px-5 py-14 md:gap-6 md:px-8 md:py-16">
              {study.results.map((r, i) => (
                <Reveal
                  key={r.label}
                  delay={i * 70}
                  className="flex min-w-[15rem] flex-1 basis-[15rem] flex-col items-center rounded-2xl border border-border bg-background px-6 py-9 text-center shadow-[0_18px_40px_-30px_rgba(40,20,10,0.35)]"
                >
                  <span className="block h-[3px] w-8 bg-g-blue" />
                  <p className="mt-5 font-display text-[2.6rem] font-medium leading-none tracking-tight text-g-blue-ink sm:text-[3.2rem]">
                    {r.value}
                  </p>
                  <p className="mt-3 text-sm font-medium text-foreground">{r.label}</p>
                  {r.was && (
                    <p className="mt-2 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground">
                      was {r.was}
                    </p>
                  )}
                  {r.range && <p className="mt-2 text-xs text-muted-foreground">{r.range}</p>}
                </Reveal>
              ))}
            </div>
          </section>
        </>
      )}

      {/* Snapshot */}
      {snapRows.length > 0 && (
        <section className="mx-auto max-w-[1440px] px-5 pt-14 md:px-8">
          <dl
            className={`grid gap-x-10 gap-y-5 rounded-2xl border border-border bg-card p-6 ${
              ["", "", "sm:grid-cols-2", "sm:grid-cols-3", "sm:grid-cols-2 lg:grid-cols-4"][Math.min(snapRows.length, 4)]
            }`}
          >
            {snapRows.map(([k, v]) => (
              <div key={k}>
                <dt className="tag">{k}</dt>
                <dd className="mt-2 text-sm font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {/* Proof: real screenshots from analytics, ad platforms and Google */}
      {study.gallery && study.gallery.length > 0 && (
        <section className="mx-auto max-w-[1440px] px-5 pt-20 md:px-8 md:pt-28">
          <Reveal>
            <p className="tag">The proof</p>
            <h2 className="mt-4 max-w-xl text-[2.2rem] leading-[1.04] sm:text-[2.8rem]">
              Straight from the dashboards.
            </h2>
          </Reveal>
          {/* A lone screenshot is capped so it is never shown larger than its real size on sharp screens. */}
          <div className={`mt-10 grid gap-8 ${study.gallery.length > 1 ? "lg:grid-cols-2" : "max-w-5xl"}`}>
            {study.gallery.map((g, i) => (
              <Reveal
                key={g.caption}
                delay={i * 70}
                className={i === 0 && study.gallery!.length % 2 === 1 && study.gallery!.length > 1 ? "lg:col-span-2" : undefined}
              >
                <figure>
                  <a
                    href={g.src}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open full size: ${g.caption}`}
                    className="block cursor-zoom-in overflow-hidden rounded-2xl border border-border bg-white p-2 shadow-[0_24px_60px_-36px_rgba(40,20,10,0.35)] sm:p-3"
                  >
                    <img
                      src={g.src}
                      alt={g.caption}
                      loading="lazy"
                      width={g.width}
                      height={g.height}
                      className="h-auto w-full rounded-xl"
                    />
                  </a>
                  <figcaption className="mt-3 text-sm text-muted-foreground">
                    {g.caption} <span className="whitespace-nowrap lg:hidden">Tap to enlarge.</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Starting point */}
      {study.challenge.length > 0 && (
      <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <p className="tag">The problem</p>
            <h2 className="mt-4 max-w-[13ch] text-[2.2rem] leading-[1.04] sm:text-[2.8rem]">
              Where the growth was leaking.
            </h2>
          </Reveal>
          <Reveal delay={80} className="space-y-6 lg:pt-14">
            {study.challenge.map((p) => (
              <p
                key={p.slice(0, 24)}
                className="max-w-2xl text-[1.05rem] leading-relaxed text-muted-foreground"
              >
                {p}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      )}

      {/* Approach */}
      {study.approach.length > 0 && (
      <section className="border-y border-border bg-paper-deep">
        <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-8 md:py-28">
          <Reveal>
            <p className="tag">What we did</p>
            <h2 className="mt-4 max-w-xl text-[2.2rem] leading-[1.04] sm:text-5xl">
              The strategy, step by step.
            </h2>
          </Reveal>
          <div className="mt-14">
            {study.approach.map((a, i) => (
              <Reveal key={a.title} delay={i * 60}>
                <div className="grid gap-3 border-t border-border py-8 last:border-b md:grid-cols-[4rem_minmax(0,0.9fr)_minmax(0,1.2fr)] md:items-baseline md:gap-8">
                  <span className="font-display text-sm font-medium text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-xl font-medium tracking-tight sm:text-2xl">
                    {a.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{a.note}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      )}

      {/* The technical site audit behind step one. IceBeanie only. */}
      {study.slug === "icebeanie" && (
        <section className="mx-auto max-w-[1440px] px-5 pt-20 md:px-8 md:pt-28">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <Reveal className="lg:sticky lg:top-28 lg:self-start">
              <h2 className="max-w-[14ch] text-[2.2rem] leading-[1.04] sm:text-[2.8rem]">
                What the site audit found.
              </h2>
              <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
                Ads can only sell as well as the pages they lead to. So in the first week, October
                2024, we checked the website as well as the ad account. These were the main
                findings.
              </p>
            </Reveal>
            <Reveal delay={80} className="space-y-10">
              {iceBeanieAudit.map((group) => (
                <div key={group.when}>
                  <h3 className="text-sm font-medium text-g-blue-ink">{group.when}</h3>
                  <ul className="mt-2">
                    {group.items.map((item) => (
                      <li key={item.found} className="border-b border-border py-5">
                        <p className="text-lg font-medium leading-snug">{item.found}</p>
                        <p className="mt-1.5 leading-relaxed text-muted-foreground">{item.fix}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </Reveal>
          </div>
        </section>
      )}

      {/* Results: tables, charts, source line */}
      {(tables.length > 0 || charts.length > 0 || study.source) && (
        <section className="mx-auto max-w-[1440px] px-5 py-16 md:px-8 md:py-24">
          <Reveal>
            <p className="tag">The results</p>
          </Reveal>
          {tables.length > 0 && (
            <div className="mt-8 space-y-10">
              {tables.map((t) => (
                <ComparisonTable key={t.caption} data={t} />
              ))}
            </div>
          )}
          {charts.length > 0 && (
            <div className={`mt-12 grid gap-12 ${charts.length > 1 ? "lg:grid-cols-2" : ""}`}>
              {charts.map((c) => (
                <MonthlyChart key={c.title} data={c} />
              ))}
            </div>
          )}
          {study.source && (
            <p className="mt-10 border-t border-border pt-4 text-sm text-muted-foreground">{study.source}</p>
          )}
        </section>
      )}

      {/* Outcome + quote */}
      <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal className="space-y-6">
            {study.outcome.length > 0 && <p className="tag">The outcome</p>}
            {study.outcome.map((p) => (
              <p
                key={p.slice(0, 24)}
                className="max-w-2xl text-[1.05rem] leading-relaxed text-muted-foreground"
              >
                {p}
              </p>
            ))}
            <div className="mt-2 flex flex-wrap items-center gap-4">
              <a href={CALENDLY} className="pill group" rel="noopener">
                Book a 30-minute call
                <span className="pill-chip group-hover:translate-x-0.5">
                  <ChevronRight className="size-4" strokeWidth={2.4} />
                </span>
              </a>
              <Link to="/contact" className="pill group border-transparent bg-secondary">
                Get your free audit
                <span className="pill-chip bg-foreground text-background group-hover:translate-x-0.5">
                  <ChevronRight className="size-4" strokeWidth={2.4} />
                </span>
              </Link>
            </div>
          </Reveal>

          <Reveal delay={80}>
            {study.quote && (
              <figure className="border-t-2 border-g-blue bg-card px-8 py-10">
                <blockquote className="font-display text-xl font-medium leading-snug tracking-tight sm:text-2xl">
                  “{study.quote.text}”
                </blockquote>
                <figcaption className="mt-6 text-sm text-muted-foreground">
                  {study.quote.who}
                </figcaption>
              </figure>
            )}

            <div className={study.quote ? "mt-10" : undefined}>
              <p className="tag">Services used</p>
              <ul className="mt-5 space-y-6">
                {related.map((s) => (
                  <li key={s.slug}>
                    <Link
                      to="/services/$slug"
                      params={{ slug: s.slug }}
                      className="tap link-draw text-sm font-medium"
                    >
                      {s.nav} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* More work */}
      <section className="border-t border-border bg-paper-deep">
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-8 md:py-20">
          <p className="tag">More work</p>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {others.map((o, i) => (
              <Reveal key={o.slug} delay={i * 70}>
                <Link
                  to="/case-studies/$slug"
                  params={{ slug: o.slug }}
                  className="group block border-t border-border pt-5"
                >
                  <span className="tag">{o.industry}</span>
                  <h3 className="mt-3 font-display text-lg font-medium tracking-tight transition-colors group-hover:text-g-blue">
                    {o.client}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {o.headline} {o.accent}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCta showSample={study.slug !== "icebeanie"} />
    </PageShell>
  );
}

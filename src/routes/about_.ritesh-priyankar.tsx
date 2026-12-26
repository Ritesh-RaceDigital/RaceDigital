import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

import { FinalCta } from "@/components/site/final-cta";
import { PageShell } from "@/components/site/page-shell";
import { formatPostDate, posts } from "@/lib/blog-content";
import { career, founder } from "@/lib/founder-content";
import { breadcrumbLd, pageHead, SITE_URL } from "@/lib/seo";

const title = "Ritesh Priyankar | Co-Founder & CEO of Race Digital";
const description =
  "Ritesh Priyankar is the co-founder and CEO of Race Digital. IIT Bombay engineer who built teams at Awign, Lalamove, Pristyn Care and WhiteHat Jr.";

export const Route = createFileRoute("/about_/ritesh-priyankar")({
  head: () => ({
    ...pageHead({ title, description, path: founder.path }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          url: `${SITE_URL}${founder.path}`,
          mainEntity: {
            "@type": "Person",
            "@id": `${SITE_URL}${founder.path}#person`,
            name: founder.name,
            jobTitle: founder.role,
            url: `${SITE_URL}${founder.path}`,
            image: `${SITE_URL}${founder.photo}`,
            worksFor: { "@id": `${SITE_URL}/#organization` },
            alumniOf: {
              "@type": "CollegeOrUniversity",
              name: "Indian Institute of Technology Bombay",
            },
            sameAs: [founder.linkedin],
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
            { name: founder.name, path: founder.path },
          ]),
        ),
      },
    ],
  }),
  component: FounderPage,
});

function FounderPage() {
  const articles = posts.filter((p) => p.author === founder.name);

  return (
    <PageShell>
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 pb-16 pt-10 md:px-8 md:pb-24 md:pt-16 lg:grid-cols-[1.35fr_minmax(0,26rem)] lg:items-center lg:gap-20">
          <div>
            <Link to="/about" className="link-draw text-sm text-muted-foreground">
              About Race Digital
            </Link>
            <h1 className="display-lg mt-6">{founder.name}</h1>
            <p className="mt-4 text-lg font-medium text-g-blue-ink">
              {founder.role} of Race Digital
            </p>
            <div className="mt-8 max-w-2xl space-y-5 text-[1.1rem] leading-relaxed text-muted-foreground">
              <p className="text-foreground">
                I built teams at five companies before I started running agencies.
              </p>
              <p>
                I studied engineering at IIT Bombay, then went into operations in 2016 as the first
                employee at Awign. Since then my job has mostly been the same one: start with very
                little, hire the right people, and set up a process that holds when things get busy.
              </p>
              <p>
                Race Digital works the same way. We do SEO, Google Ads, social media and websites
                for business owners in the US, UK, Canada and Australia who want to outsource their
                marketing to India.
              </p>
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a href={founder.calendly} rel="noopener" className="pill group">
                Book a 30-minute call
                <span className="pill-chip group-hover:translate-x-0.5">
                  <ChevronRight className="size-4" strokeWidth={2.4} />
                </span>
              </a>
              <a
                href={founder.linkedin}
                target="_blank"
                rel="noreferrer"
                className="link-draw text-sm font-medium"
              >
                Connect on LinkedIn
              </a>
            </div>
          </div>
          <img
            src={founder.photo}
            alt="Ritesh Priyankar, Co-Founder and CEO of Race Digital"
            width={640}
            height={800}
            fetchPriority="high"
            className="aspect-[4/5] w-full max-w-[26rem] rounded-[1.75rem] bg-secondary object-cover"
          />
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-8 md:py-28">
        <h2 className="text-[2.2rem] leading-[1.04] sm:text-[2.8rem]">Where I've worked</h2>
        <ol className="mt-12 border-b border-border">
          {career.map((c) => (
            <li
              key={c.company}
              className="grid gap-x-10 gap-y-4 border-t border-border py-8 md:grid-cols-[13rem_minmax(0,1fr)] lg:grid-cols-[16rem_minmax(0,1fr)_minmax(0,1.3fr)]"
            >
              <div>
                {c.figure ? (
                  <>
                    <p className="font-display text-[2.1rem] leading-none tracking-tight text-g-blue-ink sm:text-[2.5rem]">
                      {c.figure}
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">{c.figureLabel}</p>
                  </>
                ) : (
                  <p className="font-display text-[2.1rem] leading-none tracking-tight text-g-blue-ink sm:text-[2.5rem]">
                    Now
                  </p>
                )}
              </div>
              <div>
                <h3 className="text-xl font-bold tracking-tight sm:text-2xl">{c.company}</h3>
                <p className="mt-1 text-sm font-medium">{c.role}</p>
                <p className="mt-1 text-sm text-muted-foreground">{c.dates}</p>
              </div>
              <p className="max-w-xl leading-relaxed text-muted-foreground md:col-start-2 lg:col-start-3">
                {c.note}
              </p>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-2xl leading-relaxed text-muted-foreground">
          <span className="font-medium text-foreground">Education:</span> Bachelor of Technology in
          Electronics and Communications Engineering, Indian Institute of Technology Bombay, 2009 to
          2014.
        </p>
      </section>

      <section className="border-y border-border bg-paper-deep">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-20 md:px-8 md:py-24 lg:grid-cols-[0.85fr_1.15fr]">
          <h2 className="max-w-[14ch] text-[2.2rem] leading-[1.04] sm:text-[2.8rem]">
            What I do on your account
          </h2>
          <div className="max-w-2xl space-y-6 text-[1.05rem] leading-relaxed text-muted-foreground">
            <p>
              <span className="text-foreground">I write the first draft of your growth plan.</span>{" "}
              It covers what to work on first, what it should cost and how we'll measure it.
            </p>
            <p>
              <span className="text-foreground">Our specialists do the day-to-day work.</span> You
              can see who they are on the{" "}
              <Link to="/team" className="link-draw font-medium text-foreground">
                team page
              </Link>
              .
            </p>
            <p>
              <span className="text-foreground">You can always reach me.</span> I look after sales
              and client communication myself, so if something isn't working, tell me directly.
            </p>
          </div>
        </div>
      </section>

      {articles.length > 0 && (
        <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-8 md:py-24">
          <h2 className="text-[2.2rem] leading-[1.04] sm:text-[2.8rem]">Articles I've written</h2>
          <ul className="mt-10 border-b border-border">
            {articles.map((p) => (
              <li key={p.slug} className="border-t border-border">
                <Link
                  to="/blog/$slug"
                  params={{ slug: p.slug }}
                  className="group flex flex-col gap-2 py-6 md:flex-row md:items-baseline md:justify-between md:gap-8"
                >
                  <span className="font-display text-[1.3rem] font-extrabold leading-tight tracking-tight transition-colors group-hover:text-g-blue-ink">
                    {p.title}
                  </span>
                  <span className="shrink-0 text-sm text-muted-foreground">
                    {formatPostDate(p.updated ?? p.date)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <FinalCta />
    </PageShell>
  );
}

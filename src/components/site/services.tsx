import { ChevronRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { CHIP_PRIMARY, PILL_PRIMARY } from "./audit-link";
import { Reveal } from "./reveal";

const groups = [
  {
    label: "Core services",
    aside: "What most clients hire us for.",
    items: [
      {
        title: "Google Ads",
        slug: "ppc",
        note: "Search, Shopping and Performance Max campaigns that cut wasted spend and put your budget behind what sells.",
      },
      {
        title: "SEO",
        slug: "seo",
        note: "Technical fixes, content and links that get you found by people who are ready to buy.",
      },
      {
        title: "Social Media",
        slug: "social-media",
        note: "Content calendar, posts, reels, scheduling and engagement, all handled for you.",
      },
      {
        title: "Website Development",
        slug: "web-design",
        note: "Fast WordPress, Shopify and custom websites, with SEO and tracking built in from day one.",
      },
    ],
  },
  {
    label: "Specialist services",
    aside: "Add these when they fit.",
    items: [
      {
        title: "Facebook & Instagram Ads",
        slug: "paid-social-ads",
        note: "Creative testing on a small budget first, then scaling the ads that bring in leads and sales.",
      },
      {
        title: "Google Ad Grants for Nonprofits",
        slug: "google-ad-grants-nonprofits",
        note: "Free Google Search ads for eligible nonprofits, revived and managed for volunteers, donors and program actions.",
      },
      {
        title: "Content Marketing",
        slug: "content-marketing",
        note: "Guides, landing pages and articles planned around what your customers search for.",
      },
      {
        title: "Link Building",
        slug: "link-building",
        note: "Relevant links from real sites, earned through manual outreach.",
      },
      {
        title: "AI Search Visibility Audit",
        slug: "ai-search-visibility-audit",
        note: "See how often AI assistants name your business and where you rank for non-brand searches, with a prioritised fix list.",
      },
    ],
  },
];

export function Services() {
  return (
    <section id="services" className="bg-paper-deep">
      <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-8 md:py-36">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <Reveal>
            <h2 className="display-lg max-w-[18ch]">
              Four core services. One team that runs them together.
            </h2>
          </Reveal>
          <Reveal delay={90}>
            <p className="hand max-w-[250px] text-base">
              Every project is scoped around your goals, not a fixed package.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 space-y-12 md:mt-24 md:space-y-20">
          {groups.map((g) => (
            <div key={g.label} className="grid gap-4 md:grid-cols-[15rem_1fr] md:gap-14">
              <Reveal className="md:sticky md:top-28 md:self-start">
                <h3 className="font-display text-[1.6rem] font-normal tracking-tight">
                  {g.label}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{g.aside}</p>
              </Reveal>

              <ul>
                {g.items.map((s) => {
                  return (
                    <Reveal
                      as="li"
                      key={s.title}
                      delay={30}
                      className="group hairline py-4 lg:py-8"
                    >
                      <Link
                        to="/services/$slug"
                        params={{ slug: s.slug }}
                        className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-3 lg:items-start lg:gap-x-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)_auto]"
                      >
                        <span className="block font-display text-xl leading-tight tracking-tight transition-transform duration-500 group-hover:translate-x-1.5 sm:text-[2rem]">
                          {s.title}
                        </span>
                        <span className="hidden border-l border-transparent lg:block text-[0.98rem] leading-relaxed text-muted-foreground transition-colors duration-500 lg:pl-8 lg:group-hover:border-g-blue">
                          {s.note}
                        </span>
                        <span className="pill-chip bg-secondary text-foreground transition-colors duration-200 lg:mt-1 group-hover:bg-g-blue group-hover:text-background">
                          <ChevronRight className="size-4" strokeWidth={2.2} />
                        </span>
                      </Link>
                    </Reveal>
                  );
                })}
              </ul>

            </div>
          ))}
        </div>

        <Reveal
          delay={60}
          className="mt-12 flex flex-col items-start gap-6 md:mt-20 border-t border-border pt-10 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="max-w-md text-[1.05rem] leading-relaxed">
            Not sure where to start? Tell us the goal and we&apos;ll recommend the two channels
            worth funding first.
          </p>
          <Link to="/contact" className={`pill group shrink-0 ${PILL_PRIMARY}`}>
            Get your free audit
            <span className={`pill-chip ${CHIP_PRIMARY} group-hover:translate-x-0.5`}>
              <ChevronRight className="size-4" strokeWidth={2.4} />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

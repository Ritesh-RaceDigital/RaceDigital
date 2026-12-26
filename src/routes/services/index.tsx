import { pageHead, breadcrumbLd } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

import { PageShell } from "@/components/site/page-shell";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { PerksStrip } from "@/components/site/perks-strip";
import { Method } from "@/components/site/method";
import {
  getService,
  OUTSOURCE_GUIDE,
  outsourceChildren,
  serviceGroups,
  serviceNotes,
} from "@/lib/services-content";

const title = "All Digital Marketing Services | Race Digital";
const description =
  "Compare every Race Digital service and see which one you need: Google Ads, SEO, social media, websites, AI search and outsourcing to India.";

export const Route = createFileRoute("/services/")({
  head: () => ({
    ...pageHead({ title, description, path: "/services" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
        ),
      },
    ],
  }),
  component: ServicesIndex,
});

function ServicesIndex() {
  return (
    <PageShell>
      <PageHero
        eyebrow="what we do"
        title="Everything we do,"
        accent="one growth plan."
        intro="We don't sell channels in isolation. Search, paid media, content and web are planned together, so everything you spend makes the next one work harder."
        bullets={[
          "Strategy scoped to your goals and margins",
          "One team across search, social and site",
          "Monthly reporting you can actually read",
        ]}
        aside="Pick a starting point. We'll tell you honestly if it's the wrong one."
      />

      <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-8 md:py-28">
        <div className="border-b border-border">
          {serviceGroups.map((g) => (
            <ServiceGroup
              key={g.main}
              main={g.main}
              items={g.children.map((slug) => ({ slug, label: getService(slug).nav }))}
            />
          ))}
          <ServiceGroup main={OUTSOURCE_GUIDE} label="Outsource to India" items={outsourceChildren} />
        </div>
      </section>

      <PerksStrip />
      <Method />
    </PageShell>
  );
}

function ServiceGroup({
  main,
  label,
  items,
}: {
  main: string;
  label?: string;
  items: { slug: string; label: string }[];
}) {
  return (
    <Reveal className="grid gap-x-10 gap-y-8 border-t border-border py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div>
        <h2 className="font-display text-[1.8rem] font-extrabold leading-tight tracking-tight sm:text-[2.3rem]">
          <Link
            to="/services/$slug"
            params={{ slug: main }}
            className="group inline-flex items-center gap-4 transition-colors duration-300 hover:text-g-blue-ink"
          >
            {label ?? getService(main).nav}
            <span className="pill-chip shrink-0 transition-transform duration-300 group-hover:translate-x-1">
              <ChevronRight className="size-4" strokeWidth={2.4} />
            </span>
          </Link>
        </h2>
        <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">{serviceNotes[main]}</p>
      </div>
      {items.length > 0 && (
        <ul className="space-y-6 lg:pt-1">
          {items.map((c) => (
            <li key={c.slug}>
              <Link
                to="/services/$slug"
                params={{ slug: c.slug }}
                className="link-draw text-lg font-bold tracking-tight"
              >
                {c.label}
              </Link>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {serviceNotes[c.slug]}
              </p>
            </li>
          ))}
        </ul>
      )}
    </Reveal>
  );
}

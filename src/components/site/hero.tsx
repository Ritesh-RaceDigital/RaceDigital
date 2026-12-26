import { ChevronRight } from "lucide-react";

import { CHIP_PRIMARY, PILL_PRIMARY } from "./audit-link";
import { HeroField } from "./hero-field";
import { Reveal } from "./reveal";
import { Link } from "@tanstack/react-router";

import { caseStudies } from "@/lib/case-studies-content";

// Every stat links to the case study it comes from.
const stats = [
  {
    value: "1,507%",
    label: "ROAS for a UK retailer, up from 293%",
    slug: "google-ads-albionshire",
  },
  {
    value: "US$1.75",
    label: "cost per action on a Google Ad Grant in December, down from US$8.62 in September",
    slug: "google-ad-grants-american-go-foundation",
  },
  { value: "0 → 30K", label: "monthly organic visitors for a restaurant", slug: "naan-kabob" },
  {
    value: "117 → 0",
    label: "spam pages removed and malware cleared on a hacked WordPress site",
    slug: "wordpress-malware-recovery",
  },
];

function Letters({ text, className = "" }: { text: string; className?: string }) {
  let i = -1;
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((word, w) => (
        <span key={`${word}-${w}`}>
          <span
            className={`inline-block whitespace-nowrap${w === words.length - 1 ? "" : " mr-[0.06em]"}`}
          >
            {word.split("").map((ch, c) => {
              i += 1;
              return (
                <span
                  key={`${ch}-${c}`}
                  className="letter-in inline-block"
                  style={{ animationDelay: `${Math.min(i * 8, 280)}ms` }}
                >
                  {ch}
                </span>
              );
            })}
          </span>
          {w < words.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative bg-background">
      <div className="relative isolate overflow-hidden bg-foreground text-background">
        <div className="mx-auto max-w-[1440px] px-5 pt-14 text-center md:px-8 md:pt-20">
          <p className="letter-in text-sm text-background/70" style={{ animationDelay: "40ms" }}>
            Digital marketing for the US, UK, Canada & Australia
          </p>

          <h1
            aria-label="Google Ads, SEO, social & websites for small businesses"
            className="display-xl mx-auto mt-5 max-w-[19ch] text-[clamp(2.4rem,5.6vw,5rem)]"
          >
            {/* Letters are separate elements for the animation, so screen readers get the label */}
            <span aria-hidden>
              <Letters text="Google Ads, SEO, social & websites for" />{" "}
              <span className="text-g-yellow">
                <Letters text="small businesses" />
              </span>
            </span>
          </h1>

          <p
            className="letter-in mx-auto mt-6 max-w-[38rem] text-[1.05rem] leading-relaxed text-background/75"
            style={{ animationDelay: "500ms" }}
          >
            <span className="font-medium text-background">We turn clicks into customers.</span> One
            team for your ads, search rankings, social media and website, reporting on leads and
            sales instead of vanity metrics.
          </p>

          <div
            className="letter-in mt-8 flex flex-wrap items-center justify-center gap-4"
            style={{ animationDelay: "620ms" }}
          >
            <a href="#talk" className={`pill group ${PILL_PRIMARY}`}>
              Get your free audit
              <span className={`pill-chip ${CHIP_PRIMARY} group-hover:translate-x-0.5`}>
                <ChevronRight className="size-4" strokeWidth={2.4} />
              </span>
            </a>
            <a
              href="#results"
              className="pill group border-background/35 bg-transparent text-background"
            >
              View case studies
              <span className="pill-chip bg-background text-foreground group-hover:translate-x-0.5">
                <ChevronRight className="size-4" strokeWidth={2.4} />
              </span>
            </a>
          </div>

          <p
            className="letter-in mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-background/75"
            style={{ animationDelay: "740ms" }}
          >
            <span>{caseStudies.length} published case studies</span>
            <a
              href="https://clutch.co/profile/race-digital"
              target="_blank"
              rel="noreferrer"
              className="tap link-draw font-medium text-background"
            >
              Rated 5.0 on Clutch (2 reviews) →
            </a>
          </p>
        </div>

        <HeroField className="pointer-events-none -mt-3 block h-[18rem] w-full [mask-image:linear-gradient(to_bottom,transparent,black_30%)] md:-mt-6 md:h-[26rem]" />
      </div>

      <div className="mx-auto max-w-[1440px] px-5 pb-8 md:px-8 md:pb-10">
        <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border lg:mt-10 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className="group bg-background">
              <Link
                to="/case-studies/$slug"
                params={{ slug: s.slug }}
                className="block h-full px-4 py-6 sm:px-8 sm:py-10"
              >
                <p className="font-display text-[1.75rem] leading-tight transition-colors duration-200 group-hover:text-g-blue-ink font-normal tracking-tight sm:text-[3rem]">
                  {s.value}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
                <span className="mt-3 inline-block text-sm font-medium text-g-blue-ink">
                  Read case study
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

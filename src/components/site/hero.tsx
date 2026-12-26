import { ChevronRight } from "lucide-react";

import { CHIP_PRIMARY, PILL_PRIMARY } from "./audit-link";
import { Reveal } from "./reveal";
import { Link } from "@tanstack/react-router";

import { caseStudies } from "@/lib/case-studies-content";

import roasChart from "@/assets/cases/albionshire-roas-chart.webp";
import teamRitesh from "@/assets/team-ritesh-av.webp";
import teamMomin from "@/assets/team-momin-av.webp";
import teamNafe from "@/assets/team-nafe-av.webp";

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

const proofFaces = [
  { src: teamRitesh, alt: "Ritesh, Co-Founder at Race Digital" },
  { src: teamMomin, alt: "Momin, video editor at Race Digital" },
  { src: teamNafe, alt: "Nafe, SEO executive at Race Digital" },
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
    <section id="top" className="relative overflow-hidden bg-background">
      <span className="pointer-events-none absolute -right-40 -top-24 size-[520px] rounded-full bg-g-yellow-soft blur-3xl" />
      <span className="pointer-events-none absolute -left-52 top-[38rem] size-[420px] rounded-full bg-g-blue-soft blur-3xl" />

      <div className="relative mx-auto max-w-[1440px] px-5 pb-8 pt-16 md:px-8 md:pb-10 md:pt-24">
        <div className="grid items-center gap-x-14 lg:grid-cols-[minmax(0,1fr)_24rem] xl:grid-cols-[minmax(0,1fr)_34rem]">
          <div>
            <p className="letter-in tag" style={{ animationDelay: "40ms" }}>
              Digital marketing for the US, UK, Canada & Australia
            </p>

            <h1
              aria-label="Google Ads, SEO, social & websites for small businesses"
              className="display-xl mt-6 max-w-[20ch] -ml-[0.06em] lg:max-w-none lg:text-[clamp(2.75rem,5.6vw,5rem)] xl:text-[clamp(3.5rem,4.6vw,5.25rem)]"
            >
              {/* Letters are separate elements for the animation, so screen readers get the label */}
              <span aria-hidden>
                <Letters text="Google Ads, SEO, social & websites for" />{" "}
                <span className="text-muted-foreground">
                  <Letters text="small businesses" />
                </span>
              </span>
            </h1>

            <div className="max-w-[46rem]">
              <p
                className="letter-in mt-7 max-w-[34rem] text-[1.05rem] leading-relaxed text-muted-foreground"
                style={{ animationDelay: "700ms" }}
              >
                <span className="font-medium text-foreground">We turn clicks into customers.</span>{" "}
                One team for your ads, search rankings, social media and website, reporting on leads
                and sales instead of vanity metrics.
              </p>

              <div
                className="letter-in mt-8 flex flex-wrap items-center gap-4"
                style={{ animationDelay: "820ms" }}
              >
                <a href="#talk" className={`pill group ${PILL_PRIMARY}`}>
                  Get your free audit
                  <span className={`pill-chip ${CHIP_PRIMARY} group-hover:translate-x-0.5`}>
                    <ChevronRight className="size-4" strokeWidth={2.4} />
                  </span>
                </a>
                <a href="#results" className="pill group border-transparent bg-secondary">
                  View case studies
                  <span className="pill-chip bg-foreground text-background group-hover:translate-x-0.5">
                    <ChevronRight className="size-4" strokeWidth={2.4} />
                  </span>
                </a>
              </div>

              {/* trust strip — proof anchors the composition */}
              <Reveal
                delay={950}
                className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-border pt-7"
              >
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-2.5">
                    {proofFaces.map((f) => (
                      <img
                        key={f.src}
                        src={f.src}
                        alt={f.alt}
                        loading="lazy"
                        width={96}
                        height={96}
                        className="size-9 rounded-full border-2 border-background object-cover"
                      />
                    ))}
                  </div>
                  <p className="text-sm leading-snug">
                    <span className="font-medium text-foreground">
                      {caseStudies.length} published case studies
                    </span>
                    <span className="block text-muted-foreground">
                      across Google Ads, SEO and paid social
                    </span>
                  </p>
                </div>

                <a
                  href="https://clutch.co/profile/race-digital"
                  target="_blank"
                  rel="noreferrer"
                  className="link-draw text-sm font-medium"
                >
                  Rated 5.0 on Clutch (2 reviews) →
                </a>
              </Reveal>
            </div>
          </div>

          {/* Real account screenshot. The link goes to the case study with the full-size original. */}
          <figure className="hidden lg:block">
            <img
              src={roasChart}
              alt="Google Ads overview for Albionshire Diagnostics, February 2023 to December 2026. Return on ad spend rises to its highest point at the end of 2026, after Race Digital relaunched the account."
              width={1549}
              height={540}
              className="h-auto w-full rounded-xl border border-border bg-white"
            />
            <figcaption className="mt-5 text-sm leading-relaxed text-muted-foreground">
              <span className="block font-medium text-foreground">
                Albionshire Diagnostics, Google Ads account
              </span>
              The red line is return on ad spend. The peak on the right follows our relaunch in
              September 2026. Totals cover February 2023 to December 2026, including the previous
              agency.
              <Link
                to="/case-studies/$slug"
                params={{ slug: "google-ads-albionshire" }}
                className="link-draw mt-3 block w-fit font-medium text-g-blue-ink"
              >
                See how we did it
              </Link>
            </figcaption>
          </figure>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl bg-border sm:grid-cols-2 lg:grid-cols-4 lg:mt-24">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className="group bg-background">
              <Link
                to="/case-studies/$slug"
                params={{ slug: s.slug }}
                className="block px-6 py-8 sm:px-8 sm:py-10"
              >
                <span className="block h-[3px] w-8 bg-g-blue transition-all duration-500 group-hover:w-16" />
                <p className="mt-5 font-display text-4xl font-normal tracking-tight sm:text-[3rem]">
                  {s.value}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
                <span className="mt-3 inline-block text-xs font-medium text-g-blue-ink">
                  Read the case study →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

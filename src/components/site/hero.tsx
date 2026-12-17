import { ChevronRight } from "lucide-react";

import { Reveal } from "./reveal";
import { Link } from "@tanstack/react-router";

import { caseStudies } from "@/lib/case-studies-content";

import albionshireImg from "@/assets/cases/albionshire-overview.webp";
import teamRitesh from "@/assets/team-ritesh-av.webp";
import teamMomin from "@/assets/team-momin-av.webp";
import teamNafe from "@/assets/team-nafe-av.webp";
import teamSalina from "@/assets/team-salina-av.webp";

// Every stat links to the case study it comes from.
const stats = [
  { value: "1,507%", label: "ROAS for a UK retailer, up from 293%", slug: "google-ads-albionshire" },
  { value: "US$1.75", label: "cost per action on a Google Ad Grant, down from US$8.62", slug: "google-ad-grants-american-go-foundation" },
  { value: "0 → 30K", label: "monthly organic visitors for a restaurant", slug: "naan-kabob" },
  { value: "117 → 0", label: "spam pages removed and malware cleared on a hacked WordPress site", slug: "wordpress-malware-recovery" },
];

const proofFaces = [
  { src: teamRitesh, alt: "Ritesh, Founder at Race Digital" },
  { src: teamMomin, alt: "Momin, video editor at Race Digital" },
  { src: teamNafe, alt: "Nafe, SEO executive at Race Digital" },
  { src: teamSalina, alt: "Salina, UI/UX designer at Race Digital" },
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

      {/* real result: a client's own Google Ads dashboard, not an abstract graphic */}
      <Link
        to="/case-studies/$slug"
        params={{ slug: "google-ads-albionshire" }}
        aria-label="Read the Albionshire Diagnostics Google Ads case study"
        className="group absolute right-8 top-32 hidden w-[26rem] lg:block xl:w-[36rem]"
      >
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-[0_40px_90px_-40px_rgba(242,101,34,0.55)] transition-transform duration-500 group-hover:-translate-y-1">
          <div className="flex items-center gap-1.5 border-b border-border bg-secondary px-4 py-2.5">
            <span className="size-2.5 rounded-full bg-g-red/70" />
            <span className="size-2.5 rounded-full bg-g-yellow" />
            <span className="size-2.5 rounded-full bg-g-green/70" />
            <span className="ml-3 truncate text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground">
              Google Ads · Albionshire Diagnostics (UK)
            </span>
          </div>
          <img
            src={albionshireImg}
            alt="Google Ads account overview for Albionshire Diagnostics"
            width={1600}
            height={816}
            loading="lazy"
            decoding="async"
            className="block h-auto w-full"
          />
        </div>
        <p className="mt-3 text-right text-[0.7rem] text-muted-foreground">
          Screenshot from the client&apos;s Google Ads account. Full numbers in the case study.
        </p>
        <div className="absolute -bottom-6 -left-8 rounded-xl border border-border bg-background px-5 py-4 shadow-lg">
          <p className="font-display text-3xl font-extrabold leading-none text-g-blue-ink">1,507%</p>
          <p className="mt-1 text-xs text-muted-foreground">ROAS, up from 293%</p>
        </div>
        <div className="absolute -right-3 -top-5 rounded-xl border border-border bg-background px-5 py-4 shadow-lg">
          <p className="font-display text-2xl font-extrabold leading-none">81% less</p>
          <p className="mt-1 text-xs text-muted-foreground">ad spend, same revenue</p>
        </div>
      </Link>

      <div className="relative mx-auto max-w-[1440px] px-5 pb-20 pt-16 md:px-8 md:pb-28 md:pt-24">
        <p className="letter-in tag" style={{ animationDelay: "40ms" }}>
          Performance marketing for SMBs worldwide · Ahmedabad studio
        </p>

        <h1 className="display-xl mt-6 max-w-[20ch] -ml-[0.06em] lg:max-w-[calc(100vw-30rem)] lg:text-[clamp(2.75rem,5.6vw,5rem)] xl:max-w-[calc(100vw-44rem)] xl:text-[clamp(3.5rem,4.6vw,5.25rem)]">
          <Letters text="Google Ads, SEO & web results for" />{" "}
          <span className="text-muted-foreground">
            <Letters text="SMBs worldwide" />
          </span>
        </h1>

        <div className="max-w-[46rem]">

          <p
            className="letter-in mt-7 max-w-[34rem] text-[1.05rem] leading-relaxed text-muted-foreground"
            style={{ animationDelay: "700ms" }}
          >
            <span className="font-medium text-foreground">
              We turn clicks into customers.
            </span>{" "}
            Data-led SEO, PPC, paid social and content — built for businesses that want
            measurable returns, not vanity metrics.
          </p>

          <div
            className="letter-in mt-8 flex flex-wrap items-center gap-4"
            style={{ animationDelay: "820ms" }}
          >
            <a href="#talk" className="pill group">
              Get your free audit
              <span className="pill-chip group-hover:translate-x-0.5">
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
                <span className="font-medium text-foreground">{caseStudies.length} published case studies</span>
                <span className="block text-muted-foreground">across SEO, Google Ads and paid social</span>
              </p>
            </div>

            <p className="text-sm text-muted-foreground">
              Every number on this page links to a case study with its source.
            </p>
          </Reveal>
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
                <span className="mt-3 inline-block text-xs font-medium text-g-blue-ink">Read the case study →</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

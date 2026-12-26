import {
  ChevronRight,
  Search,
  MousePointerClick,
  Megaphone,
  BarChart3,
  Target,
  PenTool,
  Zap,
} from "lucide-react";

import { Reveal } from "./reveal";
import { Link } from "@tanstack/react-router";

import { caseStudies } from "@/lib/case-studies-content";

import teamRitesh from "@/assets/team-ritesh-av.webp";
import teamMomin from "@/assets/team-momin-av.webp";
import teamNafe from "@/assets/team-nafe-av.webp";

// Every stat links to the case study it comes from.
const stats = [
  { value: "1,507%", label: "ROAS for a UK retailer, up from 293%", slug: "google-ads-albionshire" },
  { value: "US$1.75", label: "cost per action on a Google Ad Grant in December, down from US$8.62 in September", slug: "google-ad-grants-american-go-foundation" },
  { value: "0 → 30K", label: "monthly organic visitors for a restaurant", slug: "naan-kabob" },
  { value: "117 → 0", label: "spam pages removed and malware cleared on a hacked WordPress site", slug: "wordpress-malware-recovery" },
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

      {/* radial growth ecosystem — six disciplines orbiting one focus */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-36 hidden origin-top-right scale-[0.82] lg:block xl:scale-100"
      >
        <div className="relative size-[32rem]">
          {/* orbit rings */}
          <span className="absolute inset-8 rounded-full border border-g-blue/10" />
          <span className="absolute inset-[6.75rem] rounded-full border border-g-blue/15" />
          <span className="absolute inset-[11rem] rounded-full bg-g-yellow-soft blur-2xl" />

          {/* dashed flight path + nodes */}
          <svg className="absolute inset-0 size-full" viewBox="0 0 512 512" fill="none">
            <circle
              cx="256"
              cy="256"
              r="210"
              stroke="rgba(242,101,34,0.28)"
              strokeWidth="1.5"
              strokeDasharray="2 11"
              strokeLinecap="round"
            />
            {[90, 30, -30, -90, -150, 150].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <circle
                  key={deg}
                  cx={256 + 210 * Math.cos(rad)}
                  cy={256 - 210 * Math.sin(rad)}
                  r="3.5"
                  fill="rgba(242,101,34,0.55)"
                />
              );
            })}
          </svg>

          {/* center focus */}
          <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
            <div className="floaty flex size-24 rotate-6 flex-col items-center justify-center gap-1.5 rounded-[1.75rem] border border-g-blue/25 bg-background shadow-[0_0_0_1px_rgba(242,101,34,0.08),0_24px_70px_-20px_rgba(242,101,34,0.7)]">
              <Zap
                className="size-9 fill-g-blue/15 text-g-blue"
                strokeWidth={1.75}
                style={{ filter: "drop-shadow(0 0 12px rgba(242,101,34,0.85))" }}
              />
              <span className="font-display text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-g-blue-ink">
                Growth
              </span>
            </div>
          </div>

          {/* orbiting disciplines */}
          {[
            { Icon: Search, label: "SEO", x: 256, y: 46, d: "0s" },
            { Icon: MousePointerClick, label: "PPC", x: 438, y: 151, d: "1.1s" },
            { Icon: Megaphone, label: "Social", x: 438, y: 361, d: "2.2s" },
            { Icon: BarChart3, label: "Analytics", x: 256, y: 466, d: "3.3s" },
            { Icon: Target, label: "Leads", x: 74, y: 361, d: "4.4s" },
            { Icon: PenTool, label: "Content", x: 74, y: 151, d: "5.5s" },
          ].map(({ Icon, label, x, y, d }) => (
            <div
              key={label}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: x, top: y }}
            >
              <div
                className="floaty pointer-events-auto flex size-24 flex-col items-center justify-center gap-2 rounded-[1.5rem] border border-white bg-background/80 shadow-[0_18px_55px_-22px_rgba(242,101,34,0.6)] backdrop-blur-md transition-transform duration-300 hover:scale-110"
                style={{ animationDelay: d }}
              >
                <span className="flex size-10 items-center justify-center rounded-xl bg-g-blue-soft text-g-blue transition-colors duration-300 hover:bg-g-blue hover:text-white">
                  <Icon
                    className="size-5"
                    strokeWidth={2}
                    style={{ filter: "drop-shadow(0 0 6px rgba(242,101,34,0.5))" }}
                  />
                </span>
                <span className="font-display text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-foreground/70">
                  {label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative mx-auto max-w-[1440px] px-5 pb-8 pt-16 md:px-8 md:pb-10 md:pt-24">
        <p className="letter-in tag" style={{ animationDelay: "40ms" }}>
          Digital marketing for the US, UK, Canada & Australia
        </p>

        <h1
          aria-label="Google Ads, SEO, social & websites for small businesses"
          className="display-xl mt-6 max-w-[20ch] -ml-[0.06em] lg:max-w-[calc(100vw-30rem)] lg:text-[clamp(2.75rem,5.6vw,5rem)] xl:max-w-[calc(100vw-44rem)] xl:text-[clamp(3.5rem,4.6vw,5.25rem)]"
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
            <span className="font-medium text-foreground">
              We turn clicks into customers.
            </span>{" "}
            One team for your ads, search rankings, social media and website, reporting on leads
            and sales instead of vanity metrics.
          </p>

          <div
            className="letter-in mt-8 flex flex-wrap items-center gap-4"
            style={{ animationDelay: "820ms" }}
          >
            <a
              href="#talk"
              className="pill group border-g-blue-ink bg-g-blue-ink text-white hover:border-g-red hover:bg-g-red"
            >
              Get your free audit
              <span className="pill-chip bg-white text-g-blue-ink group-hover:translate-x-0.5">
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
                <span className="block text-muted-foreground">across Google Ads, SEO and paid social</span>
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

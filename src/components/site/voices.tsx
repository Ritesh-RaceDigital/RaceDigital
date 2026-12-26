import { Link } from "@tanstack/react-router";

import teamPhoto from "@/assets/culture-3.webp";

import { Reveal } from "./reveal";

// Sourced results taken from the published case studies (no unverified quotes here;
// see src/lib/testimonials.ts and the hidden <Reviews /> component for client quotes).
const proof = [
  {
    stat: "0 → 30K",
    label: "monthly organic visitors for a Toronto restaurant",
    slug: "naan-kabob",
    accent: "border-l-g-blue",
  },
  {
    stat: "+367%",
    label: "demo bookings for a B2B SaaS company",
    slug: "beatroute",
    accent: "border-l-g-red",
  },
  {
    stat: "91% → 218%",
    label: "Google Ads ROAS in three months for IceBeanie",
    slug: "icebeanie",
    accent: "border-l-g-green",
  },
];

/**
 * `showResults` is off on the homepage, where these results already appear in the case studies.
 * A team photo takes their place on large screens.
 */
export function Voices({ showResults = true }: { showResults?: boolean }) {
  return (
    <section id="studio" className="border-t border-border bg-foreground text-background">
      <div
        className={`mx-auto max-w-[1440px] px-5 md:px-8 ${showResults ? "py-20 md:py-28" : "py-14 md:py-20"}`}
      >
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <h2 className="text-4xl sm:text-5xl">
              A small studio
              <br />
              for small businesses.
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-background/65">
              Race Digital runs Google Ads, SEO, social media and website projects for small and
              mid-sized businesses in the US, UK, Canada and Australia.
            </p>
            <div className="mt-8 flex flex-wrap gap-x-10 gap-y-4 text-sm text-background/55">
              <p>
                <span className="font-display text-xl font-extrabold text-background">Google</span>{" "}
                Ads certified
              </p>
              <p>
                <span className="font-display text-xl font-extrabold text-background">Meta</span>{" "}
                Business certified
              </p>
            </div>
            <Link
              to="/contact"
              className="tap link-draw mt-8 inline-block text-sm font-semibold text-g-yellow"
            >
              Get your free audit →
            </Link>
          </Reveal>

          {showResults ? (
            <div className="grid gap-5">
              {proof.map((p, i) => (
                <Reveal key={p.slug} delay={i * 90} className={`border-l-2 pl-6 ${p.accent}`}>
                  <p className="font-display text-4xl font-medium tracking-tight sm:text-5xl">
                    {p.stat}
                  </p>
                  <p className="mt-2 text-background/65">{p.label}</p>
                  <Link
                    to="/case-studies/$slug"
                    params={{ slug: p.slug }}
                    className="tap link-draw mt-3 inline-block text-sm font-semibold text-g-yellow"
                  >
                    Read the case study →
                  </Link>
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal delay={90} className="hidden lg:block">
              <img
                src={teamPhoto}
                alt="Three Race Digital teammates at the office in Ahmedabad"
                loading="lazy"
                width={900}
                height={675}
                className="aspect-[16/10] w-full rounded-2xl object-cover object-[50%_65%]"
              />
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}

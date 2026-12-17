import { Link } from "@tanstack/react-router";

import { Reveal } from "./reveal";

// Sourced results taken from the published case studies (no unverified quotes here;
// see src/lib/testimonials.ts and the hidden <Reviews /> component for client quotes).
const proof = [
  { stat: "0 → 30K", label: "monthly organic visitors for a Toronto restaurant", slug: "naan-kabob", accent: "border-l-g-blue" },
  { stat: "+367%", label: "demo bookings for a B2B SaaS company", slug: "beatroute", accent: "border-l-g-red" },
  { stat: "91% → 218%", label: "Google Ads ROAS in three months for IceBeanie", slug: "icebeanie", accent: "border-l-g-green" },
];

export function Voices() {
  return (
    <section id="studio" className="border-t border-border bg-foreground text-background">
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <p className="tag text-background/50">The agency</p>
            <h2 className="mt-4 text-4xl sm:text-5xl">
              A small studio
              <br />
              for SMBs worldwide.
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-background/65">
              Race Digital is a digital marketing studio based in Ahmedabad, India, running Google Ads,
              SEO and web projects for small and mid-sized businesses in the US, UK, Canada and
              Australia.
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
              className="link-draw mt-8 inline-block text-sm font-semibold text-g-yellow"
            >
              Get your free audit →
            </Link>
          </Reveal>

          <div className="grid gap-5">
            {proof.map((p, i) => (
              <Reveal key={p.slug} delay={i * 90} className={`border-l-2 pl-6 ${p.accent}`}>
                <p className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
                  {p.stat}
                </p>
                <p className="mt-2 text-background/65">{p.label}</p>
                <Link
                  to="/case-studies/$slug"
                  params={{ slug: p.slug }}
                  className="link-draw mt-3 inline-block text-sm font-semibold text-g-yellow"
                >
                  Read the case study →
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

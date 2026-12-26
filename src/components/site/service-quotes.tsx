import { serviceQuotes } from "@/lib/testimonials";

import { Reveal } from "./reveal";

/** Client reviews for one service. Renders nothing when the service has none. */
export function ServiceQuotes({ slug }: { slug: string }) {
  const quotes = serviceQuotes.filter((q) => q.serviceSlugs.includes(slug));
  if (quotes.length === 0) return null;
  return (
    <div className={`mt-12 grid gap-8 ${quotes.length > 1 ? "md:grid-cols-2" : ""}`}>
      {quotes.map((q, i) => (
        <Reveal key={q.who} delay={i * 80}>
          <figure className="border-l-2 border-g-blue pl-6">
            <blockquote className="max-w-2xl font-display text-xl font-medium leading-snug tracking-tight sm:text-2xl">
              &ldquo;{q.text}&rdquo;
            </blockquote>
            <figcaption className="mt-4 text-sm leading-relaxed text-muted-foreground">
              <span className="font-medium text-foreground">{q.who}</span>
              <br />
              {q.project}. Reviewed on Upwork.
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  );
}

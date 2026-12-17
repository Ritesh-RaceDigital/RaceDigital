import { Reveal } from "./reveal";
import { verifiedTestimonials } from "@/lib/testimonials";

/**
 * Reusable client-reviews block. It renders NOTHING until at least one testimonial in
 * `src/lib/testimonials.ts` is `verified: true` with a `source`, so it can be dropped into any
 * page now and will appear automatically once real reviews exist.
 *
 * Deliberately emits no Review/AggregateRating schema.
 * Currently not used on any page (hidden by design).
 */
export function Reviews({ heading = "What clients say" }: { heading?: string }) {
  if (verifiedTestimonials.length === 0) return null;
  return (
    <section className="border-t border-border bg-paper-deep">
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-8 md:py-24">
        <p className="tag">{heading}</p>
        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {verifiedTestimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 80} className="border-l-2 border-g-blue pl-6">
              <blockquote className="font-display text-lg font-semibold leading-snug tracking-tight">
                &ldquo;{t.text}&rdquo;
              </blockquote>
              <p className="mt-4 text-sm text-muted-foreground">
                <span className="font-medium text-foreground">{t.name}</span> · {t.role}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

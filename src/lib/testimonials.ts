/**
 * Client testimonials.
 *
 * RULE: only entries with `verified: true` are ever rendered. Set it to true ONLY when the
 * client has given written permission for the exact quote, name and role, and you can point to
 * the source (email, Clutch/Google review URL). Put that source in `source`.
 *
 * The three quotes below were on the homepage before the audit but have no recorded source or
 * consent, so they are parked here as unverified and NOT shown anywhere.
 */
export interface Testimonial {
  text: string;
  name: string;
  role: string;
  /** Link or note proving the client said it (review URL, email date). Required when verified. */
  source?: string;
  verified: boolean;
}

export const testimonials: Testimonial[] = [
  {
    text: "They restructured our paid search in the first month and our cost per click dropped by more than half. Same team, same budget, far better numbers.",
    name: "Imran Sheikh",
    role: "Owner, NAAN KABOB",
    verified: false, // TODO(owner): confirm quote + consent + source, then set true.
  },
  {
    text: "The reporting is the part I value most. No jargon — just what changed on the site, what it did to traffic, and what's next.",
    name: "Priya Nair",
    role: "Marketing Lead, Automotive dealer group",
    verified: false, // TODO(owner): confirm quote + consent + source, then set true.
  },
  {
    text: "We went from invisible to fully booked weekends. Traffic almost tripled and, more importantly, the enquiries were the right ones.",
    name: "Karan Desai",
    role: "Director, The Cupule Wedding Venue",
    verified: false, // TODO(owner): confirm quote + consent + source, then set true.
  },
];

export const verifiedTestimonials = testimonials.filter((t) => t.verified && t.source);

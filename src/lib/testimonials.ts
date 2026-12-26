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

/**
 * Public reviews on Race Digital's Clutch profile, quoted word for word from the client's own
 * answers (not Clutch's summary). Names and roles are exactly as Clutch shows them.
 */
export const CLUTCH_URL = "https://clutch.co/profile/race-digital";

export const clutchReviews = [
  {
    text: "I would gladly work with Ritesh and Race Digital again and recommend them highly.",
    who: "Executive",
    role: "Munkholm Media LLC",
    project: "SEO for an arts and culture publication in Massachusetts, November 2026",
  },
  {
    text: "There was nothing they needed to improve.",
    who: "Michael Giller",
    role: "Co-Founder & CEO, Nudge Device",
    project: "SEO for an e-commerce company in Boston, February 2026",
  },
];

/**
 * Reviews left on completed Upwork contracts, quoted word for word. Ritesh confirmed on
 * 26 December 2026 that each client agreed to the quote and name being used on this site.
 * No Review schema on purpose.
 */
export interface ServiceQuote {
  text: string;
  who: string;
  project: string;
  /** Service pages that show the quote. */
  serviceSlugs: string[];
}

export const serviceQuotes: ServiceQuote[] = [
  {
    text: "They did a fantastic job creating and managing our social media content.",
    who: "Gobinda Sharma, Visa Advisor",
    project: "Social media for an Australian migration advisory brand, February 2026",
    serviceSlugs: ["social-media", "outsource-social-media-to-india"],
  },
  {
    text: "Great to work with! Communicative and always available to answer questions. Strongly recommend!",
    who: "Blushwood Health",
    project: "SEO for a health supplement online store, November 2025",
    serviceSlugs: ["seo", "outsource-seo-to-india"],
  },
];

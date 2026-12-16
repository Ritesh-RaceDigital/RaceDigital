import { caseStudies, type CaseStudy } from "@/lib/case-studies-content";

export type CaseStudyCategory = {
  slug: string;
  label: string;
  /** The matching service page, if there is one. */
  serviceSlug?: string;
  title: string;
  accent: string;
  intro: string;
  /** Case studies are in this category when they used this service... */
  matchService?: string;
  /** ...or when they are listed here explicitly. */
  caseSlugs?: string[];
};

export const caseStudyCategories: CaseStudyCategory[] = [
  {
    slug: "seo",
    label: "SEO",
    serviceSlug: "seo",
    title: "SEO case studies:",
    accent: "rankings that turned into revenue.",
    intro:
      "Technical fixes, search-led content and authority building that moved real businesses up Google, and the traffic and enquiries that followed.",
    matchService: "seo",
  },
  {
    slug: "local-seo",
    label: "Local SEO",
    serviceSlug: "seo",
    title: "Local SEO case studies:",
    accent: "owning the map in your city.",
    intro:
      "Google Business Profile work, reviews, citations and location pages that put local businesses at the top of the Map Pack and brought calls and footfall.",
    caseSlugs: [
      "naan-kabob",
      "roofing-contractors",
      "london-door-company",
      "air-riderz",
      "the-cupule-wedding-venue",
      "healthcare-clinic-network",
      "local-seo-gmb",
    ],
  },
  {
    slug: "google-ads",
    label: "Google Ads",
    serviceSlug: "ppc-services-ahmedabad",
    title: "Google Ads case studies:",
    accent: "spend that pays for itself.",
    intro:
      "Search, Shopping and remarketing campaigns rebuilt around profitable intent, with tracking that shows exactly what each rupee returned.",
    matchService: "ppc-services-ahmedabad",
  },
  {
    slug: "meta-ads",
    label: "Meta Ads",
    serviceSlug: "paid-social-ads",
    title: "Meta Ads case studies:",
    accent: "creative that sells.",
    intro:
      "Facebook and Instagram campaigns built on constant creative testing and honest attribution, from first click to repeat purchase.",
    matchService: "paid-social-ads",
  },
  {
    slug: "content-marketing",
    label: "Content Marketing",
    serviceSlug: "content-marketing",
    title: "Content marketing case studies:",
    accent: "pages people actually search for.",
    intro:
      "Blog posts, landing pages and guides planned around search demand, written to rank and to convert the readers they bring in.",
    matchService: "content-marketing",
  },
  {
    slug: "link-building",
    label: "Link Building",
    serviceSlug: "link-building",
    title: "Link building case studies:",
    accent: "authority Google trusts.",
    intro:
      "Relevant, high-quality links from real publications, directories and local sites that lifted domain authority and rankings.",
    matchService: "link-building",
  },
  {
    slug: "web-design",
    label: "Web & Security",
    serviceSlug: "web-design",
    title: "Web design and security case studies:",
    accent: "sites built to convert and to stay clean.",
    intro:
      "Fast, mobile-first websites and site structures that made it easier for visitors to find what they need and take the next step.",
    matchService: "web-design",
  },
  {
    slug: "ai-visibility",
    label: "AEO / GEO",
    serviceSlug: "ai-search-visibility-audit",
    title: "AI search visibility case studies:",
    accent: "be the answer, not just a link.",
    intro:
      "Audits of how AI assistants and Google treat a business, with every check evidenced and every fix prioritised.",
    matchService: "ai-search-visibility-audit",
  },
];

export function getCaseStudyCategory(slug: string) {
  return caseStudyCategories.find((c) => c.slug === slug);
}

export function caseStudiesInCategory(category: CaseStudyCategory): CaseStudy[] {
  return caseStudies.filter(
    (c) =>
      (category.matchService && c.serviceSlugs.includes(category.matchService)) ||
      category.caseSlugs?.includes(c.slug),
  );
}

export interface Industry {
  name: string;
  note: string;
  caseStudySlug?: string;
}

export const industries: Industry[] = [
  { name: "Restaurants", note: "Local restaurants", caseStudySlug: "naan-kabob" },
  { name: "Automotive", note: "Dealers & service", caseStudySlug: "toyota-dealership" },
  { name: "Hospitality", note: "Venues & events", caseStudySlug: "the-cupule-wedding-venue" },
  { name: "E-commerce", note: "D2C & marketplace", caseStudySlug: "d2c-home-decor" },
  { name: "Healthcare", note: "Clinics & diagnostics", caseStudySlug: "healthcare-clinic-network" },
  { name: "Nonprofit", note: "Google Ad Grants", caseStudySlug: "google-ad-grants-american-go-foundation" },
  { name: "Travel & tourism", note: "Tour operators", caseStudySlug: "search-ai-visibility-audit" },
  { name: "Real estate", note: "Developers & brokers" },
  { name: "Education", note: "Coaching & institutes" },
  { name: "Startups", note: "Pre-seed to Series A" },
];

import { founder } from "@/lib/founder-content";

export const SITE_URL = "https://racedigital.in";

export const ORG = {
  name: "Race Digital",
  legalName: "Race Digital",
  phone: "+91-6353663006",
  email: "info@racedigital.in",
  street: "B-810-811, WTT Tower, Makarba",
  city: "Ahmedabad",
  region: "Gujarat",
  postalCode: "380051",
  country: "IN",
};

/** TODO(owner): fill with real coordinates, e.g. { latitude: 23.xxxx, longitude: 72.xxxx }. */
const GEO: { latitude: number; longitude: number } | null = null;

type PageSeo = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  image?: string;
};

/** Main markets, as ISO country codes. */
const MARKETS = ["US", "GB", "CA", "AU"];
const countries = (codes: string[]) => codes.map((name) => ({ "@type": "Country", name }));

const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;

/** Builds the meta + canonical link pair for a leaf route. */
export function pageHead({ title, description, path, type = "website", image }: PageSeo) {
  const url = `${SITE_URL}${path}`;
  const ogImage = image ?? DEFAULT_OG_IMAGE;
  const meta: Array<Record<string, string>> = [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    { property: "og:url", content: url },
    { property: "og:site_name", content: ORG.name },
    { property: "og:image", content: ogImage },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: ogImage },
  ];
  return { meta, links: [{ rel: "canonical", href: url }] };
}

/** "2026-12-26" → start of that day in India, as Google wants a time zone on article dates. */
export function isoDate(date: string) {
  return `${date}T00:00:00+05:30`;
}

export function breadcrumbLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: `${SITE_URL}${t.path}`,
    })),
  };
}

export function faqLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#organization`,
    name: ORG.name,
    legalName: ORG.legalName,
    url: SITE_URL,
    telephone: ORG.phone,
    email: ORG.email,
    // Square icon: Google asks for a logo of at least 112x112px.
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/apple-touch-icon.png`,
      width: 180,
      height: 180,
    },
    image: DEFAULT_OG_IMAGE,
    founder: {
      "@type": "Person",
      "@id": `${SITE_URL}${founder.path}#person`,
      name: founder.name,
      url: `${SITE_URL}${founder.path}`,
    },
    // Lowest published monthly price (see services-content.ts). Update both together.
    priceRange: "From £200 a month",
    address: {
      "@type": "PostalAddress",
      streetAddress: ORG.street,
      addressLocality: ORG.city,
      addressRegion: ORG.region,
      postalCode: ORG.postalCode,
      addressCountry: ORG.country,
    },
    // TODO(owner): add exact coordinates of the Makarba office (latitude/longitude from Google Maps).
    // Not guessed on purpose: wrong geo data is worse than none. Set GEO below and it is emitted automatically.
    ...(GEO ? { geo: { "@type": "GeoCoordinates", latitude: GEO.latitude, longitude: GEO.longitude } } : {}),
    // Source: contact page ("Mon–Fri, 10am to 7pm IST").
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "10:00",
        closes: "19:00",
      },
    ],
    // Add the Google Business Profile and Upwork profile URLs here once confirmed.
    sameAs: [
      "https://clutch.co/profile/race-digital",
      "https://www.linkedin.com/company/racedigital/",
      "https://www.instagram.com/theracedigital/",
      "https://www.facebook.com/profile.php?id=61573025625154",
    ],
    areaServed: countries(MARKETS),
    knowsAbout: [
      "Google Ads",
      "Pay per click advertising",
      "Search engine optimisation",
      "Social media management",
      "Paid social advertising",
      "Website design",
      "Website development",
      "Content marketing",
      "Link building",
      "Answer engine optimisation (AI search)",
    ],
  };
}

/** Tells Google which site name to show in search results. Homepage only. */
export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: ORG.name,
    url: `${SITE_URL}/`,
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

/** Blog author: Ritesh's own page, a team member, or the agency when no person is named. */
export function authorLd(author: string) {
  if (author === founder.name) {
    return {
      "@type": "Person",
      "@id": `${SITE_URL}${founder.path}#person`,
      name: author,
      url: `${SITE_URL}${founder.path}`,
    };
  }
  if (author === "Race Digital Team") {
    return {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: ORG.name,
      url: SITE_URL,
    };
  }
  return { "@type": "Person", name: author, url: `${SITE_URL}/team` };
}

export function serviceLd({
  name,
  description,
  path,
  areaServed,
}: {
  name: string;
  description: string;
  path: string;
  areaServed?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType: name,
    url: `${SITE_URL}${path}`,
    areaServed: countries(areaServed ? [areaServed] : MARKETS),
    provider: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: ORG.name,
      url: SITE_URL,
      telephone: ORG.phone,
    },
  };
}

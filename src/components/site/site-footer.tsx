import { openConsentPreferences } from "@/lib/consent";
import { Link } from "@tanstack/react-router";

import { Logo } from "./logo";

const columns = [
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "All services", href: "/services" },
      { label: "Our team", href: "/team" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },

  {
    title: "Services",
    links: [
      { label: "Google Ads", href: "/services/ppc" },
      { label: "Google Ads UK", href: "/services/google-ads-uk" },
      {
        label: "Outsource to India",
        href: "/services/outsource-digital-marketing-to-india",
      },
      { label: "SEO", href: "/services/seo" },
      { label: "Social media", href: "/services/social-media" },
      { label: "Website development", href: "/services/web-design" },
      { label: "Facebook & Instagram ads", href: "/services/paid-social-ads" },
      { label: "Google Ad Grants", href: "/services/google-ad-grants-nonprofits" },
      { label: "Content marketing", href: "/services/content-marketing" },
      { label: "Link building", href: "/services/link-building" },
      { label: "AI search audit", href: "/services/ai-search-visibility-audit" },
    ],
  },
  {
    title: "Proof",
    links: [
      { label: "Case studies", href: "/case-studies" },
      { label: "Industries", href: "/industries" },
      { label: "FAQs", href: "/#faq" },
    ],
  },
];

const socials = [
  { label: "Instagram", href: "https://www.instagram.com/theracedigital/" },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61573025625154" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/racedigital/" },
  { label: "Clutch", href: "https://clutch.co/profile/race-digital" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-paper-deep">
      <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Logo className="h-9" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Google Ads, SEO, social media and website development for small businesses in the US,
              UK, Canada and Australia.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
            {columns.map((c) => (
              <div key={c.title}>
                <p className="tag">{c.title}</p>
                <ul className="mt-3 text-sm">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} className="block py-2 text-muted-foreground transition-colors hover:text-foreground lg:py-1.5">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <p className="tag">Follow</p>
              <ul className="mt-3 text-sm">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="block py-2 text-muted-foreground transition-colors hover:text-foreground lg:py-1.5"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} Race Digital · B-810-811, WTT Tower, Makarba, Ahmedabad,
            Gujarat 380051 · +91 63536 63006
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-1">
            <Link to="/privacy-policy" className="link-draw py-2.5">Privacy policy</Link>
            <Link to="/terms" className="link-draw py-2.5">Terms</Link>
            <button type="button" onClick={openConsentPreferences} className="link-draw py-2.5">Cookie preferences</button>
            <a href="mailto:info@racedigital.in" className="link-draw py-2.5">info@racedigital.in</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

import { services } from "@/lib/services-content";
import { caseStudies } from "@/lib/case-studies-content";
import { caseStudyCategories } from "@/lib/case-study-categories";
import { posts } from "@/lib/blog-content";
import { SITE_URL } from "@/lib/seo";

const BASE_URL = SITE_URL;

// Date of the last real content change to the static pages. Update it when you edit them.
const PAGES_UPDATED = "2026-12-26";

interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [
          { path: "/", lastmod: PAGES_UPDATED, changefreq: "weekly", priority: "1.0" },
          { path: "/about", lastmod: PAGES_UPDATED, changefreq: "monthly", priority: "0.8" },
          { path: "/about/ritesh-priyankar", lastmod: "2026-12-26", changefreq: "monthly", priority: "0.6" },
          { path: "/services", lastmod: PAGES_UPDATED, changefreq: "monthly", priority: "0.9" },
          ...services.map((s) => ({
            path: `/services/${s.slug}`,
            lastmod: s.updated,
            changefreq: "monthly" as const,
            priority: "0.8",
          })),
          { path: "/industries", lastmod: PAGES_UPDATED, changefreq: "monthly", priority: "0.8" },
          { path: "/case-studies", lastmod: PAGES_UPDATED, changefreq: "monthly", priority: "0.9" },
          ...caseStudyCategories.map((c) => ({
            path: `/case-studies/category/${c.slug}`,
            changefreq: "monthly" as const,
            priority: "0.7",
          })),
          ...caseStudies.map((c) => ({
            path: `/case-studies/${c.slug}`,
            lastmod: c.modified ?? c.published,
            changefreq: "monthly" as const,
            priority: "0.7",
          })),
          { path: "/team", lastmod: PAGES_UPDATED, changefreq: "monthly", priority: "0.7" },
          { path: "/blog", lastmod: PAGES_UPDATED, changefreq: "weekly", priority: "0.8" },
          ...posts.map((p) => ({
            path: `/blog/${p.slug}`,
            lastmod: p.updated ?? p.date,
            changefreq: "yearly" as const,
            priority: "0.6",
          })),
          { path: "/contact", lastmod: PAGES_UPDATED, changefreq: "yearly", priority: "0.7" },
          { path: "/privacy-policy", changefreq: "yearly", priority: "0.3" },
          { path: "/terms", changefreq: "yearly", priority: "0.3" },
        ];

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});

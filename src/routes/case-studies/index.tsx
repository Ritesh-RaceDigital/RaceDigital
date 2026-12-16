import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { PageShell } from "@/components/site/page-shell";
import { PageHero } from "@/components/site/page-hero";
import { CaseStudyCategoryNav, CaseStudyList } from "@/components/site/case-study-list";
import { FinalCta } from "@/components/site/final-cta";
import { caseStudies } from "@/lib/case-studies-content";
import { pageHead, breadcrumbLd } from "@/lib/seo";

const title = "Google Ads & SEO Success Stories: Real Results | Race Digital";
const description =
  "Google Ads success stories with real numbers: #1 Map Pack rankings, 0 to 30,000 monthly organic visitors, 3,029% more ticket sales. See how we did it.";

export const Route = createFileRoute("/case-studies/")({
  head: () => ({
    ...pageHead({ title, description, path: "/case-studies" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Case studies", path: "/case-studies" },
          ]),
        ),
      },
    ],
  }),
  component: CaseStudiesIndex,
});

function CaseStudiesIndex() {
  const [industry, setIndustry] = useState<string>("");
  const industryList = Array.from(new Set(caseStudies.map((c) => c.industry))).sort();
  const shown = industry ? caseStudies.filter((c) => c.industry === industry) : caseStudies;
  return (
    <PageShell>
      <PageHero
        eyebrow="proof, not promises"
        title="The work, and"
        accent="what it actually did."
        intro="Every engagement below started with a business that was spending on marketing without a clear line back to revenue. Here's what changed, how we changed it, and the numbers that followed."
        bullets={[
          "Problem, strategy and result — in that order",
          "Numbers taken from the client's own analytics",
          "Industries from F&B and automotive to B2B export",
        ]}
        aside="No vanity metrics. If a channel didn't work, we say so."
      />

      <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-8 md:py-28">
        <CaseStudyCategoryNav />
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <label htmlFor="industry-filter" className="tag">
            Industry
          </label>
          <select
            id="industry-filter"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className="rounded-full border border-border bg-background px-4 py-2 text-sm"
          >
            <option value="">All industries</option>
            {industryList.map((i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
        </div>
        <div className="mt-10">
          <CaseStudyList studies={shown} />
        </div>
      </section>

      <FinalCta />
    </PageShell>
  );
}

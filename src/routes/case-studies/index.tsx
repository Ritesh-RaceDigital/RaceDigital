import { createFileRoute } from "@tanstack/react-router";

import { PageShell } from "@/components/site/page-shell";
import { PageHero } from "@/components/site/page-hero";
import { CaseStudyCategoryNav, CaseStudyList } from "@/components/site/case-study-list";
import { FinalCta } from "@/components/site/final-cta";
import { caseStudies } from "@/lib/case-studies-content";
import { pageHead, breadcrumbLd } from "@/lib/seo";

const title = "Case Studies — Digital Marketing Results | Race Digital";
const description =
  "Real campaigns, real numbers: #1 Map Pack rankings, 0 to 30,000 monthly organic visitors, 3,029% more ticket sales. Browse SEO, Google Ads, Meta Ads and web design results.";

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
        <div className="mt-10">
          <CaseStudyList studies={caseStudies} />
        </div>
      </section>

      <FinalCta />
    </PageShell>
  );
}

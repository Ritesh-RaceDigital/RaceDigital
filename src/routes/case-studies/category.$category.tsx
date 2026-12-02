import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

import { PageShell } from "@/components/site/page-shell";
import { PageHero } from "@/components/site/page-hero";
import { FinalCta } from "@/components/site/final-cta";
import { CaseStudyCategoryNav, CaseStudyList } from "@/components/site/case-study-list";
import { caseStudiesInCategory, getCaseStudyCategory } from "@/lib/case-study-categories";
import { pageHead, breadcrumbLd } from "@/lib/seo";

export const Route = createFileRoute("/case-studies/category/$category")({
  loader: ({ params }) => {
    const category = getCaseStudyCategory(params.category);
    if (!category) throw notFound();
    return { category };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Category not found — Race Digital" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { label, intro } = loaderData.category;
    const path = `/case-studies/category/${params.category}`;
    return {
      ...pageHead({
        title: `${label} Case Studies — Real Client Results | Race Digital`,
        description: intro,
        path,
      }),
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            breadcrumbLd([
              { name: "Home", path: "/" },
              { name: "Case studies", path: "/case-studies" },
              { name: label, path },
            ]),
          ),
        },
      ],
    };
  },
  component: CategoryRoute,
});

function CategoryRoute() {
  const { category } = Route.useLoaderData();
  const studies = caseStudiesInCategory(category);

  return (
    <PageShell>
      <PageHero
        eyebrow={`case studies · ${category.label}`}
        title={category.title}
        accent={category.accent}
        intro={category.intro}
        bullets={[
          `${studies.length} ${studies.length === 1 ? "case study" : "case studies"} in this category`,
          "Numbers taken from the client's own analytics",
          "Problem, strategy and result — in that order",
        ]}
        aside="No vanity metrics. If a channel didn't work, we say so."
      />

      <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-8 md:py-28">
        <CaseStudyCategoryNav active={category.slug} />
        <div className="mt-10">
          {studies.length ? (
            <CaseStudyList studies={studies} />
          ) : (
            <p className="border-t border-border py-10 text-muted-foreground">
              New {category.label} case studies are on the way.
            </p>
          )}
        </div>

        {category.serviceSlug && (
          <Link
            to="/services/$slug"
            params={{ slug: category.serviceSlug }}
            className="pill group mt-12 inline-flex"
          >
            Explore our {category.label} service
            <span className="pill-chip group-hover:translate-x-0.5">
              <ChevronRight className="size-4" strokeWidth={2.4} />
            </span>
          </Link>
        )}
      </section>

      <FinalCta />
    </PageShell>
  );
}

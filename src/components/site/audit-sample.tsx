import { Link } from "@tanstack/react-router";

// Findings from IceBeanie's own site audit, 24-25 October 2024, shared with their permission.
// Written in the past tense because the site has changed since.
const plan = [
  {
    when: "Fix first",
    items: [
      {
        found: "Health.com and Wikipedia were linking to pages that no longer existed",
        fix: "Redirect the 6 dead addresses to the right live pages",
      },
      {
        found:
          "2 old product pages that used to bring in traffic showed \u201cpage not found\u201d",
        fix: "Send visitors to the current product",
      },
    ],
  },
  {
    when: "Fix next",
    items: [
      {
        found: "15 pages in the sitemap had no links from the rest of the site",
        fix: "Link to the useful ones and remove the rest",
      },
      {
        found: "6 main pages had no description for Google to show",
        fix: "Write one for each page",
      },
    ],
  },
];

/** A real audit condensed to one page, shown next to the free audit offer. */
export function AuditSample({ className = "" }: { className?: string }) {
  return (
    <figure className={className}>
      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-border pb-4">
          <p className="font-display text-xl font-medium tracking-tight">IceBeanie site audit</p>
          <p className="text-sm text-muted-foreground">October 2024</p>
        </div>
        {plan.map((group) => (
          <div key={group.when} className="mt-5">
            <p className="text-sm font-medium text-g-blue-ink">{group.when}</p>
            <ul>
              {group.items.map((item) => (
                <li key={item.found} className="border-b border-border py-3.5 last:border-b-0">
                  <p className="font-medium leading-snug">{item.found}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.fix}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <figcaption className="mt-4 text-sm text-muted-foreground">
        From a real client audit, condensed to one page.{" "}
        <Link
          to="/case-studies/$slug"
          params={{ slug: "icebeanie" }}
          className="tap link-draw font-medium text-foreground"
        >
          Read the IceBeanie case study
        </Link>
      </figcaption>
    </figure>
  );
}

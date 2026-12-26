import { Link } from "@tanstack/react-router";

import { iceBeanieAudit } from "@/lib/icebeanie-audit";

/** A real audit condensed to one page, shown next to the free audit offer. */
export function AuditSample({ className = "" }: { className?: string }) {
  return (
    <figure className={className}>
      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
        <div className="border-b border-border pb-4">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <p className="font-display text-xl font-medium tracking-tight">
              IceBeanie technical site audit
            </p>
            <p className="text-sm text-muted-foreground">October 2024</p>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Done in the first week of a three-month Google Ads, SEO and website project.
          </p>
        </div>
        {iceBeanieAudit.map((group) => (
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
        <div className="mt-2 rounded-xl bg-secondary p-4 sm:p-5">
          <p className="text-sm font-medium text-g-blue-ink">What happened next</p>
          <p className="mt-1.5 leading-relaxed">
            We rebuilt their Google Ads and improved the website and SEO alongside. Return on ad
            spend went from 91% in October to 218% in December.
          </p>
          <Link
            to="/case-studies/$slug"
            params={{ slug: "icebeanie" }}
            className="tap link-draw mt-3 inline-block text-sm font-medium"
          >
            See the full IceBeanie project →
          </Link>
        </div>
      </div>
      <figcaption className="mt-4 text-sm text-muted-foreground">
        From a real client audit, condensed to one page.
      </figcaption>
    </figure>
  );
}

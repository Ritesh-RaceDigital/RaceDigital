import { ChevronRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { CHIP_PRIMARY, PILL_PRIMARY } from "./audit-link";
import { AuditSample } from "./audit-sample";
import { Reveal } from "./reveal";

/**
 * `sampleOnPhone` also shows the audit sample on small screens. Used on the homepage only.
 * `showSample` is off on the IceBeanie case study, which already lists the same findings.
 */
export function FinalCta({
  sampleOnPhone = false,
  showSample = true,
}: {
  sampleOnPhone?: boolean;
  showSample?: boolean;
}) {
  return (
    <section className="px-3 py-16 md:px-5 md:py-24">
      <Reveal className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[2.5rem] bg-secondary px-7 py-14 sm:px-16 sm:py-28 md:rounded-[3rem]">
        <div
          className={`relative grid items-center gap-14 lg:gap-10 ${showSample ? "lg:grid-cols-2" : ""}`}
        >
          {/* Left: copy */}
          <div className={showSample ? undefined : "flex flex-col items-center text-center"}>
            <h2 className="display-lg max-w-[16ch]">
              Ready to see where the money is quietly leaking?
            </h2>
            <p className="mt-8 max-w-lg leading-relaxed text-muted-foreground">
              Half a day inside your ad accounts and website, a one-page plan, and a straight answer
              on whether you need us at all.
            </p>
            <div
              className={`mt-11 flex flex-wrap items-center gap-4 ${showSample ? "" : "justify-center"}`}
            >
              <Link to="/contact" className={`pill group ${PILL_PRIMARY}`}>
                Get your free audit
                <span className={`pill-chip ${CHIP_PRIMARY} group-hover:translate-x-0.5`}>
                  <ChevronRight className="size-4" strokeWidth={2.4} />
                </span>
              </Link>
              <Link
                to="/case-studies"
                className="link-draw px-2 py-3 text-sm font-medium text-muted-foreground"
              >
                View portfolio
              </Link>
            </div>
          </div>

          {showSample && <AuditSample className={sampleOnPhone ? "" : "hidden lg:block"} />}
        </div>
      </Reveal>
    </section>
  );
}

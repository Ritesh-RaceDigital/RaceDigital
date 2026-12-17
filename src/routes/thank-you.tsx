import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight, MessageCircle } from "lucide-react";

import { PageShell } from "@/components/site/page-shell";
import { SITE_URL } from "@/lib/seo";

const CALENDLY = "https://calendly.com/ritesh-p-racedigital/30min";

export const Route = createFileRoute("/thank-you")({
  head: () => ({
    meta: [
      { title: "Thank you | Race Digital" },
      { name: "description", content: "Your free audit request has been received." },
      { name: "robots", content: "noindex, nofollow" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/thank-you` }],
  }),
  component: ThankYou,
});

function ThankYou() {
  return (
    <PageShell>
      <section className="bg-paper-deep">
        <div className="mx-auto max-w-3xl px-5 py-28 md:py-36">
          <p className="tag text-g-blue-ink">received</p>
          <h1 className="display-lg mt-6">Thank you. Your free audit request is in.</h1>
          <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">
            A strategist will reply within one working day (Mon–Sat, 10am to 7pm IST). In a hurry,
            pick one of these.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href={CALENDLY} className="pill group" rel="noopener">
              Book a 30-minute call
              <span className="pill-chip group-hover:translate-x-0.5">
                <ChevronRight className="size-4" strokeWidth={2.4} />
              </span>
            </a>
            <a
              href="https://wa.me/916353663006"
              target="_blank"
              rel="noreferrer"
              className="pill group bg-card"
            >
              <MessageCircle className="size-4" strokeWidth={1.8} />
              WhatsApp us
            </a>
          </div>
          <p className="mt-14 text-sm text-muted-foreground">
            While you wait, read{" "}
            <Link to="/case-studies" className="link-draw font-medium text-foreground">
              how we have grown other businesses
            </Link>
            .
          </p>
        </div>
      </section>
    </PageShell>
  );
}

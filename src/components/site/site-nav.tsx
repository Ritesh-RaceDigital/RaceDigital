import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";

import { AuditLink } from "./audit-link";
import { Logo } from "./logo";
import {
  getService,
  OUTSOURCE_GUIDE,
  outsourceChildren,
  serviceGroups,
} from "@/lib/services-content";

const pageLinks = [
  { label: "Services", to: "/services" as const },
  { label: "About", to: "/about" as const },
  { label: "Industries", to: "/industries" as const },
  { label: "Team", to: "/team" as const },
  { label: "Case studies", to: "/case-studies" as const },
  { label: "Blog", to: "/blog" as const },
];


const homeLinks = [{ label: "Process", hash: "method" }];

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const onHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const homeHref = (hash: string) => (onHome ? `#${hash}` : `/#${hash}`);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-border bg-background/90 backdrop-blur-md" : "bg-background"
      }`}
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-3.5 md:px-8">
        <Link to="/" className="min-w-0">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {/* Not positioned, so the panel lines up with the header, not this link. The padding
              keeps the pointer inside the group on its way down to the panel. */}
          <div className="group -my-8 py-8">
            <Link
              to="/services"
              className="link-draw text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Services
            </Link>
            <div className="invisible absolute inset-x-0 top-full z-50 mx-auto max-w-[1100px] px-5 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-[0_30px_60px_-40px_rgba(0,0,0,0.45)]">
                <ul className="grid grid-cols-5 gap-x-6 p-7">
                  {serviceGroups.map((g) => (
                    <li key={g.main}>
                      <Link
                        to="/services/$slug"
                        params={{ slug: g.main }}
                        className="block text-[0.95rem] font-bold leading-snug text-foreground transition-colors hover:text-g-blue-ink"
                      >
                        {getService(g.main).nav}
                      </Link>
                      {g.children.length > 0 && (
                        <ul className="mt-3 space-y-2.5">
                          {g.children.map((slug) => (
                            <li key={slug}>
                              <Link
                                to="/services/$slug"
                                params={{ slug }}
                                className="block text-sm leading-snug text-muted-foreground transition-colors hover:text-foreground"
                              >
                                {getService(slug).nav}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
                <div className="border-t border-border bg-paper-deep px-7 py-5">
                  <Link
                    to="/services/$slug"
                    params={{ slug: OUTSOURCE_GUIDE }}
                    className="text-[0.95rem] font-bold text-foreground transition-colors hover:text-g-blue-ink"
                  >
                    Outsource to India: the guide
                  </Link>
                  <ul className="mt-3 flex flex-wrap gap-x-7 gap-y-2.5">
                    {outsourceChildren.map((c) => (
                      <li key={c.slug}>
                        <Link
                          to="/services/$slug"
                          params={{ slug: c.slug }}
                          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <Link
            to="/about"
            className="link-draw text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            About
          </Link>

          <Link
            to="/industries"
            className="link-draw text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Industries
          </Link>

          <Link
            to="/team"
            className="link-draw text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Team
          </Link>

          <Link
            to="/case-studies"
            className="link-draw text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Case studies
          </Link>

          <Link
            to="/blog"
            className="link-draw text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Blog
          </Link>

          {homeLinks.map((l) => (
            <a
              key={l.hash}
              href={homeHref(l.hash)}
              className="link-draw text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}


          <AuditLink
            className="group inline-flex items-center gap-2.5 rounded-full bg-g-blue-ink px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-16px_var(--g-blue)]"
          >
            Get your free audit
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </AuditLink>
        </nav>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="flex size-10 shrink-0 flex-col items-center justify-center gap-1.5 rounded-full border border-border lg:hidden"
        >
          <span
            className={`h-px w-4 bg-foreground transition-transform ${open ? "translate-y-[3px] rotate-45" : ""}`}
          />
          <span
            className={`h-px w-4 bg-foreground transition-transform ${open ? "-translate-y-[3px] -rotate-45" : ""}`}
          />
        </button>
      </div>

      {open && (
        <div className="max-h-[80vh] overflow-y-auto border-t border-border bg-background px-5 pb-6 pt-2 lg:hidden">
          {pageLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="block border-b border-border py-3 font-display text-2xl font-extrabold"
            >
              {l.label}
            </Link>
          ))}
          <ul className="border-b border-border py-3">
            {[
              ...serviceGroups.map((g) => ({
                slug: g.main,
                label: getService(g.main).nav,
                items: g.children.map((slug) => ({ slug, label: getService(slug).nav })),
              })),
              {
                slug: OUTSOURCE_GUIDE,
                label: "Outsource to India: the guide",
                items: outsourceChildren,
              },
            ].map((g) => (
              <li key={g.slug} className="py-1">
                <Link
                  to="/services/$slug"
                  params={{ slug: g.slug }}
                  className="block py-2 text-sm font-semibold text-foreground"
                >
                  {g.label}
                </Link>
                {g.items.length > 0 && (
                  <ul className="border-l border-border pl-4">
                    {g.items.map((c) => (
                      <li key={c.slug}>
                        <Link
                          to="/services/$slug"
                          params={{ slug: c.slug }}
                          className="block py-2 text-sm text-muted-foreground"
                        >
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          {homeLinks.map((l) => (
            <a
              key={l.hash}
              href={homeHref(l.hash)}
              onClick={() => setOpen(false)}
              className="block border-b border-border py-3 font-display text-2xl font-extrabold"
            >
              {l.label}
            </a>
          ))}
          <AuditLink
            onClick={() => setOpen(false)}
            className="mt-5 block rounded-full bg-g-blue-ink py-3.5 text-center text-sm font-semibold text-white"
          >
            Get your free audit
          </AuditLink>
        </div>
      )}
    </header>
  );
}

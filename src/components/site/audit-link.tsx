import type { ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";

/** id of the enquiry form in <Contact />. */
export const AUDIT_FORM_ID = "audit-form";

/** Add to "pill group" for the solid primary button, and to its "pill-chip" for the matching chip. */
export const PILL_PRIMARY =
  "border-g-blue-ink bg-g-blue-ink text-white hover:border-g-red hover:bg-g-red";
export const CHIP_PRIMARY = "bg-white text-g-blue-ink";

/** "Get your free audit" link: opens the contact page, or scrolls to the form when already on it. */
export function AuditLink({
  className,
  onClick,
  children,
}: {
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}) {
  const onContact = useRouterState({
    select: (s) => s.location.pathname.replace(/\/+$/, "") === "/contact",
  });
  if (onContact) {
    return (
      <a href={`#${AUDIT_FORM_ID}`} className={className} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <Link to="/contact" className={className} onClick={onClick}>
      {children}
    </Link>
  );
}

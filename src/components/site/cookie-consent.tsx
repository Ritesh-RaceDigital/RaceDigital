import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";

import { getStoredConsent, setConsent } from "@/lib/consent";

/**
 * Cookie banner. "Accept all" and "Reject all" are the same size, weight and prominence on
 * purpose. "Choose" opens per-category switches. Reopened from the footer "Cookie preferences".
 */
export function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [custom, setCustom] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const stored = getStoredConsent();
    if (!stored) setOpen(true);
    else {
      setAnalytics(stored.analytics);
      setMarketing(stored.marketing);
    }
    const reopen = () => {
      const s = getStoredConsent();
      setAnalytics(s?.analytics ?? false);
      setMarketing(s?.marketing ?? false);
      setCustom(true);
      setOpen(true);
    };
    window.addEventListener("rd-consent-open", reopen);
    return () => window.removeEventListener("rd-consent-open", reopen);
  }, []);

  const save = (a: boolean, m: boolean) => {
    setConsent({ analytics: a, marketing: m });
    setOpen(false);
    setCustom(false);
  };

  if (!open) return null;

  const btn =
    "min-h-11 flex-1 rounded-full border-2 border-foreground px-5 py-2.5 font-display text-sm font-semibold transition-colors hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2";

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-title"
      className="fixed inset-x-3 bottom-3 z-[100] mx-auto max-w-2xl rounded-2xl border border-border bg-background p-5 shadow-2xl md:bottom-5 md:p-6"
    >
      <h2 id="cookie-title" className="font-display text-base font-extrabold">
        Your privacy choices
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        We use cookies to measure how the site is used and, if you allow it, to measure our
        advertising. Essential functions work without them. See the{" "}
        <Link to="/privacy-policy" className="underline">
          Privacy Policy
        </Link>
        .
      </p>

      {custom && (
        <div className="mt-4 space-y-3 text-sm">
          <p className="flex items-center justify-between gap-4 opacity-70">
            <span>
              <strong>Essential</strong>: always on, needed for the site to work.
            </span>
            <span className="text-xs uppercase tracking-wider">Always on</span>
          </p>
          <label className="flex items-center justify-between gap-4">
            <span>
              <strong>Analytics</strong>: anonymous usage statistics.
            </span>
            <input
              type="checkbox"
              checked={analytics}
              onChange={(e) => setAnalytics(e.target.checked)}
              className="size-5 accent-g-blue"
            />
          </label>
          <label className="flex items-center justify-between gap-4">
            <span>
              <strong>Marketing</strong>: advertising measurement.
            </span>
            <input
              type="checkbox"
              checked={marketing}
              onChange={(e) => setMarketing(e.target.checked)}
              className="size-5 accent-g-blue"
            />
          </label>
        </div>
      )}

      <div className="mt-5 flex flex-wrap gap-3">
        <button type="button" className={btn} onClick={() => save(false, false)}>
          Reject all
        </button>
        <button type="button" className={btn} onClick={() => save(true, true)}>
          Accept all
        </button>
        {custom ? (
          <button type="button" className={btn} onClick={() => save(analytics, marketing)}>
            Save choices
          </button>
        ) : (
          <button type="button" className={btn} onClick={() => setCustom(true)}>
            Choose
          </button>
        )}
      </div>
    </div>
  );
}

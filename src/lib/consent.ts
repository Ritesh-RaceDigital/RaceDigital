/**
 * Consent + Google Tag Manager loader (GTM-PH78DC3X). Runs once, from the root route, in the browser.
 *
 * Google Consent Mode v2:
 *  - Defaults are set to "denied" BEFORE the container loads (EEA/UK/CH-style strict default for
 *    every visitor; simplest and safest).
 *  - The visitor's saved choice (localStorage) is applied with a consent "update".
 *  - Accept all / Reject all / per-category choices call setConsent(), which pushes an update.
 *
 * GTM itself still loads deferred (first interaction or 3.5 s after load). With denied consent it
 * sends cookieless pings only; tags that need consent wait for the update.
 *
 * This file replaces the old inline loader in __root.tsx so the site needs no inline script
 * (strict CSP, see src/server.ts).
 */
export type ConsentChoice = { analytics: boolean; marketing: boolean; ts: number };

const KEY = "rd_consent_v1";
const GTM_ID = "GTM-PH78DC3X";

type GtagArgs = unknown[];

function gtag(...args: GtagArgs) {
  window.dataLayer = window.dataLayer || [];
  // Google's format: the dataLayer must receive the `arguments` object, not an array.
  (function (..._a: unknown[]) {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  })(...args);
}

export function getStoredConsent(): ConsentChoice | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const v = JSON.parse(raw) as ConsentChoice;
    return typeof v.analytics === "boolean" && typeof v.marketing === "boolean" ? v : null;
  } catch {
    return null;
  }
}

function applyConsent(c: { analytics: boolean; marketing: boolean }) {
  const a = c.analytics ? "granted" : "denied";
  const m = c.marketing ? "granted" : "denied";
  gtag("consent", "update", {
    analytics_storage: a,
    ad_storage: m,
    ad_user_data: m,
    ad_personalization: m,
  });
}

/** Saves the visitor's choice and tells Google. Dispatches an event so the banner can react. */
export function setConsent(c: { analytics: boolean; marketing: boolean }) {
  const choice: ConsentChoice = { ...c, ts: Date.now() };
  try {
    localStorage.setItem(KEY, JSON.stringify(choice));
  } catch {
    /* private mode: choice lasts for this page view only */
  }
  applyConsent(choice);
  window.dispatchEvent(new CustomEvent("rd-consent-changed", { detail: choice }));
}

/** Reopens the banner (used by the footer "Cookie preferences" link). */
export function openConsentPreferences() {
  window.dispatchEvent(new CustomEvent("rd-consent-open"));
}

let started = false;

export function initConsentAndGtm() {
  if (started || typeof window === "undefined") return;
  started = true;

  gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    functionality_storage: "denied",
    personalization_storage: "denied",
    security_storage: "granted",
    wait_for_update: 500,
  });
  const stored = getStoredConsent();
  if (stored) applyConsent(stored);

  let loaded = false;
  const events = ["pointerdown", "keydown", "scroll", "touchstart"] as const;
  const load = () => {
    if (loaded) return;
    loaded = true;
    events.forEach((e) => window.removeEventListener(e, load));
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
    document.head.appendChild(s);
  };
  events.forEach((e) => window.addEventListener(e, load, { once: true, passive: true }));
  const arm = () => window.setTimeout(load, 3500);
  if (document.readyState === "complete") arm();
  else window.addEventListener("load", arm, { once: true });
}

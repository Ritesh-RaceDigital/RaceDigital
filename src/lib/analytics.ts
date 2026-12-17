/**
 * dataLayer events for Google Tag Manager (GTM-PH78DC3X).
 *
 * Events pushed (all lower_snake_case, one push per user action):
 *   form_submit      { form_name, interest }          contact form accepted by the API
 *   call_click       { link_url, link_text }          any tel: link
 *   whatsapp_click   { link_url, link_text }          any wa.me / whatsapp link
 *   calendly_click   { link_url, link_text }          any calendly.com link
 *   email_click      { link_url, link_text }          any mailto: link
 *
 * The dataLayer array is created here if GTM has not loaded yet (GTM is deferred to first
 * interaction), so events queue and are processed as soon as the container starts.
 */
type DataLayerEvent = { event: string; [key: string]: unknown };

declare global {
  interface Window {
    dataLayer?: DataLayerEvent[];
  }
}

export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}

function classify(href: string): string | null {
  const h = href.toLowerCase();
  if (h.startsWith("tel:")) return "call_click";
  if (h.startsWith("mailto:")) return "email_click";
  if (h.includes("wa.me/") || h.includes("api.whatsapp.com") || h.includes("whatsapp.com/send"))
    return "whatsapp_click";
  if (h.includes("calendly.com")) return "calendly_click";
  return null;
}

/** One delegated listener covers every present and future link, so new pages need no extra code. */
export function installClickTracking(): () => void {
  const onClick = (e: MouseEvent) => {
    const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
    if (!a) return;
    const event = classify(a.getAttribute("href") ?? "");
    if (!event) return;
    track(event, {
      link_url: a.href,
      link_text: (a.textContent ?? "").trim().replace(/\s+/g, " ").slice(0, 80),
    });
  };
  document.addEventListener("click", onClick, { capture: true });
  return () => document.removeEventListener("click", onClick, { capture: true });
}

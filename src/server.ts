import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

/**
 * Content-Security-Policy with a per-request nonce: no 'unsafe-inline' for scripts.
 * Inline scripts are only the framework's hydration scripts, which carry the nonce
 * (see src/router.tsx). Everything else is an external file from our own origin, plus GTM/GA.
 * Styles keep 'unsafe-inline' (React style attributes); this does not allow script execution.
 */
function buildCsp(nonce: string): string {
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' https://www.googletagmanager.com`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https:",
    "font-src 'self' data:",
    "connect-src 'self' https://api.web3forms.com https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com",
    "form-action 'self' https://api.web3forms.com",
    "frame-src https://www.googletagmanager.com",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "object-src 'none'",
    "upgrade-insecure-requests",
  ].join("; ");
}

function newNonce(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin);
}

// Lovable's MCP/debug endpoints are not used by the public site; hide them in production.
const BLOCKED_PATH = /^\/(mcp|\.mcp|\.well-known\/oauth-protected-resource)(\/|$)/;

// Legacy / duplicate URLs → the one canonical address (301). Keeps Google from indexing both.
const LEGACY_REDIRECTS: Record<string, string> = {
  "/seo": "/services/seo",
  "/ppc": "/services/ppc",
  "/services/ppc-services-ahmedabad": "/services/ppc",
  "/paid-social-ads": "/services/paid-social-ads",
  "/content-marketing": "/services/content-marketing",
  "/link-building": "/services/link-building",
  "/web-design": "/services/web-design",
  "/e-commerce-custom-web-design": "/services/web-design",
  "/creative": "/services",
  "/reputation-management": "/services",
  "/about-us": "/about",
  "/portfolio": "/case-studies",
  "/case-studies/puregym": "/case-studies/category/meta-ads",
  "/case-studies/brooklyn-fitboxing": "/case-studies/category/meta-ads",
  "/case-studies/origin-property": "/case-studies/category/meta-ads",
  "/services/website-development": "/services/web-design",
  "/services/google-ads": "/services/ppc",
  "/blog/seo-checklist-for-ahmedabad-businesses": "/blog/local-seo-checklist",
  "/home-2": "/",
  "/category/seo": "/blog",
  "/case-studies/$slug": "/case-studies",
  "/case-studies/category/$category": "/case-studies",
  // Case study PDFs were removed from the site; old links go to the web version.
  "/case-studies/google-ads-case-study-albionshire-diagnostics.pdf":
    "/case-studies/google-ads-albionshire",
  "/case-studies/google-ad-grants-case-study-american-go-foundation.pdf":
    "/case-studies/google-ad-grants-american-go-foundation",
  "/case-studies/meta-ads-case-study-vintage-classic-car-hire.pdf":
    "/case-studies/meta-ads-vintage-classic-car-hire",
  "/case-studies/wordpress-malware-recovery-case-study-hospitality-woodworking.pdf":
    "/case-studies/wordpress-malware-recovery",
  "/case-studies/search-and-ai-visibility-audit-case-study-adventure-tour-operator.pdf":
    "/case-studies/search-ai-visibility-audit",
};

// Leftovers of the old WordPress install, plus spam URLs that never belonged to this site. 410 tells
// Google they are gone for good, so it stops re-checking them. Do not redirect these to the homepage.
const GONE_PATH =
  /^\/(wp-(admin|json|content|includes)(\/|$)|wp-[^/]*\.php$|item\/|page\/top_new_sellers$|category\/(blogging|wordpress)(\/|$)|sign_up\/?$|search\/?$|samle\/?$|\*$)/;

/** Returns a 301 when the path has a trailing slash or is a legacy URL; otherwise null. */
function canonicalRedirect(request: Request): Response | null {
  const url = new URL(request.url);
  if (request.method !== "GET" && request.method !== "HEAD") return null;
  // www → apex, permanently (a host-level redirect with a 307 is overridden by the host config).
  if (url.hostname === "www.racedigital.in") {
    url.hostname = "racedigital.in";
    url.protocol = "https:";
    return new Response(null, { status: 301, headers: { location: url.toString() } });
  }
  const path = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, "") : url.pathname;
  const target = LEGACY_REDIRECTS[path] ?? path;
  if (target === url.pathname) return null;
  url.pathname = target;
  return new Response(null, { status: 301, headers: { location: url.toString() } });
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      if (GONE_PATH.test(new URL(request.url).pathname)) {
        return new Response("This page no longer exists. Visit https://racedigital.in/", {
          status: 410,
          headers: { "content-type": "text/plain; charset=utf-8", "x-robots-tag": "noindex" },
        });
      }
      const redirect = canonicalRedirect(request);
      if (redirect) return redirect;
      if (import.meta.env.PROD && BLOCKED_PATH.test(new URL(request.url).pathname)) {
        return new Response("Not found", { status: 404, headers: { "content-type": "text/plain" } });
      }
      const handler = await getServerEntry();
      const nonce = newNonce();
      // Never trust a client-supplied value: overwrite. (Mutated in place; the runtime's request
      // object is not always a plain Request, so it cannot be cloned safely.)
      request.headers.set("x-csp-nonce", nonce);
      const response = await handler.fetch(request, env, ctx);
      const normalized = await normalizeCatastrophicSsrResponse(response);
      if ((normalized.headers.get("content-type") ?? "").includes("text/html")) {
        const out = new Response(normalized.body, normalized);
        out.headers.set("Content-Security-Policy", buildCsp(nonce));
        return out;
      }
      return normalized;
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};

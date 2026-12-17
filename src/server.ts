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

// Lovable's MCP/debug endpoints are not used by the public site; hide them in production.
const BLOCKED_PATH = /^\/(mcp|\.mcp|\.well-known\/oauth-protected-resource)(\/|$)/;

// Legacy / duplicate URLs → the one canonical address (301). Keeps Google from indexing both.
const LEGACY_REDIRECTS: Record<string, string> = {
  "/seo": "/services/seo",
  "/ppc": "/services/ppc-services-ahmedabad",
  "/services/ppc": "/services/ppc-services-ahmedabad",
  "/paid-social-ads": "/services/paid-social-ads",
  "/content-marketing": "/services/content-marketing",
  "/link-building": "/services/link-building",
  "/web-design": "/services/web-design",
  "/e-commerce-custom-web-design": "/services/web-design",
  "/creative": "/services",
  "/reputation-management": "/services",
  "/about-us": "/about",
  "/portfolio": "/case-studies",
};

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
      const redirect = canonicalRedirect(request);
      if (redirect) return redirect;
      if (import.meta.env.PROD && BLOCKED_PATH.test(new URL(request.url).pathname)) {
        return new Response("Not found", { status: 404, headers: { "content-type": "text/plain" } });
      }
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};

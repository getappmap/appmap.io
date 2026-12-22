import { campaignResponse } from "./lib/campaign";
import "./lib/error-capture";

import { env as workersEnv } from "cloudflare:workers";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m as { default?: ServerEntry }).default ?? (m as unknown as ServerEntry),
    );
  }
  return serverEntryPromise;
}

// The legacy Jekyll site (docs, blog, and not-yet-ported pages) is deployed on
// Cloudflare Pages. Any GET/HEAD request this app 404s on is retried against
// that origin, so all pre-existing appmap.io URLs keep working unchanged.
// Preview deploys can override the origin (e.g. to a Pages branch preview)
// with a LEGACY_ORIGIN var; production uses the default.
const DEFAULT_LEGACY_ORIGIN = "https://applandinc-github-io.pages.dev";

function legacyOrigin(env: unknown): string {
  // The nitro cloudflare entry does not pass `env` through to this handler
  // (it arrives undefined in the deployed worker), so fall back to the
  // cloudflare:workers env import, which is populated in both dev and deploy.
  let value = (env as { LEGACY_ORIGIN?: unknown } | undefined)?.LEGACY_ORIGIN;
  if (typeof value !== "string" || value === "") value = workersEnv?.LEGACY_ORIGIN;
  return typeof value === "string" && value !== "" ? value.replace(/\/$/, "") : DEFAULT_LEGACY_ORIGIN;
}

// Pages removed from the legacy site whose URLs must keep working. Keys are
// normalized paths (no trailing slash, no .html suffix); values are the
// replacement location. Prefix rules below handle whole removed sections.
const LEGACY_REDIRECTS: Record<string, string> = {
  // get-appmap.html aliases
  "/download": "/get-appmap",
  "/get-early-access": "/get-appmap",
  "/sign-up-for-updates": "/get-appmap",
  // contact surfaces
  "/contact": "/book-a-demo",
  "/contact/sales": "/book-a-demo",
  "/contact-enterprise-sales": "/enterprise",
  "/talk-to-an-expert": "/book-a-demo",
  "/company/contact-us": "/book-a-demo",
  // company pages folded into /team (the app 301s /company there too)
  "/company/about-appmap": "/team",
  "/company/careers": "/team",
  "/how-it-works": "/features",
  "/company/view-demos": "/features",
  // the old support page; the new site's /support page replaces it (this
  // wins over the legacy site's jekyll redirect stub because it runs first)
  "/appmap/support": "/support",
  // one-off / retired pages
  "/appmap-analysis": "/features",
  "/disrupt": "/",
  "/search": "/",
  // aliases the old home page carried via redirect_from
  "/appmap-framework": "/",
  "/status": "/",
  "/blog/2020/10/14/framework-for-monitoring-end-to-end-code-and-data-flows": "/",
  // retired resources
  "/blog/gallery": "/blog",
  // slack.html was a meta-refresh to the community Slack invite
  "/slack":
    "https://join.slack.com/t/appmap-group/shared_invite/zt-2n67m4fdi-mclN_VDZCKTll8VX5oc7FQ",
};

// The Navie how-to demo pages moved into the blog at their original post
// dates. Handled here (before SSR) so the app's blanket /navie/* ->
// /features route doesn't swallow them.
const NAVIE_HOWTO_DATES: Record<string, string> = {
  "fixing-performance-issues-with-mongodb-in-a-mern-app": "2024/04/06",
  "improve-db-performance-with-a-caching-key-design": "2024/04/06",
  "adding-a-new-feature-to-a-complex-python-application": "2024/04/07",
  "find-and-fix-a-database-performance-issue-in-ruby-on-rails": "2024/04/08",
  "fix-slow-api-endpoints-in-a-fastapi-app-with-navie": "2024/04/09",
  "automate-openapi-publishing-to-swaggerhub": "2024/05/01",
  "using-appmap-and-smartbear-to-fail-a-ci-build-with-api-differences": "2024/05/01",
  "using-appmap-diagrams-to-learn-how-unfamiliar-code-works": "2024/05/02",
  "visualize-java-spring-application-behavior-in-vs-code": "2024/05/02",
  "understand-complex-data-flows-and-add-new-features-in-java-spring": "2024/05/06",
  "adding-stripe-integration-to-a-ruby-on-rails-app": "2024/05/22",
};

// Pages this app serves whose legacy .html address should normalize to the
// extensionless route (e.g. /pricing.html -> /pricing).
const HTML_TO_ROUTE = new Set(["/pricing", "/get-appmap", "/security"]);

// Legacy pages that still live on the old site but are shadowed by an app
// route (the app 301s all of /company/* to /team, which would beat the 404
// fallback). These proxy straight through instead.
// /company/brand-assets stays on the legacy site pending an owner decision.
const LEGACY_PASSTHROUGH = new Set(["/company/brand-assets"]);

function normalizeLegacyPath(pathname: string): string {
  let path = pathname.replace(/\.html$/, "");
  if (path.length > 1) path = path.replace(/\/$/, "");
  return path;
}

function legacyRedirectLocation(pathname: string): string | undefined {
  const path = normalizeLegacyPath(pathname);
  const mapped = LEGACY_REDIRECTS[path];
  if (mapped) return mapped;
  if (path.startsWith("/navie/how-to/")) {
    const slug = path.slice("/navie/how-to/".length);
    const date = NAVIE_HOWTO_DATES[slug];
    return date ? `/blog/${date}/${slug}` : "/blog";
  }
  if (path !== pathname && HTML_TO_ROUTE.has(path)) return path;
  // The product feedback form is gone, but IntelliJ plugin builds bundling
  // pre-2024 @appland/components still show a "Send your feedback" sidebar
  // link to it. Send those users to /support, which has a working
  // feedback form (plus Slack and the support email).
  if (path === "/product/feedback" || path.startsWith("/product/feedback/"))
    return "/support";
  // The rest of the /product section (incl. Navie product pages and
  // examples) is retired in favor of the new marketing pages.
  if (path === "/product" || path.startsWith("/product/")) return "/features";
  // Old home-page aliases and retired sections.
  if (path === "/products" || path.startsWith("/products/")) return "/";
  if (["/use-cases/security","/use-cases/regression-testing","/use-cases/financial-services"].includes(path)) return undefined;
  if (path === "/use-cases" || path.startsWith("/use-cases/")) return "/features";
  if (path === "/resources" || path.startsWith("/resources/")) return "/";
  return undefined;
}

function shouldTryLegacyFallback(request: Request, response: Response): boolean {
  if (response.status !== 404) return false;
  if (request.method !== "GET" && request.method !== "HEAD") return false;
  const { pathname } = new URL(request.url);
  // Our own namespaces: a 404 here is a genuine 404, never legacy content.
  return !pathname.startsWith("/marketing-assets/") && !pathname.startsWith("/_server");
}

async function fetchFromLegacySite(request: Request, origin: string): Promise<Response | undefined> {
  const url = new URL(request.url);
  try {
    // redirect: "manual" passes the legacy site's redirects (e.g. Pages'
    // .html-stripping 308s) through to the browser on our own domain.
    const response = await fetch(new Request(origin + url.pathname + url.search, request), {
      redirect: "manual",
    });
    if (response.status === 404) return undefined;

    const location = response.headers.get("location");
    // The origin may send absolute or relative Location headers; resolve
    // either form and rewrite same-origin redirects onto our own domain.
    const resolved = location ? new URL(location, origin) : undefined;
    if (resolved && resolved.origin === new URL(origin).origin) {
      const target = (resolved.pathname || "/") + resolved.search;
      // A redirect that only adds a trailing slash (/blog/post -> /blog/post/)
      // goes to the browser as-is: the slash form is the canonical address
      // (sitemap, canonical tag, internal links), and the worker serves it
      // without the app's slash-stripping redirect (see the fetch handler).
      const addsSlashOnly = resolved.pathname === url.pathname + "/";
      // Other redirects that only add/remove .html (Pages strips .html from
      // docs URLs) serve the target's content directly, so the .html address
      // the docs' canonical tags use keeps returning 200.
      if (
        !addsSlashOnly &&
        normalizeLegacyPath(resolved.pathname) === normalizeLegacyPath(url.pathname)
      ) {
        const followed = await fetch(origin + target, {
          method: request.method,
          redirect: "manual",
        });
        if (followed.status < 300) return followed;
      }
      const headers = new Headers(response.headers);
      headers.set("location", target);
      return new Response(response.body, { status: response.status, headers });
    }
    return response;
  } catch (error) {
    console.error("legacy origin fetch failed", error);
    return undefined;
  }
}

function brandedErrorResponse(): Response {
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isCatastrophicSsrErrorBody(body: string, responseStatus: number): boolean {
  let payload: unknown;
  try {
    payload = JSON.parse(body);
  } catch {
    return false;
  }

  if (!payload || Array.isArray(payload) || typeof payload !== "object") {
    return false;
  }

  const fields = payload as Record<string, unknown>;
  const expectedKeys = new Set(["message", "status", "unhandled"]);
  if (!Object.keys(fields).every((key) => expectedKeys.has(key))) {
    return false;
  }

  return (
    fields.unhandled === true &&
    fields.message === "HTTPError" &&
    (fields.status === undefined || fields.status === responseStatus)
  );
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isCatastrophicSsrErrorBody(body, response.status)) {
    return response;
  }

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return brandedErrorResponse();
}

// Legacy-sitemap entries that must not be indexed, beyond the paths the
// worker redirects (legacyRedirectLocation) — keep in step with
// public/_redirects. Normalized paths, as normalizeLegacyPath returns them.
const SITEMAP_EXCLUDE = new Set([
  // public/_redirects sends these to /benchmarks
  "/blog/2024/06/20/appmap-navie-swe-bench-leader",
  "/blog/2024/06/20/appmap-swe-bench-leader",
]);

// Drop entries that redirect or are excluded, and drop <lastmod> from docs
// entries: Jekyll stamps collection pages with the build time, so their
// lastmod is always "now" and teaches Google to ignore it. Blog lastmod is
// the post date, which is real.
function filterLegacySitemap(xml: string): string {
  return xml.replace(/<url>[\s\S]*?<\/url>\s*/g, (entry) => {
    const loc = entry.match(/<loc>([^<]*)<\/loc>/)?.[1];
    if (!loc) return entry;
    let pathname: string;
    try {
      pathname = new URL(loc).pathname;
    } catch {
      return entry;
    }
    if (legacyRedirectLocation(pathname) || SITEMAP_EXCLUDE.has(normalizeLegacyPath(pathname)))
      return "";
    if (pathname.startsWith("/docs/")) return entry.replace(/\s*<lastmod>[^<]*<\/lastmod>/, "");
    return entry;
  });
}

const HSTS = "max-age=31536000";

// Anti-framing (clickjacking) protection, sent by the worker itself so it
// covers app pages, proxied legacy docs and blog pages, redirects and error
// pages alike. No appmap.io page is meant to be framed, by another site or by
// appmap.io itself. The CSP is appended as its own policy so any policy the
// legacy origin sends is kept: browsers enforce every policy they receive.
// This does not restrict what appmap.io pages embed (that is frame-src), so
// the YouTube, Vimeo and Loom players on our pages keep working.
const FRAME_ANCESTORS = "frame-ancestors 'none'";
const SECURITY_HEADERS: Record<string, string> = {
  "x-frame-options": "DENY",
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin",
  // Only features no appmap.io page uses. Autoplay, fullscreen and the
  // other features the embedded video players need are left alone.
  "permissions-policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
};

function withSecurityHeaders(response: Response, https: boolean): Response {
  // Responses from fetch() have immutable headers; copy before changing.
  const copy = new Response(response.body, response);
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
    // Enforce anti-framing and MIME protection; keep upstream privacy and
    // feature policies intact rather than silently replacing their directives.
    if (name === "x-frame-options" || name === "x-content-type-options" || !copy.headers.has(name))
      copy.headers.set(name, value);
  }
  const csp = copy.headers.get("content-security-policy") ?? "";
  // Only an independent, exact deny policy is sufficient. A substring match
  // can mistake a mixed source list or an ignored duplicate directive for deny.
  if (!csp.split(",").some((policy) => policy.trim() === FRAME_ANCESTORS))
    copy.headers.append("content-security-policy", FRAME_ANCESTORS);
  if (https && !copy.headers.has("strict-transport-security"))
    copy.headers.set("strict-transport-security", HSTS);
  return copy;
}

async function handle(request: Request, env: unknown, ctx: unknown): Promise<Response> {
  const url = new URL(request.url);
  const { pathname } = url;
  // Plain HTTP is never served: one permanent hop to HTTPS. (Cloudflare's
  // "Always Use HTTPS" does the same at the edge, if it's turned on.)
  if (url.protocol === "http:" && url.hostname !== "localhost" && url.hostname !== "127.0.0.1") {
    url.protocol = "https:";
    return new Response(null, { status: 301, headers: { location: url.toString() } });
  }
  if (pathname === "/_campaign") return campaignResponse(request);
  const location = legacyRedirectLocation(pathname);
  if (location) {
    // Preserve campaign attribution and other existing query parameters on
    // internal mapped redirects. Never forward them to third-party targets.
    const target = location.startsWith("/") && !location.startsWith("//")
      ? location + url.search
      : location;
    return new Response(null, { status: 301, headers: { location: target } });
  }
  // The legacy site's sitemap (docs/blog, 200+ URLs), republished under
  // a path the app doesn't own — the app serves its own /sitemap.xml.
  // robots.txt lists both.
  if (pathname === "/sitemap-docs.xml") {
    const legacy = await fetchFromLegacySite(
      new Request(new URL("/sitemap.xml", request.url), request),
      legacyOrigin(env),
    );
    if (legacy && legacy.status === 200) {
      const headers = new Headers(legacy.headers);
      headers.delete("content-length");
      headers.delete("etag");
      headers.delete("content-encoding");
      return new Response(filterLegacySitemap(await legacy.text()), { status: 200, headers });
    }
    if (legacy) return legacy;
  }
  if (LEGACY_PASSTHROUGH.has(normalizeLegacyPath(pathname))) {
    const legacy = await fetchFromLegacySite(request, legacyOrigin(env));
    if (legacy) return legacy;
  }
  const handler = await getServerEntry();
  // Trailing-slash addresses belong to the legacy site (its blog posts and
  // docs folders are canonical with the slash). The app's router would
  // strip the slash with a 307 first, so ask the app about the slash-less
  // path itself: if the app has no such page, serve the legacy page at the
  // slash address with no redirect; if it does, redirect there permanently.
  const isGet = request.method === "GET" || request.method === "HEAD";
  if (isGet && pathname.length > 1 && pathname.endsWith("/")) {
    const stripped = new URL(url);
    stripped.pathname = pathname.replace(/\/+$/, "") || "/";
    const appResponse = await normalizeCatastrophicSsrResponse(
      await handler.fetch(new Request(stripped, request), env, ctx),
    );
    if (shouldTryLegacyFallback(request, appResponse)) {
      const legacy = await fetchFromLegacySite(request, legacyOrigin(env));
      return legacy ?? appResponse;
    }
    if (appResponse.status >= 200 && appResponse.status < 300) {
      return new Response(null, {
        status: 308,
        headers: { location: stripped.pathname + stripped.search },
      });
    }
    return appResponse;
  }
  const response = await handler.fetch(request, env, ctx);
  const normalized = await normalizeCatastrophicSsrResponse(response);
  if (shouldTryLegacyFallback(request, normalized)) {
    const legacy = await fetchFromLegacySite(request, legacyOrigin(env));
    if (legacy) return legacy;
  }
  return normalized;
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    const https = new URL(request.url).protocol === "https:";
    try {
      return withSecurityHeaders(await handle(request, env, ctx), https);
    } catch (error) {
      console.error(error);
      return withSecurityHeaders(brandedErrorResponse(), https);
    }
  },
};

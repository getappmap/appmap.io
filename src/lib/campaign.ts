// Aggregate tagged visits only. Never send URLs, prompt text, IDs or arbitrary UTM values.
const sources = ["linkedin", "buffer", "github", "newsletter"];
const campaigns = ["runtime-review", "ai-code-review", "gold-traces", "other"];
const events = [
  "landing",
  "analyze_copy",
  "gold_copy",
  "other_copy",
  "account_click",
  "key_click",
  "demo_click",
] as const;
const storageKey = "appmap_campaign";

export function campaignResponse(request: Request) {
  if (request.method !== "POST" || request.headers.get("origin") !== new URL(request.url).origin)
    return new Response(null, { status: 403 });
  const event = request.headers.get("x-appmap-event") ?? "";
  const [source, campaign] = (request.headers.get("x-appmap-campaign") ?? "").split("/");
  if (
    !sources.includes(source) ||
    !campaigns.includes(campaign) ||
    !events.some((e) => e === event)
  )
    return new Response(null, { status: 400 });
  console.info({ kind: "appmap_campaign", source, campaign, event });
  return new Response(null, { status: 204 });
}

function optedOut() {
  return (
    navigator.doNotTrack === "1" ||
    ("globalPrivacyControl" in navigator && navigator.globalPrivacyControl)
  );
}

export function campaignEvent(event: (typeof events)[number]) {
  try {
    if (optedOut()) return;
    const tag = sessionStorage.getItem(storageKey);
    if (!tag) return;
    void fetch("/_campaign", {
      method: "POST",
      keepalive: true,
      credentials: "omit",
      referrerPolicy: "no-referrer",
      headers: { "x-appmap-event": event, "x-appmap-campaign": tag },
    }).catch(() => {});
  } catch {
    // A disabled storage API must never interrupt copying or navigation.
  }
}

export function captureCampaign() {
  if (optedOut()) return;
  const params = new URLSearchParams(location.search);
  const source = params.get("utm_source")?.toLowerCase();
  const campaign = params.get("utm_campaign")?.toLowerCase() ?? "";
  try {
    if (source && sources.includes(source)) {
      const tag = source + "/" + (campaigns.includes(campaign) ? campaign : "other");
      if (sessionStorage.getItem(storageKey) !== tag) {
        sessionStorage.setItem(storageKey, tag);
        campaignEvent("landing");
      }
    } else if (params.has("utm_source")) sessionStorage.removeItem(storageKey);
  } catch {
    return;
  }

  function follow(e: MouseEvent) {
    const link = e.target instanceof Element && e.target.closest("a[href]");
    if (!(link instanceof HTMLAnchorElement)) return;
    const url = new URL(link.href);
    if (url.origin === "https://getappmap.com")
      campaignEvent(url.pathname === "/api_keys/new" ? "key_click" : "account_click");
    if (url.origin === location.origin && url.pathname === "/book-a-demo")
      campaignEvent("demo_click");
  }
  document.addEventListener("click", follow, true);
  return () => document.removeEventListener("click", follow, true);
}

import { createServerFn } from "@tanstack/react-start";
import { getCookie, setCookie, setResponseHeader } from "@tanstack/react-start/server";
import { createFileRoute } from "@tanstack/react-router";

import { Header } from "@/components/layout/Header";
import { HomeHero } from "@/components/sections/home/HomeHero";
import { BranchingWorkflow } from "@/components/sections/home/BranchingWorkflow";
import { ReviewLoop } from "@/components/sections/home/ReviewLoop";
import { PainStats } from "@/components/sections/home/PainStats";
import { BeforeMerge } from "@/components/sections/shared/BeforeMerge";

import { TrustBar } from "@/components/sections/home/TrustBar";
import { ReviewWhatAIDid } from "@/components/sections/home/ReviewWhatAIDid";
import { BehavioralReview } from "@/components/sections/home/BehavioralReview";
import { Reviews } from "@/components/sections/home/Reviews";
import { HowItWorksReveal } from "@/components/sections/home/HowItWorksReveal";
import { ClosingCTA } from "@/components/sections/home/ClosingCTA";
import { BenchmarkStrip } from "@/components/sections/home/BenchmarkStrip";
import { HomeNarrativeB } from "@/components/sections/home/HomeNarrativeB";
import { EnterpriseStrip } from "@/components/sections/home/EnterpriseStrip";

const title = "AppMap | See, review and fix code behavior before you ship";
const description =
  "Give your coding agent recorded calls and queries behind a change. Understand the risks with clear findings and diagrams, then keep what you learned with the code.";

// Resolve before SSR so the first paint and hydration agree. Explicit campaign
// links take precedence without overwriting a visitor's random assignment.
const assignHomepage = createServerFn({ method: "GET" }).handler((): "A" | "B" => {
  setResponseHeader("Cache-Control", "private, no-store");
  const saved = getCookie("appmap_home_v1");
  if (saved === "A" || saved === "B") return saved;
  const variant = Math.random() < 0.5 ? "A" : "B";
  setCookie("appmap_home_v1", variant, {
    path: "/",
    secure: true,
    httpOnly: true,
    sameSite: "lax",
  });
  return variant;
});

export const Route = createFileRoute("/")({
  loaderDeps: ({ search }) => ({ hero: search.hero }),
  loader: async ({ deps }) => deps.hero ?? (await assignHomepage()),
  validateSearch: (search: Record<string, unknown>): { hero?: "A" | "B" } =>
    search.hero === "A" || search.hero === "B" ? { hero: search.hero } : {},
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://appmap.io/" },
      { property: "og:locale", content: "en_US" },
      { property: "og:image", content: "https://appmap.io/marketing-assets/og/og-card.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content:
          "Code changes outrun our understanding. See how every change behaves before it merges.",
      },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://appmap.io/marketing-assets/og/og-card.png" },
      {
        name: "twitter:image:alt",
        content:
          "Code changes outrun our understanding. See how every change behaves before it merges.",
      },
    ],
    links: [{ rel: "canonical", href: "https://appmap.io/" }],

    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "AppMap",
          applicationCategory: "DeveloperApplication",
          operatingSystem: "Windows, macOS, Linux",
          description,
          offers: [
            {
              "@type": "Offer",
              name: "Community",
              price: "0",
              priceCurrency: "USD",
              description: "Free for eligible users. See the pricing page for eligibility.",
            },
            {
              "@type": "Offer",
              name: "Team",
              price: "15",
              priceCurrency: "USD",
              description:
                "Priority support at $15 per developer per month. See the pricing page for eligibility. Same core product as Community, with no feature gates.",
            },
            {
              "@type": "Offer",
              name: "Enterprise",
              priceCurrency: "USD",
              description:
                "Required for centrally managed deployment in your environment. Contact us for organizational rollout, controls, and support.",
            },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "AppMap",
          url: "https://appmap.io",
          sameAs: ["https://github.com/getappmap", "https://twitter.com/getappmap"],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  const heroVariant = Route.useLoaderData();

  return (
    <div className="min-h-screen bg-[#0d0a1a]">
      <Header hero={heroVariant} />
      <main data-homepage-variant={heroVariant}>
        <HomeHero variant={heroVariant} />
        {heroVariant === "B" ? (
          <HomeNarrativeB />
        ) : (
          <>
            <section className="border-t border-b border-[#2c2353] bg-[#0d0a1a] px-4 py-12 sm:px-6 sm:py-16">
              <div className="mx-auto max-w-[1120px]">
                <h2 className="max-w-[760px] text-[24px] font-extrabold leading-tight tracking-[-0.7px] text-[#f2effb] sm:text-[32px]">
                  Keep understanding with the code.
                </h2>
                <p className="mt-3 max-w-[760px] text-[15.5px] leading-[1.6] text-[#a99fc7] sm:text-[16.5px]">
                  Keep useful tests, selected recordings, and reviewed findings with the code.
                  Developers and agents can revisit the same behavior and build on what the team
                  already learned.
                </p>
                <div className="mt-6">
                  <BranchingWorkflow />
                </div>
              </div>
            </section>
            <PainStats />
            <EnterpriseStrip />
            <BeforeMerge />
            <Reviews />
            <ReviewLoop />
            <ReviewWhatAIDid />
            <BenchmarkStrip />
            <TrustBar />
            <HowItWorksReveal />
            <BehavioralReview />
          </>
        )}
        <ClosingCTA hero={heroVariant} />
      </main>
    </div>
  );
}

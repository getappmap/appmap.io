import { createFileRoute } from "@tanstack/react-router";

import { Header } from "@/components/layout/Header";
import { HomeHero } from "@/components/sections/home/HomeHero";
import { UseCaseLinks } from "@/components/sections/shared/BeforeMerge";

import { EnterpriseStrip } from "@/components/sections/home/EnterpriseStrip";

const title = "AppMap | Independent Runtime Verification for AI-Generated Code";
const description =
  "Review AI-generated code with before-and-after runtime recordings. See security risks and unexpected behavior in a visual report before you merge.";

export const Route = createFileRoute("/")({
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
        content: "AppMap runtime verification for AI-generated code",
      },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://appmap.io/marketing-assets/og/og-card.png" },
      {
        name: "twitter:image:alt",
        content: "AppMap runtime verification for AI-generated code",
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
              description: "Free for personal, noncommercial use, including student coursework.",
            },
            {
              "@type": "Offer",
              name: "Pro",
              price: "15",
              priceCurrency: "USD",
              description:
                "Professional use and priority support for $15 per developer per month. Buy one seat or many.",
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
  return (
    <div className="min-h-screen bg-[#0d0a1a]">
      <Header hero="B" />
      <main>
        <HomeHero />
        <EnterpriseStrip
          heading="Focus human review on the changes that matter."
          body="AppMap traces the same request before and after a fix. Here, a save reported success even though it deleted two existing sections. After the fix, the same request is rejected and both sections stay intact."
        />
        <div id="before-merge" className="px-6 py-10">
          <UseCaseLinks />
        </div>
        <section className="border-t border-b border-[#2c2353] bg-[#0d0a1a] px-4 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-[1120px]">
            <div className="mt-6 rounded-2xl border border-[#383054] bg-[#191431] p-5 sm:p-6">
              <h2 className="text-xl font-bold text-[#f2effb]">
                How runtime evidence affected debugging costs
              </h2>
              <dl className="mt-4 grid gap-5 sm:grid-cols-2">
                <div>
                  <dt className="text-3xl font-extrabold text-[#ff78bf]">≈70% lower cost</dt>
                  <dd className="mt-2 text-[#e2def2]">
                    In our two-defect study, Haiku with AppMap traces cost about 70% less than
                    Sonnet with source alone. Both achieved a 100% verified fix rate.
                  </dd>
                </div>
                <div>
                  <dt className="text-3xl font-extrabold text-[#ff78bf]">100% vs. 28%</dt>
                  <dd className="mt-2 text-[#e2def2]">
                    Root-cause accuracy with traces versus source alone under a three-tool-call
                    limit.
                  </dd>
                </div>
              </dl>
              <p className="mt-4 text-sm leading-relaxed text-[#bbb2d4]">
                AppMap’s internal benchmark measured debugging costs for two defects. Results may
                vary by task and model. The accuracy test covered two problems across 256 runs.
              </p>
              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-[#ff93ce]">
                <a className="hover:underline" href="/benchmarks">
                  Explore the AppMap benchmark →
                </a>
                <a className="hover:underline" href="/research/runtime-rca">
                  Review the methodology →
                </a>
              </div>
            </div>
          </div>
        </section>
        <div className="px-6 py-10 text-center">
          <a
            href="/how-it-works#features"
            className="inline-block rounded-lg bg-gradient-to-r from-[#ff07aa] to-[#a21caf] px-5 py-3 font-semibold text-white shadow-[0_8px_30px_-6px_rgba(255,7,170,0.55)] transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff07aa]"
          >
            Explore AppMap features →
          </a>
        </div>
      </main>
    </div>
  );
}

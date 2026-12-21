import { createFileRoute } from "@tanstack/react-router";

import { Header } from "@/components/layout/Header";
import { HomeHero } from "@/components/sections/home/HomeHero";
import { BranchingWorkflow } from "@/components/sections/home/BranchingWorkflow";
import { ReviewLoop } from "@/components/sections/home/ReviewLoop";
import { BeforeMerge } from "@/components/sections/shared/BeforeMerge";

import { ReviewWhatAIDid } from "@/components/sections/home/ReviewWhatAIDid";
import { BehavioralReview } from "@/components/sections/home/BehavioralReview";
import { Reviews } from "@/components/sections/home/Reviews";
import { ClosingCTA } from "@/components/sections/home/ClosingCTA";
import { EnterpriseStrip } from "@/components/sections/home/EnterpriseStrip";

const title = "AppMap | Independent Runtime Verification for AI-Generated Code";
const description =
  "Compare recorded behavior across releases. See which changes need human review with AppMap diagrams of the calls and queries behind each finding.";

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

  return (
    <div className="min-h-screen bg-[#0d0a1a]">
      <Header hero="B" />
      <main>
        <HomeHero />
        <section className="border-t border-b border-[#2c2353] bg-[#0d0a1a] px-4 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-[1120px]">
            <h2 className="max-w-[760px] text-[24px] font-extrabold leading-tight tracking-[-0.7px] text-[#f2effb] sm:text-[32px]">
              Record once. Reuse across pull requests.
            </h2>
            <p className="mt-3 max-w-[760px] text-[15.5px] leading-[1.6] text-[#a99fc7] sm:text-[16.5px]">
              Commit sanitized Gold Traces with your code. Every agent can reuse the same
              baseline without spending time and tokens recreating it for each pull request.
              AppMap Review compares fresh recordings with that baseline and flags changes
              for your team to review.
            </p>
            <div className="mt-6 rounded-2xl border border-[#383054] bg-[#191431] p-5 sm:p-6">
              <h3 className="text-xl font-bold text-[#f2effb]">Better context. Lower AI costs.</h3>
              <dl className="mt-4 grid gap-5 sm:grid-cols-2">
                <div>
                  <dt className="text-3xl font-extrabold text-[#ff78bf]">≈71% lower cost</dt>
                  <dd className="mt-2 text-[#e2def2]">Agents using runtime traces fixed the same bugs at lower cost than agents using source code alone.</dd>
                </div>
                <div>
                  <dt className="text-3xl font-extrabold text-[#ff78bf]">100% vs. 28%</dt>
                  <dd className="mt-2 text-[#e2def2]">Root-cause accuracy with traces versus source alone under a three-tool-call limit.</dd>
                </div>
              </dl>
              <p className="mt-4 text-sm leading-relaxed text-[#bbb2d4]">
                AppMap’s internal benchmark measured debugging costs. Savings from baseline reuse were not measured separately.
                The accuracy test covered two problems across 256 runs.
              </p>
              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-[#ff93ce]">
                <a className="hover:underline" href="/benchmarks">Explore the AppMap benchmark →</a>
                <a className="hover:underline" href="/research/runtime-rca">Review the methodology →</a>
              </div>
            </div>
            <div className="mt-6">
              <BranchingWorkflow />
            </div>
          </div>
        </section>
        <EnterpriseStrip
          heading="Focus human review on the changes that matter."
          body="A test can confirm that customers see only their own records and still miss that the total includes another account’s activity. AppMap traces the calls and SQL queries behind the request as the test runs. By comparing that trace with a saved Gold Trace, your agent can show you in a diagram where the account filter disappeared and which query to review before you merge."
        />
        <BeforeMerge />
        <Reviews />
        <ReviewLoop />
        <ReviewWhatAIDid />
        <BehavioralReview />
        <ClosingCTA hero="B" />
      </main>
    </div>
  );
}

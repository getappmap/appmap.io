import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { Header } from "@/components/layout/Header";
import { SavingsCalculator } from "@/components/calculator/SavingsCalculator";

const title = "Gold Traces savings scenario calculator | AppMap";
const description =
  "Edit a browser-based scenario comparing production and review remediation with Gold Traces running costs. Explore modeled value and break-even assumptions, not guaranteed ROI.";
const url = "https://appmap.io/savings-calculator";

export const Route = createFileRoute("/savings-calculator")({
  beforeLoad: () => {
    throw redirect({ to: "/enterprise", statusCode: 302, replace: true });
  },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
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
    links: [{ rel: "canonical", href: url }],
  }),
  component: SavingsCalculatorPage,
});

const primaryButton =
  "inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-[#ff07aa] to-[#a21caf] px-5 py-2.5 text-[14px] font-semibold text-white shadow-[0_8px_30px_-6px_rgba(255,7,170,0.55)]";
const secondaryButton =
  "inline-flex items-center justify-center rounded-lg border border-[#2c2353] px-5 py-2.5 text-[14px] font-semibold text-[#f2effb] hover:border-[#a99fc7]";

function SavingsCalculatorPage() {
  return (
    <div className="min-h-screen bg-[#0d0a1a] text-[#f2effb]">
      <Header />
      <main>
        <section className="border-b border-[#2c2353] px-6 py-16 sm:py-20">
          <div className="mx-auto max-w-[1280px]">
            <div className="text-[13px] font-bold uppercase tracking-[1.5px] text-[#ff07aa]">
              AppMap Enterprise · Value estimate
            </div>
            <h1 className="mt-4 max-w-[980px] text-[40px] font-extrabold leading-[1.05] tracking-[-1.5px] text-[#f2effb] sm:text-[54px]">
              What could earlier defect detection be worth to your team?
            </h1>
            <p className="mt-5 max-w-[850px] text-[18px] leading-[1.7] text-[#a99fc7]">
              Explore an editable scenario comparing production remediation with review remediation
              and the cost of running Gold Traces. Outputs are modeled scenario values, not observed
              or guaranteed savings.
            </p>
          </div>
        </section>

        <section className="px-6 py-14 sm:py-16">
          <div className="mx-auto max-w-[1280px]">
            <SavingsCalculator />
          </div>
        </section>

        <section
          id="methodology"
          className="scroll-mt-24 border-t border-b border-[#2c2353] bg-[#16112b] px-6 py-16"
        >
          <div className="mx-auto max-w-[960px]">
            <h2 className="text-[28px] font-extrabold tracking-[-0.8px] text-[#f2effb] sm:text-[34px]">
              How this estimate works
            </h2>
            <div className="mt-5 space-y-4 text-[15px] leading-[1.7] text-[#a99fc7]">
              <p>
                Our December 2026 cost study evaluated one change in each of three open-source
                applications: a Python service, a Java service, and a Ruby service. The $0.45 model
                cost per reviewed change is the rounded mean of modeled sessions costing $0.57,
                $0.36, and $0.41. The $3.10 model setup cost per service comes from $1.96, $1.68,
                and $5.64.
              </p>
              <p>
                Estimated model costs use artifact and output sizes with modeled context and cache
                behavior. They are not actual billed sessions. The study did not evaluate
                bug-bearing changes or measure a detection rate. Human labor, catch rate, and value
                assumptions are editable. The model does not infer detection effectiveness from
                review volume: the catch rate stays your own assumption for the coverage you enter.
              </p>
              <p>
                The scenario subtracts recurring review-reading labor, team upkeep, model costs, and
                entered annual costs from gross remediation value. First-year value also deducts
                setup labor and setup model cost. Blank optional costs count as zero in the
                arithmetic but remain prominently disclosed as unentered.
              </p>
              <p>
                Break-even is based on engineering value only. Optional outage value remains
                separate. Expected counts are arithmetic expectations, not observed fractional
                defects or outages.
              </p>
            </div>
          </div>
        </section>

        <section className="px-6 py-16 sm:py-20">
          <div className="mx-auto max-w-[960px]">
            <h2 className="text-[28px] font-extrabold tracking-[-0.8px] text-[#f2effb] sm:text-[34px]">
              Take the scenario into your rollout discussion.
            </h2>
            <p className="mt-3 max-w-[760px] text-[16px] leading-[1.65] text-[#a99fc7]">
              Bring your own defect history, catch-rate pilot, agreed costs, and deployment scope.
              The calculator does not infer plan fees from headcount.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/book-a-demo" className={primaryButton}>
                Discuss your rollout
              </Link>
              <Link to="/get-appmap" className={secondaryButton}>
                Set up your agent
              </Link>
              <Link to="/pricing" className={secondaryButton}>
                Review pricing
              </Link>
              <Link to="/how-it-works" hash="before-merge" className={secondaryButton}>
                See what AppMap catches
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

import { Link } from "@tanstack/react-router";
import { AnalyzeVideo } from "@/components/sections/shared/AnalyzeVideo";
import { cases } from "./useCases";

const riskCopy = {
  "/use-cases/security": {
    category: "Security",
    headline: "Detect data leakage and missing access controls.",
  },
  "/use-cases/regression-testing": {
    category: "Regression analysis",
    headline: "Identify behavioral drift across releases.",
  },
  "/use-cases/financial-services": {
    category: "Transaction integrity",
    headline: "Catch incorrect calculations and unintended data changes.",
  },
};

export function UseCaseLinks({ showExamples = false }: { showExamples?: boolean }) {
  return (
    <nav aria-label="Runtime review examples" className="mx-auto max-w-[1120px] scroll-mt-20">
      <h2 className="text-2xl font-bold text-am-ink">See what AI code reviews can miss.</h2>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {cases.map((item) => (
          <a key={item.path} href={item.path} id={"anchor" in item ? item.anchor : undefined}
            className="scroll-mt-24 border-t border-am-line py-4 text-am-ink hover:text-am-brand">
            <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-am-brand">{showExamples ? item.category : riskCopy[item.path].category} →</span>
            <span className="text-lg font-semibold">{showExamples ? item.headline : riskCopy[item.path].headline}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}

const ADDS = [
  "Your agent sees what actually ran: the requests, internal calls, and database queries behind a change.",
  "Selected behavior stays with your code, so your agent can compare the next change against it.",
  "Your team gets clear diagrams and explanations of what changed and why it matters.",
  "Use the compatible coding agent and model you already choose.",
];

export function BeforeMerge({ withIllustrations = false }: { withIllustrations?: boolean }) {
  return (
    <section
      id="before-merge"
      className="scroll-mt-20 border-b border-[#2c2353] bg-[#16112b] px-6 py-20"
    >
      <div className="mx-auto max-w-[1120px]">
        <h2 className="max-w-[860px] text-[28px] font-extrabold leading-tight tracking-[-0.8px] text-[#f2effb] sm:text-[36px]">
          Catch security issues and breaking changes before the PR merges.
        </h2>
        <p className="mt-4 max-w-[760px] text-[17px] leading-[1.65] text-[#a99fc7]">
          AppMap helps your agent see how a change affects running software, so you can fix problems
          before users encounter them.
        </p>

        {withIllustrations && (
          <div className="mt-10 grid items-center gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <AnalyzeVideo />
            <div>
              <h3 className="text-[19px] font-bold text-[#f2effb]">
                What AppMap adds to your review
              </h3>
              <ul className="mt-4 space-y-3 text-[15px] leading-[1.6] text-[#a99fc7]">
                {ADDS.map((t) => (
                  <li key={t} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#ff07aa]"
                    />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[14px] leading-[1.6] text-[#a99fc7]">
                Tests, source review, and AI code review still matter. Recorded execution adds the
                interactions between requests, calls, and queries that only show up when the code
                runs.
              </p>
            </div>
          </div>
        )}

        <div className="mt-10"><UseCaseLinks showExamples /></div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/get-appmap"
            className="rounded-lg bg-gradient-to-r from-[#ff07aa] to-[#a21caf] px-5 py-2.5 text-[14px] font-semibold text-white shadow-[0_8px_30px_-6px_rgba(255,7,170,0.55)]"
          >
            Try with your agent
          </Link>
          {!withIllustrations && (
            <Link
              to="/how-it-works"
              hash="before-merge"
              className="rounded-lg border border-[#2c2353] px-5 py-2.5 text-[14px] font-semibold text-[#f2effb] hover:border-[#a99fc7]"
            >
              See how it works
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

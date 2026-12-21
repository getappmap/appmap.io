import { ReviewLoop } from "@/components/sections/home/ReviewLoop";
import { ReviewWhatAIDid } from "@/components/sections/home/ReviewWhatAIDid";
import { BehavioralReview } from "@/components/sections/home/BehavioralReview";
import { ClosingCTA } from "@/components/sections/home/ClosingCTA";
import { InteractionWebPanel } from "@/components/sections/enterprise/RuntimeBehaviorAnalysis";
import { HowItWorksReveal } from "@/components/sections/home/HowItWorksReveal";
import { createFileRoute, Link } from "@tanstack/react-router";
import { LanguageCoverage } from "@/components/common/LanguageCoverage";
import { Header } from "@/components/layout/Header";
import { BeforeMerge } from "@/components/sections/shared/BeforeMerge";

const title = "How AppMap works";
const description =
  "From a code change to a decision you can explain. Compare recorded behavior before merge, review clear findings and diagrams, and keep shared understanding with the code.";

const faqs = [
  {
    q: "What does AppMap do?",
    a: "AppMap helps developers and coding agents understand what software actually does at runtime. It records the application in the environment where it runs, on your computer or in a hosted coding workspace, and turns that run into diagrams you can review and traces your coding agent can query with CLI + skills or MCP.",
  },
  {
    q: "How does AppMap help review AI-generated code?",
    a: "AppMap records the change as it runs and shows the call tree, queries, and data behind it. You review the behavior, not just the diff, and the same evidence travels with the pull request.",
  },
  {
    q: "What does an AppMap trace contain?",
    a: "It is a record of how your application actually ran: function calls, SQL queries, HTTP traffic, exceptions, and the relationships between them. Every map, view, and review is drawn from those traces. AppMap records traces from tests, application requests, or running processes in development and QA.",
    doc: {
      href: "https://appmap.io/docs/get-started-with-appmap/making-appmap-data.html",
      label: "How AppMap data is made",
    },
  },
  {
    q: "How does AppMap work with MCP?",
    a: "Coding agents can query traces directly with the AppMap CLI and skills, and AppMap also exposes optional Model Context Protocol tools (get_call_tree, find_calls, find_queries, and find_requests) for MCP clients to read the same evidence shown in diagrams and editor views.",
    doc: {
      href: "https://appmap.io/docs/reference/appmap-mcp.html",
      label: "AppMap MCP reference",
    },
  },
  {
    q: "Does AppMap replace Cursor, Copilot, Claude Code, or Windsurf?",
    a: "No. AppMap works alongside the coding agent you already use, through CLI + skills or optional MCP, regardless of the underlying model.",
  },
  {
    q: "Does AppMap send code or runtime data to the cloud?",
    a: "AppMap does not send traces to an AppMap-operated cloud. Recording and comparison happen in the environment where your application runs: your computer, a hosted coding workspace, or CI. Raw working traces may contain sensitive data and require review under your data policy. The Gold Trace workflow sanitizes selected baseline recordings before they are committed. Recording and storage are separate from inference: any local or hosted coding agent using a hosted model may send selected context to that provider under its configuration and terms.",
    doc: { href: "https://appmap.io/security", label: "AppMap security" },
  },
  {
    q: "Where does AppMap store runtime behavior?",
    a: "Working recordings are normally written to tmp/appmap/ (gitignored) and generated reports and diagrams to .appmap/ (gitignored) in the workspace where the app runs. Selected, sanitized Gold Traces live in gold_traces/baseline/appmaps/ with a manifest at gold_traces/manifest.yaml and follow the team's existing Git workflow.",
    doc: {
      href: "https://appmap.io/docs/reference/appmap-client-cli.html",
      label: "AppMap client CLI reference",
    },
  },
  {
    q: "What are AppMap Gold Traces?",
    a: "Gold Traces are selected runtime behaviors a team has approved and committed to the repository in a gold_traces/ directory. Coding agents and developers can inspect the same recorded paths. The evidence describes the scenarios that were recorded; rerun those scenarios to refresh it for a later change.",
    doc: { href: "/gold-traces", label: "AppMap Gold Traces" },
  },
  {
    q: "How are Gold Traces different from agent memory files?",
    a: "Memory files such as AGENTS.md, CLAUDE.md, or a memory bank hold what a team has learned, written down after a mistake. Gold Traces hold what the code did in selected recorded scenarios. Both can live in the repository so compatible coding tools can read them. A lesson in a memory file can point to the trace that shows the behavior.",
    doc: { href: "/gold-traces", label: "AppMap Gold Traces" },
  },
  {
    q: "What issues does the behavioral review find?",
    a: "A behavioral review adds recorded runtime relationships to tests, static analysis, and agent review. It compares selected scenarios against approved recordings and reports observed differences in calls, queries, errors, and side effects. The findings apply to the scenarios that ran; unrecorded paths still need other review and testing.",
    doc: { href: "/gold-traces", label: "What the review finds" },
  },
];

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "https://appmap.io/how-it-works" },
      { property: "og:image", content: "https://appmap.io/marketing-assets/og/og-card.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://appmap.io/marketing-assets/og/og-card.png" },
    ],
    links: [{ rel: "canonical", href: "https://appmap.io/how-it-works" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: HowItWorksPage,
});

const capture = [
  {
    title: "Function calls",
    descriptor: "Params and returns",
    image: "/marketing-assets/img/appmap/call-tree.webp",
    alt: "AppMap call tree showing function calls, parameters, and return values.",
    objectPosition: "left top",
    side: "top" as const,
  },
  {
    title: "SQL queries",
    descriptor: "Bindings and source",
    image: "/marketing-assets/img/appmap/queries.jpg",
    alt: "AppMap SQL query view showing executed queries, bindings, and source locations.",
    objectPosition: "left top",
    side: "bottom" as const,
  },
  {
    title: "HTTP traffic",
    descriptor: "Requests and responses",
    image: "/marketing-assets/img/appmap/sequence.jpg",
    alt: "AppMap sequence diagram showing HTTP requests and responses.",
    objectPosition: "left top",
    side: "top" as const,
  },
  {
    title: "Exceptions",
    descriptor: "Class, message, source",
    image: "/marketing-assets/img/appmap/sequence.jpg",
    alt: "AppMap exception view showing exception class, message, and source location.",
    objectPosition: "right center",
    side: "bottom" as const,
  },
  {
    title: "Code structure",
    descriptor: "Packages and classes",
    image: "/marketing-assets/img/appmap/code-map.jpg",
    alt: "AppMap code structure map of packages, classes, and functions.",
    objectPosition: "center",
    side: "top" as const,
  },
  {
    title: "Full path",
    descriptor: "Request to database",
    image: "/marketing-assets/img/appmap/dependency-map.webp",
    alt: "AppMap dependency map tracing the full request path from endpoint to database.",
    objectPosition: "center",
    side: "bottom" as const,
  },
];

const agentChips = ["Claude Code", "Hosted coding agents", "Cursor", "GitHub Copilot", "Windsurf"];

function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-[#0d0a1a]">
      <Header />
      <main>
        <section
          className="px-6 pt-20 pb-12"
          style={{
            background:
              "radial-gradient(900px 460px at 78% -8%, rgba(139,92,246,0.22), transparent), radial-gradient(820px 520px at 12% 115%, rgba(255,7,170,0.20), transparent)",
          }}
        >
          <div className="mx-auto max-w-[1120px]">
            <div className="text-[13px] font-bold uppercase tracking-[1.5px] text-[#ff07aa]">
              How it works
            </div>
            <h1 className="mt-4 max-w-[900px] text-[30px] font-extrabold leading-[1.2] tracking-[-0.8px] text-[#f2effb] sm:text-[40px]">
              From a code change to a decision you can explain.
            </h1>
            <p className="mt-5 max-w-[760px] text-[19px] leading-[1.6] text-[#a99fc7]">
              Ask your agent to run a focused integration test on your proposed change.
              Compare the recording with a saved Gold Trace or record the base revision
              if you need a baseline. Inspect the differences in an AppMap diagram.
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <Link
                to="/get-appmap"
                className="rounded-lg bg-gradient-to-r from-[#ff07aa] to-[#a21caf] px-5 py-2.5 text-[14px] font-semibold text-white shadow-[0_8px_30px_-6px_rgba(255,7,170,0.55)] transition hover:brightness-110"
              >
                Try with your agent <span aria-hidden="true">&rarr;</span>
              </Link>
              <Link
                to="/cli-quickstart"
                className="rounded-lg border border-[#2c2353] px-5 py-2.5 text-[14px] font-semibold text-[#f2effb] transition hover:border-[#a99fc7]"
              >
                CLI + skills quickstart
              </Link>
            </div>
          </div>
        </section>

        <section
          aria-label="AppMap review overview"
          className="border-t border-b border-[#2c2353] px-6 py-10"
        >
          <div className="mx-auto grid max-w-[1120px] gap-6 md:grid-cols-3">
            <div>
              <h2 className="text-[18px] font-bold text-[#f2effb]">What do I get?</h2>
              <p className="mt-2 text-[14.5px] leading-[1.6] text-[#a99fc7]">
                A clear picture of what changed, what stayed wrong, and what needs another check.
              </p>
            </div>
            <div>
              <h2 className="text-[18px] font-bold text-[#f2effb]">How does it work?</h2>
              <p className="mt-2 text-[14.5px] leading-[1.6] text-[#a99fc7]">
                Your agent runs the same focused scenario before and after a change. AppMap records
                the calls, queries, and effects so the review can explain the difference.
              </p>
            </div>
            <div>
              <h2 className="text-[18px] font-bold text-[#f2effb]">How do I use it?</h2>
              <p className="mt-2 text-[14.5px] leading-[1.6] text-[#a99fc7]">
                Start with your existing agent, then ask it to investigate one pull request. Review
                the report and diagrams together before deciding what to merge.
              </p>
            </div>
          </div>
        </section>

        <section className="border-b border-[#2c2353] bg-[#16112b] px-6 py-20">
          <div className="mx-auto max-w-[1120px]">
            <div className="text-[12px] font-bold uppercase tracking-[1.2px] text-[#ff07aa]">
              Record behavior
            </div>
            <h2 className="mt-3 text-[28px] font-extrabold tracking-[-0.8px] text-[#f2effb] sm:text-[34px]">
              Detailed evidence for the paths that matter
            </h2>
            <p className="mt-3 max-w-[720px] text-[15px] text-[#a99fc7]">
              An AppMap trace records the calls, SQL queries, HTTP traffic, exceptions, and code
              paths from a run. Each recorded run adds another trace to the local set. The goal is
              not to record everything. It is to capture the behavior the application depends on, in
              full detail.
            </p>

            {/* Desktop flow: spine + 3-above / 3-below nodes */}
            <div className="relative mt-12 hidden lg:block">
              {/* spine */}
              <div className="pointer-events-none absolute left-0 right-0 top-1/2 -translate-y-1/2">
                <div className="mx-12 flex items-center gap-3">
                  <span className="rounded-md border border-[#ff07aa]/40 bg-[#1c1538] px-3 py-1.5 text-[12px] font-bold uppercase tracking-[1.2px] text-[#ff07aa]">
                    Request
                  </span>
                  <span className="h-[2px] flex-1 bg-gradient-to-r from-[#ff07aa] via-[#a21caf] to-[#ff07aa] shadow-[0_0_18px_rgba(255,7,170,0.45)]" />
                  <span className="rounded-md border border-[#ff07aa]/40 bg-[#1c1538] px-3 py-1.5 text-[12px] font-bold uppercase tracking-[1.2px] text-[#ff07aa]">
                    Response
                  </span>
                </div>
              </div>

              <div className="relative grid grid-cols-3 gap-x-6">
                {/* top row */}
                {capture
                  .filter((c) => c.side === "top")
                  .map((c) => (
                    <FlowNode key={c.title} c={c} side="top" />
                  ))}
              </div>
              <div className="h-[88px]" aria-hidden />
              <div className="relative grid grid-cols-3 gap-x-6">
                {capture
                  .filter((c) => c.side === "bottom")
                  .map((c) => (
                    <FlowNode key={c.title} c={c} side="bottom" />
                  ))}
              </div>
            </div>

            {/* Mobile/tablet: vertical stack */}
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:hidden">
              {capture.map((c) => (
                <div
                  key={c.title}
                  className="flex items-center gap-3 rounded-xl border border-[#2c2353] bg-[#1c1538] p-3"
                >
                  <img
                    src={c.image}
                    alt={c.alt}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: c.objectPosition }}
                    className="h-[60px] w-[100px] flex-shrink-0 rounded-md border border-[#2c2353] bg-[#16112b] object-cover"
                  />
                  <div>
                    <div className="text-[14px] font-bold text-[#f2effb]">{c.title}</div>
                    <div className="text-[12.5px] text-[#a99fc7]">{c.descriptor}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-16">
          <div className="mx-auto max-w-[1120px]">
            <h2 className="max-w-4xl text-[28px] font-extrabold leading-tight text-am-ink sm:text-[34px]">
              The risk in AI-generated code is in the interactions.
            </h2>
            <p className="mt-4 max-w-[820px] text-[17px] leading-relaxed text-am-muted">
              <strong className="text-am-ink">AI can change a few lines of code and alter the behavior of an entire application.</strong>{" "}
              AppMap traces those interactions so your team can see what changed across components,
              services and databases before approving the code.
            </p>
        <a
          href="/enterprise#runtime-behavior-analysis"
          // Duplicate of the text link below: a mouse shortcut only, so keyboard
          // and screen-reader users meet one link instead of two.
          aria-hidden="true"
          tabIndex={-1}
          className="mt-8 block cursor-pointer"
        >
          <InteractionWebPanel />
        </a>

        <p className="mt-6 text-[15px] text-[#a99fc7]">
          <a href="/enterprise#runtime-behavior-analysis" className="text-[#ff07aa] hover:underline">
            See the full runtime behavior analysis, with the standards it maps to &rarr;
          </a>
        </p>

          </div>
        </section>

        <HowItWorksReveal />

        <section className="px-6 py-20">
          <div className="mx-auto max-w-[1120px]">
            <div className="text-[12px] font-bold uppercase tracking-[1.2px] text-[#ff07aa]">
              Fill coverage gaps
            </div>
            <h2 className="mt-3 text-[28px] font-extrabold tracking-[-0.8px] text-[#f2effb] sm:text-[34px]">
              AppMap suggests recording paths your tests are missing.
            </h2>
            <p className="mt-3 max-w-[820px] text-[15px] leading-[1.6] text-[#a99fc7]">
              The Gold Traces skill analyzes the codebase and existing tests to identify the paths
              that matter. When an important path is already covered, AppMap records it. When
              coverage is missing, AppMap suggests a focused test case and the coding agent can
              create it. AppMap then records the path and adds the trace to the Gold Trace set.
            </p>
            <CoverageChips />

            <div className="mx-auto mt-8 max-w-[820px] rounded-2xl border border-[#2c2353] bg-[#1c1538] p-6">
              <div className="text-[12px] font-bold uppercase tracking-[1.2px] text-[#ff07aa]">
                Example
              </div>
              <h3 className="mt-2 text-[18px] font-bold text-[#f2effb]">
                The password reset that has no test
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.6] text-[#a99fc7]">
                A password reset touches the user table, token generation, and email delivery. The
                happy path has a test. The expired-token path does not. The Gold Traces skill
                identifies the expired-token path as important and uncovered and suggests the test
                case. The coding agent writes the test. AppMap records the run, and the
                expired-token behavior joins the set.
              </p>
              <img
                src="/marketing-assets/img/appmap/queries.jpg"
                alt="AppMap SQL query view showing executed queries, bindings, and source locations."
                width={800}
                height={450}
                loading="lazy"
                decoding="async"
                className="mt-5 w-full rounded-xl border border-[#2c2353] bg-[#16112b]"
              />
              <p className="mt-3 text-[13px] text-[#a99fc7]">
                AppMap shows executed queries with their bindings and source locations.
              </p>
            </div>
          </div>
        </section>

        <section className="border-t border-b border-[#2c2353] bg-[#16112b] px-6 py-20">
          <div className="mx-auto max-w-[1120px]">
            <div className="text-[12px] font-bold uppercase tracking-[1.2px] text-[#ff07aa]">
              Keep selected understanding
            </div>
            <h2 className="mt-3 text-[28px] font-extrabold tracking-[-0.8px] text-[#f2effb] sm:text-[34px]">
              Reuse the baseline. Record the change.
            </h2>
            <p className="mt-4 max-w-[820px] text-[17px] leading-[1.6] text-[#a99fc7]">
              Review and sanitize representative recordings, then commit them as Gold Traces
              alongside your tests. A new agent can read the same evidence without spending
              tokens rediscovering how the accepted version behaved.
            </p>
            <p className="mt-3 max-w-[820px] text-[17px] leading-[1.6] text-[#a99fc7]">
              For each pull request, rerun the same scenarios on the proposed change.
              AppMap Review compares the fresh recordings with the saved baseline.
              If the baseline no longer matches the base revision, refresh it first.
              Update the Gold Traces when your team accepts a change in behavior.
            </p>
            <p className="mt-3 max-w-[820px] text-[17px] leading-[1.6] text-[#a99fc7]">
              In a 12-bug benchmark on a synthetic Java application, 7 of the 8 fastest
              configurations and 6 of the 8 lowest-cost configurations used runtime traces.
            </p>
            <LifecycleStrip />
            <div className="mt-5">
              {/* TODO: point to /gold-traces when that page ships */}
              <Link
                to="/gold-traces"
                className="text-[15px] font-semibold text-[#ff07aa] hover:underline"
              >
                Learn about AppMap Gold Traces →
              </Link>
            </div>
          </div>
        </section>

        <section id="compatibility" className="px-6 py-20">
          <div className="mx-auto max-w-[1120px]">
            <div className="text-[12px] font-bold uppercase tracking-[1.2px] text-[#ff07aa]">
              Use your agent
            </div>
            <h2 className="mt-3 text-[28px] font-extrabold tracking-[-0.8px] text-[#f2effb] sm:text-[34px]">
              How the traces reach your agent
            </h2>
            <p className="mt-3 max-w-[820px] text-[15px] leading-[1.6] text-[#a99fc7]">
              Coding agents read the traces alongside the source, and answer from what the code did.
              Agents query recorded calls, queries, and requests through CLI + skills or optional
              MCP, so the agent can change without changing the runtime context. The model can
              change too: hosted, self-hosted, frontier, and compact models all read the same
              traces.
            </p>
            <div className="mt-10 rounded-2xl border border-[#2c2353] bg-[#0d0a1a] p-6 sm:p-8">
              <div className="relative rounded-2xl border-2 border-dashed border-[#3f3566] bg-[#0d0a1a]/50 p-6 pt-8 sm:p-8 sm:pt-9">
                <div className="absolute -top-[11px] left-4 bg-[#0d0a1a] px-2 text-[12px] font-bold uppercase tracking-[1.2px] text-[#a99fc7] sm:left-6">
                  Where your code runs
                </div>
                <div className="grid items-center gap-6 lg:grid-cols-[1fr_auto_1fr]">
                  <div className="grid gap-2.5">
                    {agentChips.map((a) => (
                      <div
                        key={a}
                        className="rounded-xl border border-[#2c2353] bg-[#1c1538] px-4 py-2.5 text-center text-[14px] font-semibold text-[#f2effb] lg:text-right"
                      >
                        {a}
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col items-center gap-2">
                    <div className="hidden items-center gap-2 lg:flex" aria-hidden>
                      <span className="text-[11px] font-bold uppercase tracking-[1.2px] text-[#ff07aa]">
                        query
                      </span>
                      <span className="h-[2px] w-16 bg-gradient-to-r from-[#2c2353] to-[#ff07aa]" />
                      <span className="text-[#ff07aa]">▶</span>
                    </div>
                    <div className="flex items-center gap-2 lg:hidden" aria-hidden>
                      <span className="text-[11px] font-bold uppercase tracking-[1.2px] text-[#ff07aa]">
                        query
                      </span>
                      <span className="text-[#ff07aa]">▼</span>
                    </div>

                    <div className="rounded-2xl border border-[#ff07aa]/50 bg-[#1c1538] px-6 py-5 text-center shadow-[0_0_28px_rgba(255,7,170,0.18)]">
                      <div className="text-[15px] font-extrabold text-[#f2effb]">
                        CLI + skills / MCP
                      </div>
                    </div>
                    <div className="hidden items-center gap-2 lg:flex" aria-hidden>
                      <span className="text-[#ff07aa]">◀</span>
                      <span className="h-[2px] w-16 bg-gradient-to-l from-[#2c2353] to-[#ff07aa]" />
                    </div>
                    <div className="flex items-center gap-2 lg:hidden" aria-hidden>
                      <span className="text-[#ff07aa]">▼</span>
                    </div>
                  </div>

                  <div className="grid gap-3">
                    <div className="rounded-xl border border-[#2c2353] bg-[#1c1538] px-4 py-3">
                      <code className="font-mono text-[14px] font-bold text-[#ff07aa]">
                        tmp/appmap
                      </code>
                      <div className="mt-1 text-[13px] text-[#a99fc7]">
                        Working traces, gitignored
                      </div>
                    </div>
                    <div className="rounded-xl border border-[#2c2353] bg-[#1c1538] px-4 py-3">
                      <code className="font-mono text-[14px] font-bold text-[#ff07aa]">
                        gold_traces/
                      </code>
                      <div className="mt-1 text-[13px] text-[#a99fc7]">
                        Gold Traces, in the repository checkout
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-8 max-w-[820px] text-[14px] leading-[1.6] text-[#a99fc7]">
                AppMap runs in the environment where your application runs: your computer, your
                hosted coding workspace, or CI. Your coding agent queries working traces and
                repository Gold Traces through CLI + skills or optional MCP. AppMap operates no
                cloud for traces. Recording and storage are separate from inference: a local or
                hosted coding agent using a hosted model may send selected context to that provider
                under its configuration and terms.
              </p>
              <p className="mt-2 text-[12.5px] text-[#a99fc7]">
                CLI + skills work directly; optional MCP tools include get_call_tree, find_calls,
                find_queries, and find_requests. Details in Docs.
              </p>
              <p className="mt-6 text-[15px] font-semibold text-[#ff07aa]">
                The agent can change. The evidence does not have to.
              </p>
              <LanguageCoverage className="mt-4 max-w-[820px]" />
            </div>
          </div>
        </section>

        <section className="border-t border-b border-[#2c2353] bg-[#16112b] px-6 py-20">
          <div className="mx-auto max-w-[1120px]">
            <div className="text-[12px] font-bold uppercase tracking-[1.2px] text-[#ff07aa]">
              Review the change
            </div>
            <h2 className="mt-3 text-[28px] font-extrabold tracking-[-0.8px] text-[#f2effb] sm:text-[34px]">
              A recorded review explains the change&apos;s behavior and impact.
            </h2>
            <p className="mt-3 max-w-[820px] text-[15px] leading-[1.6] text-[#a99fc7]">
              Add observed runtime evidence to the code diff: which covered scenarios ran, what
              changed, and which paths remain unexercised. Findings can be attached to the pull
              request with the recordings behind them.
            </p>

            <div className="mt-10 max-w-[720px]">
              <div className="rounded-2xl border border-[#2c2353] bg-[#1c1538] p-6">
                <div className="text-[12px] font-bold uppercase tracking-[1.2px] text-[#ff07aa]">
                  CODE CHANGES · BEHAVIOR CHANGES
                </div>
                <h3 className="mt-3 text-[19px] font-bold text-[#f2effb]">Changes as intended</h3>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-[#a99fc7]">
                  For an N+1 fix, a new timeout, a circuit breaker, or added audit logging, behavior
                  should change in a specific way. If a covered scenario does not change, the
                  expected behavior was not observed. Check the recording and test setup before
                  drawing a conclusion.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="features" aria-labelledby="features-title" className="scroll-mt-20 bg-am-bg2">
          <div className="mx-auto max-w-[1168px] px-6 pt-12">
            <h2 id="features-title" className="text-4xl font-extrabold tracking-tight text-am-ink sm:text-5xl">Features</h2>
          </div>
          <ReviewLoop />
          <ReviewWhatAIDid />
          <BehavioralReview />
        </section>

        <BeforeMerge withIllustrations />

        <section className="px-6 py-20">
          <div className="mx-auto max-w-[1120px]">
            <h2 className="text-[28px] font-extrabold tracking-[-0.8px] text-[#f2effb] sm:text-[34px]">
              Frequently asked questions
            </h2>
            <div className="mt-8 divide-y divide-[#2c2353] rounded-2xl border border-[#2c2353] bg-[#1c1538]">
              {faqs.map((f) => (
                <details key={f.q} className="group px-6 py-5">
                  <summary className="cursor-pointer list-none text-[16px] font-semibold text-[#f2effb] marker:hidden">
                    <span className="mr-2 text-[#ff07aa] group-open:rotate-90 inline-block transition-transform">
                      ›
                    </span>
                    {f.q}
                  </summary>
                  <p className="mt-3 text-[14.5px] leading-[1.6] text-[#a99fc7]">{f.a}</p>
                  {f.doc ? (
                    f.doc.href.startsWith("/") ? (
                      <a
                        href={f.doc.href}
                        className="mt-2 inline-block text-[13.5px] font-semibold text-[#ff07aa] hover:underline"
                      >
                        Read: {f.doc.label} →
                      </a>
                    ) : (
                      <a
                        href={f.doc.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-block text-[13.5px] font-semibold text-[#ff07aa] hover:underline"
                      >
                        Read: {f.doc.label} →
                      </a>
                    )
                  ) : null}
                </details>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <Link
                to="/get-appmap"
                className="rounded-lg bg-gradient-to-r from-[#ff07aa] to-[#a21caf] px-5 py-2.5 text-[14px] font-semibold text-white shadow-[0_8px_30px_-6px_rgba(255,7,170,0.55)] transition hover:brightness-110"
              >
                Try with your agent <span aria-hidden="true">&rarr;</span>
              </Link>
              <a
                href="https://appmap.io/docs/appmap-docs.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] font-semibold text-[#ff07aa] hover:underline"
              >
                Full technical documentation →
              </a>
            </div>
          </div>
        </section>
        <ClosingCTA />
      </main>
    </div>
  );
}

function FlowNode({
  c,
  side,
}: {
  c: { title: string; descriptor: string; image: string; alt: string; objectPosition: string };
  side: "top" | "bottom";
}) {
  return (
    <div className="relative flex flex-col items-center">
      {side === "bottom" ? (
        <div
          className="mb-2 h-10 w-px bg-gradient-to-b from-transparent to-[#8b5cf6]"
          aria-hidden
        />
      ) : null}
      <div className="w-full max-w-[220px] rounded-lg border border-[#2c2353] bg-[#16112b] p-2 shadow-[0_8px_24px_rgba(0,0,0,0.35)]">
        <img
          src={c.image}
          alt={c.alt}
          loading="lazy"
          decoding="async"
          style={{ objectPosition: c.objectPosition }}
          className="h-[72px] w-full rounded-md border border-[#2c2353] bg-[#1c1538] object-cover"
        />
        <div className="mt-2 text-center text-[13.5px] font-bold text-[#f2effb]">{c.title}</div>
        <div className="text-center text-[12px] text-[#a99fc7]">{c.descriptor}</div>
      </div>
      {side === "top" ? (
        <div
          className="mt-2 h-10 w-px bg-gradient-to-b from-[#8b5cf6] to-transparent"
          aria-hidden
        />
      ) : null}
    </div>
  );
}
function TraceGlyph({ scale = 1 }: { scale?: number }) {
  const bars: Array<[number, number, number]> = [
    [3, 3, 22],
    [7, 8, 17],
    [11, 13, 12],
    [7, 18, 15],
  ];
  return (
    <svg width={30 * scale} height={22 * scale} viewBox="0 0 30 22" aria-hidden="true">
      {bars.map(([x, y, w], i) => (
        <g key={i}>
          <rect x={x + 4} y={y - 1.6} width={w - 4} height={3.2} rx={1.4} fill="#3a3068" />
          <circle cx={x + 1.5} cy={y} r={1.4} fill="#FF07AA" />
        </g>
      ))}
    </svg>
  );
}

function TraceChip({ gold = false, scale = 1 }: { gold?: boolean; scale?: number }) {
  return (
    <span
      className="inline-flex items-center rounded-[6px] px-1.5 py-1"
      style={{
        border: gold ? "1.4px solid rgba(255,7,170,.55)" : "1px solid #2c2353",
        background: gold ? "rgba(255,7,170,.08)" : "#0f0b1d",
      }}
    >
      <TraceGlyph scale={scale} />
    </span>
  );
}

function StageArrow() {
  return (
    <svg width="22" height="12" viewBox="0 0 22 12" aria-hidden="true" className="flex-shrink-0">
      <path d="M0 6 H15" stroke="#FF07AA" strokeWidth="1.6" />
      <path d="M14 2 L20 6 L14 10 z" fill="#FF07AA" />
    </svg>
  );
}

function Stage({ visual, title, sub }: { visual: React.ReactNode; title: string; sub: string }) {
  return (
    <div className="flex w-[132px] flex-shrink-0 flex-col items-center text-center">
      <div className="flex h-[40px] items-center justify-center">{visual}</div>
      <div className="mt-2 text-[13px] font-bold text-[#f2effb]">{title}</div>
      <div className="text-[11.5px] text-[#8f86b8]">{sub}</div>
    </div>
  );
}

function LifecycleStrip() {
  return (
    <div className="mt-8 max-w-[900px]">
      <div tabIndex={0} className="overflow-x-auto rounded-2xl border border-[#2c2353] bg-[#0d0a1a] p-5">
        <div className="flex min-w-[760px] items-start justify-between gap-2">
          <Stage visual={<TraceChip />} title="Record locally" sub="tests, requests, processes" />
          <div className="pt-3.5">
            <StageArrow />
          </div>
          <Stage
            visual={
              <span className="relative inline-block">
                <TraceChip gold />
                <span className="absolute -right-1.5 -top-1.5 flex h-[14px] w-[14px] items-center justify-center rounded-full bg-[#FF07AA] text-[10px] font-bold leading-none text-[#0f0b1d]">
                  +
                </span>
              </span>
            }
            title="Commit the key traces"
            sub="gold_traces/ with the code"
          />
          <div className="pt-3.5">
            <StageArrow />
          </div>
          <Stage
            visual={
              <span className="inline-flex items-center rounded-[6px] border border-[#2c2353] bg-[#0f0b1d] px-2.5 py-1.5 text-[12px] font-bold text-[#f2effb]">
                CLI + skills / MCP
              </span>
            }
            title="Agents query"
            sub="call tree, queries, requests"
          />
          <div className="pt-3.5">
            <StageArrow />
          </div>
          <Stage
            visual={
              <span className="inline-flex items-center gap-1">
                <TraceChip scale={0.85} />
                <svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
                  <path
                    d="M2 4 H14 M4 2 L2 4 L4 6"
                    stroke="#a99fc7"
                    strokeWidth="1.2"
                    fill="none"
                  />
                  <path
                    d="M14 8 H2 M12 6 L14 8 L12 10"
                    stroke="#a99fc7"
                    strokeWidth="1.2"
                    fill="none"
                  />
                </svg>
                <TraceChip gold scale={0.85} />
              </span>
            }
            title="Compare at review"
            sub="fresh against the baseline"
          />
          <div className="pt-3.5">
            <StageArrow />
          </div>
          <Stage
            visual={
              <span className="relative inline-block">
                <span className="absolute left-1.5 top-1.5 opacity-70">
                  <TraceChip gold />
                </span>
                <span className="relative">
                  <TraceChip gold />
                </span>
              </span>
            }
            title="The baseline advances"
            sub="after the merge"
          />
        </div>
      </div>
      <p className="mt-3 text-[12.5px] text-[#8f86b8]">
        Record where the app runs. Commit the key traces. Query with CLI + skills or MCP. Compare at
        review. The baseline advances after the merge.
      </p>
    </div>
  );
}

function CoverageChips() {
  const chip =
    "rounded-lg border border-[#2c2353] bg-[#1c1538] px-3 py-2 text-[13px] text-[#f2effb]";
  return (
    <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
      <span className={chip}>Important path</span>
      <StageArrow />
      <span className={chip}>Existing test or suggested test</span>
      <StageArrow />
      <span
        className="rounded-lg px-3 py-2 text-[13px] text-[#f2effb]"
        style={{ border: "1.4px solid rgba(255,7,170,.55)", background: "rgba(255,7,170,.08)" }}
      >
        AppMap trace
      </span>
    </div>
  );
}

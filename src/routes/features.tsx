import { BehavioralReview } from "@/components/sections/home/BehavioralReview";
import { ClosingCTA } from "@/components/sections/home/ClosingCTA";
import { AnalyzeVideo } from "@/components/sections/shared/AnalyzeVideo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { LanguageCoverage } from "@/components/common/LanguageCoverage";
import { MotionOrPoster } from "@/components/common/MotionOrPoster";
import { Header } from "@/components/layout/Header";

const title = "AppMap Features | Record, Review and Compare Code Behavior";
const description =
  "Record what your code does when it runs, explore it as diagrams, compare behavior before and after a change, and give your coding agent the same evidence.";

const faqs = [
  {
    q: "Does AppMap replace Cursor, Copilot, Claude Code, or Windsurf?",
    a: "No. AppMap works alongside the coding agent you already use, regardless of the underlying model.",
  },
  {
    q: "Does AppMap send code or runtime data to the cloud?",
    a: "AppMap does not send traces to an AppMap-operated cloud. Recording and comparison happen where your application runs. If your coding agent uses a hosted model, it may send selected context to that provider under its configuration and terms.",
    doc: { href: "/security-faq", label: "Security FAQ" },
  },
  {
    q: "Do I need Gold Traces to review a pull request?",
    a: "No. Record the same scenario before and after the change and compare the two recordings. Gold Traces save you from recording the baseline again on every pull request.",
    doc: { href: "/gold-traces", label: "AppMap Gold Traces" },
  },
];

export const Route = createFileRoute("/features")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "https://appmap.io/features" },
      { property: "og:image", content: "https://appmap.io/marketing-assets/og/og-card.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://appmap.io/marketing-assets/og/og-card.png" },
    ],
    links: [{ rel: "canonical", href: "https://appmap.io/features" }],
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
  component: FeaturesPage,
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

const features = [
  { label: "Record what ran", href: "#record" },
  { label: "Explore it as diagrams", href: "#explore" },
  { label: "Compare before and after a change", href: "#before-merge" },
  { label: "Find missing test coverage", href: "#coverage" },
  { label: "Reuse saved baselines", href: "#reuse" },
  { label: "Use any coding agent", href: "#compatibility" },
];

const agentChips = ["Claude Code", "Hosted coding agents", "Cursor", "GitHub Copilot", "Windsurf"];

function FeaturesPage() {
  return (
    <div className="min-h-screen bg-[#0d0a1a]">
      <Header />
      <main>
        <section
          className="px-6 py-10 lg:py-14"
          style={{
            background:
              "radial-gradient(900px 460px at 78% -8%, rgba(139,92,246,0.22), transparent), radial-gradient(820px 520px at 12% 115%, rgba(255,7,170,0.20), transparent)",
          }}
        >
          <div className="mx-auto grid max-w-[1200px] items-center gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
            <div>
              <div className="text-[13px] font-bold uppercase tracking-[1.5px] text-[#ff07aa]">
                Features
              </div>
              <h1 className="mt-4 text-[32px] font-extrabold leading-[1.1] tracking-[-1px] text-am-ink sm:text-[42px]">
                See what your code does when it runs.
              </h1>
              <ul className="mt-5 space-y-2.5 text-[16px] leading-relaxed">
                {features.map((f) => (
                  <li key={f.href}>
                    <a href={f.href} className="font-semibold text-am-ink hover:text-am-brand">
                      {f.label} <span aria-hidden="true">&darr;</span>
                    </a>
                  </li>
                ))}
              </ul>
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
            <div className="min-w-0">
              <AnalyzeVideo />
            </div>
          </div>
        </section>

        <section
          id="record"
          className="scroll-mt-20 border-t border-b border-[#2c2353] bg-[#16112b] px-6 py-20"
        >
          <div className="mx-auto max-w-[1120px]">
            <div className="text-[12px] font-bold uppercase tracking-[1.2px] text-[#ff07aa]">
              Record behavior
            </div>
            <h2 className="mt-3 text-[28px] font-extrabold tracking-[-0.8px] text-[#f2effb] sm:text-[34px]">
              Detailed evidence for the paths that matter
            </h2>
            <p className="mt-3 max-w-[720px] text-[15px] text-[#a99fc7]">
              An AppMap trace records the calls, SQL queries, HTTP traffic, exceptions, and code
              paths from a test, an application request, or a running process. You choose which
              paths to record.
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

        <section id="explore" className="scroll-mt-20 px-6 py-20">
          <div className="mx-auto max-w-[1120px]">
            <div className="text-[12px] font-bold uppercase tracking-[1.2px] text-[#ff07aa]">
              Interactive diagrams
            </div>
            <h2 className="mt-3 text-[28px] font-extrabold tracking-[-0.8px] text-[#f2effb] sm:text-[34px]">
              Follow a request across components
            </h2>
            <p className="mt-3 max-w-[720px] text-[15px] leading-[1.6] text-[#a99fc7]">
              Open any trace as a call tree, sequence diagram, query list, or dependency map. Your
              agent can generate the diagram, or you can browse it in VS Code or JetBrains.
            </p>
            <div className="mt-8">
              <MotionOrPoster
                src="/marketing-assets/video/dependency-map.mp4"
                poster="/marketing-assets/img/appmap/dependency-map.webp"
                alt="AppMap dependency map of a running application, generated from recorded traces."
                width={1600}
                height={900}
                className="block w-full rounded-2xl border border-[#2c2353] bg-[#16112b] object-cover"
              />
            </div>
          </div>
        </section>

        <BehavioralReview />

        <section id="coverage" className="scroll-mt-20 px-6 py-20">
          <div className="mx-auto max-w-[1120px]">
            <div className="text-[12px] font-bold uppercase tracking-[1.2px] text-[#ff07aa]">
              Test coverage
            </div>
            <h2 className="mt-3 text-[28px] font-extrabold tracking-[-0.8px] text-[#f2effb] sm:text-[34px]">
              Find the important paths your tests are missing
            </h2>
            <p className="mt-3 max-w-[820px] text-[15px] leading-[1.6] text-[#a99fc7]">
              AppMap&apos;s skills look at the code and the existing tests to find important paths
              with no coverage. A password reset may have a test for the happy path and none for an
              expired token. AppMap suggests the test, your coding agent writes it, and AppMap
              records the run.
            </p>
            <CoverageChips />
          </div>
        </section>

        <section
          id="reuse"
          className="scroll-mt-20 border-t border-b border-[#2c2353] bg-[#16112b] px-6 py-20"
        >
          <div className="mx-auto max-w-[1120px]">
            <div className="text-[12px] font-bold uppercase tracking-[1.2px] text-[#ff07aa]">
              Gold Traces
            </div>
            <h2 className="mt-3 text-[28px] font-extrabold tracking-[-0.8px] text-[#f2effb] sm:text-[34px]">
              Record once. Reuse across pull requests.
            </h2>
            <p className="mt-3 max-w-[820px] text-[15px] leading-[1.6] text-[#a99fc7]">
              Save approved, sanitized recordings in Git. Every agent compares its changes with the
              same baseline instead of recording it again.
            </p>
            <LifecycleStrip />
            <div className="mt-5">
              <Link
                to="/gold-traces"
                className="text-[15px] font-semibold text-[#ff07aa] hover:underline"
              >
                Learn about AppMap Gold Traces →
              </Link>
            </div>
          </div>
        </section>

        <section id="compatibility" className="scroll-mt-20 px-6 py-20">
          <div className="mx-auto max-w-[1120px]">
            <div className="text-[12px] font-bold uppercase tracking-[1.2px] text-[#ff07aa]">
              Agents and languages
            </div>
            <h2 className="mt-3 text-[28px] font-extrabold tracking-[-0.8px] text-[#f2effb] sm:text-[34px]">
              Works with the agent you already use
            </h2>
            <p className="mt-3 max-w-[820px] text-[15px] leading-[1.6] text-[#a99fc7]">
              Your agent queries the traces alongside the source code. You can change agents or
              models and keep the same traces.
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

              <p className="mt-8 text-[14px] leading-[1.6] text-[#a99fc7]">
                The CLI and skills work directly. The optional MCP tools are get_call_tree,
                find_calls, find_queries, and find_requests.{" "}
                <a
                  href="https://appmap.io/docs/reference/appmap-mcp.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#ff07aa] hover:underline"
                >
                  MCP reference →
                </a>
              </p>
              <LanguageCoverage className="mt-4 max-w-[820px]" />
            </div>
          </div>
        </section>

        <section className="border-t border-[#2c2353] bg-[#16112b] px-6 py-20">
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
            <div className="mt-8">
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
      <div
        tabIndex={0}
        className="overflow-x-auto rounded-2xl border border-[#2c2353] bg-[#0d0a1a] p-5"
      >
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
    </div>
  );
}

function CoverageChips() {
  const chip =
    "rounded-lg border border-[#2c2353] bg-[#1c1538] px-3 py-2 text-[13px] text-[#f2effb]";
  return (
    <div className="mt-6 flex flex-wrap items-center gap-2">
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

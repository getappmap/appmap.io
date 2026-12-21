import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/layout/Header";
import { RuntimeBehaviorAnalysis } from "@/components/sections/enterprise/RuntimeBehaviorAnalysis";
import { DeploymentTopology } from "@/components/sections/enterprise/DeploymentTopology";

const pilotSteps = [
  {
    h: "Start where your code runs",
    b: "Teams do not need to instrument CI to begin. Start with a focused recording in an approved local or hosted coding workspace where the application already runs: a focused test, a smoke script, an API call, or a QA environment. No full enterprise-stack build is required to record the first traces.",
  },
  {
    h: "Centralized ground truth of application behavior, in git",
    b: "The AppMap Gold Traces skill identifies important application paths and uses existing tests to build the set. When coverage is missing, AppMap suggests a new test case. The set lives in the team's repository, where changes follow the same pull-request workflow as the code. Teams begin with a focused recording in an approved workspace and bring important scenarios into CI when ready.",
  },
];

const title = "AppMap Enterprise | Independent verification for AI-generated code";
const description =
  "Give developers an independent record of application behavior and a consistent way to verify changes across coding agents before merge.";

export const Route = createFileRoute("/enterprise")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://appmap.io/enterprise" },
      { property: "og:image", content: "https://appmap.io/marketing-assets/og/og-card.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://appmap.io/marketing-assets/og/og-card.png" },
    ],
    links: [{ rel: "canonical", href: "https://appmap.io/enterprise" }],
  }),
  component: EnterprisePage,
});

const ExternalLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="font-semibold text-[#ff07aa] hover:underline"
  >
    {children}
  </a>
);

function EnterprisePage() {
  return EnterprisePageInner();
}

function EnterprisePageInner() {
  return (
    <div className="min-h-screen bg-[#0d0a1a]">
      <Header />
      <main>
        <section
          className="px-6 py-10 sm:py-14"
          style={{
            background:
              "radial-gradient(900px 460px at 78% -8%, rgba(139,92,246,0.22), transparent), radial-gradient(820px 520px at 12% 115%, rgba(255,7,170,0.20), transparent)",
          }}
        >
          <div className="mx-auto max-w-[1200px]">
            <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
              <div>
                <div className="text-[13px] font-bold uppercase tracking-[1.5px] text-[#ff07aa]">
                  Enterprise
                </div>
                <h1 className="mt-4 max-w-4xl text-[32px] font-extrabold leading-[1.1] tracking-[-1px] text-[#f2effb] sm:text-[40px]">
                  When AI writes, tests and reviews the code, who checks its work?
                </h1>
                <p className="mt-5 max-w-[760px] text-[19px] leading-[1.6] text-[#a99fc7]">
                  Your developers are still accountable for the software you ship. AppMap gives
                  them an independent record of application behavior, captured through runtime
                  tracing.
                </p>
                <p className="mt-4 max-w-[760px] text-[15px] leading-[1.65] text-[#a99fc7]">
                  Compare new traces with the Gold Traces your team has approved. Visual reports
                  show reviewers where behavior changed and which risks need human judgment.
                </p>
                <p className="mt-4 max-w-[760px] text-[15px] leading-[1.65] text-am-muted">
                  <strong className="text-[#f2effb]">One standard of evidence across every coding agent.</strong>{" "}
                  Whether your teams use Devin, Claude Code, GitHub Copilot or a mix of agents,
                  they can follow the same verification process. AppMap Enterprise supports
                  managed rollout and organization-wide configuration.
                </p>
                <a href="#standards" className="mt-3 inline-block text-[15px] font-semibold text-am-brand hover:underline">
                  See how runtime behavior analysis maps to security standards →
                </a>
              </div>
              <figure className="min-w-0 rounded-2xl border border-[#443366] bg-[#15102a] p-4 text-[#f2effb] shadow-xl sm:p-6">
                <figcaption className="mb-5">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#ff80cb]">Example · Gold Trace comparison</span>
                  <span className="mt-2 block text-xl font-bold">Same five records. A different total.</span>
                </figcaption>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: "Gold Trace", note: "Approved baseline", changed: false },
                    { label: "New trace", note: "Pull request", changed: true },
                  ].map(trace => (
                    <div key={trace.label} className="min-w-0 text-center">
                      <div className={trace.changed ? "font-bold text-[#ff9ab0]" : "font-bold text-[#ffda82]"}>{trace.label}</div>
                      <div className="mb-3 text-xs text-[#bbb1d6]">{trace.note}</div>
                      <div className="rounded-lg border border-[#494067] bg-[#211b39] px-1 py-3">
                        <div className="text-sm font-semibold">List query</div>
                        <div className="mt-1 text-xs text-[#ccc3e0]">Account + task</div>
                        <div className="mt-1 text-lg font-bold">5 records</div>
                      </div>
                      <div aria-hidden="true" className="text-lg leading-7 text-[#b39add]">↓</div>
                      <div className={trace.changed ? "rounded-lg border border-[#ff7495] bg-[#391a35] px-1 py-3 text-[#ffb1c1]" : "rounded-lg border border-[#494067] bg-[#211b39] px-1 py-3"}>
                        <div className="text-sm font-semibold">Count query</div>
                        <div className="mt-1 text-xs">{trace.changed ? "Task only" : "Account + task"}</div>
                        <div className="mt-1 text-lg font-bold">{trace.changed ? "Total 6" : "Total 5"}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-5 border-l-2 border-[#ff52ab] pl-3 text-sm leading-relaxed">
                  <strong>Review the missing account filter.</strong> The total includes another customer’s activity.
                </div>
                <a className="mt-4 inline-block text-sm font-semibold text-[#ff85ca] hover:underline" href="/use-cases/security">Inspect the recorded queries →</a>
              </figure>
            </div>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                to="/book-a-demo"
                className="rounded-lg bg-gradient-to-r from-[#ff07aa] to-[#a21caf] px-5 py-2.5 text-[14px] font-semibold text-white shadow-[0_8px_30px_-6px_rgba(255,7,170,0.55)]"
              >
                Plan your rollout
              </Link>
              <Link
                to="/savings-calculator"
                className="rounded-lg border border-[#2c2353] px-5 py-2.5 text-[14px] font-semibold text-[#f2effb] hover:border-[#a99fc7]"
              >
                Estimate the value
              </Link>
              <Link
                to="/security-faq"
                className="rounded-lg border border-[#2c2353] px-5 py-2.5 text-[14px] font-semibold text-[#f2effb] hover:border-[#a99fc7]"
              >
                Read the Security FAQ
              </Link>
              <Link
                to="/pricing"
                className="rounded-lg border border-am-line px-5 py-2.5 text-[14px] font-semibold text-am-ink hover:border-am-muted"
              >
                Compare plans
              </Link>
              <a
                href="mailto:info@appmap.io?subject=Platform%20integration"
                className="rounded-lg border border-[#2c2353] px-5 py-2.5 text-[14px] font-semibold text-[#f2effb] hover:border-[#a99fc7]"
              >
                Discuss a platform integration
              </a>
            </div>
          </div>
        </section>

        <RuntimeBehaviorAnalysis />

        <section className="px-6 py-12">
          <div className="mx-auto max-w-[1120px]">
            <h2 className="text-[28px] font-bold tracking-tight text-[#f2effb] sm:text-[34px]">
              Reduce the cost of repeated investigations across teams.
            </h2>
            <p className="mt-4 max-w-[820px] text-[17px] leading-relaxed text-[#a99fc7]">
              When teams commit sanitized Gold Traces, agents working on different branches
              can reuse the same baseline. Each agent can spend its time and tokens investigating
              what changed instead of reconstructing how the last release worked.
            </p>
            <p className="mt-4 max-w-[820px] text-[17px] leading-relaxed text-[#f2effb]">
              In AppMap’s internal benchmark on a private Java application, agents using runtime
              traces fixed the same bugs at about 71% lower cost than agents using source code alone.
            </p>
            <p className="mt-4 max-w-[820px] text-[17px] leading-relaxed text-[#f2effb]">
              A separate benchmark tested 12 bugs in a synthetic Java application with 480,000
              lines of code. Across solved bugs, the best approaches with traces took less than
              half the time and cost less than one-third as much as those without traces,
              using public API token prices.
            </p>
            <p className="mt-3 max-w-[820px] text-[14px] leading-relaxed text-[#a99fc7]">
              Both studies measured debugging. Neither isolated savings from baseline reuse.
            </p>
            <a href="/benchmarks" className="mt-4 inline-block font-semibold text-[#ff07aa] hover:underline">
              See AppMap’s benchmark and study limits →
            </a>
          </div>
        </section>

        <section className="px-6 pb-4">
          <div className="mx-auto flex max-w-[1120px] flex-col gap-5 rounded-2xl border border-[#ff07aa]/45 bg-[#ff07aa]/[0.06] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div className="max-w-[680px]">
              <h2 className="text-[21px] font-bold text-[#f2effb]">
                What could catching defects earlier be worth to your team?
              </h2>
              <p className="mt-2 text-[15px] leading-[1.6] text-[#a99fc7]">
                Enter your own team size, defect history, and costs to compare fixing defects in
                production with fixing them in review.
              </p>
            </div>
            <Link
              to="/savings-calculator"
              className="shrink-0 rounded-lg bg-gradient-to-r from-[#ff07aa] to-[#a21caf] px-5 py-2.5 text-center text-[14px] font-semibold text-white shadow-[0_8px_30px_-6px_rgba(255,7,170,0.55)]"
            >
              Estimate your team&apos;s value
            </Link>
          </div>
        </section>

        <section
          id="security-faq"
          className="border-t border-b border-[#2c2353] bg-[#16112b] px-6 py-20"
        >
          <div className="mx-auto max-w-[1120px]">
            <h2 className="text-[28px] font-extrabold tracking-[-0.8px] text-[#f2effb] sm:text-[34px]">
              Architecture and trust
            </h2>

            <div className="mt-8">
              <DeploymentTopology />
            </div>

            <p className="mt-8 max-w-[820px] text-[14px] leading-[1.6] text-[#a99fc7]">
              Record and compare behavior where your application runs. Keep traces in your
              environment and selected Gold Traces with your code.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[14px]">
              <Link to="/security-faq" className="font-semibold text-am-brand hover:underline">
                Security and telemetry controls
              </Link>
              <ExternalLink href="https://appmap.io/docs/reference/appmap-airgapped-install.html">
                Offline installation
              </ExternalLink>
            </div>
            <p className="mt-4 max-w-[820px] text-[14px] leading-[1.6] text-[#a99fc7]">
              See the{" "}
              <ExternalLink href="https://github.com/getappmap">
                public AppMap repositories
              </ExternalLink>{" "}
              and{" "}
              <ExternalLink href="https://github.com/getappmap/appmap">
                recorded-data format
              </ExternalLink>{" "}
              for implementation details.
            </p>
            <p className="mt-4 max-w-[820px] text-[14px] leading-[1.6] text-[#a99fc7]">
              AppMap Enterprise adds organization configuration pushed from one endpoint,
              organization-registered installs with no license keys on developer machines, and
              organization-managed IDE usage telemetry sent to your configured Splunk endpoint.
            </p>
          </div>
        </section>

        <section className="px-6 py-20">
          <div className="mx-auto max-w-[1120px]">
            <h2 className="text-[28px] font-extrabold tracking-[-0.8px] text-[#f2effb] sm:text-[34px]">
              Adoption at scale: from one workstation to CI
            </h2>
            <ol className="mt-8 grid gap-4 lg:grid-cols-2 lg:items-start">
              {pilotSteps.map((s, i) => (
                <li key={s.h} className="rounded-2xl border border-[#2c2353] bg-[#1c1538] p-6">
                  <div className="text-[12px] font-bold uppercase tracking-[1.5px] text-[#ff07aa]">
                    Step {i + 1}
                  </div>
                  <h3 className="mt-2 text-[17px] font-bold text-[#f2effb]">{s.h}</h3>
                  <p className="mt-2 text-[14.5px] leading-[1.55] text-[#a99fc7]">{s.b}</p>
                  {i === 0 && (
                    <figure className="mt-5 rounded-lg border border-[#2c2353] bg-[#0d0a1a] p-2">
                      <img
                        src="/marketing-assets/img/appmap/call-tree.webp"
                        alt="The call tree AppMap recorded on a developer workstation, as shown in the editor."
                        className="w-full h-auto rounded"
                        loading="lazy"
                        decoding="async"
                      />
                      <figcaption className="px-1 pt-2 text-[12px] text-[#a99fc7]">
                        Recorded in the editor: the call tree the agent queried
                      </figcaption>
                    </figure>
                  )}
                  {i === 1 && (
                    <figure className="mt-5 rounded-lg border border-[#2c2353] bg-[#0d0a1a] p-2">
                      <img
                        src="/assets/examples/workflow-tenant-count-before-after.svg"
                        alt="Before and after diagram of a workflow service. The total count query gains the tenant filter, so the total changes from six to five and matches the five rows shown."
                        className="w-full h-auto rounded"
                        loading="lazy"
                        decoding="async"
                      />
                      <figcaption className="px-1 pt-2 text-[12px] text-[#a99fc7]">
                        The rows were limited to one tenant. The total count was not, until the fix.
                      </figcaption>
                    </figure>
                  )}
                </li>
              ))}
            </ol>

            <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-[rgba(255,7,170,0.5)] bg-[rgba(255,7,170,0.07)] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-[20px] font-bold text-[#f2effb]">
                Bring this workflow to your organization.
              </span>
              <Link
                to="/book-a-demo"
                className="inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#ff07aa] to-[#b31383] px-6 py-3 text-[15px] font-bold text-white transition-opacity hover:opacity-90"
              >
                Discuss your rollout
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

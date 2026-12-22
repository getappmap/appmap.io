import { CopyablePrompt, GOLD_SETUP_PROMPT, INSTALL_SKILLS_DOCS_URL } from "@/components/common/AgentSetupPrompt";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/layout/Header";

const title = "Gold Traces for Regression Testing | AppMap Pro";
const description =
  "Save approved, sanitized runtime traces in Git. Compare new pull requests against the same baseline to spot changes in API calls, SQL and application behavior.";
const url = "https://appmap.io/gold-traces";

export const Route = createFileRoute("/gold-traces")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://appmap.io/marketing-assets/og/og-card.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://appmap.io/marketing-assets/og/og-card.png" },
    ],
    links: [{ rel: "canonical", href: url }],
  }),
  component: GoldTracesPage,
});

const primaryBtn =
  "inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-[#ff07aa] to-[#a21caf] px-5 py-3 text-[15px] font-semibold text-white shadow-[0_8px_30px_-6px_rgba(255,7,170,0.55)] transition hover:brightness-110";
const cards = [
  {
    h: "Blast radius",
    b: "The routes, functions, and queries affected by a change.",
  },
  {
    h: "Architectural drift",
    b: "Refactors and upgrades meant to hold behavior steady, verified to have held it.",
  },
  {
    h: "Hotfix verification",
    b: "The change touched the intended path and nothing else.",
  },
];

function Section({
  heading,
  children,
  alt,
}: {
  heading: string;
  children: React.ReactNode;
  alt?: boolean;
}) {
  return (
    <section
      className={`border-t border-[#2c2353] px-6 py-16 ${alt ? "bg-[#16112b]" : ""}`}
    >
      <div className="mx-auto max-w-[1120px]">
        <h2 className="text-[26px] font-extrabold tracking-[-0.8px] text-[#f2effb] sm:text-[32px]">
          {heading}
        </h2>
        <div className="mt-4 max-w-[820px] text-[16px] leading-[1.7] text-[#a99fc7]">
          {children}
        </div>
      </div>
    </section>
  );
}

function GoldTracesPage() {
  return (
    <div className="min-h-screen bg-[#0d0a1a]">
      <Header />
      <main>
        <section
          className="px-6 pt-20 pb-14"
          style={{
            background:
              "radial-gradient(900px 460px at 78% -8%, rgba(139,92,246,0.22), transparent), radial-gradient(820px 520px at 12% 115%, rgba(255,7,170,0.20), transparent)",
          }}
        >
          <div className="mx-auto max-w-[1120px]">
            <div className="text-[13px] font-bold uppercase tracking-[1.5px] text-[#ff07aa]">
              APPMAP GOLD TRACES
            </div>
            <h1 className="mt-4 max-w-4xl text-[40px] font-extrabold leading-[1.05] tracking-[-1.5px] text-[#f2effb] sm:text-[54px]">
              AppMap Gold Traces
            </h1>
            <p className="mt-5 max-w-[780px] text-[19px] leading-[1.6] text-[#a99fc7]">
              For one review, compare fresh recordings of the same scenario before and after a change.
              With AppMap Pro, save approved, sanitized recordings in Git as Gold Traces.
              Your agent can reuse that baseline on the next pull request instead of recording it again.
            </p>

            <div id="setup" className="mt-10 scroll-mt-24 rounded-xl border border-[#ff07aa] bg-[#1c1538] p-6">
              <h2 className="mb-3 text-2xl font-bold text-white">Protect a workflow on the next PR</h2>
              <p className="mb-5 text-[#c9c2df]">Paste this into your agent after verifying a recording. If your team already has a baseline, your agent can compare against it.</p>
              <CopyablePrompt label="Gold Traces · Pro" prompt={GOLD_SETUP_PROMPT} buttonLabel="Copy Gold Traces prompt" rows={8} />
              <div className="mt-5 flex flex-wrap items-center gap-5">
                <Link to="/pricing" hash="pro" className={primaryBtn}>Get AppMap Pro</Link>
                <a href={INSTALL_SKILLS_DOCS_URL} className="text-white underline">Install the skills</a>
                <Link to="/get-appmap" className="text-white underline">Record your first workflow</Link>
              </div>
            </div>
          </div>
        </section>

        <Section heading="What a Gold Trace is" alt>
          <p>
            An AppMap trace is a recording of what the application did when it ran: the calls it
            made, in what order, and the queries it issued. Gold Traces are the ones your team has
            approved as the baseline. Each one is a small JSON file. At least one trace covers each
            release-critical subsystem, with additional traces for materially different code paths.
          </p>
          <p className="mt-4">
            Source shows the code as written. Documentation shows the code as described. A Gold
            Trace shows what the code did.
          </p>
        </Section>

        <section className="border-t border-[#2c2353] px-6 py-16">
          <div className="mx-auto max-w-[1120px]">
            <h2 className="text-[26px] font-extrabold tracking-[-0.8px] text-[#f2effb] sm:text-[32px]">
              What teams use the comparison for
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {cards.map((c) => (
                <div
                  key={c.h}
                  className="rounded-xl border border-[#2c2353] bg-[#1c1538] px-5 py-5"
                >
                  <div className="text-[16px] font-semibold text-[#f2effb]">{c.h}</div>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[#a99fc7]">{c.b}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Section heading="Where they live" alt>
          <p>
            Gold Traces are committed in the{" "}
            <code className="font-mono text-[#f2effb]">gold_traces/</code> directory, alongside the
            code. Git manages their provenance. They are flagged as binary in{" "}
            <code className="font-mono text-[#f2effb]">.gitattributes</code>, so git never tries to
            merge them. When a feature branch changes behavior, its updated traces merge to main
            with the code, and every future branch inherits them.
          </p>
          <p className="mt-4">
            Every trace uses one format for every language. The specification is open, at{" "}
            <a
              href="https://github.com/getappmap/appmap"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#f2effb] underline decoration-[#ff07aa] underline-offset-2"
            >
              github.com/getappmap/appmap
            </a>
            .
          </p>
        </Section>

        <Section heading="One person configures. The team expands.">
          <p>
            Setup happens once per repository and is committed with the code. A developer asks the
            coding agent to set up AppMap. The appmap-setup skill gets the repository recording.
            The appmap-gold-traces skill creates the directory and analyzes the code and test suite to select the initial set, listed in{" "}
            <code className="font-mono text-[#f2effb]">gold_traces/manifest.yaml</code>. Where
            coverage is missing, the skill suggests the test that would close it, and the coding
            agent can write it. After that, no one else configures anything. Coverage grows as a
            byproduct of normal work: a bug gets fixed, the path gets a trace, and later changes are compared
            against it.
          </p>
        </Section>

        <Section heading="What the review reports" alt>
          <p>
            The appmap-review skill compares the Gold Traces of a base and head revision, matches
            the behavior changes to the code diff, and reports what the change did when it ran: API
            changes and drift, SQL impact, security-affecting paths, unexpected side effects, and
            performance changes. The appmap-diagram skill draws the code path behind each finding.
            Findings are limited to the scenarios that ran.
          </p>
          <p className="mt-4">
            The same review runs locally before push, or in CI, where the findings post to the pull
            request. To review a change that already merged, the appmap-setup-review skill sets up a
            baseline first. AppMap also includes a rule-based scanner for known problems, such as
            N+1 queries.
          </p>
        </Section>

        <Section heading="Sanitize selected baselines before commit">
          <p>
            The Gold Trace workflow sanitizes selected baseline recordings before commit. The AppMap
            CLI's sanitize command removes data values that may contain PII, secrets, or
            credentials. Raw working traces may contain sensitive data and are not automatically
            sanitized; review them under your data policy. Gold Traces are development artifacts.
            Keep them out of production packages and images with your project&apos;s build
            configuration, as you would test and documentation files.
          </p>
        </Section>

        <Section heading="How a set grows in practice" alt>
          <p>
            One of our own production applications adopted Gold Traces in a single day: one commit
            landed the manifest and the PR-time review together, and the skills were vendored so
            every agent session used them automatically. Coverage grew one fix at a time. Each
            incident, once fixed, was pinned as a trace. A read-only drift watch was added on main
            to catch changes from any lane. Each trace carries a plain-language line stating what
            breaks for a user if it fails. Four months of ordinary development later, the set guards
            forty behaviors across content integrity, authorization, ingest, and security paths,
            maintained by a team that is mostly AI agents.
          </p>
        </Section>

        <Section heading="How are Gold Traces different from agent memory files?">
          <p>
            Memory files such as AGENTS.md or CLAUDE.md hold what a team has learned, written down
            after a mistake. Gold Traces hold what the code did. Both can live in the repository,
            and a lesson in a memory file can point to the trace that shows the behavior.
          </p>
        </Section>
      </main>
    </div>
  );
}

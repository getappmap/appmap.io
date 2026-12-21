import { createFileRoute, Link } from "@tanstack/react-router";
import { AgentFirstTasks, FirstAnalysisPair } from "@/components/common/AgentFirstTasks";
import { Header, JETBRAINS_INSTALL_URL, VSCODE_INSTALL_URL } from "@/components/layout/Header";
import {
  AGENT_INSTRUCTIONS_URL,
  COMMUNITY_SLACK_URL,
  INSTALL_SKILLS_DOCS_URL,
  REVIEW_ACTION_URL,
  SETUP_SKILL_URL,
  SKILLS_REPO_URL,
} from "@/components/common/AgentSetupPrompt";

const title = "Try AppMap with your agent | AppMap";
const description =
  "Open your project in Claude, ChatGPT, Grok, Cursor, Devin, or your usual agent and paste one plain-text prompt to run AppMap Analyze without a saved baseline.";

export const Route = createFileRoute("/get-appmap")({
  validateSearch: (search: Record<string, unknown>): { hero?: "A" | "B" } =>
    search.hero === "A" || search.hero === "B" ? { hero: search.hero } : {},
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://appmap.io/get-appmap" },
      { property: "og:image", content: "https://appmap.io/marketing-assets/og/og-card.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://appmap.io/marketing-assets/og/og-card.png" },
    ],
    links: [{ rel: "canonical", href: "https://appmap.io/get-appmap" }],
  }),
  component: GetAppMapPage,
});

const primaryBtn =
  "inline-block rounded-lg bg-gradient-to-r from-[#ff07aa] to-[#a21caf] px-4 py-2 text-[13.5px] font-semibold text-white shadow-[0_8px_30px_-6px_rgba(255,7,170,0.55)] transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff07aa]";
const secondaryBtn =
  "inline-block rounded-lg border border-[#a99fc7]/50 px-4 py-2 text-[13.5px] font-semibold text-[#f2effb] transition hover:border-[#f2effb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff07aa]";
const inlineCode =
  "rounded border border-[#2c2353] bg-[#0d0a1a] px-1.5 py-0.5 font-mono text-[12.5px] text-[#f2effb]";
const referenceLink =
  "font-semibold text-[#f2effb] underline decoration-[#ff07aa] underline-offset-4 hover:text-[#ff07aa] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff07aa]";

const journey = [
  "Open your repository in your agent",
  "Run AppMap Analyze",
  "Inspect the diagram",
];

function GetAppMapPage() {
  const { hero } = Route.useSearch();

  return (
    <div className="min-h-screen bg-[#0d0a1a] text-[#f2effb]">
      <Header hero={hero ?? "B"} />
      <main>
        <section className="border-b border-[#2c2353] px-6 py-14 sm:py-16">
          <div className="mx-auto max-w-[1080px]">
            <div className="text-[13px] font-bold uppercase tracking-[1.5px] text-[#ff07aa]">
              Try AppMap
            </div>
            <h1 className="mt-4 text-[40px] font-extrabold leading-[1.05] tracking-[-1.5px] text-[#f2effb] sm:text-[54px]">
              Start with AppMap Analyze.
            </h1>
            <p className="mt-3 text-sm text-[#c6bfdf]">Community is free for personal, noncommercial use. <a href="/pricing#pro" className="underline underline-offset-4">Pro for work is $15 per developer per month.</a></p>
            <p className="mt-5 max-w-[780px] text-[18px] leading-[1.7] text-[#a99fc7]">
              Open your project in your coding agent. Paste the prompt below to trace one workflow and see what needs attention. No saved baseline required.
            </p>
            <p className="mt-3 max-w-[780px] text-[15px] leading-[1.65] text-[#a99fc7]">
              The prompt is ordinary text. Your agent follows AppMap&apos;s instructions with its
              existing tools. To make a new recording, it needs access to your project and the
              ability to run it. If this session cannot do that yet, the prompt asks it to explain
              the next step.
            </p>

            <ol className="mt-7 grid gap-3 sm:grid-cols-3">
              {journey.map((step, index) => (
                <li
                  key={step}
                  className="flex items-center gap-3 rounded-xl border border-[#2c2353] bg-[#16112b] p-3 text-[13.5px] font-semibold leading-[1.45] text-[#f2effb]"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#ff07aa]/60 text-[12px] text-[#ff07aa]"
                  >
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>

            <div className="mt-6">
              <FirstAnalysisPair />
            </div>

            <p className="mt-4 text-[14px] leading-[1.6] text-[#a99fc7]">
              Worried about adding skills?{" "}
              <Link to="/security-faq" hash="try-skills" className={referenceLink}>
                Try AppMap in a temporary branch &rarr;
              </Link>
            </p>

            <div className="mt-5 text-[14px] leading-[1.6]">
              <a
                href={AGENT_INSTRUCTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={referenceLink}
              >
                Agent setup instructions &rarr;
              </a>
              <p className="mt-1 break-all text-[12.5px] text-[#a99fc7]">
                {AGENT_INSTRUCTIONS_URL}
              </p>
            </div>

            <p className="mt-8 max-w-[780px] text-[#a99fc7]">
              After Analyze, try one pull request. Ask your agent to check integration coverage and add or extend a test if needed.
              Record the same scenario before and after the change, then compare the recordings.
              For repeat reviews, you can save approved, sanitized recordings in Git as Gold Traces.
            </p>
            <AgentFirstTasks />

            <details className="mt-5 rounded-2xl border border-[#2c2353] bg-[#16112b] p-5">
              <summary className="cursor-pointer text-[15px] font-bold text-[#f2effb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff07aa]">
                Agent shortcuts
              </summary>
              <p className="mt-3 text-[14px] leading-[1.65] text-[#a99fc7]">
                Native skill registration and slash commands are optional. If your agent supports
                installed skill registries, you can invoke skills with commands such as{" "}
                <code className={inlineCode}>/appmap-analyze</code> or{" "}
                <code className={inlineCode}>/appmap-review</code>. Otherwise, your agent can read
                and follow the released <code className={inlineCode}>SKILL.md</code> instructions
                directly in plain text. Capabilities vary by session, depending on project access
                and command execution.
              </p>
            </details>

            <details className="mt-6 rounded-2xl border border-[#2c2353] bg-[#16112b] p-5">
              <summary className="cursor-pointer text-[15px] font-bold text-[#f2effb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff07aa]">
                Setup and technical references
              </summary>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-[13.5px]">
                <a
                  href={SKILLS_REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={referenceLink}
                >
                  Skills catalog
                </a>
                <a
                  href={SETUP_SKILL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={referenceLink}
                >
                  appmap-setup skill
                </a>
                <a
                  href={INSTALL_SKILLS_DOCS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={referenceLink}
                >
                  Released-skills installation
                </a>
                <Link to="/cli-quickstart" className={referenceLink}>
                  Manual CLI quickstart
                </Link>
                <a
                  href={REVIEW_ACTION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={referenceLink}
                >
                  Optional CI pull-request reviews
                </a>
              </div>
            </details>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[13.5px]">
              <Link to="/how-it-works" hash="before-merge" className={referenceLink}>
                What AppMap catches
              </Link>
              <Link to="/pricing" className={referenceLink}>
                Compare plans
              </Link>
            </div>

            <div className="mt-8 rounded-2xl border border-[#2c2353] bg-[#16112b] p-6">
              <div className="text-[12px] font-bold uppercase tracking-[1.2px] text-[#a99fc7]">
                Optional editor extensions
              </div>
              <h2 className="mt-2 text-[19px] font-bold text-[#f2effb]">
                Working with an agent in an editor?
              </h2>
              <p className="mt-2 text-[14.5px] leading-[1.65] text-[#a99fc7]">
                Use an extension to explore recorded calls, queries, and exceptions as interactive
                diagrams alongside your coding agent.
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#2c2353] bg-[#0d0a1a] p-4">
                  <p className="text-[14px] leading-[1.6] text-[#a99fc7]">
                    The VS Code extension can install and update the AppMap skills for your agent.
                  </p>
                  <a
                    href={VSCODE_INSTALL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-3 inline-block text-[13.5px] ${referenceLink}`}
                  >
                    Install VS Code extension &rarr;
                  </a>
                </div>
                <div className="rounded-xl border border-[#2c2353] bg-[#0d0a1a] p-4">
                  <p className="text-[14px] leading-[1.6] text-[#a99fc7]">
                    Use the JetBrains plugin to install skills and inspect AppMap recordings.
                  </p>
                  <a
                    href={JETBRAINS_INSTALL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-3 inline-block text-[13.5px] ${referenceLink}`}
                  >
                    Install JetBrains plugin &rarr;
                  </a>
                </div>
              </div>
              <a
                href="https://appmap.io/docs/appmap-docs"
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-4 inline-block text-[13.5px] ${referenceLink}`}
              >
                Editor documentation &rarr;
              </a>
            </div>
          </div>
        </section>

        <section className="border-b border-[#2c2353] bg-[#16112b] px-6 py-16 sm:py-20">
          <div className="mx-auto max-w-[1080px]">
            <h2 className="text-[26px] font-extrabold tracking-[-0.8px] text-[#f2effb] sm:text-[32px]">
              Environment and data handling
            </h2>

            <div className="mt-6 grid gap-4 text-[14.5px] leading-[1.65] text-[#a99fc7] sm:grid-cols-2">
              <div className="rounded-xl border border-[#2c2353] bg-[#0d0a1a] p-5">
                <h3 className="text-[15px] font-bold text-[#f2effb]">Session capabilities</h3>
                <p className="mt-2">
                  Whether you work in a terminal, desktop, or hosted session, creating a new
                  recording requires project access, a shell, and a runnable project with its
                  dependencies and services. No editor extension is required.
                </p>
                <p className="mt-2">
                  If your current session cannot run the app, you can still ask your agent to review
                  recordings or reports you provide, or explain the next step to get a runnable
                  session. Findings cover the scenarios that ran and call out coverage gaps.
                </p>
              </div>
            <div className="rounded-xl border border-[#2c2353] bg-[#0d0a1a] p-5">
                <h3 className="text-[15px] font-bold text-[#f2effb]">
                  Recording, storage, and inference
                </h3>
                <ul className="mt-2 space-y-2">
                  <li>
                    Working recordings: normally <code className={inlineCode}>tmp/appmap/</code>{" "}
                    (gitignored).
                  </li>
                  <li>
                    Generated reports and diagrams: <code className={inlineCode}>.appmap/</code>{" "}
                    (gitignored).
                  </li>
                  <li>
                    Selected baselines: the Gold Trace workflow sanitizes them before commit to{" "}
                    <code className={inlineCode}>gold_traces/baseline/appmaps/</code>, listed in{" "}
                    <code className={inlineCode}>gold_traces/manifest.yaml</code>.
                  </li>
                </ul>
                <p className="mt-3 text-[13.5px]">
                  Raw working traces may contain sensitive data and are not automatically committed
                  or sanitized. Review them under your data policy.
                </p>
                <p className="mt-3 text-[13.5px]">
                  Recording and storage location are separate from model inference. A local or
                  hosted coding agent using a hosted model may send selected context to that
                  provider under its configuration and terms.
                </p>
              </div>
            </div>
          </div>

        </section>

        <section className="px-6 py-16 sm:py-20">
          <div className="mx-auto max-w-[760px] text-center">
            <h2 className="text-[28px] font-extrabold tracking-[-0.8px] text-[#f2effb] sm:text-[34px]">
              Want help with your first review?
            </h2>
            <p className="mt-3 text-[16px] leading-[1.65] text-[#a99fc7]">
              Walk through AppMap on your application with our team, or ask a question in community
              Slack.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link to="/book-a-demo" className={primaryBtn}>
                Book a demo
              </Link>
              <a
                href={COMMUNITY_SLACK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={secondaryBtn}
              >
                Chat with us in community Slack
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

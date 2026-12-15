import { createFileRoute } from "@tanstack/react-router";
import { CopyablePrompt } from "@/components/common/AgentSetupPrompt";
import { Header } from "@/components/layout/Header";

const TRIAL_PROMPT = `Try AppMap on this project in a new temporary branch and a separate worktree or disposable checkout. First show me what files, tools, and environment settings the trial needs, including anything outside that checkout. Preserve my current working tree and uncommitted changes. Read the canonical agent instructions at https://appmap.io/docs/reference/gold-traces#installing-the-skills and follow the complete latest published AppMap skills from https://github.com/getappmap/skills, using the AppMap CLI and the tools available in this session; native skill registration is optional. Before running AppMap, set APPMAP_TELEMETRY_DISABLED=1 for the trial's AppMap CLI commands and any separately started AppMap MCP server. Follow appmap-analyze on one focused scenario and use appmap-diagram to show any recorded finding with its impact and diagram. Keep raw recordings out of Git. Show me the result and the trial's changes before proposing anything to merge or retain. Explain how to clean up the trial without deleting my existing work. If this session cannot run the project, explain the exact next step.`;

const telemetryLinks = [
  {
    label: "Agent and MCP settings",
    href: "https://appmap.io/docs/reference/telemetry#ai-coding-agents-and-the-mcp-server",
  },
  {
    label: "Terminal and CI",
    href: "https://appmap.io/docs/reference/telemetry#command-line-and-ci",
  },
  {
    label: "VS Code",
    href: "https://appmap.io/docs/reference/telemetry#visual-studio-code",
  },
  {
    label: "JetBrains",
    href: "https://appmap.io/docs/reference/telemetry#jetbrains-ides",
  },
  {
    label: "Organization-managed telemetry",
    href: "https://appmap.io/docs/reference/telemetry#organization-managed-telemetry",
  },
  {
    label: "See what is sent",
    href: "https://appmap.io/docs/reference/telemetry#checking-what-is-sent",
  },
];

const securityFaqs = [
  {
    q: "Does AppMap send code or runtime data to the cloud?",
    a: "AppMap does not send traces to an AppMap-operated cloud. Recording and comparison happen where the application runs: your computer, a hosted coding workspace, or CI. Raw working traces may contain sensitive data and require review under your data policy. The Gold Trace workflow sanitizes selected baseline recordings before commit. Recording and storage are separate from inference: any local or hosted coding agent using a hosted model may send selected context to that provider under its configuration and terms.",
  },
  {
    q: "Where does AppMap store runtime behavior?",
    a: "Traces are written in the execution environment at capture time, typically to tmp/appmap in the project. Raw working traces may contain sensitive data. The Gold Trace workflow sanitizes selected baseline recordings before they are committed to gold_traces and versioned with the code. The AppMap skills are open source, and the client implementations can be inspected directly.",
  },
  {
    q: "Where are AppMap files stored?",
    a: "In the execution environment where the application runs and, for selected baselines, in your repository. Working traces normally live in tmp/appmap. AppMap Gold Traces live in gold_traces. They are plain files: retention follows your environment and repository controls, and deleting a trace is an ordinary file delete.",
  },
  {
    q: "Is sign in required to use AppMap?",
    a: "The optional editor extensions may ask for a one-time identity check via GitHub, GitLab, or email. No traces are involved in that editor activation. CLI + skills setup does not require an IDE. Enterprise deployments support offline activation and internal distribution for air-gapped environments.",
  },
  {
    q: "Does signing in with GitHub or GitLab give AppMap access to my code?",
    a: "No. GitHub and GitLab act as OAuth identity providers only. The requested scopes cover your email address and public profile, nothing else. AppMap requires no permissions to your hosted code.",
  },
  {
    q: "How does AppMap work with MCP?",
    a: "Coding agents can use the AppMap CLI and skills directly. MCP is optional: agents that support it can query indexed traces over the Model Context Protocol, calling get_call_tree, find_calls, find_queries, and find_requests on the AppMap MCP server. Developers can inspect the same traces as diagrams with or without an editor extension.",
  },
  {
    q: "Is turning off telemetry the same as an offline or managed deployment?",
    a: "No. Disabling telemetry does not disable all network traffic: sign-in, license checks, downloads, updates, remote configuration and hosted coding agents may still use the network. Enterprise deployments can use administrator-managed configuration, offline activation and internal distribution. Managed diagnostic reporting can be routed to a customer-controlled Splunk endpoint instead of the default telemetry service. Work with your administrator and AppMap to configure and verify the deployment's network requirements.",
  },
];

const title = "Security FAQ | AppMap";
const description =
  "Try AppMap on a temporary branch, control usage telemetry, and understand recording, storage, and hosted-model inference.";
const inlineCode =
  "break-words rounded border border-[#2c2353] bg-[#0d0a1a] px-1.5 py-0.5 font-mono text-[12.5px] text-[#f2effb]";
const referenceLink =
  "font-semibold text-[#f2effb] underline decoration-[#ff07aa] underline-offset-4 hover:text-[#ff07aa] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff07aa]";

export const Route = createFileRoute("/security-faq")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://appmap.io/security-faq" },
      { property: "og:image", content: "https://appmap.io/marketing-assets/og/og-card.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://appmap.io/marketing-assets/og/og-card.png" },
    ],
    links: [{ rel: "canonical", href: "https://appmap.io/security-faq" }],
  }),
  component: SecurityFaqPage,
});

function SecurityFaqPage() {
  return (
    <div className="min-h-screen bg-[#0d0a1a] text-[#f2effb]">
      <Header />
      <main>
        <section className="px-6 pb-10 pt-16">
          <div className="mx-auto max-w-[1120px]">
            <div className="text-[13px] font-bold uppercase tracking-[1.5px] text-[#ff07aa]">
              Security FAQ
            </div>
            <h1 className="mt-4 max-w-4xl text-[40px] font-extrabold leading-[1.05] tracking-[-1.5px] text-[#f2effb] sm:text-[54px]">
              Know where recording, storage, and inference happen.
            </h1>
          </div>
        </section>

        <section className="border-t border-[#2c2353] bg-[#16112b] px-6 py-16 sm:py-20">
          <div className="mx-auto max-w-[1120px]">
            <article
              id="try-skills"
              className="scroll-mt-24 rounded-2xl border border-[#ff07aa]/50 bg-[#1c1538] p-5 sm:p-8"
            >
              <div className="text-[12px] font-bold uppercase tracking-[1.2px] text-[#ff07aa]">
                A cautious way to try AppMap
              </div>
              <h2 className="mt-2 text-[28px] font-extrabold tracking-[-0.8px] text-[#f2effb] sm:text-[34px]">
                Worried about adding our skills?
              </h2>
              <p className="mt-4 max-w-[850px] text-[16px] leading-[1.7] text-[#a99fc7]">
                Try AppMap on a temporary branch in a separate worktree or disposable copy of your
                project. Your agent can read the released skills directly, so you can inspect the
                instructions and helpers before deciding whether to keep them installed.
              </p>
              <p className="mt-3 max-w-[850px] text-[15px] leading-[1.65] text-[#f2effb]">
                Try one scenario, review the explanation and diagram, inspect the trial&apos;s
                changes, then decide what to keep.
              </p>

              <div className="mt-6">
                <CopyablePrompt
                  label="Try in a temporary branch"
                  prompt={TRIAL_PROMPT}
                  buttonLabel="Copy trial prompt"
                  rows={15}
                />
              </div>

              <details className="mt-6 rounded-xl border border-[#2c2353] bg-[#16112b] p-5">
                <summary className="cursor-pointer text-[15px] font-bold text-[#f2effb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff07aa]">
                  Set up the branch yourself{" "}
                  <span className="font-normal text-[#a99fc7]">(optional)</span>
                </summary>
                <p className="mt-3 text-[14.5px] leading-[1.65] text-[#a99fc7]">
                  Run these commands from your project repository. Choose branch and folder names
                  that are not already in use.
                </p>
                <pre tabIndex={0} className="mt-4 overflow-x-auto rounded-lg border border-[#2c2353] bg-[#0d0a1a] p-4 text-[13px] leading-[1.65] text-[#f2effb]">
                  <code>
                    git worktree add -b appmap-trial ../appmap-trial HEAD{`\n`}cd ../appmap-trial
                  </code>
                </pre>
                <p className="mt-4 text-[14.5px] leading-[1.65] text-[#a99fc7]">
                  After reviewing the trial&apos;s changes, return to your original checkout. You
                  can remove an unmodified trial worktree with{" "}
                  <code className={inlineCode}>git worktree remove ../appmap-trial</code> and delete
                  the temporary branch only when you no longer need it. Removing the branch or
                  worktree does not uninstall shared tools or skills outside that checkout.
                </p>
              </details>

              <p className="mt-6 rounded-xl border border-[#a99fc7]/30 bg-[#0d0a1a] p-4 text-[14px] leading-[1.65] text-[#a99fc7]">
                <strong className="text-[#f2effb]">Important:</strong> A separate branch or worktree
                keeps project changes apart; it is not a security sandbox. Tool installation,
                credentials, network access, and your agent&apos;s model settings still follow the
                environment you use.
              </p>
            </article>

            <article
              id="telemetry"
              className="mt-8 scroll-mt-24 rounded-2xl border border-[#2c2353] bg-[#1c1538] p-5 sm:p-8"
            >
              <h2 className="text-[26px] font-extrabold tracking-[-0.7px] text-[#f2effb] sm:text-[32px]">
                Can I turn off AppMap usage telemetry?
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.7] text-[#a99fc7]">
                Yes. Usage telemetry is on by default. It can include features, commands and
                arguments, errors and crashes, product, IDE and OS versions, and project paths or
                repository URLs, tied with a hashed machine identifier.
              </p>

              <div className="mt-6 grid gap-5 lg:grid-cols-2">
                <section className="rounded-xl border border-[#2c2353] bg-[#16112b] p-5">
                  <h3 className="text-[17px] font-bold text-[#f2effb]">Agent, terminal, and CI</h3>
                  <p className="mt-3 text-[14.5px] leading-[1.7] text-[#a99fc7]">
                    Set <code className={inlineCode}>APPMAP_TELEMETRY_DISABLED=1</code> in the
                    environment of each AppMap process. An MCP-only environment setting covers only
                    that MCP server. Agent shell commands and independently started MCP servers need
                    the setting too.
                  </p>
                </section>
                <section className="rounded-xl border border-[#2c2353] bg-[#16112b] p-5">
                  <h3 className="text-[17px] font-bold text-[#f2effb]">Editor extensions</h3>
                  <p className="mt-3 text-[14.5px] leading-[1.7] text-[#a99fc7]">
                    In VS Code, set <code className={inlineCode}>telemetry.telemetryLevel=off</code>
                    . In JetBrains, open Settings or Preferences, then Tools, AppMap, and clear
                    Enable telemetry. An IDE opt-out does not automatically cover independently
                    started CLI or MCP processes.
                  </p>
                </section>
              </div>

              <p className="mt-5 text-[14.5px] leading-[1.7] text-[#a99fc7]">
                Organization-managed Splunk telemetry can follow administrator policy regardless of
                an individual IDE opt-out. See the organization-managed documentation below for that
                deployment model.
              </p>
              <p className="mt-3 text-[14.5px] leading-[1.7] text-[#a99fc7]">
                Disabling usage telemetry does not disable transfers to your configured LLM provider
                or calling agent. Recording and storage, usage telemetry, and model inference are
                separate.
              </p>
              <p className="mt-3 text-[14.5px] leading-[1.7] text-[#a99fc7]">
                To inspect CLI events, set{" "}
                <code className={inlineCode}>APPMAP_TELEMETRY_DEBUG=1</code>
                to print them to standard error. With telemetry disabled, this shows what would have
                been sent without sending it.
              </p>

              <nav aria-label="Telemetry documentation" className="mt-6">
                <ul className="grid gap-x-6 gap-y-3 text-[14px] sm:grid-cols-2 lg:grid-cols-3">
                  {telemetryLinks.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={referenceLink}
                      >
                        {link.label} &rarr;
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </article>

            <h2 className="mt-12 text-[26px] font-extrabold tracking-[-0.7px] text-[#f2effb] sm:text-[32px]">
              More security questions
            </h2>
            <div className="mt-6 divide-y divide-[#2c2353] rounded-2xl border border-[#2c2353] bg-[#1c1538]">
              {securityFaqs.map((f) => (
                <details key={f.q} className="group px-6 py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between text-[16px] font-semibold text-[#f2effb]">
                    <span>{f.q}</span>
                    <span className="ml-4 text-[#ff07aa] transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-[14.5px] leading-[1.6] text-[#a99fc7]">{f.a}</p>
                </details>
              ))}
            </div>
            <div className="mt-6 text-right">
              <a
                href="https://appmap.io/security"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] font-semibold text-[#ff07aa] hover:underline"
              >
                Read: AppMap security →
              </a>
            </div>
          </div>
        </section>

        <section
          id="report-a-security-issue"
          className="border-t border-[#2c2353] px-6 py-16 scroll-mt-20"
        >
          <div className="mx-auto max-w-[1120px]">
            <h2 className="text-[24px] font-extrabold tracking-[-0.6px] text-[#f2effb] sm:text-[28px]">
              Report a security issue
            </h2>
            <p className="mt-4 max-w-[720px] text-[15.5px] leading-[1.7] text-[#a99fc7]">
              If you believe you have found a vulnerability in AppMap, email{" "}
              <a href="mailto:info@appmap.io" className="text-[#ff07aa] underline underline-offset-2">
                info@appmap.io
              </a>{" "}
              with a description of the issue and steps to reproduce it. Please report
              vulnerabilities privately by email rather than in a public issue tracker, and give us
              a reasonable window to address the issue before disclosing it.
            </p>
            <p className="mt-3 max-w-[720px] text-[15.5px] leading-[1.7] text-[#a99fc7]">
              This policy is also published at{" "}
              <a href="/.well-known/security.txt" className="text-[#ff07aa] underline underline-offset-2">
                /.well-known/security.txt
              </a>
              .
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

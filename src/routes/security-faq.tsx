import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/layout/Header";

const securityFaqs: { q: string; a: string; links?: { label: string; href: string }[] }[] = [
  {
    q: "Does AppMap send code or runtime data to the cloud?",
    a: "AppMap does not send traces to an AppMap-operated cloud. AppMap records, sanitizes, and compares traces in your developer environment or CI. Working AppMap traces stay in the developer environment. When Gold Traces are committed with the code, AppMap sanitizes them first. If the developer uses a hosted coding agent, some context goes to that provider. The provider's configuration and terms apply.",
  },
  {
    q: "Where does AppMap store runtime behavior?",
    a: "Traces are written locally at capture time, typically to a tmp/appmap directory in the project. Traces your team keeps as AppMap Gold Traces are committed to the gold_traces directory in the repository and versioned like any other file. Gold Traces are sanitized before they are committed to protect against including PII, secrets, or credentials. AppMap is open source, so the implementation can be inspected directly.",
  },
  {
    q: "Where are AppMap files stored?",
    a: "On the developer machine and in your repository. Working traces live in tmp/appmap. AppMap Gold Traces live in the gold_traces directory in the repository. They are plain files: retention is under your control, and deleting a trace is an ordinary file delete.",
  },
  {
    q: "Is sign in required to use AppMap?",
    a: "Community activation is a one-time identity check via GitHub, GitLab, or email, in the editor. No traces are involved. Enterprise deployments support offline activation and internal distribution for air-gapped environments.",
  },
  {
    q: "Does signing in with GitHub or GitLab give AppMap access to my code?",
    a: "No. GitHub and GitLab act as OAuth identity providers only. The requested scopes cover your email address and public profile, nothing else. AppMap requires no permissions to your hosted code.",
  },
  {
    q: "What product telemetry does AppMap collect?",
    a: "AppMap usage statistics and AppMap crash statistics are separate from runtime traces. Depending on the product and configuration, events can include product version, platform and session information, command or feature usage, and error details. Managed diagnostic reporting can include additional deployment and machine information. These diagnostics are not a cloud service for storing your application traces.",
  },
  {
    q: "How do I turn off product telemetry?",
    a: "For standard installations, set VS Code's Telemetry Level to off, or disable telemetry in the AppMap plugin settings in JetBrains. For a separately launched AppMap CLI, MCP server, coding agent or CI process using AppMap's shared telemetry client, set APPMAP_TELEMETRY_DISABLED=1 in the environment before starting that process. An IDE setting does not automatically govern independently launched processes. In managed deployments, a configured Splunk reporter can override individual IDE telemetry preferences; ask your administrator which policy applies.",
    links: [
      { label: "VS Code telemetry configuration", href: "https://github.com/getappmap/vscode-appland/blob/master/doc/telemetry.md" },
      { label: "JetBrains organization configuration", href: "https://github.com/getappmap/appmap-intellij-plugin/blob/main/ORGANIZATION_CONFIGURATION.md" },
      { label: "CLI telemetry configuration", href: "https://github.com/getappmap/appmap-js/blob/main/packages/telemetry/README.md" },
    ],
  },
  {
    q: "Is turning off telemetry the same as an offline or managed deployment?",
    a: "No. Disabling telemetry does not disable all network traffic: sign-in, license checks, downloads, updates, remote configuration and hosted coding agents may still use the network. Enterprise deployments can use administrator-managed configuration, offline activation and internal distribution. Managed diagnostic reporting can be routed to a customer-controlled Splunk endpoint instead of the default telemetry service. Work with your administrator and AppMap to configure and verify the deployment's network requirements.",
  },
  {
    q: "How does AppMap work with MCP?",
    a: "AppMap exposes the traces over the Model Context Protocol. Coding agents query the same traces behind the maps you see in the editor, calling get_call_tree, find_calls, find_queries, and find_requests over the AppMap MCP server.",
  },
];

const title = "Security FAQ | AppMap";
const description =
  "How AppMap handles code, runtime data, sign in, and file storage. AppMap traces stay in your environment.";

export const Route = createFileRoute("/security-faq")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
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
        <section className="px-6 pt-16 pb-10">
          <div className="mx-auto max-w-[1120px]">
            <div className="text-[13px] font-bold uppercase tracking-[1.5px] text-[#ff07aa]">
              Security FAQ
            </div>
            <h1 className="mt-4 max-w-4xl text-[40px] font-extrabold leading-[1.05] tracking-[-1.5px] text-[#f2effb] sm:text-[54px]">
              AppMap traces stay in your environment.
            </h1>
          </div>
        </section>

        <section className="border-t border-[#2c2353] bg-[#16112b] px-6 py-20">
          <div className="mx-auto max-w-[1120px]">
            <h2 className="text-[28px] font-extrabold tracking-[-0.8px] text-[#f2effb] sm:text-[34px]">Security FAQ</h2>
            <div className="mt-8 divide-y divide-[#2c2353] rounded-2xl border border-[#2c2353] bg-[#1c1538]">
              {securityFaqs.map((f) => (
                <details key={f.q} className="group px-6 py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between text-[16px] font-semibold text-[#f2effb]">
                    <span>{f.q}</span>
                    <span className="ml-4 text-[#ff07aa] transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-[14.5px] leading-[1.6] text-[#a99fc7]">{f.a}</p>
                  {f.links && (
                    <ul className="mt-3 space-y-1 text-[14px]">
                      {f.links.map((link) => (
                        <li key={link.href}>
                          <a href={link.href} className="text-[#ff07aa] hover:underline">{link.label}</a>
                        </li>
                      ))}
                    </ul>
                  )}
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
              <a href="mailto:info@appmap.io" className="text-[#ff07aa] hover:underline">
                info@appmap.io
              </a>{" "}
              with a description of the issue and steps to reproduce it. Please report
              vulnerabilities privately by email rather than in a public issue tracker, and give us
              a reasonable window to address the issue before disclosing it.
            </p>
            <p className="mt-3 max-w-[720px] text-[15.5px] leading-[1.7] text-[#a99fc7]">
              This policy is also published at{" "}
              <a href="/.well-known/security.txt" className="text-[#ff07aa] hover:underline">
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
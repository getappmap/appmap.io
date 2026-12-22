import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/layout/Header";
import {
  COMMUNITY_SLACK_URL,
  INSTALL_SKILLS_DOCS_URL,
  SKILLS_REPO_URL,
} from "@/components/common/AgentSetupPrompt";

const title = "CLI + skills quickstart | AppMap";
const description =
  "Install the AppMap CLI, record a test, query the result, and connect an optional MCP client, step by step from the command line.";
const url = "https://appmap.io/cli-quickstart";

export const Route = createFileRoute("/cli-quickstart")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: "article" },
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
  component: CliQuickstartPage,
});

const code =
  "rounded bg-[#0d0a1a] border border-[#2c2353] px-1.5 py-0.5 font-mono text-[13px] text-[#f2effb]";
const linkAccent = "font-semibold text-[#ff07aa] hover:underline";
const primaryBtn =
  "inline-block rounded-lg bg-gradient-to-r from-[#ff07aa] to-[#a21caf] px-4 py-2 text-[13.5px] font-semibold text-white shadow-[0_8px_30px_-6px_rgba(255,7,170,0.55)] transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff07aa]";
const secondaryBtn =
  "inline-block rounded-lg border border-[#a99fc7]/50 px-4 py-2 text-[13.5px] font-semibold text-[#f2effb] transition hover:border-[#f2effb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff07aa]";

const steps: { n: number; title: string; body: React.ReactNode }[] = [
  {
    n: 1,
    title: "Install and verify the CLI binary",
    body: (
      <>
        The <code className={code}>appmap-setup</code> skill fetches the platform binary from the
        official release manifest, verifies its checksum, and installs it at the canonical path{" "}
        <code className={code}>~/.appmap/bin/appmap</code> (on Windows, your user{" "}
        <code className={code}>.appmap/bin/appmap.exe</code>). For manual installation, download the
        matching platform binary from the official{" "}
        <a
          href="https://github.com/getappmap/appmap-js/releases"
          target="_blank"
          rel="noopener noreferrer"
          className={linkAccent}
        >
          AppMap releases page
        </a>
        , verify the download, and place it at <code className={code}>~/.appmap/bin/appmap</code> so
        the AppMap skills can find it reliably. Adding <code className={code}>~/.appmap/bin</code>{" "}
        to your <code className={code}>PATH</code> is optional convenience.
      </>
    ),
  },
  {
    n: 2,
    title: "Configure recording for your repository",
    body: (
      <>
        Install the appropriate language recorder for your project and create{" "}
        <code className={code}>appmap.yml</code>. Follow the{" "}
        <a
          href="https://appmap.io/docs/reference/appmap-client-cli.html"
          target="_blank"
          rel="noopener noreferrer"
          className={linkAccent}
        >
          CLI reference
        </a>{" "}
        or let <code className={code}>appmap-setup</code> inspect your project dependencies and
        configure it for you.
      </>
    ),
  },
  {
    n: 3,
    title: "Record a focused test or scenario",
    body: (
      <>
        Run an existing test or repeatable application scenario with the recorder enabled. Working
        recordings normally land in <code className={code}>tmp/appmap/</code> and stay out of Git.
      </>
    ),
  },
  {
    n: 4,
    title: "Index",
    body: (
      <>
        Run <code className={code}>~/.appmap/bin/appmap index</code> to build the local index for
        queries and comparisons, or <code className={code}>~/.appmap/bin/appmap index --watch</code>{" "}
        while iterating.
      </>
    ),
  },
  {
    n: 5,
    title: "See the result",
    body: (
      <>
        Inspect your recordings locally with{" "}
        <code className={code}>~/.appmap/bin/appmap query ui --appmap-dir tmp/appmap</code>, or open
        the report and diagram your agent generates. In a hosted workspace, open the UI through your
        workspace&apos;s private forwarded URL or view an openable report or image file instead of
        an unreachable <code className={code}>localhost</code> address.
      </>
    ),
  },
  {
    n: 6,
    title: "Optional: connect an MCP client",
    body: (
      <>
        CLI + skills work directly without MCP. If you also want an MCP-capable client to query
        indexed traces directly, point it at the AppMap MCP server using the canonical binary path
        (expand <code className={code}>~</code> to your full home directory if your client requires
        an absolute path):
      </>
    ),
  },
];

const mcpConfig = `{"mcpServers": {"appmap": {"command": "~/.appmap/bin/appmap", "args": ["query", "mcp"]}}}`;

const docBtn =
  "inline-block rounded-lg border border-[#2c2353] px-4 py-2 text-[13.5px] font-semibold text-[#f2effb] hover:border-[#a99fc7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff07aa]";

function CliQuickstartPage() {
  return (
    <div className="min-h-screen bg-[#0d0a1a] text-[#f2effb]">
      <Header />
      <main>
        <section className="px-6 pt-16 pb-10">
          <div className="mx-auto max-w-[1080px]">
            <div className="text-[13px] font-bold uppercase tracking-[1.5px] text-[#ff07aa]">
              CLI Quickstart
            </div>
            <h1 className="mt-4 text-[40px] font-extrabold leading-[1.05] tracking-[-1.5px] text-[#f2effb] sm:text-[54px]">
              Run AppMap from the command line.
            </h1>
            <p className="mt-5 max-w-[780px] text-[18px] leading-[1.65] text-[#a99fc7]">
              These are the steps <code className={code}>appmap-setup</code> runs for you. Follow
              them yourself to install the CLI, record a test and inspect the result.
            </p>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#a99fc7]">
              Prefer to have your agent do it?{" "}
              <Link to="/get-appmap" className={linkAccent}>
                Paste one prompt instead &rarr;
              </Link>
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/features" hash="before-merge" className={docBtn}>
                What AppMap catches &rarr;
              </Link>
              <a
                href={SKILLS_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={docBtn}
              >
                Skills catalog
              </a>
              <a
                href={INSTALL_SKILLS_DOCS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={docBtn}
              >
                Released-skills installation
              </a>
            </div>
          </div>
        </section>

        <section className="px-6 pb-16">
          <div className="mx-auto max-w-[1080px] space-y-5">
            {steps.map((s) => (
              <div key={s.n} className="rounded-2xl border border-[#2c2353] bg-[#1c1538] p-6">
                <div className="flex items-baseline gap-4">
                  <div className="text-[28px] font-extrabold text-[#ff07aa] leading-none">
                    {s.n}
                  </div>
                  <h2 className="text-[19px] font-bold text-[#f2effb]">{s.title}</h2>
                </div>
                <div className="mt-3 text-[15px] leading-[1.65] text-[#a99fc7]">{s.body}</div>
                {s.n === 6 && (
                  <pre tabIndex={0} className="mt-4 overflow-x-auto rounded-lg border border-[#2c2353] bg-[#0d0a1a] p-4 text-[13px] leading-[1.55] text-[#f2effb]">
                    <code className="font-mono">{mcpConfig}</code>
                  </pre>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="px-6 pb-24">
          <div className="mx-auto max-w-[1080px]">
            <div className="flex flex-wrap gap-3">
              <a
                href="https://appmap.io/docs/reference/appmap-client-cli.html"
                target="_blank"
                rel="noopener noreferrer"
                className={docBtn}
              >
                CLI reference
              </a>
              <a
                href="https://appmap.io/docs/reference/appmap-mcp.html"
                target="_blank"
                rel="noopener noreferrer"
                className={docBtn}
              >
                MCP reference
              </a>
            </div>
            <p className="mt-6 text-[14px] leading-[1.65] text-[#a99fc7]">
              Working recordings and generated reports stay local in their documented Git-ignored
              directories. Raw recordings may be sensitive; selected Gold Traces are reviewed and
              sanitized before commit. Recording and storage are separate from model inference, so a
              hosted model may receive selected context under its configuration and terms.
            </p>
            <p className="mt-6 text-[14.5px] leading-[1.65] text-[#a99fc7]">
              <span className="font-semibold text-[#f2effb]">
                Using VS Code or JetBrains? These optional extensions provide AppMap diagram views
                alongside your agent. Both extensions can install skills and manage recordings.
              </span>
            </p>
            <div className="mt-10 rounded-2xl border border-[#2c2353] bg-[#16112b] p-6">
              <h2 className="text-[20px] font-bold text-[#f2effb]">Need a hand?</h2>
              <p className="mt-2 text-[14.5px] leading-[1.65] text-[#a99fc7]">
                Walk through AppMap on your application with our team, or ask a question in
                community Slack.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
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
          </div>
        </section>
      </main>
    </div>
  );
}

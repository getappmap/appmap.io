import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/layout/Header";
import { AgentSetupPrompt, INSTALL_SKILLS_DOCS_URL } from "@/components/common/AgentSetupPrompt";

const title = "Runtime code review for coding agents | AppMap";
const description =
  "Use AppMap Analyze to trace one workflow, compare a pull request and inspect the calls, API requests and SQL behind a change.";
const url = "https://appmap.io/agents";

export const Route = createFileRoute("/agents")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: "article" },
      { property: "og:image", content: "https://appmap.io/marketing-assets/og/og-card.png" },
    ],
    links: [{ rel: "canonical", href: url }],
  }),
  component: Agents,
});

const tasks = [
  [
    "Review a pull request",
    "appmap-review",
    "Run the same scenario on both revisions with equivalent inputs. Compare calls, requests and SQL. Show unexpected side effects and flag paths the tests missed.",
  ],
  [
    "Draw the request path",
    "appmap-diagram",
    "Use the recording behind a finding to show which call issued a query or changed data. Label any existing recording you used.",
  ],
  [
    "Reuse a baseline with Pro",
    "appmap-gold-traces",
    "Select a recording, sanitize it and ask for approval before saving it in Git. Compare future PRs against that approved behavior.",
  ],
];

function Agents() {
  return (
    <div className="min-h-screen bg-[#0e0a19] text-[#f2effb]">
      <Header />
      <main className="mx-auto max-w-4xl px-6 py-16">
        <p className="text-sm font-bold uppercase tracking-widest text-[#ff55be]">Agent docs</p>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
          Trace one change with your coding agent.
        </h1>
        <p className="my-6 text-lg leading-relaxed text-[#c9c2df]">
          Open your project and paste this prompt. Your agent runs one workflow in your environment
          with your chosen model. AppMap records what ran. No saved baseline or AppMap SaaS
          required.
        </p>
        <AgentSetupPrompt />
        <p className="mt-5">
          Already verified a workflow?{" "}
          <Link
            to="/gold-traces"
            hash="setup"
            className="text-[#ff80cf] underline underline-offset-4"
          >
            Set up Gold Traces with Pro →
          </Link>
        </p>
        <h2 className="mt-12 text-2xl font-bold">What to do after Analyze</h2>
        {tasks.map(([heading, skill, detail]) => (
          <section key={skill} className="mt-6 border-t border-[#393054] pt-6">
            <h3 className="text-xl font-semibold">{heading}</h3>
            <code className="text-[#ff80cf]">{skill}</code>
            <p className="mt-2 leading-relaxed text-[#c9c2df]">{detail}</p>
          </section>
        ))}
        <nav
          aria-label="Agent resources"
          className="mt-10 flex flex-wrap gap-6 text-[#ff80cf] underline underline-offset-4"
        >
          <Link to="/features">Explore runtime evidence</Link>
          <Link to="/cli-quickstart">CLI quickstart</Link>
          <a href={INSTALL_SKILLS_DOCS_URL}>Install additional skills</a>
          <Link to="/pricing" hash="pro">
            Compare plans
          </Link>
        </nav>
      </main>
    </div>
  );
}

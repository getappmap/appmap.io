import {
  AGENT_SETUP_PROMPT,
  CopyablePrompt,
  INSTALL_SKILLS_DOCS_URL,
} from "@/components/common/AgentSetupPrompt";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type VisualExample = {
  badge: string;
  learning: string;
  img: string;
  alt: string;
  caption: string;
};

type PromptValuePair = {
  id: string;
  label: string;
  buttonLabel: string;
  prompt: string;
  rows: number;
  example: VisualExample;
};

const FIRST_ANALYSIS: PromptValuePair = {
  id: "first-analysis",
  label: "Start with AppMap Analyze",
  buttonLabel: "Copy Analyze prompt",
  prompt: AGENT_SETUP_PROMPT,
  rows: 13,
  example: {
    badge: "Example result",
    learning: "See why a routine account update breaks a customer's confirmation link.",
    img: "/assets/examples/commerce-confirmation-before-after.svg",
    alt: "Before and after diagram of a commerce application. Before the fix, an admin re-save replaces a pending email confirmation token, so a link already emailed to the customer is rejected. After the fix, the token is kept and the link confirms the email.",
    caption:
      "See the calls and queries behind the finding. Open the diagram for a closer look. If no issue is found, the prompt asks your agent to explain what ran and what was checked.",
  },
};

const FOLLOW_UP_TASKS: PromptValuePair[] = [
  {
    id: "follow-up-question",
    label: "Ask a follow-up question",
    buttonLabel: "Copy task prompt",
    prompt:
      "Use appmap-analyze to investigate my next question about this code and its recordings. Explain what happened and why it matters. For each finding supported by a recording, use appmap-diagram and show the issue, its impact, and the rendered diagram together in your answer or report. If no issue is found, explain what ran and what was checked.",
    rows: 8,
    example: {
      badge: "Example result",
      learning: "See why the rows belong to one customer, but the total does not.",
      img: "/assets/examples/workflow-tenant-count-before-after.svg",
      alt: "Before and after diagram of a workflow service. Before the fix, the list query is limited to one tenant while the total count query is not, so the count includes another tenant's row. After the fix, both queries are scoped to the same tenant.",
      caption: "See the calls and queries behind the finding. Open the diagram for a closer look.",
    },
  },
  {
    id: "review-another-change",
    label: "Review one pull request without a saved baseline",
    buttonLabel: "Copy task prompt",
    prompt:
      "Use the released AppMap review and diagram skills to investigate one pull request in this repository. Confirm the base and proposed revisions and preserve my current work. Choose one important behavior the change could affect. Reuse a focused integration test, or create or extend integration tests for missing paths, and run the same scenario on both revisions with AppMap recording. Compare what changed and what stayed wrong. Show the finding, its impact, and a rendered diagram together, with an openable report. Explain what the scenario did not check. If execution is unavailable, state the exact next step instead of claiming a run. After I review the result, suggest which test, sanitized recordings, and findings are worth keeping with the code.",
    rows: 9,
    example: {
      badge: "Example result",
      learning:
        "See how a missing installment creates a false €50 overpayment, and what changes after the fix.",
      img: "/assets/examples/lending-chargeoff-before-after.svg",
      alt: "Before and after diagram of a lending charge-off calculation. Before the fix, a missing installment causes a false EUR 50.00 overpayment. After the fix, all four installments are included and the overpayment is zero.",
      caption: "See the calls and queries behind the finding. Open the diagram for a closer look.",
    },
  },
  {
    id: "keep-behavior",
    label: "Set up Gold Traces for repeat reviews",
    buttonLabel: "Copy task prompt",
    prompt:
      "Use appmap-gold-traces to select an important recorded scenario for a Gold Trace baseline. Show me a preview of what will be retained and the comparison it enables on a later change. Sanitize the recording, show me the proposed baseline for approval, do not commit it, and explain which scenarios remain uncovered.",
    rows: 8,
    example: {
      badge: "Example workflow",
      learning:
        "Keep important behavior with the code, so your next change can be compared with it.",
      img: "/assets/examples/gold-trace-baseline-workflow.svg",
      alt: "Example workflow diagram: Saved behavior (the behavior you kept with the code) and Next change (the same scenario after a change) feed into See what changed (a clear explanation of intended and unexpected differences).",
      caption:
        "Keep important behavior with your code so the next change can be compared against it.",
    },
  },
];

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff07aa]";

function PromptValueCard({
  pair,
  highlighted = false,
}: {
  pair: PromptValuePair;
  highlighted?: boolean;
}) {
  return (
    <div
      className={`grid gap-6 rounded-2xl border p-5 sm:p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:items-start ${
        highlighted ? "border-[#ff07aa]/50 bg-[#16112b]" : "border-[#2c2353] bg-[#0d0a1a]"
      }`}
    >
      <CopyablePrompt
        label={pair.label}
        prompt={pair.prompt}
        buttonLabel={pair.buttonLabel}
        rows={pair.rows}
      />

      <figure className="flex flex-col">
        <div className="text-[11.5px] font-bold uppercase tracking-[1.2px] text-[#ff07aa]">
          {pair.example.badge}
        </div>
        <p className="mt-1.5 text-[16px] font-bold leading-[1.4] text-[#f2effb]">
          {pair.example.learning}
        </p>
        <Dialog>
          <DialogTrigger asChild>
            <button
              type="button"
              className={`group mt-3 block w-full overflow-hidden rounded-xl border border-[#2c2353] bg-[#131024] text-left transition hover:border-[#ff07aa]/70 ${focusRing}`}
            >
              <img
                src={pair.example.img}
                alt={pair.example.alt}
                loading={highlighted ? "eager" : "lazy"}
                decoding="async"
                className="h-auto w-full object-contain"
              />
              <span className="flex items-center justify-between border-t border-[#2c2353] bg-[#16112b] px-3.5 py-2 text-[12.5px] font-semibold text-[#f2effb] group-hover:text-[#ff07aa]">
                <span>Enlarge full diagram</span>
                <span aria-hidden="true">&#8599;</span>
              </span>
            </button>
          </DialogTrigger>
          <DialogContent className="flex max-h-[92vh] w-[calc(100vw-2rem)] max-w-[1220px] flex-col gap-0 overflow-hidden rounded-2xl border border-[#2c2353] bg-[#16112b] p-0 text-[#f2effb] shadow-2xl [&>button]:right-4 [&>button]:top-4 [&>button]:rounded-lg [&>button]:border [&>button]:border-[#a99fc7]/50 [&>button]:p-2 [&>button]:text-[#f2effb] [&>button]:opacity-100 [&>button]:hover:border-[#f2effb] [&>button]:focus-visible:outline [&>button]:focus-visible:outline-2 [&>button]:focus-visible:outline-offset-2 [&>button]:focus-visible:outline-[#ff07aa]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2c2353] py-3.5 pl-5 pr-14">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[1.2px] text-[#ff07aa]">
                  {pair.example.badge}
                </div>
                <DialogTitle className="mt-0.5 text-[15px] font-bold leading-snug text-[#f2effb]">
                  {pair.example.learning}
                </DialogTitle>
                <DialogDescription className="sr-only">{pair.example.caption}</DialogDescription>
              </div>
              <a
                href={pair.example.img}
                target="_blank"
                rel="noopener noreferrer"
                className={`rounded-lg border border-[#2c2353] px-3 py-1.5 text-[13px] font-semibold text-[#f2effb] hover:border-[#a99fc7] ${focusRing}`}
              >
                Open in new tab &rarr;
              </a>
            </div>
            <div className="overflow-auto bg-[#131024] p-3 sm:p-5">
              <img
                src={pair.example.img}
                alt={pair.example.alt}
                className="mx-auto h-auto max-h-[75vh] w-full object-contain"
              />
            </div>
          </DialogContent>
        </Dialog>
        <figcaption className="mt-2.5 text-[13.5px] leading-[1.6] text-[#a99fc7]">
          {pair.example.caption}
        </figcaption>
      </figure>
    </div>
  );
}

export function FirstAnalysisPair() {
  return <PromptValueCard pair={FIRST_ANALYSIS} highlighted />;
}

export function AgentFirstTasks() {
  return (
    <div id="next-tasks" className="mt-8 scroll-mt-24">
      <section className="mb-6 rounded-2xl border border-[#ff07aa]/50 bg-[#16112b] p-5 sm:p-7">
        <h2 className="text-xl font-bold text-[#f2effb]">Will you review this workflow again?</h2>
        <p className="mt-3 leading-relaxed text-[#bbb1d6]">
          For one pull request, compare fresh recordings from both revisions. For repeat reviews,
          save an approved, sanitized recording in Git as a Gold Trace. Your agent can reuse it
          instead of spending time and tokens recreating the baseline on each branch.
        </p>
        <p className="mt-3 text-[#f2effb]">Pro includes priority help choosing scenarios, setting up Gold Traces and running reviews in CI.</p>
        <div className="mt-5 flex flex-wrap gap-5 font-semibold">
          <a href="/pricing#pro" className="text-[#ff80cf] underline underline-offset-4">Get Pro · $15/month/dev</a>
          <a href="/gold-traces" className="text-white underline underline-offset-4">Explore Gold Traces</a>
          <a href="/enterprise" className="text-white underline underline-offset-4">Manage rollout across teams</a>
        </div>
      </section>
      <details className="rounded-2xl border border-[#2c2353] bg-[#16112b] p-5 sm:p-7">
        <summary className={`cursor-pointer text-[18px] font-bold text-[#f2effb] ${focusRing}`}>
          Follow up, compare two recordings or prepare Gold Traces
        </summary>
        <p className="mt-3 text-[14px] leading-[1.65] text-[#a99fc7]">
          Ask another question, review a later change, or retain selected behavior when it is useful
          for your project. These are optional next steps, not requirements for the first analysis.
        </p>
        <div className="mt-5 space-y-5">
          {FOLLOW_UP_TASKS.map((task) => (
            <PromptValueCard key={task.id} pair={task} />
          ))}
        </div>
        <p className="mt-5 text-[13.5px] leading-[1.65] text-[#a99fc7]">
          Continue with the AppMap CLI and skills in your existing agent. No editor is needed. Use
          the{" "}
          <a
            href={INSTALL_SKILLS_DOCS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`font-semibold text-[#f2effb] underline decoration-[#ff07aa] underline-offset-4 hover:text-[#ff07aa] ${focusRing}`}
          >
            released-skills instructions
          </a>{" "}
          for advanced workflows. Keep raw recordings out of Git.
        </p>
      </details>
    </div>
  );
}

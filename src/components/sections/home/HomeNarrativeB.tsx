import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { BranchingWorkflow } from "./BranchingWorkflow";
import { EnterpriseStrip } from "./EnterpriseStrip";
import { InstallPanels } from "./HomeHero";
import { Reviews } from "./Reviews";

const TENANT_IMG = "/assets/examples/workflow-tenant-count-before-after.svg";
const TENANT_ALT =
  "Before and after diagram of a search request in a workflow service. Before the fix, the row query is limited to one tenant but the count query is not, so the total is six instead of five. After the fix, both queries are tenant-scoped and both report five.";

const h2 =
  "max-w-[820px] text-[26px] font-extrabold leading-tight tracking-[-0.8px] text-[#f2effb] sm:text-[34px]";
const body = "max-w-[760px] text-[15.5px] leading-[1.65] text-[#a99fc7] sm:text-[16.5px]";
const primaryCta =
  "rounded-lg bg-gradient-to-r from-[#ff07aa] to-[#a21caf] px-5 py-2.5 text-[14px] font-semibold text-white shadow-[0_8px_30px_-6px_rgba(255,7,170,0.55)] transition hover:brightness-110";
const secondaryCta =
  "rounded-lg border border-[#2c2353] px-5 py-2.5 text-[14px] font-semibold text-[#f2effb] transition hover:border-[#a99fc7]";

const WORKFLOW = [
  {
    title: "Run it twice",
    text: "Your agent runs the same scenario on the base revision and on the proposed change, with AppMap recording both.",
  },
  {
    title: "See the evidence",
    text: "It shows the calls and database queries that differ, with a diagram you can open.",
  },
  {
    title: "You decide",
    text: "The developer reads the evidence and decides what to accept.",
  },
];

const ACCOUNTABLE = [
  {
    who: "Controls",
    text: "Show the recorded run of the workflow a control depends on, before and after the change, instead of describing it from memory.",
  },
  {
    who: "Downtime",
    text: "See calls, queries, and outside services a change added to a critical workflow while it is still in review.",
  },
  {
    who: "Security",
    text: "See whether the permission check ran on the recorded path.",
  },
];

const EVIDENCE = [
  {
    when: "Before the fix",
    counted: "Record query scoped to the tenant. Count query was not.",
    result: "5 records, total of 6",
  },
  {
    when: "After the fix",
    counted: "Both queries scoped to the same tenant.",
    result: "5 records, total of 5",
  },
];

const VERIFIED = [
  "The record query and the count query were both scoped to the same tenant.",
  "The recorded request returned five records and a total of five.",
  "The records themselves stayed within the customer's account in both runs.",
];

/** Full-page narrative for homepage variant B. Rendered between the hero and the closing CTA. */
export function HomeNarrativeB() {
  return (
    <>
      <section className="border-t border-b border-[#2c2353] bg-[#0d0a1a] px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-[1120px]">
          <p className="text-[17px] font-semibold leading-snug text-[#a99fc7] sm:text-[20px]">
            Developers are already reviewing AI-generated code.
          </p>
          <h2 className={`mt-2 ${h2}`}>The question is how much those reviews actually verify.</h2>
          <p className={`mt-4 ${body}`}>
            The people who approve a release stay answerable for how it behaves in production, and
            code now arrives faster than that behavior can be checked. AppMap records the
            application running the workflows that matter, so the review rests on what the
            application did in the scenario that was run.
          </p>
          <dl className="mt-8 max-w-[860px] divide-y divide-am-line border-y border-am-line">
            {ACCOUNTABLE.map((a) => (
              <div
                key={a.who}
                className="grid gap-1 py-4 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-6"
              >
                <dt className="text-[15px] font-bold text-am-ink">{a.who}</dt>
                <dd className="text-[15px] leading-[1.6] text-am-muted">{a.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section
        id="tenant-isolation"
        className="scroll-mt-20 border-b border-[#2c2353] bg-[#16112b] px-4 py-12 sm:px-6 sm:py-16"
      >
        <div className="mx-auto max-w-[1120px]">
          <h2 className={h2}>Five results. Why does the total say six?</h2>
          <p className={`mt-4 ${body}`}>
            The application returned only the customer&rsquo;s five records, but the separate count
            query included a match from another tenant. The total leaked information across
            accounts, not the contents of another record.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="min-w-0 rounded-lg border border-am-brand/60 bg-am-card p-5 sm:p-6">
              <h3 className="text-[12.5px] font-bold uppercase tracking-[1.4px] text-am-brand">
                What the application did
              </h3>
              <dl className="mt-3 grid grid-cols-2 gap-4">
                {EVIDENCE.map((e, i) => (
                  <div
                    key={e.when}
                    className={`min-w-0 border-t-2 pt-2 ${i === 0 ? "border-am-brand" : "border-am-success"}`}
                  >
                    <dt className="text-[12px] font-bold uppercase leading-5 text-am-muted">
                      {e.when}
                    </dt>
                    <dd className="mt-1 text-[14px] leading-[1.5] text-am-muted">{e.counted}</dd>
                    <dd
                      className={`mt-1 text-[18px] font-bold leading-[1.2] sm:text-[20px] ${i === 0 ? "text-am-brand" : "text-am-success"}`}
                    >
                      {e.result}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-[14.5px] leading-[1.6] text-am-muted">
                A customer could learn that a matching record exists in another account. Tenant
                isolation is a control your customers and auditors expect to hold on every request.
              </p>
            </div>

            <div className="min-w-0 rounded-lg border border-am-line bg-am-card p-5 sm:p-6">
              <h3 className="text-[12.5px] font-bold uppercase tracking-[1.4px] text-am-muted">
                What was verified in this workflow
              </h3>
              <ul className="mt-3 space-y-2.5 text-[15px] leading-[1.55] text-am-ink">
                {VERIFIED.map((v) => (
                  <li key={v} className="flex gap-2.5">
                    <span aria-hidden="true" className="text-am-success">
                      &#10003;
                    </span>
                    <span className="min-w-0">{v}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[14.5px] leading-[1.6] text-am-muted">
                Verified for this search request. Other requests that cross account boundaries need
                their own recordings.
              </p>
            </div>
          </div>

          <figure className="mt-6 min-w-0">
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  variant="ghost"
                  aria-label="Enlarge diagram: tenant-scoped search before and after the fix"
                  className="group block h-auto w-full overflow-hidden whitespace-normal rounded-lg border border-am-line bg-am-bg p-0 text-am-ink hover:bg-am-bg hover:text-am-ink focus-visible:ring-am-brand"
                >
                  <img
                    src={TENANT_IMG}
                    alt={TENANT_ALT}
                    width={1440}
                    height={1060}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full object-contain"
                  />
                  <span className="flex items-center justify-between border-t border-am-line px-4 py-2 text-[13px] group-hover:text-am-brand">
                    <span>Enlarge full diagram</span>
                    <span aria-hidden="true">&#8599;</span>
                  </span>
                </Button>
              </DialogTrigger>
              <DialogContent className="flex max-h-[92vh] w-[calc(100vw-2rem)] max-w-[1220px] flex-col gap-0 overflow-hidden rounded-lg border-am-line bg-am-bg2 p-0 text-am-ink [&>button]:text-am-ink [&>button]:focus:ring-am-brand">
                <div className="border-b border-am-line py-4 pl-5 pr-14">
                  <DialogTitle className="text-[17px] font-bold leading-snug">
                    Tenant-scoped search: before and after the fix
                  </DialogTitle>
                  <DialogDescription className="sr-only">{TENANT_ALT}</DialogDescription>
                </div>
                <div className="max-h-[75vh] overflow-auto p-3 sm:p-5">
                  <img
                    src={TENANT_IMG}
                    alt={TENANT_ALT}
                    className="mx-auto h-auto w-full min-w-[900px] object-contain"
                  />
                </div>
              </DialogContent>
            </Dialog>
            <figcaption className="mt-3 text-[13.5px] leading-[1.6] text-am-muted">
              The two queries and their tenant filters, before and after the fix.{" "}
              <a
                href={TENANT_IMG}
                target="_blank"
                rel="noopener noreferrer"
                className="text-am-ink underline decoration-am-brand underline-offset-4 hover:text-am-brand"
              >
                Open the diagram in a new tab
              </a>
            </figcaption>
          </figure>
        </div>
      </section>

      <EnterpriseStrip
        heading="Verify more of the critical behavior in each release."
        body="The developers responsible for controls, downtime, and security can check the workflows that matter most against recorded evidence, instead of reconstructing the calls by hand. Reviewers, coding agents, and compliance teams work from the same recordings. The evidence covers only the paths that were recorded, so the workflows not yet recorded stay visible as gaps."
      />

      <section className="border-b border-[#2c2353] bg-[#16112b] px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-[1120px]">
          <h2 className={h2}>Same scenario, both revisions. The developer decides.</h2>
          <ol className="mt-8 grid gap-5 sm:grid-cols-3">
            {WORKFLOW.map((s, i) => (
              <li key={s.title} className="rounded-lg border border-am-line bg-am-card p-5 sm:p-6">
                <div className="text-[12.5px] font-bold uppercase tracking-[1.4px] text-am-brand">
                  Step {i + 1}
                </div>
                <h3 className="mt-2 text-[19px] font-bold leading-snug text-am-ink">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-am-muted">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/how-it-works" className={secondaryCta}>
              See how it works
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-[#2c2353] bg-[#0d0a1a] px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-[1120px]">
          <h2 className={h2}>Repeat the review without repeating the investigation.</h2>
          <p className={`mt-3 ${body}`}>
            Save the scenarios you reviewed and the traces you select in git as Gold Traces. The
            next release reruns them and compares that behavior again, instead of starting from
            nothing. A workflow with no saved scenario is a gap you can see.{" "}
            <Link to="/gold-traces" className="text-[#ff07aa] hover:underline">
              About Gold Traces <span aria-hidden="true">&rarr;</span>
            </Link>
          </p>
          <div className="mt-6">
            <BranchingWorkflow />
          </div>
        </div>
      </section>

      <section className="border-b border-[#2c2353] bg-[#16112b] px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-[1120px]">
          <h2 className={h2}>The cost is review time, plus the defects that escape.</h2>
          <p className={`mt-4 ${body}`}>
            Faster code generation moves cost into review: the hours spent working out what a change
            does, and the defects that still get through. The savings calculator covers the defect
            side only: what catching defects earlier could be worth, from your own numbers.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/savings-calculator" className={primaryCta}>
              Estimate defect costs
            </Link>
            <Link to="/pricing" className={secondaryCta}>
              See pricing
            </Link>
          </div>
        </div>
      </section>

      <Reviews />

      <section
        id="developers"
        className="scroll-mt-20 border-b border-[#2c2353] bg-[#0d0a1a] px-4 py-12 sm:px-6 sm:py-16"
      >
        <div className="mx-auto max-w-[1120px]">
          <h2 className={h2}>For developers: try it on one change.</h2>
          <p className={`mt-3 ${body}`}>
            Paste one prompt into the coding agent you already use and review a change in your own
            repository.
          </p>
          <div className="mt-6">
            <InstallPanels variant="B" />
          </div>
        </div>
      </section>
    </>
  );
}

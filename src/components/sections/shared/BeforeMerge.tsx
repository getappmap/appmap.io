import { Link } from "@tanstack/react-router";
import { AnalyzeVideo } from "@/components/sections/shared/AnalyzeVideo";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const BENEFITS = [
  {
    anchor: "tenant-isolation",
    title: "Protect customer data",
    body: "Keep one customer's information out of another customer's results.",
    img: "/assets/examples/workflow-tenant-count-before-after.svg",
    alt: "Customer count isolation: before, the total includes another customer's activity; after, records and total match the right customer.",
    before:
      "The list shows one customer's records, but the total includes another customer's activity.",
    after: "Both the records and the total are limited to the right customer.",
  },
  {
    title: "Keep workflows working",
    body: "Catch side effects that break the next step for your customer.",
    img: "/assets/examples/commerce-confirmation-before-after.svg",
    alt: "Account confirmation: before, an admin save invalidates the emailed link; after, the token and link are preserved.",
    before:
      "An admin saves an account. The confirmation link already emailed to the customer stops working.",
    after: "The save preserves the confirmation token. The customer's link still works.",
  },
  {
    title: "Stop testing in production on your customers",
    body: "Find broken financial logic while you're reviewing the change.",
    img: "/assets/examples/lending-chargeoff-before-after.svg",
    alt: "Loan calculation: before, a missing installment creates €50 in false overpayment; after, all installments are counted and overpayment is zero.",
    before: "A missing installment makes a loan show €50 in false overpayment.",
    after: "All installments are counted. The false overpayment disappears.",
  },
];

const ADDS = [
  "Your agent sees what actually ran: the requests, internal calls, and database queries behind a change.",
  "Selected behavior stays with your code, so your agent can compare the next change against it.",
  "Your team gets clear diagrams and explanations of what changed and why it matters.",
  "Use the compatible coding agent and model you already choose.",
];

export function BeforeMerge({ withIllustrations = false }: { withIllustrations?: boolean }) {
  return (
    <section
      id="before-merge"
      className="scroll-mt-20 border-b border-[#2c2353] bg-[#16112b] px-6 py-20"
    >
      <div className="mx-auto max-w-[1120px]">
        <h2 className="max-w-[860px] text-[28px] font-extrabold leading-tight tracking-[-0.8px] text-[#f2effb] sm:text-[36px]">
          {withIllustrations
            ? "Catch security issues and breaking changes before the PR merges."
            : "You can inspect complex code changes that AI code reviews can gloss over."}
        </h2>
        {withIllustrations && (
          <p className="mt-4 max-w-[760px] text-[17px] leading-[1.65] text-[#a99fc7]">
            AppMap helps your agent see how a change affects running software, so you can fix problems
            before users encounter them.
          </p>
        )}

        {withIllustrations && (
          <div className="mt-10 grid items-center gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <AnalyzeVideo />
            <div>
              <h3 className="text-[19px] font-bold text-[#f2effb]">
                What AppMap adds to your review
              </h3>
              <ul className="mt-4 space-y-3 text-[15px] leading-[1.6] text-[#a99fc7]">
                {ADDS.map((t) => (
                  <li key={t} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#ff07aa]"
                    />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[14px] leading-[1.6] text-[#a99fc7]">
                Tests, source review, and AI code review still matter. Recorded execution adds the
                interactions between requests, calls, and queries that only show up when the code
                runs.
              </p>
            </div>
          </div>
        )}

        <div className="mt-10 grid gap-6">
          {BENEFITS.map((b) => (
            <article
              key={b.title}
              id={b.anchor}
              className="scroll-mt-20 grid min-w-0 items-center gap-6 rounded-lg border border-am-line bg-am-card p-5 sm:p-6 lg:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)]"
            >
              <div>
                <h3 className="text-[21px] font-bold leading-snug text-am-ink">{b.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-am-muted">{b.body}</p>
                <dl className="mt-5 space-y-4 text-[14px] leading-[1.6]">
                  <div>
                    <dt className="font-bold text-am-ink">Before</dt>
                    <dd className="mt-1 text-am-muted">{b.before}</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-am-brand">After</dt>
                    <dd className="mt-1 text-am-muted">{b.after}</dd>
                  </div>
                </dl>
              </div>
              <figure className="min-w-0">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      variant="ghost"
                      aria-label={`Enlarge full diagram: ${b.title}`}
                      className="group block h-auto w-full overflow-hidden whitespace-normal rounded-lg border border-am-line bg-am-bg p-0 text-am-ink hover:bg-am-bg hover:text-am-ink focus-visible:ring-am-brand"
                    >
                      <img
                        src={b.img}
                        alt={b.alt}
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
                        {b.title}
                      </DialogTitle>
                      <DialogDescription className="sr-only">
                        {b.before} {b.after}
                      </DialogDescription>
                    </div>
                    <div className="max-h-[75vh] overflow-auto p-3 sm:p-5">
                      <img
                        src={b.img}
                        alt={b.alt}
                        className="mx-auto h-auto w-full min-w-[900px] object-contain"
                      />
                    </div>
                  </DialogContent>
                </Dialog>
              </figure>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/get-appmap"
            className="rounded-lg bg-gradient-to-r from-[#ff07aa] to-[#a21caf] px-5 py-2.5 text-[14px] font-semibold text-white shadow-[0_8px_30px_-6px_rgba(255,7,170,0.55)]"
          >
            Try with your agent
          </Link>
          {!withIllustrations && (
            <Link
              to="/how-it-works"
              hash="before-merge"
              className="rounded-lg border border-[#2c2353] px-5 py-2.5 text-[14px] font-semibold text-[#f2effb] hover:border-[#a99fc7]"
            >
              See how it works
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Header } from "@/components/layout/Header";
import { CopyablePrompt } from "@/components/common/AgentSetupPrompt";
import { cases } from "./useCases";

export function caseHead(index: number) {
  const b = cases[index];
  const title = b.seoTitle;
  const href = "https://appmap.io" + b.path;
  return {
    meta: [{ title }, { name: "description", content: b.description },
      { property: "og:title", content: title }, { property: "og:description", content: b.description },
      { property: "og:image", content: "https://appmap.io/marketing-assets/og/og-card.png" },
      { property: "og:url", content: href }],
    links: [{ rel: "canonical", href }],
  };
}

export function UseCasePage({ index }: { index: number }) {
  const b = cases[index];
  const prompt = [
    "Use AppMap to review this change using fresh before-and-after recordings. Start at https://appmap.io/docs/reference/gold-traces#installing-the-skills.",
    b.task,
    "Work locally with synthetic data. Check integration coverage and add or extend a test if needed. Record the same scenario on the base and proposed revisions. Compare both recordings with appmap-review. Preserve my work and do not commit changes.",
    "Use appmap-diagram to show the call or query that changed and explain its impact. State what the traces do not cover. If you cannot run the scenario, tell me what is missing."
  ].join(" ");
  return (
    <div className="min-h-screen bg-[#0d0a1a] text-am-ink">
      <Header />
      <main className="mx-auto max-w-[1168px] px-6 py-14">
        <p className="text-sm font-bold uppercase tracking-widest text-am-brand">{b.category} · Runtime review</p>
        <h1 className="mt-4 max-w-4xl text-3xl font-extrabold tracking-tight sm:text-5xl">{b.headline}</h1>
        <div className="mt-10 grid items-center gap-8 lg:grid-cols-[2fr_3fr]">
          <div>
            <h2 className="text-xl font-bold text-[#ff809d]">Before the fix</h2>
            <p className="mt-2 leading-relaxed text-am-muted">{b.problem}</p>
            <h2 className="mt-6 text-xl font-bold text-am-success">Verified fix</h2>
            <p className="mt-2 leading-relaxed text-am-muted">{b.review}</p>
            <a href="#try" className="mt-6 inline-block rounded-lg bg-gradient-to-r from-[#ff07aa] to-[#a21caf] px-5 py-3 font-semibold text-white">Try with your agent</a>
          </div>
          <figure className="min-w-0">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      variant="ghost"
                      aria-label={`Enlarge full diagram: ${b.category}`}
                      className="group block h-auto w-full overflow-hidden whitespace-normal rounded-lg border border-am-line bg-am-bg p-0 text-am-ink hover:bg-am-bg hover:text-am-ink focus-visible:ring-am-brand"
                    >
                      <img
                        src={b.img}
                        alt={b.alt}
                        loading="eager"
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
                        {b.category}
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
        </div>
        <section id="try" className="mt-14 scroll-mt-24 border-t border-am-line pt-10">
          <h2 className="text-2xl font-bold">Check your own application</h2>
          <p className="my-4 max-w-3xl text-am-muted">Ask your agent to record the same workflow before and after the change and compare the two recordings. {b.task}</p>
          <CopyablePrompt label="Paste this into your coding agent" buttonLabel="Copy review prompt" prompt={prompt} rows={6} />
          <div className="mt-6 flex flex-wrap gap-6 font-semibold text-am-brand">
            <a href="/get-appmap">Set up AppMap →</a>
            <a href="/features">Explore features →</a>
            <a href="/book-a-demo">Book a demo →</a>
          </div>
        </section>
        <nav aria-label="More examples" className="mt-12 grid gap-5 border-t border-am-line pt-8 sm:grid-cols-2">
          {cases.filter(item => item.path !== b.path).map(item => (
            <a key={item.path} href={item.path} className="font-semibold hover:text-am-brand">{item.headline} →</a>
          ))}
        </nav>
      </main>
    </div>
  );
}

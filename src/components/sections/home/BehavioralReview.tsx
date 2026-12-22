import { MotionOrPoster } from "@/components/common/MotionOrPoster";

const panels = [
  { label: "Security", example: "A permission check that previously executed is now missing." },
  { label: "Performance", example: "A single database query has become hundreds." },
  {
    label: "Correctness",
    example: "A successful transaction now triggers an unintended deletion.",
  },
  {
    label: "Fixes",
    example: "The bug still occurs. The fix changed the code but not the behavior.",
  },
];

export function BehavioralReview() {
  return (
    <section
      id="before-merge"
      className="scroll-mt-20 border-t border-b border-[#2c2353] bg-[#16112b] px-6 py-20"
    >
      <div className="mx-auto max-w-[1120px]">
        <div className="text-[12px] font-bold uppercase tracking-[1.2px] text-[#ff07aa]">
          Behavior review
        </div>
        <h2 className="mt-3 text-[28px] font-extrabold leading-tight tracking-[-0.8px] text-[color:var(--color-am-ink)] sm:text-[34px]">
          Compare behavior before and after a change
        </h2>
        <p className="mt-3 max-w-[760px] text-[16px] leading-[1.6] text-[color:var(--color-am-muted)]">
          Your agent runs the same scenario on both versions of the code and compares the
          recordings. The report explains what changed, links each finding to its recording, and
          lists the paths that did not run. You can attach it to the pull request.
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {panels.map((p) => (
            <div
              key={p.label}
              className="rounded-lg border border-[color:var(--color-am-line)] bg-[color:var(--color-am-card)] px-4 py-3.5"
            >
              <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#ff07aa]">
                {p.label}
              </div>
              <p className="mt-2 text-[15px] leading-relaxed text-am-ink">{p.example}</p>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <MotionOrPoster
            src="/marketing-assets/video/sequence.mp4"
            poster="/marketing-assets/img/appmap/sequence.jpg"
            alt="AppMap sequence diagram of one request, showing the full call path from HTTP to database."
            width={1600}
            height={800}
            className="aspect-[16/8] w-full rounded-xl border border-[color:var(--color-am-line)] bg-[color:var(--color-am-bg2)] object-cover shadow-[0_12px_40px_rgba(0,0,0,0.35)]"
          />
          <div className="mt-3 text-center text-[13px] text-[color:var(--color-am-muted)]">
            A sequence diagram of one recorded request.
          </div>
        </div>
      </div>
    </section>
  );
}

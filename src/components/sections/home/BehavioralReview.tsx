import { MotionOrPoster } from "@/components/common/MotionOrPoster";

const panels = [
  { label: "Security", example: "A permission check that previously executed is now missing." },
  { label: "Performance", example: "A single database query has become hundreds." },
  { label: "Correctness", example: "A successful transaction now triggers an unintended deletion." },
];

export function BehavioralReview() {
  return (
    <section id="behavioral-review" className="scroll-mt-20 border-b border-[#2c2353] px-6 py-20">
      <div className="mx-auto max-w-[1120px]">
        <h2 className="text-[28px] font-extrabold leading-tight tracking-[-0.8px] text-[color:var(--color-am-ink)] sm:text-[34px]">
          Your coding agent can review its own work. You can verify it independently.
        </h2>
        <p className="mt-3 max-w-[700px] text-[16px] text-[color:var(--color-am-muted)]">
          AppMap records what your application actually does, independently of the AI that wrote
          the code. Compare execution against previously approved Gold Traces to uncover changes
          your coding agent may have overlooked.
        </p>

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
            Sequence diagram view. Interactive as a generated diagram or in an editor. This view
            shows the request path captured in the recording.
          </div>
        </div>

        <h3 className="mt-8 text-xl font-bold text-am-ink">See what changed beyond the code diff.</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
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
        <p className="mt-6 text-[17px] font-semibold text-am-ink">
          Different coding agents. Different models. One independent record of application behavior.
        </p>
      </div>
    </section>
  );
}
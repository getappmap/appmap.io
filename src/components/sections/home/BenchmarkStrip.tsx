export function BenchmarkStrip() {
  return (
    <section className="border-b border-[#2c2353] bg-[#0d0a1a] px-6 py-20">
      <div className="mx-auto max-w-[1120px]">
        <h2 className="max-w-[820px] text-[28px] font-extrabold tracking-[-0.8px] text-[#f2effb] sm:text-[34px]">
          About 70% lower bug-fixing cost in AppMap’s benchmark
        </h2>
        <p className="mt-4 max-w-[720px] text-[16px] leading-relaxed text-[#a99fc7]">
          Agents with access to recorded traces and agents using source code alone both
          fixed every bug in the primary comparison. The source-only approach cost about
          3.4 times as much.
        </p>

        <p className="mt-3 max-w-[720px] text-[16px] font-semibold text-[#f2effb]">
          With three tool calls, agents identified the root cause in 100% of runs with traces versus 28% with source alone.
        </p>
        <p className="mt-3 max-w-[720px] text-[16px] leading-relaxed text-[#a99fc7]">
          The accuracy test covered two problems across 256 runs.
        </p>
        <p className="mt-3 max-w-[720px] text-[16px] leading-relaxed text-[#a99fc7]">
          In a separate 12-bug benchmark on a synthetic Java application, 7 of the 8 fastest
          configurations and 6 of the 8 lowest-cost configurations used traces.
        </p>
        <p className="mt-3 max-w-[720px] text-[13px] text-[#7c8aa6]">
          AppMap’s study used Claude models. The separate benchmark estimated costs at public API token prices. Costs reflect debugging with runtime evidence.
          Savings from reusing Gold Traces across pull requests were not measured separately.
        </p>
        <div className="mt-7 flex flex-wrap gap-3.5">
          <a
            href="/benchmarks"
            className="rounded-lg bg-gradient-to-r from-[#ff07aa] to-[#a21caf] px-5 py-2.5 text-[14px] font-semibold text-white shadow-[0_8px_30px_-6px_rgba(255,7,170,0.55)] transition hover:brightness-110"
          >
            Read the benchmark
          </a>
          <a
            href="/research/runtime-rca"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-[#2c2353] px-5 py-2.5 text-[14px] font-semibold text-[#f2effb] transition hover:border-[#a99fc7]"
          >
            Review the methodology
          </a>
        </div>
      </div>
    </section>
  );
}

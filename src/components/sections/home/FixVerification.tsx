import { HeroBehaviorComparison } from "./HeroBehaviorComparison";

export function FixVerification() {
  return (
    <section className="border-t border-b border-[color:var(--color-am-line)] bg-[color:var(--color-am-bg2)] px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-[1120px]">
        <h2 className="max-w-[820px] text-[28px] font-extrabold tracking-[-0.8px] text-[#f2effb] sm:text-[34px]">
          The fix doesn&apos;t have the fix.
        </h2>
        <p className="mt-4 max-w-[760px] text-[17px] font-semibold leading-relaxed text-[#f2effb]">
          About 5% of fixes don&apos;t actually fix the bug.
        </p>
        <p className="mt-2 max-w-[760px] text-[16px] leading-relaxed text-[#a99fc7]">
          Run the same request before and after the fix, and the recordings show whether it worked.
          Here, a save reported success even though it deleted two existing sections. After the fix,
          the same request is rejected and both sections stay intact.
        </p>
        <div className="mt-8">
          <HeroBehaviorComparison />
        </div>
      </div>
    </section>
  );
}

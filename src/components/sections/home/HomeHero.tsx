import { InteractionWebPanel } from "@/components/sections/enterprise/RuntimeBehaviorAnalysis";

const copy = {
  headline: "Your AI agent made the code change.",
  secondLine: "What else did it change?",
  body: (
    <>
      AppMap records how your application behaves before and after a code change, so you can{" "}
      <em>see</em> side effects your AI didn’t think to check.
    </>
  ),
} as const;

export function HomeHero() {
  return (
    <section
      className="relative overflow-hidden px-4 pt-5 pb-10 sm:px-6 sm:pt-8 lg:pt-7 lg:pb-10"
      style={{
        background:
          "radial-gradient(900px 460px at 78% -8%, rgba(139,92,246,0.22), transparent), radial-gradient(820px 520px at 12% 115%, rgba(255,7,170,0.20), transparent)",
      }}
    >
      <div className="mx-auto grid max-w-[1120px] grid-cols-1 items-center gap-8">
        <div className="order-1 lg:order-none">
          <h1 className="text-[28px] font-extrabold leading-[1.08] tracking-[-0.9px] sm:text-[44px] sm:tracking-[-1.5px] lg:text-[42px]">
            <span className="block text-[#f2effb]">{copy.headline}</span>{" "}
            {"secondLine" in copy && (
              <span className="mt-[0.18em] block text-[#ff07aa]">{copy.secondLine}</span>
            )}
          </h1>
          <p className="mt-2.5 max-w-[820px] text-[14.5px] leading-[1.5] text-[#a99fc7] sm:mt-3.5 sm:text-[16.5px] sm:leading-[1.55]">
            {copy.body}
          </p>
        </div>

        <div className="order-2 min-w-0 lg:order-none">
          <InteractionWebPanel />
        </div>
      </div>
    </section>
  );
}

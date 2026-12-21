import { BranchingWorkflow } from "@/components/sections/home/BranchingWorkflow";
import { Link } from "@tanstack/react-router";
import { SKILLS_REPO_URL } from "@/components/common/AgentSetupPrompt";
import { JETBRAINS_INSTALL_URL, VSCODE_INSTALL_URL } from "@/components/layout/Header";
import { HeroBehaviorComparison } from "./HeroBehaviorComparison";

const copy = {
    eyebrow: "Independent runtime verification",
    headline: (
      <>
        AI writes <span className="underline decoration-2 underline-offset-4">code</span> faster
      </>
    ),
    secondLine: (
      <>
        than teams can <em className="italic underline decoration-2 underline-offset-4">verify</em>{" "}
        it.
      </>
    ),
    body: "AppMap independently records how your code runs. Your agent uses that data to check its own work. You get a visual report of unexpected behavior, security risks and breaking changes before you merge.",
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
          <div className="text-[12px] font-bold uppercase tracking-[1.5px] text-[#ff07aa] sm:text-[13px]">
            {copy.eyebrow}
          </div>
          <h1 className="mt-2.5 text-[28px] font-extrabold leading-[1.08] tracking-[-0.9px] sm:mt-3.5 sm:text-[44px] sm:tracking-[-1.5px] lg:text-[42px]">
            <span className="block text-[#f2effb]">{copy.headline}</span>
            {"secondLine" in copy && (
              <span className="mt-[0.18em] block text-[#ff07aa]">{copy.secondLine}</span>
            )}
          </h1>
          <p className="mt-2.5 max-w-[820px] text-[14.5px] leading-[1.5] text-[#a99fc7] sm:mt-3.5 sm:text-[16.5px] sm:leading-[1.55]">
            <strong className="mb-2 block font-bold text-[#f2effb]">
              <span className="underline decoration-2 underline-offset-4">See</span> which changes need your attention and why.
            </strong>
            {copy.body}
          </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3 sm:mt-6">
              <a
                href="/docs/reference/gold-traces#installing-the-skills"
                className={`rounded-lg bg-gradient-to-r from-[#ff07aa] to-[#a21caf] px-5 py-2.5 text-[14.5px] font-semibold text-white shadow-[0_8px_30px_-6px_rgba(255,7,170,0.55)] transition hover:brightness-110 ${focusRing}`}
              >
                Install the skills
              </a>
              <Link
                to="/book-a-demo"
                search={{ hero: "B" }}
                className={`rounded-lg border border-[#a99fc7]/50 px-5 py-2.5 text-[14.5px] font-semibold text-[#f2effb] transition hover:border-[#f2effb] ${focusRing}`}
              >
                Book a demo
              </Link>
              <Link
                to="/"
                search={{ hero: "B" }}
                hash="developers"
                className={`text-[13.5px] font-semibold text-[#a99fc7] underline decoration-[#ff07aa] underline-offset-4 hover:text-[#f2effb] ${focusRing}`}
              >
                Editor extensions
              </Link>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#bbb1d6]">
              Use AppMap with Claude, ChatGPT, Grok, Cursor, Devin or your preferred coding agent.{" "}
              <a href={SKILLS_REPO_URL} className={`underline underline-offset-4 hover:text-white ${focusRing}`}>Explore the skills</a>
            </p>
        </div>

        <div className="order-2 min-w-0 lg:order-none">
          <BranchingWorkflow />
          <div className="mt-8">
            <HeroBehaviorComparison />
          </div>
        </div>

        <InstallPanels />
      </div>
    </section>
  );
}

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff07aa]";

function InstallPanels() {
  return (
    <div id="developers" className="order-3 scroll-mt-20 lg:order-none">
      <div className="rounded-2xl border border-[#2c2353] bg-[#16112b]/80 p-4 sm:p-5">
        <h2 className="text-[12.5px] font-bold uppercase tracking-[1.4px] text-[#a99fc7] sm:text-[13px]">
          Code editor extensions
        </h2>
        <p className="mt-1.5 text-[14px] leading-[1.5] text-[#a99fc7] sm:text-[14.5px] sm:leading-[1.55]">
          Extensions bring AppMap views into your editor, alongside your coding agent. The VS Code
          extension can also install the skills for you.
        </p>
        <div className="mt-3 flex flex-wrap gap-3 sm:mt-3.5">
          <a
            href={VSCODE_INSTALL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`rounded-lg border border-[#a99fc7]/50 px-4 py-2 text-[14px] font-semibold text-[#f2effb] transition hover:border-[#f2effb] ${focusRing}`}
          >
            VS Code
          </a>
          <a
            href={JETBRAINS_INSTALL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`rounded-lg border border-[#a99fc7]/50 px-4 py-2 text-[14px] font-semibold text-[#f2effb] transition hover:border-[#f2effb] ${focusRing}`}
          >
            JetBrains
          </a>
        </div>
      </div>
    </div>
  );
}

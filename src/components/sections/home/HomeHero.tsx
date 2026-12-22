import { Link } from "@tanstack/react-router";
import { SKILLS_REPO_URL } from "@/components/common/AgentSetupPrompt";
import { InteractionWebPanel } from "@/components/sections/enterprise/RuntimeBehaviorAnalysis";

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff07aa]";

export function HomeHero() {
  return (
    <section
      className="relative overflow-hidden px-4 py-10 sm:px-6 lg:py-14"
      style={{
        background:
          "radial-gradient(900px 460px at 78% -8%, rgba(139,92,246,0.22), transparent), radial-gradient(820px 520px at 12% 115%, rgba(255,7,170,0.20), transparent)",
      }}
    >
      <div className="mx-auto grid max-w-[1200px] items-center gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <div>
          <h1 className="text-balance text-[31px] font-extrabold leading-[1.08] tracking-[-1px] text-[#f2effb] sm:text-[46px] sm:tracking-[-1.5px]">
            Bugs happen across components.{" "}
            <span className="block text-balance text-[#ff07aa]">AppMap proves the fix.</span>
          </h1>
          <p className="mt-5 text-[16px] leading-relaxed text-[#a99fc7] sm:text-[17px]">
            AppMap records your app as it runs, so you and your coding agent can see whether a fix
            worked and what else it changed.
          </p>
          <div
            id="developers"
            className="scroll-mt-24 mt-6 flex flex-wrap items-center gap-x-4 gap-y-3"
          >
            <a
              href="/get-appmap"
              className={`rounded-lg bg-gradient-to-r from-[#ff07aa] to-[#a21caf] px-5 py-2.5 text-[14.5px] font-semibold text-white shadow-[0_8px_30px_-6px_rgba(255,7,170,0.55)] transition hover:brightness-110 ${focusRing}`}
            >
              Try AppMap Analyze
            </a>
            <Link
              to="/book-a-demo"
              search={{ hero: "B" }}
              className={`rounded-lg border border-[#a99fc7]/50 px-5 py-2.5 text-[14.5px] font-semibold text-[#f2effb] transition hover:border-[#f2effb] ${focusRing}`}
            >
              Book a demo
            </Link>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-[#c6bfdf]">
            Community is free for personal, noncommercial use.{" "}
            <a href="/pricing#pro" className="underline underline-offset-4">
              Pro for work is $15 per developer per month.
            </a>
          </p>
        </div>

        <div className="min-w-0">
          <InteractionWebPanel />
          <p className="mt-4 text-center text-sm leading-relaxed text-[#bbb1d6]">
            Use AppMap with Claude, ChatGPT, Grok, Cursor, Devin or your preferred coding agent.{" "}
            <a
              href={SKILLS_REPO_URL}
              className={`font-semibold text-am-ink underline decoration-am-brand underline-offset-4 ${focusRing}`}
            >
              Explore skills
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

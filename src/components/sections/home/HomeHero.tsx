import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { AGENT_SETUP_PROMPT, SKILLS_REPO_URL } from "@/components/common/AgentSetupPrompt";
import { JETBRAINS_INSTALL_URL, VSCODE_INSTALL_URL } from "@/components/layout/Header";
import { HeroBehaviorComparison } from "./HeroBehaviorComparison";

export type HeroVariant = "A" | "B";

const HERO_COPY = {
  A: {
    eyebrow: "Behavioral context for coding agents and humans",
    headline: (
      <>
        AI writes the <span className="underline decoration-2 underline-offset-4">code</span>.
      </>
    ),
    secondLine: (
      <>
        See, review and fix{" "}
        <em className="italic underline decoration-2 underline-offset-4">behavior</em> before you
        ship it.
      </>
    ),
    body: "Give your agent a recording of the calls and queries behind a change. Get clear findings and diagrams to understand the risks before merge, then keep what you learned with the code. Context for AI and pictures for you.",
  },
  B: {
    eyebrow: "Software verification at scale",
    headline: (
      <>
        AI writes <span className="underline decoration-2 underline-offset-4">code</span> faster
      </>
    ),
    secondLine: (
      <>
        than teams can <em className="italic underline decoration-2 underline-offset-4">verify</em>{" "}
        how it behaves.
      </>
    ),
    body: "Your team is still accountable for security and uptime. AppMap helps developers verify more of the behavior that matters before each release, including whether customer data stays within account boundaries.",
  },
} as const;

export function HomeHero({ variant = "A" }: { variant?: HeroVariant }) {
  const copy = HERO_COPY[variant];

  return (
    <section
      className="relative overflow-hidden px-4 pt-5 pb-10 sm:px-6 sm:pt-8 lg:pt-7 lg:pb-10"
      style={{
        background:
          "radial-gradient(900px 460px at 78% -8%, rgba(139,92,246,0.22), transparent), radial-gradient(820px 520px at 12% 115%, rgba(255,7,170,0.20), transparent)",
      }}
    >
      <div className="mx-auto grid max-w-[1120px] items-center gap-4 sm:gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(440px,1.05fr)] lg:gap-x-10 lg:gap-y-5">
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
          <p className="mt-2.5 max-w-[560px] text-[14.5px] leading-[1.5] text-[#a99fc7] sm:mt-3.5 sm:text-[16.5px] sm:leading-[1.55]">
            {copy.body}
          </p>
          {variant === "B" && (
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3 sm:mt-6">
              <Link
                to="/"
                search={{ hero: "B" }}
                hash="tenant-isolation"
                className={`rounded-lg bg-gradient-to-r from-[#ff07aa] to-[#a21caf] px-5 py-2.5 text-[14.5px] font-semibold text-white shadow-[0_8px_30px_-6px_rgba(255,7,170,0.55)] transition hover:brightness-110 ${focusRing}`}
              >
                See the security example
              </Link>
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
                Developer setup
              </Link>
            </div>
          )}
        </div>

        <HeroBehaviorComparison />

        <InstallPanels variant={variant} />
      </div>
    </section>
  );
}

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff07aa]";

function InstallPanels({ variant }: { variant: HeroVariant }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const fallbackRef = useRef<HTMLTextAreaElement>(null);

  async function copy() {
    try {
      if (!navigator.clipboard) throw new Error("Clipboard API unavailable");
      await navigator.clipboard.writeText(AGENT_SETUP_PROMPT);
      setStatus("copied");
    } catch {
      setStatus("failed");
      requestAnimationFrame(() => {
        fallbackRef.current?.focus();
        fallbackRef.current?.select();
      });
    }
  }

  return (
    <div id="developers" className="scroll-mt-20 order-3 grid gap-3.5 sm:gap-5 lg:order-none lg:col-span-2 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
      <div className="flex flex-col rounded-2xl border border-[#ff07aa]/60 bg-[linear-gradient(135deg,rgba(255,7,170,0.16),rgba(162,28,175,0.10))] p-4 sm:p-5 shadow-[0_18px_60px_-20px_rgba(255,7,170,0.45)]">
        <h2 className="text-[12.5px] font-bold uppercase tracking-[1.4px] text-[#ff07aa] sm:text-[13px]">
          Agents &amp; skills
        </h2>
        <p className="order-2 mt-1.5 text-[14px] leading-[1.5] text-[#f2effb] sm:order-none sm:text-[14.5px] sm:leading-[1.55]">
          Use Claude, ChatGPT, Grok, Cursor, Devin, or your usual agent. Give it access to your
          project and paste one prompt to get an explanation with an AppMap diagram.
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2.5 sm:mt-3.5 sm:gap-x-5">
          <button
            type="button"
            onClick={copy}
            className={`rounded-lg bg-gradient-to-r from-[#ff07aa] to-[#a21caf] px-4 py-2 text-[14px] font-semibold text-white shadow-[0_8px_30px_-6px_rgba(255,7,170,0.55)] transition hover:brightness-110 sm:px-5 sm:py-2.5 ${focusRing}`}
          >
            Copy prompt
          </button>
          <Link
            to="/get-appmap"
            search={{ hero: variant }}
            className={`text-[13.5px] font-semibold text-[#f2effb] underline decoration-[#ff07aa] underline-offset-4 hover:text-[#ff07aa] ${focusRing}`}
          >
            Try with your agent
          </Link>
          <a
            href={SKILLS_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`text-[13.5px] font-semibold text-[#f2effb] underline decoration-[#ff07aa] underline-offset-4 hover:text-[#ff07aa] ${focusRing}`}
          >
            Explore skills
          </a>
        </div>
        <div aria-live="polite" className="text-[13.5px] leading-[1.55]">
          {status === "copied" && (
            <p role="status" className="mt-3 font-semibold text-[#f2effb]">
              Copied. Paste the prompt into your agent.
            </p>
          )}
          {status === "failed" && (
            <div className="mt-3">
              <p role="status" className="text-[#f2effb]">
                Clipboard access failed. The prompt is selected below. Press Ctrl+C or Cmd+C.
              </p>
              <label htmlFor="hero-setup-prompt" className="sr-only">
                AppMap setup prompt
              </label>
              <textarea
                id="hero-setup-prompt"
                ref={fallbackRef}
                readOnly
                rows={6}
                value={AGENT_SETUP_PROMPT}
                className="mt-2 w-full rounded-lg border border-[#2c2353] bg-[#0d0a1a] p-3 font-mono text-[12.5px] leading-[1.6] text-[#f2effb]"
              />
            </div>
          )}
        </div>
      </div>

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

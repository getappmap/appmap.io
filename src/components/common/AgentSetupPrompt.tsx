import { useId, useRef, useState } from "react";

export const AGENT_SETUP_PROMPT = `Use AppMap Analyze (appmap-analyze) to investigate one important workflow in this project. Start with https://github.com/getappmap/skills/releases/latest. Use the released appmap-analyze instructions and required helpers in an isolated workspace. Expose only Analyze to my agent for this first run. Do not register the full catalog or overwrite an existing installation.

Preserve my work. Identify the integration tests covering the workflow. Create or extend focused tests for missing paths using synthetic data. Run them with AppMap recording and confirm the relevant calls actually ran. No committed Gold Traces are required. Keep raw recordings local.

Show me a diagram of what happened, what needs attention and what remains unverified. If you cannot run the project, explain what is missing. Do not claim unobserved results. If this workflow is worth checking again, explain how a sanitized Gold Trace could save repeat work. Ask before saving a baseline or committing anything.`;

export const AGENT_INSTRUCTIONS_URL = "https://appmap.io/docs/reference/gold-traces#installing-the-skills";
export const SKILLS_REPO_URL = "https://github.com/getappmap/skills";
export const SETUP_SKILL_URL = "https://github.com/getappmap/skills/tree/main/appmap-setup";
export const INSTALL_SKILLS_DOCS_URL =
  "https://appmap.io/docs/reference/gold-traces#installing-the-skills";
export const REVIEW_ACTION_URL = "https://github.com/getappmap/review-action";
export const COMMUNITY_SLACK_URL =
  "https://join.slack.com/t/appmap-group/shared_invite/zt-4jtem5d2v-QtDDiN6GF_m3GusF10j~5Q";

const primaryBtn =
  "inline-block rounded-lg bg-gradient-to-r from-[#ff07aa] to-[#a21caf] px-4 py-2 text-[13.5px] font-semibold text-white shadow-[0_8px_30px_-6px_rgba(255,7,170,0.55)] transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff07aa]";

export function CopyablePrompt({
  label,
  prompt,
  buttonLabel,
  rows = 12,
}: {
  label: string;
  prompt: string;
  buttonLabel: string;
  rows?: number;
}) {
  const textareaId = useId();
  const promptRef = useRef<HTMLTextAreaElement>(null);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copyPrompt() {
    setCopyStatus("idle");
    try {
      if (!navigator.clipboard) throw new Error("Clipboard API unavailable");
      await navigator.clipboard.writeText(prompt);
      setCopyStatus("copied");
    } catch {
      promptRef.current?.focus();
      promptRef.current?.select();
      setCopyStatus("failed");
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label htmlFor={textareaId} className="block text-[15px] font-bold text-[#f2effb]">
          {label}
        </label>
        <button type="button" onClick={copyPrompt} className={primaryBtn}>
          {buttonLabel}
        </button>
      </div>
      <textarea
        ref={promptRef}
        id={textareaId}
        readOnly
        value={prompt}
        rows={rows}
        spellCheck={false}
        className="mt-4 w-full resize-y rounded-xl border border-[#2c2353] bg-[#0d0a1a] p-4 font-mono text-[13px] leading-[1.65] text-[#f2effb] outline-none selection:bg-[#ff07aa]/30 focus:border-[#ff07aa] focus:ring-2 focus:ring-[#ff07aa]/25"
      />
      <div aria-live="polite" className="mt-3 text-[13.5px] leading-[1.55]">
        {copyStatus === "copied" && (
          <p role="status" className="font-semibold text-[#f2effb]">
            Copied. Paste the prompt into your agent.
          </p>
        )}
        {copyStatus === "failed" && (
          <p role="status" className="max-w-[520px] text-[#f2effb]">
            Clipboard access failed. The prompt is selected. Press Ctrl+C or Cmd+C, or use your
            device’s copy command.
          </p>
        )}
      </div>
    </div>
  );
}

export function AgentSetupPrompt() {
  return (
    <section className="rounded-2xl border border-[#ff07aa]/50 bg-[#16112b] p-5 sm:p-7">
      <CopyablePrompt
        label="Paste this into your agent"
        prompt={AGENT_SETUP_PROMPT}
        buttonLabel="Copy prompt"
        rows={12}
      />
    </section>
  );
}

const SONAR_VERIFY =
  "https://www.sonarsource.com/company/press-releases/sonar-data-reveals-critical-verification-gap-in-ai-coding/";
const FAROS = "https://faros.ai/blog/ai-acceleration-whiplash-takeaways";
const OCTOVERSE =
  "https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/";

const stats = [
  {
    number: "96%",
    body: "of developers do not fully trust that AI-generated code is functionally correct. Only 48% always check it before committing.",
    sourceLabel: "Sonar, State of Code Developer Survey, Jan 2026",
    sourceUrl: SONAR_VERIFY,
  },
  {
    number: "31.3%",
    body: "more pull requests merged with no review at all, human or agent, as teams moved to high AI adoption",
    sourceLabel: "Faros AI, AI Engineering Report, Apr 2026",
    sourceUrl: FAROS,
  },
  {
    number: "23%",
    body: "more pull requests merged on GitHub each month than a year earlier, 43.2 million in all",
    sourceLabel: "GitHub Octoverse, Oct 2025",
    sourceUrl: OCTOVERSE,
  },
];

export function PainStats() {
  return (
    <section className="border-t border-b border-[#2c2353] bg-[#0d0a1a] px-6 py-20">
      <div className="mx-auto max-w-[1120px]">
        <h2 className="text-[28px] font-extrabold leading-tight tracking-[-0.8px] text-[#f2effb] sm:text-[34px]">
          With AI coding agents, code is shipping fast. <span className="text-[#F87171]">Confidence is not.</span>
        </h2>
        <p className="mt-3 text-[17px] text-[#a99fc7]">
          AppMap gives coding agents and reviewers runtime evidence before merge. It records selected
          application scenarios and shows how behavior changed at the pull request. That is where a defect
          that passed every unit test can still be caught, before it reaches production.
        </p>

        <ul className="mt-10 grid gap-5 grid-cols-1 sm:grid-cols-3">
          {stats.map((s) => (
            <li
              key={s.number + s.body}
              className="rounded-2xl border border-[#2c2353] bg-[#1c1538] p-6"
            >
              <div className="text-[44px] font-extrabold leading-none tracking-[-1.5px] text-[#F87171] sm:text-[52px]">
                {s.number}
              </div>
              <p className="mt-4 text-[15.5px] leading-snug text-[#f2effb]">
                {s.body}
              </p>
              <a
                href={s.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-[12.5px] text-[#a99fc7] underline decoration-[#3a2f6b] underline-offset-4 hover:text-[#ff07aa] hover:decoration-[#ff07aa]"
              >
                {s.sourceLabel}
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-8 rounded-xl border border-[#2c2353] border-l-2 border-l-[#ff07aa] bg-[#16112b] p-6">
          <h3 className="text-[21px] font-bold leading-tight text-[#f2effb] sm:text-[22px]">
            What did this change do to the rest of the application?
          </h3>
          <p className="mt-2 max-w-[860px] text-[15px] leading-relaxed text-[#a99fc7] sm:text-[16px]">
            A coding agent works on the task it was given. What the change did outside that task is
            what the reviewing developer needs to see. In a recorded scenario, AppMap can show new
            calls between components, new queries, new calls to outside services, a permission check
            present on one path and missing on the path beside it, or a timeout stacked on another
            timeout. Findings can be attached to the pull request with the recording that shows
            them.
          </p>
        </div>
      </div>
    </section>
  );
}
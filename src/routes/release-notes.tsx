import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { Header } from "@/components/layout/Header";


const RELEASE_SOURCES = [
  ["appmap-js", "AppMap CLI and Scanner"],
  ["skills", "AppMap Skills"],
  ["review-action", "GitHub Review Action"],
  ["vscode-appland", "VS Code"],
  ["appmap-intellij-plugin", "JetBrains"],
  ["appmap-java", "Java"],
  ["appmap-python", "Python"],
  ["appmap-ruby", "Ruby"],
  ["appmap-node", "Node.js"],
] as const;

type PublishedRelease = {
  component: string;
  tag: string;
  title: string;
  publishedAt: string;
  href: string;
};

async function loadPublishedReleases(fetchRelease: typeof fetch = fetch) {
  const results = await Promise.allSettled(
    RELEASE_SOURCES.map(async ([repo, component]) => {
      const init: RequestInit & {
        cf: { cacheEverything: boolean; cacheTtlByStatus: Record<string, number> };
      } = {
        headers: { Accept: "application/vnd.github+json", "User-Agent": "AppMap-Release-Notes" },
        signal: AbortSignal.timeout(3000),
        cf: { cacheEverything: true, cacheTtlByStatus: { "200-299": 900, "300-599": -1 } },
      };
      const response = await fetchRelease(`https://api.github.com/repos/getappmap/${repo}/releases?per_page=10`, init);
      if (!response.ok) throw new Error(`GitHub releases HTTP ${response.status}`);
      const records: unknown = await response.json();
      if (!Array.isArray(records)) throw new Error("Unexpected GitHub releases response");
      const prefix = `https://github.com/getappmap/${repo}/releases/tag/`;
      return records.flatMap((row): PublishedRelease[] => {
        if (!row || row.draft !== false || row.prerelease !== false ||
          typeof row.tag_name !== "string" || !row.tag_name ||
          typeof row.published_at !== "string" || !Number.isFinite(Date.parse(row.published_at)) ||
          typeof row.html_url !== "string" || !row.html_url.startsWith(prefix)) return [];
        return [{
          component: repo === "appmap-js"
            ? row.tag_name.startsWith("scanner-") ? "AppMap Scanner"
              : row.tag_name.startsWith("appmap-") ? "AppMap CLI" : component
            : component,
          tag: row.tag_name,
          title: typeof row.name === "string" && row.name.trim() ? row.name.trim() : row.tag_name,
          publishedAt: new Date(row.published_at).toISOString(),
          href: row.html_url,
        }];
      });
    }),
  );
  return {
    entries: results
      .flatMap((result) => result.status === "fulfilled" ? result.value : [])
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)),
    unavailable: RELEASE_SOURCES.filter((_, index) => results[index].status === "rejected").map(([, name]) => name),
  };
}

const getPublishedReleases = createServerFn({ method: "GET" }).handler(() => loadPublishedReleases());

const releaseDate = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeZone: "UTC",
});

const CONFLUENCE_MARKETPLACE = "https://marketplace.atlassian.com/apps/1233075/appmap-for-confluence?tab=overview";

const releaseGroups: { month: string; entries: { label: string; href: string }[] }[] = [
  {
    month: "November 2026",
    entries: [
      {
        label: "AppMap for Confluence 3.0.0 published on Atlassian Marketplace",
        href: CONFLUENCE_MARKETPLACE,
      },
    ],
  },
  {
    month: "August 2026",
    entries: [
      {
        label:
          "appmap.io relaunched: new positioning, homepage, how-it-works, enterprise, and pricing pages",
        href: "https://github.com/getappmap/appmap.io",
      },
      {
        label: "Review skill output refined: interpreted findings in the sticky PR comment",
        href: "https://github.com/getappmap/review-action",
      },
    ],
  },
  {
    month: "July 2026",
    entries: [
      {
        label:
          "AppMap MCP server: agents query recordings with get_call_tree, find_calls, find_queries, and find_requests",
        href: "https://appmap.io/docs/reference/appmap-mcp.html",
      },
      {
        label:
          "Four AppMap skills published: appmap-record, appmap-label, appmap-gold-traces, appmap-review",
        href: "https://github.com/getappmap/skills",
      },
      {
        label:
          "review-action released: runs the skills in CI on pull requests, posts results as a sticky PR comment and job summary, supports Claude Code and GitHub Copilot CLI",
        href: "https://github.com/getappmap/review-action",
      },
      {
        label:
          "Baseline workflow: blessed AppMap Gold Trace baselines and agent-added labels commit to the PR branch",
        href: "https://github.com/getappmap/review-action",
      },
    ],
  },
  {
    month: "June 2026",
    entries: [
      {
        label:
          "AppMap Gold Trace review workflow: promote a recording to a baseline, compare before and after on every change",
        href: "https://github.com/getappmap/skills",
      },
      {
        label:
          "Label configuration guidance in the appmap-label skill: security.authentication, security.authorization, log, secret, crypto, dao",
        href: "https://github.com/getappmap/skills",
      },
    ],
  },
  {
    month: "Spring 2026",
    entries: [
      {
        label: "Active development resumed across the language agents and appmap-js",
        href: "https://github.com/getappmap",
      },
      {
        label:
          "Scanner rule maintenance: 30 heuristic rules for security, performance, architecture, and data integrity",
        href: "https://github.com/getappmap/appmap-js/tree/main/packages/scanner",
      },
    ],
  },
];

const title = "Release Notes";
const description =
  "Recent AppMap releases and product highlights, with links to the official release sources.";

export const Route = createFileRoute("/release-notes")({
  loader: () => getPublishedReleases(),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://appmap.io/release-notes" },
      { property: "og:image", content: "https://appmap.io/marketing-assets/og/og-card.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: "https://appmap.io/marketing-assets/og/og-card.png" },
    ],
    links: [{ rel: "canonical", href: "https://appmap.io/release-notes" }],
  }),
  component: ReleaseNotesPage,
});

function ReleaseNotesPage() {
  const { entries, unavailable } = Route.useLoaderData();
  return (
    <div className="min-h-screen bg-[#0d0a1a] text-[#f2effb]">
      <Header />
      <main>
        <section className="px-6 pt-16 pb-10">
          <div className="mx-auto max-w-[1120px]">
            <div className="text-[13px] font-bold uppercase tracking-[1.5px] text-[#ff07aa]">
              Changelog
            </div>
            <h1 className="mt-4 max-w-4xl text-[40px] font-extrabold leading-[1.05] tracking-[-1.5px] text-[#f2effb] sm:text-[54px]">
              Release Notes
            </h1>
            <p className="mt-5 max-w-2xl text-[17px] leading-[1.6] text-[#a99fc7]">
              Recent releases and product highlights, with links to the official release sources.
            </p>
          </div>
        </section>


        <section className="border-t border-[#2c2353] bg-[#16112b] px-6 py-14">
          <div className="mx-auto max-w-[1120px]">
            <h2 className="text-[24px] font-extrabold">Latest releases</h2>
            <p className="mt-2 text-[15px] text-[#a99fc7]">
              Recent stable GitHub releases are listed automatically. For AppMap for Confluence, see the{" "}
              <a className="underline" href={CONFLUENCE_MARKETPLACE}>Atlassian Marketplace listing</a>.
            </p>
            {unavailable.length > 0 ? (
              <p className="mt-3 text-sm text-[#a99fc7]">
                Live releases are temporarily unavailable for {unavailable.join(", ")}.
                The release links below and the editorial highlights are still available.
              </p>
            ) : null}
            {entries.length > 0 ? (
              <ul className="mt-5 divide-y divide-[#2c2353] rounded-2xl border border-[#2c2353] bg-[#1c1538]">
                {entries.map((entry) => (
                  <li key={entry.href} className="px-6 py-4">
                    <div className="text-[13px] text-[#a99fc7]">
                      {entry.component} · <time dateTime={entry.publishedAt}>{releaseDate.format(new Date(entry.publishedAt))}</time>
                    </div>
                    <a href={entry.href} className="mt-1 inline-block font-semibold text-[#f2effb] hover:underline">
                      {entry.title}{entry.title === entry.tag ? "" : ` (${entry.tag})`}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
            <details className="mt-5 text-[15px] text-[#a99fc7]">
              <summary className="cursor-pointer">All component release archives</summary>
              <ul className="mt-2 space-y-1">
                {RELEASE_SOURCES.map(([repo, name]) => (
                  <li key={repo}><a className="underline" href={`https://github.com/getappmap/${repo}/releases`}>{name}</a></li>
                ))}
                <li><a className="underline" href={CONFLUENCE_MARKETPLACE}>AppMap for Confluence (Atlassian Marketplace)</a></li>
              </ul>
            </details>
          </div>
        </section>

        <section className="border-t border-[#2c2353] bg-[#16112b] px-6 py-20">
          <div className="mx-auto max-w-[1120px] space-y-12">
            <h2 className="text-[24px] font-extrabold">Editorial highlights</h2>
            {releaseGroups.map((group) => (
              <div key={group.month}>
                <h3 className="text-[13px] font-bold uppercase tracking-[1.5px] text-[#ff07aa]">
                  {group.month}
                </h3>
                <ul className="mt-5 divide-y divide-[#2c2353] rounded-2xl border border-[#2c2353] bg-[#1c1538]">
                  {group.entries.map((entry) => (
                    <li key={`${group.month}-${entry.label}`}>
                      <a
                        href={entry.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block px-6 py-4 text-[15px] leading-[1.6] text-[#a99fc7] transition-colors hover:text-[#ff07aa]"
                      >
                        {entry.label}{" "}
                        <span aria-hidden="true" className="text-[#ff07aa]">
                          &rarr;
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
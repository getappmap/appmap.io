export const guides = {
  "/compare/greptile": [
    "AppMap vs Greptile | AI Code Review Pricing and Deployment",
    "Compare Greptile credits with AppMap developer seats, see where code runs and decide whether to use a managed reviewer or your existing coding agent.",
  ],
  "/compare/greptile-trex": [
    "Greptile TREX vs AppMap | Runtime Verification",
    "Compare sandbox testing with recorded execution traces. Use a payment retry scenario to evaluate what each review can show before you merge.",
  ],
  "/runtime-code-review": [
    "Runtime Code Review | A Practical Guide with AppMap",
    "Learn how to review code using recorded API requests and SQL queries. See a real example where an HTTP success response hid two deleted records.",
  ],
} as const;
export type Path = keyof typeof guides;
export function guideHead(path: Path) {
  const [title, description] = guides[path],
    url = "https://appmap.io" + path;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: "https://appmap.io/marketing-assets/og/og-card.png" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: title,
          url,
          description,
          publisher: { "@type": "Organization", name: "AppMap", url: "https://appmap.io/" },
        }),
      },
    ],
  };
}

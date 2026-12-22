import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

const BASE_URL = "https://appmap.io";

const entries = [
  { path: "/use-cases/security", priority: "0.8", changefreq: "monthly" as const },
  { path: "/use-cases/regression-testing", priority: "0.8", changefreq: "monthly" as const },
  { path: "/use-cases/financial-services", priority: "0.8", changefreq: "monthly" as const },
  { path: "/", priority: "1.0", changefreq: "weekly" as const },
  { path: "/runtime-code-review", priority: "0.8", changefreq: "monthly" as const },
  { path: "/compare/greptile", priority: "0.8", changefreq: "monthly" as const },
  { path: "/compare/greptile-trex", priority: "0.8", changefreq: "monthly" as const },
  { path: "/agents", priority: "0.9", changefreq: "weekly" as const },
  { path: "/features", priority: "0.9", changefreq: "weekly" as const },
  { path: "/architecture", priority: "0.8", changefreq: "monthly" as const },
  { path: "/benchmarks", priority: "0.9", changefreq: "monthly" as const },
  { path: "/benchmarks/swe-bench", priority: "0.8", changefreq: "monthly" as const },
  { path: "/gold-traces", priority: "0.9", changefreq: "monthly" as const },
  { path: "/behavior-controls", priority: "0.6", changefreq: "monthly" as const },
  
  { path: "/enterprise", priority: "0.8", changefreq: "monthly" as const },
  { path: "/pricing", priority: "0.8", changefreq: "monthly" as const },
  { path: "/get-appmap", priority: "0.8", changefreq: "monthly" as const },
  { path: "/team", priority: "0.6", changefreq: "monthly" as const },
  { path: "/security-faq", priority: "0.6", changefreq: "monthly" as const },
  { path: "/book-a-demo", priority: "0.6", changefreq: "monthly" as const },
  { path: "/cli-quickstart", priority: "0.6", changefreq: "monthly" as const },
  { path: "/research/runtime-rca", priority: "0.6", changefreq: "yearly" as const },
  { path: "/release-notes", priority: "0.6", changefreq: "weekly" as const },
  { path: "/support", priority: "0.6", changefreq: "monthly" as const },
  { path: "/community/privacy-policy", priority: "0.3", changefreq: "yearly" as const },
  { path: "/community/terms-and-conditions", priority: "0.3", changefreq: "yearly" as const },
  { path: "/community/code-of-conduct", priority: "0.3", changefreq: "yearly" as const },
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const urls = entries.map((e) =>
          [
            "  <url>",
            `    <loc>${BASE_URL}${e.path}</loc>`,
            `    <changefreq>${e.changefreq}</changefreq>`,
            `    <priority>${e.priority}</priority>`,
            "  </url>",
          ].join("\n"),
        );
        const xml = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...urls,
          "</urlset>",
        ].join("\n");
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { guides, type Path } from "./guideHead";
export function ReviewGuide({
  path,
  heading,
  intro,
  children,
}: {
  path: Path;
  heading: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#0d0a1a] text-am-ink">
      <Header />
      <main>
        <div className="border-b border-[#342755] bg-gradient-to-br from-[#23183e] to-[#0d0a1a] px-6 py-14 sm:py-20">
          <div className="mx-auto max-w-5xl">
            <p className="text-sm font-bold uppercase tracking-widest text-[#ff63bf]">
              {path.startsWith("/compare") ? "Compare code review tools" : "Developer guide"}
            </p>
            <h1 className="mt-4 max-w-4xl text-balance text-4xl font-extrabold tracking-tight sm:text-6xl">
              {heading}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#d0c8e6]">{intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                className="rounded-lg bg-gradient-to-r from-[#e60094] to-[#a21caf] px-5 py-3 font-bold text-white"
                href="/get-appmap"
              >
                Try AppMap Analyze →
              </a>
              <a href="/features" className="font-semibold underline underline-offset-4">
                Explore features
              </a>
            </div>
          </div>
        </div>
        <article className="mx-auto max-w-5xl px-6 pb-16 text-base leading-7 text-[#d0c8e6] [&>h2]:mb-4 [&>h2]:mt-12 [&>h2]:text-3xl [&>h2]:font-bold [&>h2]:text-white [&>p]:mb-4 [&>p]:max-w-3xl [&_a]:text-[#ff88d0] [&_a]:underline [&_a]:underline-offset-4 [&_li]:mb-3">
          {children}
          <h2>Further reading</h2>
          {Object.entries(guides)
            .filter(([key]) => key !== path)
            .map(([key, [title]]) => (
              <p key={key}>
                <a href={key}>{title}</a>
              </p>
            ))}
        </article>
      </main>
    </div>
  );
}

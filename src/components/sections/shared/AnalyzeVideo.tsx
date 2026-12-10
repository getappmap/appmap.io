import { useState } from "react";

const ANALYZE_VIDEO = {
  title: "Watch AppMap Analyze catch a hidden failure",
  caption:
    "A change makes a failed request look successful. See how AppMap Analyze exposes the broken behavior.",
  duration: "1:44",
  watchUrl: "https://www.youtube.com/watch?v=JDBK4UuwS8s",
  embedUrl: "https://www.youtube-nocookie.com/embed/JDBK4UuwS8s?autoplay=1&rel=0",
};

/** Click-to-load player: shows the poster until the visitor chooses to play. */
export function AnalyzeVideo({ className = "" }: { className?: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <figure className={`min-w-0 ${className}`}>
      <div className="overflow-hidden rounded-2xl border border-[#2c2353] bg-[#0d0a1a] p-1.5 shadow-[0_18px_60px_rgba(0,0,0,0.35)]">
        <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#0d0a1a]">
          {playing ? (
            <iframe
              src={ANALYZE_VIDEO.embedUrl}
              title={ANALYZE_VIDEO.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label={`Play video ${ANALYZE_VIDEO.duration}: ${ANALYZE_VIDEO.title}`}
              className="group absolute inset-0 h-full w-full focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#ff07aa]"
            >
              <img
                src="/marketing-assets/video/appmap-analyze-hidden-failure-poster.jpg"
                alt=""
                width={1280}
                height={720}
                className="h-full w-full object-cover"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-[#0d0a1a]/85 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3 flex items-center gap-3 rounded-full bg-[#d6008f] py-2 pl-2 pr-5 text-[15px] font-bold text-white shadow-[0_10px_40px_rgba(255,7,170,0.6)] transition group-hover:brightness-110 sm:bottom-4 sm:left-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                  <svg viewBox="0 0 24 24" className="ml-0.5 h-6 w-6 fill-white" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
                Play video{" "}
                <span className="font-semibold text-white">{ANALYZE_VIDEO.duration}</span>
              </span>
            </button>
          )}
        </div>
      </div>
      <figcaption className="mt-3">
        <span className="block text-[16px] font-bold text-[#f2effb]">{ANALYZE_VIDEO.title}</span>
        <span className="mt-1 block text-[13.5px] leading-[1.55] text-[#a99fc7]">
          {ANALYZE_VIDEO.caption}{" "}
          <a
            href={ANALYZE_VIDEO.watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap font-semibold text-[#f2effb] underline decoration-[#ff07aa] underline-offset-4 hover:text-[#ff07aa]"
          >
            Watch on YouTube
          </a>
        </span>
      </figcaption>
    </figure>
  );
}

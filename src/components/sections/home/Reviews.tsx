const reviews = [
  {
    quote:
      "Helped me better understand and analyze the hierarchy and structure of my applications. Looks awesome, performs great, and provides truly invaluable feedback.",
    who: "Max, Java developer, VS Code Marketplace",
  },
  {
    quote: "An awesome plugin for sequence diagrams.",
    who: "Shaun Wang, Java developer, JetBrains Marketplace",
  },
  {
    quote:
      "AppMap improves productivity on both fronts, coding and documentation. It has become an inseparable part of our development process.",
    who: "Venkat Bagam, Cognitive Zen",
  },
];

function ReviewCard({ quote, who }: { quote: string; who: string }) {
  return (
    <div className="min-w-0 rounded-2xl border border-[#2c2353] bg-[#1c1538] p-6">
      <div aria-label="5 out of 5 stars" role="img" className="text-[15px] tracking-[2px] text-[#fbbf24]">★★★★★</div>
      <p className="mt-3 text-[15px] leading-[1.55] text-[#f2effb]">"{quote}"</p>
      <div className="mt-4 text-[13px] font-semibold text-[#a99fc7]">{who}</div>
    </div>
  );
}

export function Reviews() {
  return (
    <section className="border-b border-[#2c2353] bg-[#16112b] px-6 py-20">
      <div className="mx-auto max-w-[1120px]">
        <h2 className="text-[28px] font-extrabold leading-tight tracking-[-0.8px] text-[#f2effb] sm:text-[34px]">
          What developers say about AppMap
        </h2>
        <p className="mt-3 max-w-[720px] text-[16px] text-[#a99fc7]">
          Selected reviews from the Visual Studio Code and JetBrains marketplaces.
        </p>

        <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <ReviewCard key={r.who} quote={r.quote} who={r.who} />
          ))}
        </div>
      </div>
    </section>
  );
}

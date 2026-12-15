const items = [
  {
    title: "The call tree",
    body: "The request path the agent queried.",
    image: "/marketing-assets/img/appmap/call-tree.webp",
    alt: "AppMap call tree showing the request path through the application.",
  },
  {
    title: "The queries",
    body: "The exact SQL it ran, query by query.",
    image: "/marketing-assets/img/appmap/queries.jpg",
    alt: "AppMap view of the SQL queries executed during a request, shown as parameterized statements.",
  },
  {
    title: "The code objects",
    body: "Functions, classes, and queries captured in the trace.",
    image: "/marketing-assets/img/appmap/code-map.jpg",
    alt: "AppMap code map of functions, APIs, and objects captured in the trace.",
  },
];

export function ReviewWhatAIDid() {
  return (
    <section className="border-b border-[color:var(--color-am-line)] bg-[color:var(--color-am-bg2)] px-6 py-20">
      <div className="mx-auto max-w-[1120px]">
        <h2 className="text-[28px] font-extrabold leading-tight tracking-[-0.8px] text-[color:var(--color-am-ink)] sm:text-[34px]">
          See what the recorded change did.
        </h2>
        <p className="mt-3 max-w-[700px] text-[16px] text-[color:var(--color-am-muted)]">
          AppMap runs in development and CI, before code merges. Record a covered scenario before
          and after a change, then turn the traces into maps developers can inspect to see what ran,
          what the change touched, and where behavior moved.
        </p>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {items.map((it) => (
            <div
              key={it.title}
              className="rounded-xl border border-[color:var(--color-am-line)] bg-[color:var(--color-am-card)] p-6"
            >
              <img
                src={it.image}
                alt={it.alt}
                width={800}
                height={450}
                loading="lazy"
                decoding="async"
                className="aspect-[16/9] w-full rounded-lg border border-[color:var(--color-am-line)] bg-[color:var(--color-am-bg2)] object-cover"
              />
              <div className="mt-4 text-[13.5px] text-[color:var(--color-am-muted)]">
                <b className="block text-[15px] font-semibold text-[color:var(--color-am-ink)]">
                  {it.title}
                </b>
                {it.body}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-[13.5px] text-[color:var(--color-am-muted)]">
          Three representative views. Inspect generated diagrams or explore the broader visual set
          in an editor before the change merges.
        </p>
      </div>
    </section>
  );
}
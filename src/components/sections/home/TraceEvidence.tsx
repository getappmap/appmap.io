import { capture } from "./traceFields";

export function TraceEvidence() {
  return (
    <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {capture.map((c) => (
        <div
          key={c.title}
          className="flex items-center gap-3 rounded-xl border border-[#2c2353] bg-[#1c1538] p-3"
        >
          <img
            src={c.image}
            alt={c.alt}
            loading="lazy"
            decoding="async"
            style={{ objectPosition: c.objectPosition }}
            className="h-[60px] w-[100px] flex-shrink-0 rounded-md border border-[#2c2353] bg-[#16112b] object-cover"
          />
          <div>
            <div className="text-[14px] font-bold text-[#f2effb]">{c.title}</div>
            <div className="text-[12.5px] text-[#a99fc7]">{c.descriptor}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

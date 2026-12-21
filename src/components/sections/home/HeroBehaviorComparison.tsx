import { CheckCircle2, CircleX, Expand } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const RECORDINGS = [
  {
    id: "before",
    label: "Before fix",
    summary: "Save reports success.",
    outcome: "Existing sections deleted.",
    src: "/assets/examples/product-sections-failure.svg",
    alt: "Recorded sequence showing an invalid section ID saved as null, two existing product sections deleted, and an HTTP 204 success response.",
    width: 730,
    height: 392,
  },
  {
    id: "fixed",
    label: "Verified fix",
    summary: "Invalid save rejected.",
    outcome: "Existing sections preserved.",
    src: "/assets/examples/product-sections-fixed.svg",
    alt: "Recorded fixed sequence showing an HTTP 422 rejection of an invalid save, with existing product data preserved.",
    width: 544,
    height: 254,
  },
] as const;

export function HeroBehaviorComparison() {
  return (
    <figure
      aria-label="Product save before and verified fix"
      className="order-2 grid min-w-0 gap-5 sm:grid-cols-2 sm:gap-3 lg:order-none"
    >
      {RECORDINGS.map((recording, index) => {
        const Icon = index === 0 ? CircleX : CheckCircle2;
        return (
          <div
            key={recording.id}
            className={`grid min-w-0 grid-rows-[auto_auto_1fr] border-t-2 pt-2 ${index === 0 ? "border-am-brand text-am-brand" : "border-am-success text-am-success"}`}
          >
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase leading-5">
              <Icon size={15} aria-hidden="true" />
              {recording.label}
            </div>
            <div className="mb-3 sm:min-h-[76px]">
              <p className="mt-1 text-[13px] leading-5 text-am-muted">{recording.summary}</p>
              <p className="mt-1 text-[20px] font-bold leading-[1.15]">{recording.outcome}</p>
            </div>
            <Dialog>
              <DialogTrigger asChild>
                <button
                  type="button"
                  aria-label={`Enlarge diagram: ${recording.label}`}
                  className="group flex w-full cursor-zoom-in flex-col items-center rounded-md text-am-muted hover:text-am-ink focus-visible:ring-2 focus-visible:ring-am-brand"
                >
                  <img src={recording.src} alt={recording.alt} width={recording.width}
                    height={recording.height} fetchPriority="high"
                    className="block h-auto w-full rounded-md" />
                  <span className="mt-auto flex items-center gap-1.5 pt-2 text-[12px] group-hover:underline">
                    <Expand size={13} aria-hidden="true" /> Enlarge diagram
                  </span>
                </button>
              </DialogTrigger>
              <DialogContent className="flex max-h-[92vh] w-[calc(100vw-2rem)] max-w-[1000px] flex-col gap-3 overflow-hidden rounded-lg border-am-line bg-am-bg2 p-4 text-am-ink [&>button]:text-am-ink">
                <DialogTitle className="pr-8 text-[18px]">{recording.label}</DialogTitle>
                <DialogDescription>{recording.summary} {recording.outcome}</DialogDescription>
                <div className="max-h-[65vh] overflow-auto" tabIndex={0}>
                  <img src={recording.src} alt={recording.alt} width={recording.width}
                    height={recording.height} className="block h-auto w-full min-w-[730px]" />
                </div>
              </DialogContent>
            </Dialog>
          </div>
        );
      })}
    </figure>
  );
}

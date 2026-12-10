import { useState } from "react";
import { CheckCircle2, CircleX, Expand } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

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

function RecordingTabs({
  value,
  onChange,
  enlarged = false,
}: {
  value: string;
  onChange: (value: string) => void;
  enlarged?: boolean;
}) {
  return (
    <Tabs value={value} onValueChange={onChange} className="min-w-0">
      <TabsList
        aria-label="Recorded save diagrams"
        className="mb-2 grid h-8 w-full grid-cols-2 bg-am-bg2 p-0.5 text-am-muted"
      >
        {RECORDINGS.map((recording) => (
          <TabsTrigger
            key={recording.id}
            value={recording.id}
            className="h-7 text-[12px] data-[state=active]:bg-am-card data-[state=active]:text-am-ink focus-visible:ring-am-brand"
          >
            {recording.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {RECORDINGS.map((recording) => (
        <TabsContent
          key={recording.id}
          value={recording.id}
          className="m-0 focus-visible:ring-am-brand"
        >
          <div
            className={enlarged ? "max-h-[65vh] overflow-auto" : "overflow-hidden rounded-md"}
            tabIndex={enlarged ? 0 : undefined}
            aria-label={enlarged ? "Full-size recorded diagram" : undefined}
          >
            <img
              src={recording.src}
              alt={recording.alt}
              width={recording.width}
              height={recording.height}
              fetchPriority={enlarged ? "auto" : "high"}
              className={
                enlarged
                  ? "mx-auto block h-auto w-full min-w-[730px] object-contain"
                  : "mx-auto block h-auto w-full max-w-[280px] object-contain sm:max-w-[440px]"
              }
            />
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}

export function HeroBehaviorComparison() {
  const [selected, setSelected] = useState("before");
  const [inspected, setInspected] = useState("before");
  return (
    <figure
      aria-label="Product save before and verified fix"
      className="order-2 min-w-0 lg:order-none"
    >
      <div className="mb-3 grid grid-cols-2 gap-3">
        {RECORDINGS.map((recording, index) => {
          const Icon = index === 0 ? CircleX : CheckCircle2;
          return (
            <div
              key={recording.id}
              className={`min-w-0 border-t-2 pt-2 ${index === 0 ? "border-am-brand text-am-brand" : "border-am-success text-am-success"}`}
            >
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase leading-5">
                <Icon size={15} aria-hidden="true" className="shrink-0" />
                {recording.label}
              </div>
              <p className="mt-1 text-[12px] leading-5 text-am-muted sm:text-[13px]">
                {recording.summary}
              </p>
              <p className="mt-1 text-[18px] font-bold leading-[1.15] sm:text-[22px]">
                {recording.outcome}
              </p>
            </div>
          );
        })}
      </div>
      <RecordingTabs value={selected} onChange={setSelected} />
      <Dialog>
        <DialogTrigger asChild>
          <Button
            onClick={() => setInspected(selected)}
            variant="ghost"
            size="sm"
            className="mt-1 h-7 px-0 text-[12px] text-am-muted hover:bg-transparent hover:text-am-ink focus-visible:ring-am-brand"
          >
            <Expand size={13} /> Enlarge diagram
          </Button>
        </DialogTrigger>
        <DialogContent className="flex max-h-[92vh] w-[calc(100vw-2rem)] max-w-[1000px] flex-col gap-3 overflow-hidden rounded-lg border-am-line bg-am-bg2 p-4 text-am-ink [&>button]:text-am-ink [&>button]:focus:ring-am-brand">
          <DialogTitle className="pr-8 text-[18px]">
            Product save: before and verified fix
          </DialogTitle>
          <DialogDescription className="sr-only">
            Inspect both recorded diagrams. The failed save deletes existing sections; the verified
            fix rejects invalid input and preserves them.
          </DialogDescription>
          <RecordingTabs value={inspected} onChange={setInspected} enlarged />
        </DialogContent>
      </Dialog>
    </figure>
  );
}

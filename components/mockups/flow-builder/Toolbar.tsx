import { ArrowLeft, Check, Maximize2, Save } from "lucide-react";
import { flowBuilderContent } from "@/content/flow-builder";

export function Toolbar({ saved }: { saved: boolean }) {
  const { toolbar, sampleLabel } = flowBuilderContent;

  return (
    <div
      aria-hidden="true"
      className="flex h-[56px] w-full items-center justify-between border-b border-midnight/10 bg-paper px-4 select-none"
    >
      <span className="rounded-full border border-midnight/10 bg-mist px-2.5 py-0.5 text-[11px] font-medium text-midnight/70">
        {sampleLabel}
      </span>

      <div className="flex items-center gap-2">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] border border-midnight/10 bg-paper text-midnight/70">
          <ArrowLeft className="h-3.5 w-3.5" />
        </span>
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] border border-midnight/10 bg-paper text-midnight/70">
          <Maximize2 className="h-3.5 w-3.5" />
        </span>
        <span className="inline-flex h-8 items-center rounded-[10px] border border-midnight/10 bg-mist px-3 text-[12px] font-medium text-midnight">
          {toolbar.demoChip}
        </span>
        <span className="inline-flex h-8 items-center gap-1.5 rounded-[10px] bg-lime px-3.5 text-[12px] font-semibold text-midnight">
          {saved ? <Check className="h-3.5 w-3.5" /> : <Save className="h-3.5 w-3.5" />}
          <span>{saved ? toolbar.savedLabel : toolbar.saveLabel}</span>
        </span>
      </div>
    </div>
  );
}

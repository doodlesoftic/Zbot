import { flowBuilderContent } from "@/content/flow-builder";

export function ChatPreview({ activeNodeId }: { activeNodeId: string | null }) {
  const message =
    (activeNodeId && flowBuilderContent.chatPreview[activeNodeId]) ||
    flowBuilderContent.chatPreview.N2;

  return (
    <div
      aria-hidden="true"
      style={{ left: 520, top: 498, width: 236, height: 54 }}
      className="absolute z-20 flex items-center gap-2.5 rounded-[12px] border border-midnight/10 bg-paper px-3 shadow-md"
    >
      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-forest text-[11px] font-bold text-white">
        ZB
      </span>
      <div className="min-w-0">
        <div className="text-[10px] font-medium text-midnight/50">Customer preview</div>
        <div className="truncate text-[11px] font-medium text-midnight">{message}</div>
      </div>
    </div>
  );
}

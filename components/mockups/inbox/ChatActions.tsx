import { ChevronDown, Clock } from "lucide-react";
import { teamInboxContent } from "@/content/team-inbox";

interface ChatActionsProps {
  assigned: boolean;
  showHotLead: boolean;
}

export function ChatActions({ assigned, showHotLead }: ChatActionsProps) {
  const { actions } = teamInboxContent;

  return (
    <aside
      aria-hidden="true"
      className="flex h-full w-[280px] shrink-0 flex-col justify-between border-l border-midnight/10 bg-paper p-4 text-[12px] select-none"
    >
      <div className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-midnight/80">Bot reply</span>
            <span className="inline-flex h-5 w-9 items-center rounded-full bg-forest p-0.5 justify-end">
              <span className="h-4 w-4 rounded-full bg-white" />
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-midnight/80">AI reply</span>
            <span className="inline-flex h-5 w-9 items-center rounded-full bg-midnight/20 p-0.5">
              <span className="h-4 w-4 rounded-full bg-white" />
            </span>
          </div>
        </div>

        <div className="border-t border-midnight/10 pt-3">
          <div className="text-[10px] font-semibold uppercase tracking-wider text-midnight/50">
            Assigned agent
          </div>
          <div className="mt-1.5 flex items-center justify-between rounded-lg border border-midnight/10 bg-mist px-3 py-2 font-medium text-midnight">
            <span>{assigned ? actions.assignedAgent : "Unassigned"}</span>
            <ChevronDown className="h-3.5 w-3.5 text-midnight/50" />
          </div>
        </div>

        <div>
          <div className="text-[10px] font-semibold uppercase tracking-wider text-midnight/50">
            Labels
          </div>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {showHotLead && (
              <span className="rounded-full bg-lime px-2.5 py-0.5 text-[11px] font-semibold text-midnight">
                {actions.labels[0]}
              </span>
            )}
            <span className="rounded-full bg-mist px-2.5 py-0.5 text-[11px] font-medium text-midnight border border-midnight/10">
              {actions.labels[1]}
            </span>
          </div>
        </div>

        <div>
          <div className="text-[10px] font-semibold uppercase tracking-wider text-midnight/50">
            Sequence
          </div>
          <div className="mt-1.5 rounded-lg bg-mist px-3 py-1.5 text-[11px] font-medium text-forest">
            {actions.sequence}
          </div>
        </div>

        <div>
          <div className="text-[10px] font-semibold uppercase tracking-wider text-midnight/50">
            Custom fields
          </div>
          <div className="mt-1.5 flex items-center justify-between rounded-lg border border-midnight/10 px-3 py-1.5 text-[11px] text-midnight/80">
            <span>{actions.customField}</span>
            <ChevronDown className="h-3.5 w-3.5 text-midnight/40" />
          </div>
        </div>
      </div>

      <div className="rounded-lg bg-mist p-3 border border-midnight/10">
        <div className="flex items-center gap-1.5 text-[11px] font-medium text-forest">
          <Clock className="h-3.5 w-3.5" />
          <span>{actions.windowStatus}</span>
        </div>
        <div className="mt-0.5 text-[10px] text-midnight/60">{actions.windowLeft}</div>
      </div>
    </aside>
  );
}

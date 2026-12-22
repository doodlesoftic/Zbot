import { Filter, RefreshCw, Search } from "lucide-react";
import { teamInboxContent } from "@/content/team-inbox";
import { cn } from "@/lib/utils";

export function ChatList() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-[220px] shrink-0 flex-col border-r border-midnight/10 bg-paper select-none"
    >
      <div className="p-3 space-y-2.5 border-b border-midnight/10">
        <div className="flex items-center gap-1.5">
          <div className="flex h-8 flex-1 items-center gap-1.5 rounded-lg bg-mist px-2 text-[11px] text-midnight/50">
            <Search className="h-3.5 w-3.5 shrink-0" />
            <span>Search...</span>
          </div>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-mist text-midnight/60">
            <Filter className="h-3.5 w-3.5" />
          </span>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-mist text-midnight/60">
            <RefreshCw className="h-3.5 w-3.5" />
          </span>
        </div>

        <div className="grid grid-cols-3 gap-1 rounded-lg bg-mist p-0.5 text-[10px] font-medium">
          <span className="rounded-md bg-paper py-1 text-center text-midnight shadow-xs">All</span>
          <span className="py-1 text-center text-midnight/60">Mine</span>
          <span className="py-1 text-center text-midnight/60">Unassigned</span>
        </div>
      </div>

      <div className="flex-1 divide-y divide-midnight/10 overflow-hidden">
        {teamInboxContent.chats.map((chat, idx) => (
          <div
            key={chat.id}
            className={cn(
              "flex items-center justify-between gap-2 px-3 py-2.5",
              idx === 0 ? "bg-mist/70" : "bg-paper"
            )}
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-midnight text-[10px] font-bold text-lime">
                {chat.initials}
              </span>
              <div className="min-w-0">
                <div className="truncate text-[11px] font-semibold text-midnight">
                  {chat.name}
                </div>
                <div className="truncate text-[10px] text-midnight/60">
                  {chat.lastMsg}
                </div>
              </div>
            </div>
            <div className="flex flex-col items-end gap-1 shrink-0">
              <span className="text-[9px] text-midnight/45">{chat.time}</span>
              {chat.unread > 0 && (
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-lime text-[9px] font-bold text-midnight">
                  {chat.unread}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

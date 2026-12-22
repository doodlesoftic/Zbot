import {
  CheckSquare,
  Inbox,
  Link2,
  MessagesSquare,
  Settings,
  Tag,
  Users,
} from "lucide-react";

export function IconRail() {
  return (
    <aside
      aria-hidden="true"
      className="flex h-full w-[56px] shrink-0 flex-col items-center justify-between bg-midnight py-4 text-white/65 select-none"
    >
      <div className="flex flex-col items-center gap-4">
        <Users className="h-4 w-4" />
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] bg-lime text-midnight">
          <MessagesSquare className="h-4 w-4" />
        </span>
        <Link2 className="h-4 w-4" />
        <Inbox className="h-4 w-4" />
        <Tag className="h-4 w-4" />
        <CheckSquare className="h-4 w-4" />
      </div>
      <Settings className="h-4 w-4" />
    </aside>
  );
}

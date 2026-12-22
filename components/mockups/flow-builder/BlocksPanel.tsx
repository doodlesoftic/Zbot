import {
  CalendarCheck,
  ClipboardList,
  File,
  Image as ImageIcon,
  LayoutTemplate,
  MapPin,
  MousePointerClick,
  Search,
  Sparkles,
  Type,
  UserRound,
  Video,
} from "lucide-react";
import { flowBuilderContent } from "@/content/flow-builder";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Type,
  Image: ImageIcon,
  Video,
  File,
  MapPin,
  Sparkles,
  UserRound,
  ClipboardList,
  CalendarCheck,
  MousePointerClick,
  LayoutTemplate,
};

export function BlocksPanel() {
  const { panel } = flowBuilderContent;

  return (
    <div
      aria-hidden="true"
      className="flex h-full w-[220px] shrink-0 flex-col border-r border-midnight/10 bg-paper p-3.5 select-none"
    >
      <div className="flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-lime" />
        <span className="text-[16px] font-medium text-midnight leading-tight">
          {panel.title}
        </span>
      </div>
      <p className="mt-1 text-[12px] text-midnight/60">{panel.subtitle}</p>

      <div className="mt-3 flex h-[36px] items-center gap-2 rounded-[10px] border border-midnight/10 bg-mist px-2.5 text-[12px] text-midnight/45">
        <Search className="h-3.5 w-3.5 shrink-0" />
        <span>{panel.searchPlaceholder}</span>
      </div>

      <div className="mt-3 flex-1 space-y-2.5 overflow-hidden">
        {panel.groups.map((group) => (
          <div key={group.label}>
            <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-midnight/45 mb-1">
              {group.label}
            </div>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = iconMap[item.icon] || Type;
                return (
                  <div
                    key={item.name}
                    className="flex h-[28px] items-center gap-2 rounded-lg px-2 text-[13px] text-midnight hover:bg-mist cursor-grab transition-colors"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-forest" />
                    <span className="truncate">{item.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

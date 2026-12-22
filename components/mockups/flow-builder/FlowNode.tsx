"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  CheckCircle2,
  Headset,
  Image as ImageIcon,
  MessagesSquare,
  MousePointerClick,
  Play,
  ShoppingBag,
  Type,
} from "lucide-react";
import type { FlowNodeData } from "@/content/flow-builder";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Play,
  Image: ImageIcon,
  MessagesSquare,
  MousePointerClick,
  ShoppingBag,
  Type,
  CheckCircle2,
  Headset,
};

interface FlowNodeProps {
  node: FlowNodeData;
  isActive: boolean;
  isHovered: boolean;
  onHover: (id: string | null) => void;
}

export function FlowNode({ node, isActive, isHovered, onHover }: FlowNodeProps) {
  const shouldReduceMotion = useReducedMotion();
  const Icon = iconMap[node.icon] || Type;
  const isStart = node.type === "start";

  return (
    <motion.div
      aria-hidden="true"
      onMouseEnter={() => onHover(node.id)}
      onMouseLeave={() => onHover(null)}
      style={{ left: node.x, top: node.y, width: node.w, height: node.h }}
      animate={
        shouldReduceMotion
          ? undefined
          : { y: isHovered ? -4 : 0 }
      }
      transition={{ duration: 0.15 }}
      className={cn(
        "absolute z-10 flex flex-col justify-between rounded-[12px] bg-paper border transition-all select-none",
        isActive || isHovered
          ? "border-forest shadow-[0_10px_24px_-6px_rgba(0,128,76,0.28)]"
          : "border-midnight/15 shadow-xs"
      )}
    >
      {/* Left & Right Port Dots */}
      {!isStart && (
        <span className="absolute -left-1 top-1/2 -translate-y-1/2 h-2 w-2 rounded-full border border-midnight/30 bg-paper" />
      )}
      <span className="absolute -right-1 top-1/2 -translate-y-1/2 h-2 w-2 rounded-full border border-midnight/30 bg-paper" />

      {/* Header */}
      <div
        className={cn(
          "flex items-center gap-1.5 rounded-t-[11px] px-2.5 py-1.5 text-[11px] font-medium",
          isStart ? "bg-midnight text-white" : "bg-mist text-midnight"
        )}
      >
        <Icon className={cn("h-3 w-3 shrink-0", isStart ? "text-lime" : "text-forest")} />
        <span className="truncate">{node.title}</span>
      </div>

      {/* Body */}
      <div className="flex-1 px-2.5 py-1.5 flex flex-col justify-center gap-1 overflow-hidden">
        {(node.type === "image" || node.type === "product") && (
          <div className="h-9 w-full rounded-md bg-mist border border-midnight/10 flex items-center justify-center">
            <ShoppingBag className="h-4 w-4 text-forest/70" />
          </div>
        )}
        <p className="text-[11px] leading-tight text-midnight line-clamp-2">
          {node.body}
        </p>
        {node.keyword && (
          <span className="inline-block w-max rounded-full bg-lime px-2 py-0.5 text-[10px] font-semibold text-midnight">
            {node.keyword}
          </span>
        )}
        {node.price && (
          <span className="text-[11px] font-semibold text-forest">{node.price}</span>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-midnight/10 px-2 py-1 text-[9px] text-midnight/50">
        <span>Sent</span>
        <span>Delivered</span>
      </div>
    </motion.div>
  );
}

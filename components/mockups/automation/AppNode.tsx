"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AppNodeProps {
  id: string;
  name: string;
  monogram: string;
  x: number;
  y: number;
  active: boolean;
  showRowAdded: boolean;
  delay: number;
}

export function AppNode({
  id,
  name,
  monogram,
  x,
  y,
  active,
  showRowAdded,
  delay,
}: AppNodeProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      style={{ left: x - 36, top: y - 36, width: 72, height: 72 }}
      animate={shouldReduceMotion ? undefined : { y: [0, -6, 0] }}
      transition={{ duration: 4.5, delay, repeat: Infinity, ease: "easeInOut" }}
      className={cn(
        "group absolute z-20 flex flex-col items-center justify-center rounded-full border bg-paper shadow-md transition-all select-none",
        active ? "border-forest ring-4 ring-lime/40" : "border-midnight/15"
      )}
    >
      <span className="text-base font-bold text-midnight">{monogram}</span>
      <span className="text-[9px] text-midnight/60 truncate max-w-[60px]">{name}</span>
      {id === "sheets" && showRowAdded && (
        <span className="absolute -bottom-5 rounded-full bg-lime px-2 py-0.5 text-[10px] font-semibold text-midnight whitespace-nowrap shadow-xs">
          Row added
        </span>
      )}
    </motion.div>
  );
}

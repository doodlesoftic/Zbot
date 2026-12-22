"use client";

import { motion, useReducedMotion } from "framer-motion";
import { UserRound } from "lucide-react";
import { ctwaSceneContent } from "@/content/ctwa-scene";

export function LeadToast({ show }: { show: boolean }) {
  const shouldReduceMotion = useReducedMotion();
  if (!show) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ left: 70, top: 550 }}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="absolute z-30 flex items-center gap-3 rounded-[16px] rounded-bl-[4px] bg-midnight px-4 py-3 text-white shadow-xl select-none"
    >
      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-lime text-midnight">
        <UserRound className="h-4 w-4" />
      </span>
      <div>
        <div className="text-[12px] font-semibold">{ctwaSceneContent.toast.title}</div>
        <div className="text-[11px] text-white/70">{ctwaSceneContent.toast.source}</div>
      </div>
      <span className="ml-2 rounded-full bg-forest px-2.5 py-0.5 text-[10px] font-medium text-white">
        {ctwaSceneContent.toast.tag}
      </span>
    </motion.div>
  );
}

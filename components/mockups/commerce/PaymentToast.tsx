"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { commerceSceneContent } from "@/content/commerce-scene";

export function PaymentToast({ show }: { show: boolean }) {
  const shouldReduceMotion = useReducedMotion();
  if (!show) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ left: 340, top: 555 }}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 10, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35 }}
      className="absolute z-30 flex items-center gap-3 rounded-[16px] rounded-bl-[4px] border border-forest/30 bg-midnight px-4 py-3 text-white shadow-xl select-none"
    >
      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-lime text-midnight">
        <Check className="h-4 w-4" />
      </span>
      <div>
        <div className="text-[12px] font-semibold text-white">
          {commerceSceneContent.toast.title}
        </div>
        <div className="text-[11px] text-lime">{commerceSceneContent.toast.subtitle}</div>
      </div>
    </motion.div>
  );
}

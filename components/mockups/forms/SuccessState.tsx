"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { formSceneContent } from "@/content/form-scene";

export function SuccessState({ show }: { show: boolean }) {
  const shouldReduceMotion = useReducedMotion();
  if (!show) return null;

  return (
    <motion.div
      aria-hidden="true"
      initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="absolute inset-0 z-30 flex items-center justify-center bg-mist/85 backdrop-blur-xs"
    >
      <div className="rounded-[24px] rounded-bl-[4px] border border-forest/25 bg-paper px-8 py-7 text-center shadow-xl">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-lime text-midnight">
          <Check className="h-6 w-6" />
        </div>
        <div className="mt-4 text-lg font-semibold text-midnight">
          {formSceneContent.success.title}
        </div>
        <div className="mt-2 inline-block rounded-full bg-mist px-3 py-1 text-xs font-medium text-forest border border-forest/20">
          {formSceneContent.success.chip}
        </div>
      </div>
    </motion.div>
  );
}

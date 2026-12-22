"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MousePointer2 } from "lucide-react";

export function DemoCursor({ elapsed }: { elapsed: number }) {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) return null;

  // 0.6-1.8s: drag Image from panel (110, 175) to N2 (394, 120)
  // 7.8-8.8s: click Save (930, 28)
  let x = 110;
  let y = 175;
  let opacity = 0;

  if (elapsed >= 0.6 && elapsed < 1.8) {
    opacity = 1;
    const t = (elapsed - 0.6) / 1.2;
    x = 110 + (394 - 110) * t;
    y = 175 + (120 - 175) * t;
  } else if (elapsed >= 7.5 && elapsed < 8.8) {
    opacity = 1;
    x = 930;
    y = 28;
  }

  return (
    <motion.div
      aria-hidden="true"
      animate={{ x, y, opacity }}
      transition={{ duration: 0.2 }}
      className="pointer-events-none absolute left-0 top-0 z-30 text-midnight drop-shadow-md"
    >
      <MousePointer2 className="h-5 w-5 fill-lime text-midnight" />
    </motion.div>
  );
}

"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Bell, Megaphone, Zap } from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Megaphone,
  Bell,
  Zap,
};

interface FloatingIconProps {
  x: number;
  y: number;
  icon: string;
  delay: number;
}

export function FloatingIcon({ x, y, icon, delay }: FloatingIconProps) {
  const shouldReduceMotion = useReducedMotion();
  const Icon = iconMap[icon] || Zap;

  return (
    <motion.div
      aria-hidden="true"
      style={{ left: x, top: y, width: 44, height: 44 }}
      animate={
        shouldReduceMotion
          ? undefined
          : { y: [0, -8, 0], rotate: [0, 3, 0] }
      }
      transition={{ duration: 4.8, delay, repeat: Infinity, ease: "easeInOut" }}
      className="absolute z-10 flex items-center justify-center rounded-[14px] rounded-bl-[4px] border border-midnight/10 bg-paper text-forest shadow-md select-none"
    >
      <Icon className="h-5 w-5" />
    </motion.div>
  );
}

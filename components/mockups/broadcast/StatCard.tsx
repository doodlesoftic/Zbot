"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CheckCheck, MessageCircle, MousePointerClick, Send } from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Send,
  CheckCheck,
  MousePointerClick,
  MessageCircle,
};

interface StatCardProps {
  x: number;
  y: number;
  value: number;
  suffix: string;
  label: string;
  icon: string;
  delay?: number;
}

export function StatCard({ x, y, value, suffix, label, icon, delay = 0 }: StatCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const Icon = iconMap[icon] || Send;

  return (
    <motion.div
      aria-hidden="true"
      style={{ left: x, top: y, width: 230, height: 80 }}
      animate={shouldReduceMotion ? undefined : { y: [0, -4, 0] }}
      transition={{ duration: 4.5, delay, repeat: Infinity, ease: "easeInOut" }}
      className="absolute z-20 flex items-center gap-3.5 rounded-[20px] rounded-bl-[4px] border border-midnight/10 bg-paper px-4 shadow-[0_20px_50px_rgba(0,31,63,0.1)] select-none"
    >
      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-mist text-forest">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <div className="text-lg font-bold text-midnight leading-tight">
          {value.toLocaleString("en-IN")}
          {suffix}
        </div>
        <div className="text-xs text-midnight/65">{label}</div>
      </div>
    </motion.div>
  );
}

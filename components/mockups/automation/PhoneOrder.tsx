"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CheckCheck, ExternalLink, Reply, ShoppingBag } from "lucide-react";
import { automationSceneContent } from "@/content/automation-scene";

interface PhoneOrderProps {
  showTrigger: boolean;
  showMessage: boolean;
}

export function PhoneOrder({ showTrigger, showMessage }: PhoneOrderProps) {
  const { phone } = automationSceneContent;
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      {/* Phone (x560 y30, 360x600) */}
      <div
        aria-hidden="true"
        style={{ left: 560, top: 30, width: 360, height: 600 }}
        className="absolute z-10 flex flex-col rounded-t-[32px] border border-midnight/15 bg-paper shadow-xl overflow-hidden select-none"
      >
        <div className="flex items-center justify-between bg-midnight px-5 pt-3 pb-1 text-[10px] text-white/75">
          <span>9:41</span>
          <span>5G</span>
        </div>
        <div className="flex items-center gap-3 bg-midnight px-4 py-3 text-white">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-lime text-xs font-bold text-midnight">
            {phone.initials}
          </span>
          <span className="text-sm font-medium">{phone.brand}</span>
        </div>

        <div className="flex-1 bg-mist/70 p-4 space-y-3">
          <div className="flex justify-center">
            <span className="rounded-full bg-paper px-3 py-0.5 text-[11px] text-midnight/60 border border-midnight/10">
              {phone.dateChip}
            </span>
          </div>

          {showTrigger && (
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mx-auto flex w-fit items-center gap-2 rounded-full border border-forest/25 bg-paper px-3 py-1 text-[11px] font-medium text-forest shadow-xs"
            >
              <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-lime text-[9px] font-bold text-midnight">
                S
              </span>
              <span>{phone.triggerChip}</span>
            </motion.div>
          )}
        </div>
      </div>

      {/* Message Card (x500 y240, 380px) */}
      {showMessage && (
        <motion.div
          aria-hidden="true"
          style={{ left: 500, top: 240, width: 380 }}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="absolute z-20 rounded-[20px] rounded-bl-[4px] border border-midnight/10 bg-paper p-4 shadow-[0_24px_60px_rgba(0,31,63,0.14)] space-y-3 select-none"
        >
          <div className="flex items-center gap-3 rounded-xl bg-mist p-2.5 border border-midnight/10">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-paper text-forest">
              <ShoppingBag className="h-5 w-5" />
            </span>
            <div>
              <div className="text-[12px] font-semibold text-midnight">{phone.orderId}</div>
              <div className="text-[11px] text-forest font-medium">{phone.item}</div>
            </div>
          </div>

          <p className="text-[12px] leading-relaxed text-midnight/85">{phone.body}</p>

          <div className="flex justify-end">
            <CheckCheck className="h-3.5 w-3.5 text-forest" />
          </div>

          <div className="grid grid-cols-2 gap-2 border-t border-midnight/10 pt-2.5">
            <div className="flex items-center justify-center gap-1.5 rounded-lg bg-mist py-1.5 text-[11px] font-medium text-forest">
              <ExternalLink className="h-3 w-3" />
              <span>{phone.buttons[0]}</span>
            </div>
            <div className="flex items-center justify-center gap-1.5 rounded-lg bg-mist py-1.5 text-[11px] font-medium text-midnight">
              <Reply className="h-3 w-3" />
              <span>{phone.buttons[1]}</span>
            </div>
          </div>
        </motion.div>
      )}
    </>
  );
}

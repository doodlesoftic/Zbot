"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CheckCheck } from "lucide-react";
import { ctwaSceneContent } from "@/content/ctwa-scene";
import { cn } from "@/lib/utils";

interface PhoneChatProps {
  showCustomer: boolean;
  showBot: boolean;
  selectedOption: string | null;
}

export function PhoneChat({ showCustomer, showBot, selectedOption }: PhoneChatProps) {
  const { phone } = ctwaSceneContent;
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      {/* Phone Frame (x550 y40, 340x580) */}
      <div
        aria-hidden="true"
        style={{ left: 550, top: 40, width: 340, height: 580 }}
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

          <div className="h-[88px]" />

          {showBot && (
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="ml-auto max-w-[90%] rounded-[14px] rounded-br-[4px] bg-midnight p-3 text-[12px] text-white space-y-2.5"
            >
              <p>{phone.botMsg}</p>
              <div className="flex flex-wrap gap-1.5">
                {phone.options.map((opt) => (
                  <span
                    key={opt}
                    className={cn(
                      "rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                      selectedOption === opt
                        ? "bg-lime text-midnight font-semibold"
                        : "bg-white/15 text-white"
                    )}
                  >
                    {opt}
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Customer Bubble (x500 y150, overlaps phone edge) */}
      {showCustomer && (
        <motion.div
          aria-hidden="true"
          style={{ left: 500, top: 150, width: 290 }}
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="absolute z-20 rounded-[16px] rounded-bl-[4px] border border-midnight/10 bg-paper p-3 shadow-lg select-none"
        >
          <div className="rounded-lg bg-mist px-2.5 py-1 text-[10px] font-medium text-forest mb-1.5">
            {phone.adPreviewLabel}
          </div>
          <div className="flex items-end justify-between gap-2 text-[12px] text-midnight">
            <span>{phone.customerMsg}</span>
            <CheckCheck className="h-3.5 w-3.5 shrink-0 text-forest" />
          </div>
        </motion.div>
      )}
    </>
  );
}

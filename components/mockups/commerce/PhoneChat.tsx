"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, List } from "lucide-react";
import { commerceSceneContent } from "@/content/commerce-scene";

export function PhoneChat({ showConfirm }: { showConfirm: boolean }) {
  const { phone } = commerceSceneContent;
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      {/* Phone Frame (x40 y20, 330x620) */}
      <div
        aria-hidden="true"
        style={{ left: 40, top: 20, width: 330, height: 620 }}
        className="absolute z-10 flex flex-col rounded-t-[32px] border border-midnight/15 bg-paper shadow-xl overflow-hidden select-none"
      >
        {/* Status bar */}
        <div className="flex items-center justify-between bg-midnight px-5 pt-3 pb-1 text-[10px] text-white/75">
          <span>9:41</span>
          <span>5G</span>
        </div>

        {/* Header */}
        <div className="flex items-center gap-3 bg-midnight px-4 py-3 text-white">
          <ArrowLeft className="h-4 w-4 text-white/75" />
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-lime text-xs font-bold text-midnight">
            {phone.initials}
          </span>
          <span className="text-sm font-medium">{phone.brand}</span>
        </div>

        {/* Chat area */}
        <div className="flex-1 bg-mist/70 p-4 space-y-3">
          <div className="flex justify-center">
            <span className="rounded-full bg-paper px-3 py-0.5 text-[11px] text-midnight/60 border border-midnight/10">
              {phone.dateChip}
            </span>
          </div>

          <div className="h-[230px]" />

          {showConfirm && (
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="rounded-[14px] rounded-bl-[4px] border border-forest/25 bg-paper p-3 text-[12px] text-midnight shadow-xs"
            >
              {phone.confirmMsg}
            </motion.div>
          )}
        </div>
      </div>

      {/* Overlapping Product Message (x20 y150, 320px) */}
      <div
        aria-hidden="true"
        style={{ left: 20, top: 150, width: 320 }}
        className="absolute z-20 rounded-[20px] rounded-bl-[4px] border border-midnight/10 bg-paper p-3.5 shadow-[0_20px_50px_rgba(0,31,63,0.12)] select-none"
      >
        <div className="relative h-28 w-full rounded-xl bg-mist border border-midnight/10 overflow-hidden">
          <Image
            src="/brand/products/tee-1.jpg"
            alt="Linen shirt"
            fill
            className="object-cover"
          />
        </div>
        <div className="mt-3">
          <div className="text-[14px] font-semibold text-midnight">{phone.headline}</div>
          <p className="mt-1 text-[12px] text-midnight/75">{phone.body}</p>
          <div className="mt-1 text-right text-[10px] text-midnight/45">{phone.time}</div>
        </div>
        <div className="mt-2.5 flex h-9 w-full items-center justify-center gap-2 rounded-[10px] bg-mist text-[12px] font-semibold text-forest border border-midnight/10">
          <List className="h-3.5 w-3.5" />
          <span>{phone.buttonLabel}</span>
        </div>
      </div>
    </>
  );
}

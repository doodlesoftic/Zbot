"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, CheckCheck, Sparkles } from "lucide-react";
import { broadcastSceneContent } from "@/content/broadcast-scene";

export function MessagePreview({ showReply }: { showReply: boolean }) {
  const { preview } = broadcastSceneContent;
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      style={{ left: 40, top: 50, width: 340, height: 540 }}
      className="absolute z-10 flex flex-col rounded-[20px] rounded-bl-[4px] border border-midnight/10 bg-paper shadow-[0_20px_50px_rgba(0,31,63,0.1)] overflow-hidden select-none"
    >
      {/* Header */}
      <div className="flex items-center gap-3 bg-midnight px-4 py-3 text-white">
        <ArrowLeft className="h-4 w-4 text-white/75 shrink-0" />
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-lime text-xs font-bold text-midnight">
          {preview.initials}
        </span>
        <div className="min-w-0">
          <div className="text-sm font-medium leading-tight">{preview.brand}</div>
          <div className="text-[11px] text-white/70">{preview.accountType}</div>
        </div>
      </div>

      {/* Chat Body */}
      <div className="flex-1 bg-mist/60 p-4 space-y-3 overflow-hidden">
        <div className="flex justify-center">
          <span className="rounded-full bg-paper px-3 py-0.5 text-[11px] font-medium text-midnight/60 border border-midnight/10">
            {preview.dateChip}
          </span>
        </div>

        {/* Broadcast Bubble */}
        <div className="rounded-[16px] rounded-bl-[4px] border border-midnight/10 bg-paper p-3 shadow-xs space-y-2">
          {/* CSS/SVG sale artwork */}
          <div className="relative flex h-28 w-full items-center justify-center rounded-lg bg-midnight text-white overflow-hidden">
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-lime/25" />
            <div className="relative z-10 text-center">
              <Sparkles className="mx-auto h-5 w-5 text-lime mb-1" />
              <div className="text-xs font-semibold uppercase tracking-widest text-lime">
                20% OFF
              </div>
              <div className="text-[11px] text-white/80">Winter Collection</div>
            </div>
          </div>

          <div>
            <div className="text-[13px] font-semibold text-midnight">{preview.headline}</div>
            <p className="mt-1 text-[12px] text-midnight/80">{preview.body}</p>
            <p className="mt-1 text-[11px] text-midnight/50">{preview.optOut}</p>
          </div>

          <div className="flex items-center justify-end gap-1 text-[10px] text-midnight/50">
            <span>{preview.time}</span>
            <CheckCheck className="h-3.5 w-3.5 text-forest" />
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-2 border-t border-midnight/10 pt-2">
            {preview.buttons.map((btn) => (
              <div
                key={btn}
                className="rounded-lg bg-mist py-1.5 text-center text-[11px] font-medium text-forest"
              >
                {btn}
              </div>
            ))}
          </div>
        </div>

        {/* Customer Reply Bubble */}
        {showReply && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="ml-auto max-w-[82%] rounded-[14px] rounded-br-[4px] bg-forest px-3 py-2 text-[12px] text-white shadow-xs"
          >
            {preview.replyText}
          </motion.div>
        )}
      </div>
    </div>
  );
}

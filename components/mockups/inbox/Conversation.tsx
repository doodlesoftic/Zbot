"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CheckCheck, Lock, Mic, Plus, Send, ShoppingBag, Smile } from "lucide-react";
import { teamInboxContent } from "@/content/team-inbox";

interface ConversationProps {
  showNote: boolean;
  showAgentReply: boolean;
}

export function Conversation({ showNote, showAgentReply }: ConversationProps) {
  const { conversation, sampleLabel } = teamInboxContent;
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="flex h-full flex-1 flex-col bg-mist select-none min-w-0"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-midnight/10 bg-paper px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-forest text-xs font-bold text-white">
            PS
          </span>
          <div>
            <div className="text-[13px] font-semibold text-midnight leading-tight">
              {conversation.customerName}
            </div>
            <div className="text-[11px] text-midnight/55">
              {conversation.maskedNumber}
            </div>
          </div>
        </div>
        <span className="rounded-full border border-midnight/10 bg-mist px-2.5 py-0.5 text-[10px] font-medium text-midnight/70">
          {sampleLabel}
        </span>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-3 p-4 overflow-hidden text-[12px]">
        <div className="max-w-[82%] rounded-[14px] rounded-bl-[4px] bg-paper px-3 py-2 text-midnight border border-midnight/10">
          {conversation.customerMsg}
        </div>

        <div className="ml-auto max-w-[85%] rounded-[14px] rounded-br-[4px] bg-midnight p-3 text-white space-y-2">
          <p>{conversation.botMsg}</p>
          <div className="flex items-center justify-between gap-3 rounded-lg bg-white/10 p-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-lime text-midnight">
                <ShoppingBag className="h-3.5 w-3.5" />
              </span>
              <div>
                <div className="text-[11px] font-medium">{conversation.productTitle}</div>
                <div className="text-[10px] text-lime">{conversation.productPrice}</div>
              </div>
            </div>
            <span className="rounded-md bg-lime px-2 py-1 text-[10px] font-semibold text-midnight">
              {conversation.productBtn}
            </span>
          </div>
        </div>

        {showNote && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mx-auto flex w-fit items-center gap-1.5 rounded-full bg-lime/60 px-3 py-1 text-[11px] font-medium text-midnight"
          >
            <Lock className="h-3 w-3" />
            <span>{conversation.privateNote}</span>
          </motion.div>
        )}

        {showAgentReply && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="ml-auto max-w-[82%] rounded-[14px] rounded-br-[4px] bg-forest px-3 py-2 text-white flex items-end gap-2"
          >
            <span>{conversation.agentReply}</span>
            <CheckCheck className="h-3.5 w-3.5 shrink-0 text-lime" />
          </motion.div>
        )}
      </div>

      {/* Composer */}
      <div className="flex items-center gap-2 border-t border-midnight/10 bg-paper px-3 py-2.5 text-midnight/55">
        <Plus className="h-4 w-4 shrink-0" />
        <div className="flex-1 rounded-lg bg-mist px-3 py-1.5 text-[11px]">
          {conversation.composerPlaceholder}
        </div>
        <Smile className="h-4 w-4 shrink-0" />
        <Mic className="h-4 w-4 shrink-0" />
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-forest text-white">
          <Send className="h-3.5 w-3.5" />
        </span>
      </div>
    </div>
  );
}

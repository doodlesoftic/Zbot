"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { teamInboxContent } from "@/content/team-inbox";
import { IconRail } from "./IconRail";
import { ChatList } from "./ChatList";
import { Conversation } from "./Conversation";
import { ChatActions } from "./ChatActions";
import { useInboxTimeline } from "./useInboxTimeline";

export function TeamInbox() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(wrapperRef, { amount: 0.2 });
  const [scale, setScale] = useState(1);
  const [tabHidden, setTabHidden] = useState(false);

  useEffect(() => {
    const onVis = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width || 1000;
      setScale(Math.min(1, width / 1000));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { assigned, showHotLead, showNote, showAgentReply } = useInboxTimeline(
    tabHidden,
    isInView
  );

  return (
    <div
      ref={wrapperRef}
      role="img"
      aria-label={teamInboxContent.ariaLabel}
      className="w-full"
    >
      {/* Desktop (>=768px): Scaled 1000x620 artboard */}
      <div
        className="hidden md:block relative w-full overflow-hidden"
        style={{ height: 620 * scale }}
      >
        <div
          style={{
            width: 1000,
            height: 620,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
          className="relative flex rounded-[24px] rounded-bl-[4px] border border-midnight/10 bg-paper shadow-[0_24px_60px_-15px_rgba(0,31,63,0.14)] overflow-hidden"
        >
          <IconRail />
          <ChatList />
          <Conversation showNote={showNote} showAgentReply={showAgentReply} />
          <ChatActions assigned={assigned} showHotLead={showHotLead} />
        </div>
      </div>

      {/* Mobile (<768px): Conversation only */}
      <div className="md:hidden rounded-[24px] rounded-bl-[4px] border border-midnight/10 bg-paper overflow-hidden shadow-md">
        <Conversation showNote={showNote} showAgentReply={showAgentReply} />
      </div>
    </div>
  );
}

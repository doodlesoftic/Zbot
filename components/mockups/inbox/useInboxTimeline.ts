"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export interface InboxTimelineState {
  elapsed: number;
  assigned: boolean;
  showHotLead: boolean;
  showNote: boolean;
  showAgentReply: boolean;
}

export function useInboxTimeline(paused: boolean, isInView: boolean): InboxTimelineState {
  const shouldReduceMotion = useReducedMotion();
  const [elapsed, setElapsed] = useState(shouldReduceMotion ? 8.5 : 0);

  useEffect(() => {
    if (shouldReduceMotion) {
      setElapsed(8.5);
      return;
    }
    if (paused || !isInView) return;

    let rafId: number;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setElapsed((prev) => (prev + dt) % 10);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [paused, isInView, shouldReduceMotion]);

  if (shouldReduceMotion) {
    return {
      elapsed: 8.5,
      assigned: true,
      showHotLead: true,
      showNote: true,
      showAgentReply: true,
    };
  }

  return {
    elapsed,
    assigned: elapsed >= 3.0,
    showHotLead: elapsed >= 4.5,
    showNote: elapsed >= 5.5,
    showAgentReply: elapsed >= 7.0,
  };
}

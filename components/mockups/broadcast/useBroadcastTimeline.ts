"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export interface BroadcastTimelineState {
  elapsed: number;
  status: "Ready" | "Sending" | "Sent";
  progress: number;
  showReply: boolean;
  statsActive: boolean;
}

export function useBroadcastTimeline(paused: boolean, isInView: boolean): BroadcastTimelineState {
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
      status: "Sent",
      progress: 100,
      showReply: true,
      statsActive: true,
    };
  }

  const status: "Ready" | "Sending" | "Sent" =
    elapsed < 2.6 ? "Ready" : elapsed < 4.5 ? "Sending" : "Sent";

  const progress =
    elapsed < 2.6 ? 0 : elapsed >= 4.5 ? 100 : Math.round(((elapsed - 2.6) / 1.9) * 100);

  return {
    elapsed,
    status,
    progress,
    showReply: elapsed >= 7.0 && elapsed < 9.5,
    statsActive: elapsed >= 4.5,
  };
}

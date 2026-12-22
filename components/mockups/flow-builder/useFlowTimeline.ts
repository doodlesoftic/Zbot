"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export interface FlowTimelineState {
  elapsed: number; // 0 to 10s
  activeNodeId: string | null;
  saved: boolean;
  edgesDrawn: boolean;
}

export function useFlowTimeline(paused: boolean, isInView: boolean): FlowTimelineState {
  const shouldReduceMotion = useReducedMotion();
  const [elapsed, setElapsed] = useState(shouldReduceMotion ? 9 : 0);

  useEffect(() => {
    if (shouldReduceMotion) {
      setElapsed(9);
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
      elapsed: 9,
      activeNodeId: "N8",
      saved: true,
      edgesDrawn: true,
    };
  }

  let activeNodeId: string | null = null;
  if (elapsed >= 4.2 && elapsed < 4.9) activeNodeId = "N1";
  else if (elapsed >= 4.9 && elapsed < 5.6) activeNodeId = "N2";
  else if (elapsed >= 5.6 && elapsed < 6.3) activeNodeId = "N4";
  else if (elapsed >= 6.3 && elapsed < 7.0) activeNodeId = "N6";
  else if (elapsed >= 7.0 && elapsed < 8.8) activeNodeId = "N8";

  return {
    elapsed,
    activeNodeId,
    saved: elapsed >= 7.8 && elapsed < 9.5,
    edgesDrawn: elapsed >= 1.8,
  };
}

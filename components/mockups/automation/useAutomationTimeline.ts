"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export interface AutomationTimelineState {
  elapsed: number;
  activeAppId: string | null;
  showTrigger: boolean;
  showMessage: boolean;
  showRowAdded: boolean;
}

export function useAutomationTimeline(
  paused: boolean,
  isInView: boolean
): AutomationTimelineState {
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
      activeAppId: "sheets",
      showTrigger: true,
      showMessage: true,
      showRowAdded: true,
    };
  }

  let activeAppId: string | null = null;
  if (elapsed >= 2.2 && elapsed < 4.0) activeAppId = "shopify";
  else if (elapsed >= 7.2 && elapsed < 9.2) activeAppId = "sheets";

  return {
    elapsed,
    activeAppId,
    showTrigger: elapsed >= 4.0 && elapsed < 9.5,
    showMessage: elapsed >= 5.0 && elapsed < 9.5,
    showRowAdded: elapsed >= 7.2 && elapsed < 9.2,
  };
}

"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export interface AdsTimelineState {
  elapsed: number;
  showCustomer: boolean;
  showBot: boolean;
  selectedOption: string | null;
  showToast: boolean;
}

export function useAdsTimeline(paused: boolean, isInView: boolean): AdsTimelineState {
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
      showCustomer: true,
      showBot: true,
      selectedOption: "Regular",
      showToast: true,
    };
  }

  return {
    elapsed,
    showCustomer: elapsed >= 3.4 && elapsed < 9.5,
    showBot: elapsed >= 4.4 && elapsed < 9.5,
    selectedOption: elapsed >= 6.0 && elapsed < 9.5 ? "Regular" : null,
    showToast: elapsed >= 7.0 && elapsed < 9.5,
  };
}

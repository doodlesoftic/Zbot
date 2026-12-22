"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export interface CommerceTimelineState {
  elapsed: number;
  selectedCount: number;
  total: number;
  processing: boolean;
  showToast: boolean;
  showConfirm: boolean;
}

export function useCommerceTimeline(paused: boolean, isInView: boolean): CommerceTimelineState {
  const shouldReduceMotion = useReducedMotion();
  const [elapsed, setElapsed] = useState(shouldReduceMotion ? 9.5 : 0);

  useEffect(() => {
    if (shouldReduceMotion) {
      setElapsed(9.5);
      return;
    }
    if (paused || !isInView) return;

    let rafId: number;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setElapsed((prev) => (prev + dt) % 11);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [paused, isInView, shouldReduceMotion]);

  if (shouldReduceMotion) {
    return {
      elapsed: 9.5,
      selectedCount: 3,
      total: 2447,
      processing: false,
      showToast: true,
      showConfirm: true,
    };
  }

  let selectedCount = 0;
  let total = 0;
  if (elapsed >= 3.8 && elapsed < 4.5) {
    selectedCount = 1;
    total = 1299;
  } else if (elapsed >= 4.5 && elapsed < 5.2) {
    selectedCount = 2;
    total = 1798;
  } else if (elapsed >= 5.2) {
    selectedCount = 3;
    total = 2447;
  }

  return {
    elapsed,
    selectedCount,
    total,
    processing: elapsed >= 6.0 && elapsed < 7.0,
    showToast: elapsed >= 7.0 && elapsed < 10.5,
    showConfirm: elapsed >= 8.2 && elapsed < 10.5,
  };
}

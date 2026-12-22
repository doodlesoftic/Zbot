"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export interface CarouselTimelineState {
  elapsed: number;
  centerIndex: number;
  showAdded: boolean;
}

export function useCarouselTimeline(
  paused: boolean,
  isInView: boolean,
  manualIndex: number | null
): CarouselTimelineState {
  const shouldReduceMotion = useReducedMotion();
  const [elapsed, setElapsed] = useState(shouldReduceMotion ? 9 : 0);

  useEffect(() => {
    if (shouldReduceMotion || manualIndex !== null) return;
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
  }, [paused, isInView, shouldReduceMotion, manualIndex]);

  if (manualIndex !== null) {
    return { elapsed: 9, centerIndex: manualIndex, showAdded: false };
  }

  if (shouldReduceMotion) {
    return { elapsed: 9, centerIndex: 1, showAdded: true };
  }

  let centerIndex = 1;
  if (elapsed >= 3.0 && elapsed < 5.2) centerIndex = 2;
  else if (elapsed >= 5.2 && elapsed < 9.8) centerIndex = 0;

  return {
    elapsed,
    centerIndex,
    showAdded: elapsed >= 8.3 && elapsed < 9.8,
  };
}

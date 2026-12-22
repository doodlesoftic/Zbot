"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export interface FormTimelineState {
  elapsed: number;
  scene: "forms" | "carousel";
  checkedCount: number;
  confirmed: boolean;
  typedName: string;
  typedEmail: string;
  termsChecked: boolean;
  showSuccess: boolean;
}

export function useFormTimeline(paused: boolean, isInView: boolean): FormTimelineState {
  const shouldReduceMotion = useReducedMotion();
  const [elapsed, setElapsed] = useState(shouldReduceMotion ? 7.5 : 0);

  useEffect(() => {
    if (shouldReduceMotion) {
      setElapsed(7.5);
      return;
    }
    if (paused || !isInView) return;

    let rafId: number;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setElapsed((prev) => (prev + dt) % 14);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [paused, isInView, shouldReduceMotion]);

  if (shouldReduceMotion) {
    return {
      elapsed: 7.5,
      scene: "forms",
      checkedCount: 3,
      confirmed: true,
      typedName: "Priya Nair",
      typedEmail: "priya@example.com",
      termsChecked: true,
      showSuccess: true,
    };
  }

  const scene = elapsed >= 8.5 ? "carousel" : "forms";
  const checkedCount = elapsed < 0.8 ? 0 : elapsed < 1.4 ? 1 : elapsed < 2.0 ? 2 : 3;

  return {
    elapsed,
    scene,
    checkedCount,
    confirmed: elapsed >= 2.6,
    typedName: elapsed >= 3.2 ? "Priya Nair" : "",
    typedEmail: elapsed >= 4.2 ? "priya@example.com" : "",
    termsChecked: elapsed >= 5.2,
    showSuccess: elapsed >= 7.0 && elapsed < 8.5,
  };
}

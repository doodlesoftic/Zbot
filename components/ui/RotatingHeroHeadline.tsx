"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { homeContent } from "@/content/home";

const EASE = [0.22, 1, 0.36, 1] as const;
const BRAND_COLORS = ["text-forest", "text-nuit", "text-midnight"] as const;

export function RotatingHeroHeadline() {
  const { headlineStatic, headlineRotating } = homeContent.hero;
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { amount: 0.2 });

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);

  useEffect(() => {
    const onVis = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    if (shouldReduceMotion || paused || tabHidden || !isInView) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % headlineRotating.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [shouldReduceMotion, paused, tabHidden, isInView, headlineRotating.length]);

  const activePhrase = shouldReduceMotion
    ? headlineRotating[0]
    : headlineRotating[index];
  const activeColor = shouldReduceMotion
    ? BRAND_COLORS[0]
    : BRAND_COLORS[index % BRAND_COLORS.length];

  const line1Words = headlineStatic.split(" ");
  const phraseWords = activePhrase.split(" ");

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="mt-5"
    >
      {/* Fixed accessible H1 for screen readers */}
      <h1 className="sr-only">
        {headlineStatic} {headlineRotating[0]}
      </h1>

      {/* Visual animated headline */}
      <div
        aria-hidden="true"
        className="text-[clamp(28px,6.8vw,76px)] lg:text-[clamp(44px,4.5vw,76px)] font-medium leading-[1.06] tracking-[-0.035em] text-midnight"
      >
        {/* Line 1: static, word-by-word reveal on load */}
        <div className="flex flex-wrap gap-x-[0.24em]">
          {line1Words.map((word, wIdx) => (
            <span key={wIdx} className="inline-block overflow-hidden pb-[0.06em]">
              <motion.span
                className="inline-block"
                initial={shouldReduceMotion ? false : { y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.45,
                  delay: wIdx * 0.05,
                  ease: EASE,
                }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </div>

        {/* Line 2: rotating phrase with fixed height & overflow mask */}
        <div className="relative min-h-[1.18em] overflow-hidden pb-[0.12em]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePhrase}
              className={`relative inline-flex flex-wrap gap-x-[0.24em] ${activeColor}`}
              initial="enter"
              animate="center"
              exit="exit"
            >
              {/* Lime marker behind lower 40% */}
              <motion.span
                className="absolute inset-x-0 bottom-[0.08em] h-[36%] bg-lime -z-10"
                initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0, originX: 0 }}
                animate={{ scaleX: 1, originX: 0, transition: { duration: 0.65, delay: 0.2, ease: EASE } }}
                exit={{ scaleX: 0, originX: 1, transition: { duration: 0.35, ease: EASE } }}
              />

              {(() => {
                let letterCounter = 0;
                return phraseWords.map((word, wIdx) => (
                  <span key={wIdx} className="inline-flex whitespace-nowrap">
                    {word.split("").map((char, cIdx) => {
                      const idx = letterCounter++;
                      return (
                        <motion.span
                          key={`${wIdx}-${cIdx}`}
                          className="inline-block"
                          variants={{
                            enter: shouldReduceMotion
                              ? { y: 0, opacity: 1, filter: "blur(0px)" }
                              : { y: "100%", opacity: 0, filter: "blur(6px)" },
                            center: {
                              y: 0,
                              opacity: 1,
                              filter: "blur(0px)",
                              transition: {
                                duration: 0.7,
                                delay: idx * 0.035,
                                ease: EASE,
                              },
                            },
                            exit: shouldReduceMotion
                              ? { y: 0, opacity: 1 }
                              : {
                                  y: "-100%",
                                  opacity: 0,
                                  filter: "blur(6px)",
                                  transition: {
                                    duration: 0.5,
                                    delay: idx * 0.02,
                                    ease: EASE,
                                  },
                                },
                          }}
                        >
                          {char}
                        </motion.span>
                      );
                    })}
                  </span>
                ));
              })()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

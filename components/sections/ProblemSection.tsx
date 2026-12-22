"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { BarChart3, Clock, MessagesSquare } from "lucide-react";
import { homeContent } from "@/content/home";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

export function ProblemSection() {
  const { problem } = homeContent;
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.25 });

  const [withZbot, setWithZbot] = useState(false);
  const [autoSwitched, setAutoSwitched] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion || autoSwitched || !isInView) return;
    const t = setTimeout(() => {
      setWithZbot(true);
      setAutoSwitched(true);
    }, 550);
    return () => clearTimeout(t);
  }, [isInView, autoSwitched, shouldReduceMotion]);

  const cards = [
    {
      title: "Scattered chats",
      Icon: MessagesSquare,
      withoutText: "Replies sit on personal phones with no owner.",
      withText: "One shared inbox where every chat has an owner.",
      visual: withZbot ? (
        <div className="space-y-2 text-xs">
          {[
            { name: "Priya S.", agent: "Riya", initials: "R" },
            { name: "Rohan V.", agent: "Aarav", initials: "A" },
          ].map((row) => (
            <div
              key={row.name}
              className="flex items-center justify-between rounded-lg bg-mist px-2.5 py-2"
            >
              <span className="font-medium text-midnight">{row.name}</span>
              <span className="inline-flex items-center gap-1.5 text-[11px] text-forest font-medium">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-forest text-[10px] text-white">
                  {row.initials}
                </span>
                {row.agent}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-2 text-xs text-midnight/55">
          <div className="w-4/5 rounded-tail-sm bg-paper/80 px-2.5 py-1.5 border border-midnight/10">
            Did anyone reply to Priya?
          </div>
          <div className="ml-auto w-3/4 rounded-tail-sm bg-paper/80 px-2.5 py-1.5 border border-midnight/10">
            Check Rahul&apos;s phone...
          </div>
        </div>
      ),
    },
    {
      title: "Manual follow-up",
      Icon: Clock,
      withoutText: "Warm leads cool while someone searches a spreadsheet.",
      withText: "Timed sequences follow up automatically.",
      visual: withZbot ? (
        <div className="flex items-center justify-between gap-2 pt-2">
          {["Day 1", "Day 3", "Day 7"].map((day, i) => (
            <div key={day} className="flex-1 rounded-lg bg-mist p-2 text-center">
              <div className="mx-auto h-2 w-2 rounded-full bg-forest mb-1.5" />
              <div className="text-[11px] font-medium text-midnight">{day}</div>
              <div className="text-[10px] text-midnight/60">
                {i === 0 ? "Intro" : i === 1 ? "Nudge" : "Offer"}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-1.5 text-[11px] text-midnight/50">
          <div className="grid grid-cols-3 gap-1.5 rounded bg-paper/70 px-2 py-1.5">
            <span>Lead_04</span><span>Pending?</span><span>—</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 rounded bg-paper/70 px-2 py-1.5">
            <span>Lead_09</span><span>Call later</span><span>??</span>
          </div>
        </div>
      ),
    },
    {
      title: "Blind campaigns",
      Icon: BarChart3,
      withoutText: "Messages go out and nobody knows what worked.",
      withText: "See delivered, read and replied for every broadcast.",
      visual: withZbot ? (
        <div className="space-y-2 text-[11px]">
          {[
            { label: "Delivered", pct: "98%", w: "98%" },
            { label: "Read", pct: "76%", w: "76%" },
            { label: "Replied", pct: "18%", w: "32%" },
          ].map((bar) => (
            <div key={bar.label} className="flex items-center gap-2">
              <span className="w-14 text-midnight/70">{bar.label}</span>
              <div className="flex-1 h-2 rounded-full bg-mist overflow-hidden">
                <div className="h-full rounded-full bg-forest" style={{ width: bar.w }} />
              </div>
              <span className="w-8 text-right font-medium text-midnight">{bar.pct}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex h-[76px] items-center justify-center rounded-lg border border-dashed border-midnight/15 bg-paper/50 text-lg font-medium text-midnight/35">
          ?
        </div>
      ),
    },
  ];

  return (
    <section ref={sectionRef} className="w-full bg-paper py-[72px] lg:py-[128px]">
      <Container>
        {/* Header */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow>THE DAILY LEAK</Eyebrow>
            <h2 className="mt-4 text-h2 text-midnight">
              <span className="block">Your customers reply fast.</span>
              <span className="block">
                Can your team{" "}
                <span className="relative inline-block">
                  <motion.span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-[0.06em] h-[38%] bg-lime -z-10"
                    initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    style={{ originX: 0 }}
                  />
                  <span>keep up?</span>
                </span>
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-lg text-midnight/80">{problem.intro}</p>
          </div>
        </div>

        {/* Toggle */}
        <div className="mt-10 flex items-center justify-between flex-wrap gap-4">
          <div
            role="group"
            aria-label="Compare without Zbot and with Zbot"
            className="inline-flex rounded-tail-sm border border-midnight/15 bg-mist p-1"
          >
            <button
              type="button"
              aria-pressed={!withZbot}
              onClick={() => setWithZbot(false)}
              className={cn(
                "min-h-[40px] rounded-[10px] px-4 text-sm font-medium transition-colors cursor-pointer",
                !withZbot ? "bg-midnight text-white" : "text-midnight/75 hover:text-midnight"
              )}
            >
              Without Zbot
            </button>
            <button
              type="button"
              aria-pressed={withZbot}
              onClick={() => setWithZbot(true)}
              className={cn(
                "min-h-[40px] rounded-[10px] px-4 text-sm font-medium transition-colors cursor-pointer",
                withZbot ? "bg-forest text-white" : "text-midnight/75 hover:text-midnight"
              )}
            >
              With Zbot
            </button>
          </div>
          <span className="sr-only" aria-live="polite">
            {withZbot ? "Showing With Zbot" : "Showing Without Zbot"}
          </span>
        </div>

        {/* Three Cards */}
        <div className="mt-8 grid gap-6 md:grid-cols-3 items-stretch">
          {cards.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.1, ease: EASE }}
              className={cn(
                "flex h-full flex-col justify-between rounded-tail p-6 md:p-8 transition-all duration-200 hover:-translate-y-1",
                withZbot
                  ? "bg-paper border border-forest shadow-[0_18px_40px_-15px_rgba(0,31,63,0.12)]"
                  : "bg-mist border border-dashed border-midnight/20"
              )}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "inline-flex h-11 w-11 items-center justify-center rounded-tail-sm transition-colors",
                      withZbot ? "bg-lime text-midnight" : "bg-paper/70 text-midnight/50"
                    )}
                  >
                    <card.Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="text-[11px] text-midnight/50">Sample data</span>
                </div>

                <h3 className="mt-5 text-h3 text-midnight">{card.title}</h3>

                <div className="mt-5 min-h-[84px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={withZbot ? "with" : "without"}
                      initial={shouldReduceMotion ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4 }}
                    >
                      {card.visual}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <p className="mt-6 border-t border-midnight/10 pt-4 text-base text-midnight/85">
                {withZbot ? card.withText : card.withoutText}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom link */}
        <div className="mt-8">
          <Link
            href="/features/live-chat"
            className="inline-flex items-center gap-1.5 text-base font-medium text-forest hover:underline underline-offset-4"
          >
            See how the shared inbox works →
          </Link>
        </div>
      </Container>
    </section>
  );
}

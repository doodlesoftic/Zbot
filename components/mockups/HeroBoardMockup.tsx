"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import {
  BarChart3,
  Bot,
  CheckCheck,
  Inbox,
  Megaphone,
  Search,
  Send,
  ShoppingBag,
  UserCheck,
} from "lucide-react";
import { QuadrantArt } from "@/components/ui/QuadrantArt";

function AnimatedNumber({ target, suffix = "" }: { target: number; suffix?: string }) {
  const shouldReduceMotion = useReducedMotion();
  const [val, setVal] = useState(shouldReduceMotion ? target : 0);

  useEffect(() => {
    if (shouldReduceMotion) {
      setVal(target);
      return;
    }
    let frame = 0;
    const totalFrames = 24;
    const id = setInterval(() => {
      frame += 1;
      setVal(Math.round((target * frame) / totalFrames));
      if (frame >= totalFrames) clearInterval(id);
    }, 25);
    return () => clearInterval(id);
  }, [target, shouldReduceMotion]);

  return (
    <span>
      {val.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

export function HeroBoardMockup() {
  const shouldReduceMotion = useReducedMotion();
  const [showTyping, setShowTyping] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  useEffect(() => {
    if (shouldReduceMotion) return;
    const interval = setInterval(() => {
      setShowTyping((v) => !v);
    }, 3200);
    return () => clearInterval(interval);
  }, [shouldReduceMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative w-full min-w-0 py-4 lg:px-6"
      >
      {/* Main Dashboard Frame */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
        style={shouldReduceMotion ? undefined : { x: springX, y: springY }}
        className="relative rounded-tail bg-mist p-3 border border-midnight/10 shadow-[0_24px_60px_-15px_rgba(0,31,63,0.16)] overflow-hidden"
      >
        <QuadrantArt className="absolute inset-0 h-full w-full opacity-20 pointer-events-none" />

        <div className="relative z-10 flex rounded-tail-sm border border-midnight/10 bg-paper overflow-hidden">
          {/* Midnight Sidebar (hidden on mobile) */}
          <aside
            aria-hidden="true"
            className="hidden sm:flex w-12 shrink-0 flex-col items-center gap-3.5 bg-midnight py-3.5 text-white/65"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-lime text-midnight">
              <Inbox className="h-4 w-4" />
            </span>
            <Megaphone className="h-4 w-4" />
            <Bot className="h-4 w-4" />
            <ShoppingBag className="h-4 w-4" />
            <BarChart3 className="h-4 w-4" />
          </aside>

          {/* Workspace Content */}
          <div className="flex-1 min-w-0 p-3 space-y-3">
            {/* Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-midnight/10 pb-2">
              <div className="flex min-w-0 flex-1 max-w-[160px] items-center gap-2 rounded-lg bg-mist px-2.5 py-1 text-[11px] text-midnight/55">
                <Search className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span className="truncate">Search chats...</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-mist px-2 py-0.5 text-[10px] font-medium text-midnight/70 border border-midnight/10">
                  Sample data
                </span>
                <span className="hidden sm:inline text-[11px] font-medium text-midnight">
                  Acme Retail
                </span>
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-midnight text-[10px] font-bold text-lime">
                  AR
                </span>
              </div>
            </div>

            {/* 3 KPI Tiles with Sparklines */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <div className="rounded-lg bg-mist p-2.5 flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-midnight/60">Delivered</div>
                  <div className="text-sm font-medium text-midnight">
                    <AnimatedNumber target={98} suffix="%" />
                  </div>
                </div>
                <svg viewBox="0 0 40 16" className="w-10 h-4" aria-hidden="true">
                  <path d="M2 12 L12 8 L22 10 L38 3" fill="none" stroke="#00804C" strokeWidth="1.8" />
                </svg>
              </div>
              <div className="rounded-lg bg-mist p-2.5 flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-midnight/60">Read rate</div>
                  <div className="text-sm font-medium text-midnight">
                    <AnimatedNumber target={76} suffix="%" />
                  </div>
                </div>
                <svg viewBox="0 0 40 16" className="w-10 h-4" aria-hidden="true">
                  <path d="M2 13 L14 10 L26 6 L38 4" fill="none" stroke="#1E488F" strokeWidth="1.8" />
                </svg>
              </div>
              <div className="rounded-lg bg-mist p-2.5 flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-midnight/60">Order value</div>
                  <div className="text-sm font-medium text-forest">
                    ₹<AnimatedNumber target={42800} />
                  </div>
                </div>
                <svg viewBox="0 0 40 16" className="w-10 h-4" aria-hidden="true">
                  <path d="M2 14 L15 9 L28 11 L38 2" fill="none" stroke="#00804C" strokeWidth="1.8" />
                </svg>
              </div>
            </div>

            {/* Full-width 7-day Reply Chart */}
            <div className="rounded-lg border border-midnight/10 bg-paper p-2.5">
              <div className="flex items-center justify-between text-[10px] text-midnight/65 mb-1">
                <span className="font-medium text-midnight">7-day replies</span>
                <span className="rounded bg-lime/60 px-1.5 py-0.5 text-midnight font-medium">
                  Thu: 412 replies
                </span>
              </div>
              <svg viewBox="0 0 280 54" className="w-full h-12 overflow-visible" aria-hidden="true">
                <defs>
                  <linearGradient id="replyArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#74C365" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#74C365" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M 4 42 L 48 34 L 92 38 L 136 18 L 180 24 L 224 12 L 276 8 L 276 50 L 4 50 Z"
                  fill="url(#replyArea)"
                />
                <motion.path
                  d="M 4 42 L 48 34 L 92 38 L 136 18 L 180 24 L 224 12 L 276 8"
                  fill="none"
                  stroke="#00804C"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  initial={shouldReduceMotion ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
                />
              </svg>
              <div className="mt-1 flex justify-between text-[9px] text-midnight/45">
                <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
              </div>
            </div>

            {/* Inbox + Chat Panel */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
              <div className="sm:col-span-5 rounded-lg border border-midnight/10 p-2 space-y-1.5 text-[11px]">
                <div className="flex items-center justify-between rounded-md bg-mist p-1.5">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-forest text-[10px] font-bold text-white">
                      PS
                    </span>
                    <div>
                      <div className="font-medium text-midnight leading-tight">Priya S.</div>
                      <div className="text-[9px] text-forest">VIP</div>
                    </div>
                  </div>
                  <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-lime text-[9px] font-bold text-midnight">
                    2
                  </span>
                </div>
                <div className="flex items-center justify-between p-1.5">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-midnight/15 text-[10px] font-bold text-midnight">
                      RV
                    </span>
                    <div>
                      <div className="font-medium text-midnight leading-tight">Rohan V.</div>
                      <div className="text-[9px] text-midnight/50">Order</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="sm:col-span-7 rounded-lg border border-midnight/10 p-2 space-y-2 text-[11px]">
                <div className="max-w-[90%] rounded-tail-sm bg-mist px-2.5 py-1.5 text-midnight">
                  Is the linen shirt in Medium in stock?
                </div>
                <div className="ml-auto max-w-[92%] rounded-tail-sm bg-midnight px-2.5 py-1.5 text-white flex items-end justify-between gap-1.5">
                  <span>
                    {showTyping ? "Typing..." : "Yes! Tap below to order in chat."}
                  </span>
                  <CheckCheck className="h-3.5 w-3.5 shrink-0 text-lime" aria-hidden="true" />
                </div>
                <div className="flex items-center justify-between rounded-lg border border-midnight/10 bg-mist/60 p-2">
                  <div>
                    <div className="font-medium text-midnight">Linen Shirt (M)</div>
                    <div className="text-[10px] text-midnight/65">₹1,490</div>
                  </div>
                  <span className="rounded-tail-sm bg-forest px-2.5 py-1 text-[10px] font-medium text-white">
                    Order now
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating Card 1: Campaign sent (top right, desktop) */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.92 }}
        animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: [0, -6, 0] }}
        transition={{
          opacity: { duration: 0.35, delay: 0.25 },
          scale: { duration: 0.35, delay: 0.25 },
          y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
        }}
        className="hidden lg:block absolute -top-2 right-0 z-20 w-48 rounded-tail-sm border border-midnight/10 bg-paper p-3 shadow-lg"
      >
        <div className="flex items-center gap-2 text-xs font-medium text-midnight">
          <Send className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
          <span>Campaign sent</span>
        </div>
        <div className="mt-2 h-1.5 w-full rounded-full bg-mist overflow-hidden">
          <div className="h-full w-4/5 rounded-full bg-forest" />
        </div>
      </motion.div>

      {/* Floating Card 2: Payment received (bottom left, desktop; below on mobile) */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.92 }}
        animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: [0, 6, 0] }}
        transition={{
          opacity: { duration: 0.35, delay: 0.35 },
          scale: { duration: 0.35, delay: 0.35 },
          y: { duration: 4.6, repeat: Infinity, ease: "easeInOut" },
        }}
        className="mt-3 lg:mt-0 lg:absolute lg:-bottom-3 lg:left-0 z-20 rounded-tail-sm bg-midnight px-3.5 py-2.5 text-white shadow-lg flex items-center justify-between gap-4"
      >
        <div className="flex items-center gap-2 text-xs">
          <ShoppingBag className="h-3.5 w-3.5 text-lime" aria-hidden="true" />
          <span>Payment received</span>
        </div>
        <span className="text-xs font-bold text-lime">₹1,490</span>
      </motion.div>

      {/* Floating Card 3: Assigned to Aarav (right, desktop) */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.92 }}
        animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: [0, -5, 0] }}
        transition={{
          opacity: { duration: 0.35, delay: 0.45 },
          scale: { duration: 0.35, delay: 0.45 },
          y: { duration: 5.2, repeat: Infinity, ease: "easeInOut" },
        }}
        className="hidden lg:inline-flex absolute top-1/2 -right-2 z-20 items-center gap-2 rounded-full border border-midnight/15 bg-lime px-3 py-1.5 text-xs font-medium text-midnight shadow-md"
      >
        <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Assigned to Aarav</span>
      </motion.div>
    </div>
  );
}

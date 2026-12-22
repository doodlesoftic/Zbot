"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CalendarCheck,
  Megaphone,
  MessagesSquare,
  ShoppingBag,
  Zap,
} from "lucide-react";
import { homeContent } from "@/content/home";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

const railIcons = [Megaphone, Zap, MessagesSquare, ShoppingBag, CalendarCheck];

export function CapabilityRail() {
  const { capabilityRail } = homeContent;
  const [active, setActive] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="w-full bg-mist py-14 lg:py-20 border-y border-midnight/10">
      <Container>
        <h2 className="text-h3 text-midnight">{capabilityRail.headline}</h2>
        <div className="mt-8 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 lg:grid lg:grid-cols-5 lg:overflow-visible">
          {capabilityRail.items.map((item, idx) => {
            const isActive = active === idx;
            const Icon = railIcons[idx] || Zap;
            return (
              <Link
                key={item.num}
                href={item.href}
                onMouseEnter={() => setActive(idx)}
                onFocus={() => setActive(idx)}
                className={cn(
                  "group snap-start min-w-[220px] lg:min-w-0 flex flex-col justify-between border-t-2 pt-4 pb-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nuit",
                  isActive ? "border-lime" : "border-midnight/15 hover:border-midnight/40"
                )}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium tracking-[0.14em] text-midnight/50">
                      {item.num}
                    </span>
                    <motion.span
                      animate={
                        shouldReduceMotion
                          ? undefined
                          : isActive
                          ? { scale: 1.08, y: -2 }
                          : { scale: 1, y: 0 }
                      }
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className={cn(
                        "inline-flex h-11 w-11 items-center justify-center rounded-tail-sm border transition-colors",
                        isActive
                          ? "border-forest bg-forest text-white shadow-sm"
                          : "border-midnight/10 bg-paper text-forest group-hover:border-forest/40"
                      )}
                    >
                      <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                    </motion.span>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-xl font-medium text-midnight">{item.title}</span>
                    <ArrowRight
                      className={cn(
                        "h-4 w-4 transition-transform",
                        isActive ? "text-forest translate-x-1" : "text-midnight/40"
                      )}
                      aria-hidden="true"
                    />
                  </div>
                </div>
                <p className="mt-3 text-sm text-midnight/75">{item.preview}</p>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

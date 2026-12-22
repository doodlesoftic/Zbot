"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { homeContent } from "@/content/home";
import { TitleWithMarker } from "@/components/ui/TitleWithMarker";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { FlowBuilder } from "@/components/mockups/flow-builder/FlowBuilder";
import { TeamInbox } from "@/components/mockups/inbox/TeamInbox";
import { CommerceScene } from "@/components/mockups/commerce/CommerceScene";
import { FormScene } from "@/components/mockups/forms/FormScene";
import { BroadcastScene } from "@/components/mockups/broadcast/BroadcastScene";
import { AutomationScene } from "@/components/mockups/automation/AutomationScene";
import { AdsScene } from "@/components/mockups/ctwa/AdsScene";
import { cn } from "@/lib/utils";

const screens: Record<string, { title: string; lines: string[] }> = {
  chatbot: {
    title: "Chatbot Builder Canvas",
    lines: [
      "Trigger: Keyword 'Price'",
      "Message: Show 3 plan options",
      "Condition: If Enterprise → Assign Rep",
    ],
  },
  broadcasts: {
    title: "Broadcast Campaign",
    lines: [
      "Segment: Repeat buyers (1,820)",
      "Template: festival_offer_v2 (Approved)",
      "Delivered 98% · Read 74% · Replied 19%",
    ],
  },
  inbox: {
    title: "Shared Team Inbox",
    lines: [
      "Assigned to: Ananya (Sales)",
      "Private note: Asked for 50-seat quote",
      "Status: Open · 24h window active",
    ],
  },
  commerce: {
    title: "WhatsApp Commerce",
    lines: [
      "Catalog: 24 active SKUs",
      "Cart: 2 items · ₹2,180",
      "Payment: Razorpay link sent in chat",
    ],
  },
  automation: {
    title: "Automation & Workflow",
    lines: [
      "Trigger: Razorpay payment.captured",
      "Condition: Order > ₹1,000 → Tag VIP",
      "Action: Send receipt + assign rep",
    ],
  },
  ctwa: {
    title: "Click-to-WhatsApp Ads",
    lines: [
      "Source: Instagram Reel #14 (Coming soon)",
      "Instant greeting: Sent in <2s",
      "Auto-tag: ctwa_festive_lead",
    ],
  },
  forms: {
    title: "Native WhatsApp Form",
    lines: [
      "Form Flow: Multi-screen lead capture",
      "Validation: Catch bad entries in chat",
      "Export: Synced to Google Sheets & CRM",
    ],
  },
  carousel: {
    title: "Carousel Template",
    lines: [
      "Cards: 5 swipeable product cards",
      "Media: Product image + price + CTA",
      "Action: Direct checkout or reply",
    ],
  },
};

function ShowcaseGraphic({ id }: { id: string }) {
  if (id === "chatbot") return <FlowBuilder />;
  if (id === "broadcasts") return <BroadcastScene />;
  if (id === "inbox") return <TeamInbox />;
  if (id === "commerce") return <CommerceScene />;
  if (id === "automation") return <AutomationScene />;
  if (id === "ctwa") return <AdsScene />;
  if (id === "forms") return <FormScene />;
  if (id === "carousel") return <FormScene forceCarousel />;

  const current = screens[id] || screens.chatbot;
  return (
    <Card variant="product" className="min-h-[320px] flex flex-col justify-between bg-mist/40">
      <div className="flex items-center justify-between border-b border-midnight/10 pb-4">
        <span className="text-sm font-medium text-midnight">{current.title}</span>
        <span className="rounded-full bg-paper px-2.5 py-0.5 text-xs text-midnight/60 border border-midnight/10">
          Sample data
        </span>
      </div>
      <div className="my-6 space-y-3">
        {current.lines.map((line, i) => (
          <div
            key={i}
            className="rounded-tail-sm bg-paper p-4 border border-midnight/10 text-sm text-midnight"
          >
            {line}
          </div>
        ))}
      </div>
      <div className="text-xs text-midnight/50">
        Interactive preview · Select a capability on the left
      </div>
    </Card>
  );
}

export function FeatureShowcase() {
  const { showcase } = homeContent;
  const [activeId, setActiveId] = useState(showcase.items[0].id);
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-feature-id");
            if (id) setActiveId(id);
          }
        }
      },
      {
        rootMargin: "-42% 0px -42% 0px",
        threshold: 0,
      }
    );

    Object.values(itemRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="w-full bg-paper py-[72px] lg:py-[128px]">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <TitleWithMarker
            text={showcase.headline}
            highlight={showcase.highlight}
            className="text-h2 text-midnight max-w-[18ch]"
          />
          <Button variant="secondary" href={showcase.cta.href}>
            {showcase.cta.label}
          </Button>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 items-start">
          {/* Left 5 cols: Scroll-triggered feature list */}
          <div className="min-w-0 lg:col-span-5 space-y-3">
            {showcase.items.map((item, idx) => {
              const isActive = item.id === activeId;
              const num = String(idx + 1).padStart(2, "0");
              return (
                <div key={item.id}>
                  <button
                    ref={(el) => {
                      itemRefs.current[item.id] = el;
                    }}
                    data-feature-id={item.id}
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    className={cn(
                      "w-full text-left rounded-tail-sm border p-5 md:p-6 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nuit",
                      isActive
                        ? "border-forest bg-mist shadow-sm"
                        : "border-midnight/10 bg-paper hover:border-midnight/25 hover:bg-mist/40"
                    )}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={cn(
                            "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-xs font-bold transition-colors",
                            isActive
                              ? "bg-lime text-midnight"
                              : "bg-mist text-midnight/55"
                          )}
                        >
                          {num}
                        </span>
                        <h3
                          className={cn(
                            "text-xl font-medium transition-colors",
                            isActive ? "text-forest" : "text-midnight"
                          )}
                        >
                          {item.title}
                        </h3>
                      </div>
                      {isActive && (
                        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-forest" />
                      )}
                    </div>
                    <p className="mt-2.5 pl-10 text-sm leading-relaxed text-midnight/75">
                      {item.description}
                    </p>
                  </button>

                  {/* Mobile inline graphic */}
                  <div className="mt-4 mb-6 lg:hidden">
                    <ShowcaseGraphic id={item.id} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right 7 cols: Sticky crossfading graphic on desktop */}
          <div className="hidden lg:block lg:col-span-7 lg:sticky lg:top-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeId}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <ShowcaseGraphic id={activeId} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}

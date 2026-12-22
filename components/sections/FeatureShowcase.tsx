"use client";

import { useState } from "react";
import { homeContent } from "@/content/home";
import { TitleWithMarker } from "@/components/ui/TitleWithMarker";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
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
    lines: ["Trigger: Keyword 'Price'", "Message: Show 3 plan options", "Condition: If Enterprise → Assign Rep"],
  },
  broadcasts: {
    title: "Broadcast Campaign",
    lines: ["Segment: Repeat buyers (1,820)", "Template: festival_offer_v2 (Approved)", "Delivered 98% · Read 74% · Replied 19%"],
  },
  inbox: {
    title: "Shared Team Inbox",
    lines: ["Assigned to: Ananya (Sales)", "Private note: Asked for 50-seat quote", "Status: Open · 24h window active"],
  },
  commerce: {
    title: "WhatsApp Commerce",
    lines: ["Catalog: 24 active SKUs", "Cart: 2 items · ₹2,180", "Payment: Razorpay link sent in chat"],
  },
  automation: {
    title: "Automation & Workflow",
    lines: ["Trigger: Razorpay payment.captured", "Condition: Order > ₹1,000 → Tag VIP", "Action: Send receipt + assign rep"],
  },
  ctwa: {
    title: "Click-to-WhatsApp Ads",
    lines: ["Source: Instagram Reel #14 (Coming soon)", "Instant greeting: Sent in <2s", "Auto-tag: ctwa_festive_lead"],
  },
  forms: {
    title: "Native WhatsApp Form",
    lines: ["Form Flow: Multi-screen lead capture", "Validation: Catch bad entries in chat", "Export: Synced to Google Sheets & CRM"],
  },
  carousel: {
    title: "Carousel Template",
    lines: ["Cards: 5 swipeable product cards", "Media: Product image + price + CTA", "Action: Direct checkout or reply"],
  },
};

export function FeatureShowcase() {
  const { showcase } = homeContent;
  const [activeId, setActiveId] = useState(showcase.items[0].id);
  const current = screens[activeId] || screens.chatbot;

  return (
    <section className="w-full bg-paper py-[72px] lg:py-[128px]">
      <div className="mx-auto max-w-[1390px] px-5 md:px-8 lg:px-12">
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

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 divide-y divide-midnight/10 border-y border-midnight/10">
            {showcase.items.map((item) => {
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={cn(
                    "w-full py-6 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nuit",
                    isActive ? "bg-mist/60 px-4 -mx-4 rounded-tail-sm" : "hover:text-forest"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-h3 text-midnight">{item.title}</h3>
                    {isActive && <span className="h-2.5 w-2.5 bg-lime" />}
                  </div>
                  <p className="mt-2 text-base text-midnight/75">{item.description}</p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <div className="lg:sticky lg:top-28">
              {activeId === "chatbot" ? (
                <FlowBuilder />
              ) : activeId === "broadcasts" ? (
                <BroadcastScene />
              ) : activeId === "inbox" ? (
                <TeamInbox />
              ) : activeId === "commerce" ? (
                <CommerceScene />
              ) : activeId === "automation" ? (
                <AutomationScene />
              ) : activeId === "ctwa" ? (
                <AdsScene />
              ) : activeId === "forms" ? (
                <FormScene />
              ) : activeId === "carousel" ? (
                <FormScene forceCarousel />
              ) : (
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
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

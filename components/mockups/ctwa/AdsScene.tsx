"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Heart, Megaphone, Target } from "lucide-react";
import { ctwaSceneContent } from "@/content/ctwa-scene";
import { AdPost } from "./AdPost";
import { PhoneChat } from "./PhoneChat";
import { LeadToast } from "./LeadToast";
import { useAdsTimeline } from "./useAdsTimeline";

export function AdsScene() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(wrapperRef, { amount: 0.2 });
  const [scale, setScale] = useState(1);
  const [tabHidden, setTabHidden] = useState(false);

  useEffect(() => {
    const onVis = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width || 960;
      setScale(Math.min(1, width / 960));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { showCustomer, showBot, selectedOption, showToast } =
    useAdsTimeline(tabHidden, isInView);

  return (
    <div
      ref={wrapperRef}
      role="img"
      aria-label={ctwaSceneContent.ariaLabel}
      className="w-full"
    >
      {/* Desktop & Tablet (>=768px): Scaled 960x640 artboard */}
      <div
        className="hidden md:block relative w-full overflow-hidden"
        style={{ height: 640 * scale }}
      >
        <div
          style={{
            width: 960,
            height: 640,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
            backgroundImage: "radial-gradient(rgba(0,31,63,0.14) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
          className="relative rounded-[24px] rounded-bl-[4px] border border-midnight/10 bg-mist overflow-hidden"
        >
          <span className="absolute right-5 top-4 z-30 rounded-full border border-midnight/10 bg-paper px-3 py-1 text-[11px] font-medium text-midnight/70">
            {ctwaSceneContent.sampleLabel}
          </span>

          {/* Dashed curve from WhatsApp bar (350, 415) to customer bubble (500, 185) */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 960 640"
          >
            <path
              d="M 350 415 C 430 415, 420 185, 500 185"
              fill="none"
              stroke="#00804C"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
          </svg>

          <AdPost />
          <PhoneChat
            showCustomer={showCustomer}
            showBot={showBot}
            selectedOption={selectedOption}
          />
          <LeadToast show={showToast} />

          {/* Floating 44px tiles */}
          <div
            aria-hidden="true"
            style={{ left: 410, top: 80, width: 44, height: 44 }}
            className="absolute z-10 flex items-center justify-center rounded-[14px] rounded-bl-[4px] border border-midnight/10 bg-paper text-forest shadow-md"
          >
            <Megaphone className="h-5 w-5" />
          </div>
          <div
            aria-hidden="true"
            style={{ left: 420, top: 280, width: 44, height: 44 }}
            className="absolute z-10 flex items-center justify-center rounded-[14px] rounded-bl-[4px] border border-midnight/10 bg-paper text-forest shadow-md"
          >
            <Target className="h-5 w-5" />
          </div>
          <div
            aria-hidden="true"
            style={{ left: 410, top: 470, width: 44, height: 44 }}
            className="absolute z-10 flex items-center justify-center rounded-[14px] rounded-bl-[4px] border border-midnight/10 bg-paper text-forest shadow-md"
          >
            <Heart className="h-5 w-5 fill-forest" />
          </div>
        </div>
      </div>

      {/* Mobile (<768px): Stacked ad post, chat, lead toast */}
      <div className="md:hidden rounded-[24px] rounded-bl-[4px] border border-midnight/10 bg-mist p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-midnight">Click-to-WhatsApp Ads</span>
          <span className="rounded-full bg-paper px-2.5 py-0.5 text-[11px] text-midnight/70 border border-midnight/10">
            {ctwaSceneContent.sampleLabel}
          </span>
        </div>
        <div className="rounded-[16px] rounded-bl-[4px] border border-midnight/10 bg-paper p-3.5 text-xs">
          <div className="font-semibold text-midnight">{ctwaSceneContent.ad.offerTag}</div>
          <div className="mt-1 text-forest font-medium">{ctwaSceneContent.ad.ctaLabel}</div>
        </div>
        <div className="rounded-[16px] rounded-bl-[4px] bg-midnight p-3.5 text-xs text-white">
          <div>{ctwaSceneContent.phone.botMsg}</div>
        </div>
        <div className="rounded-[14px] rounded-bl-[4px] bg-forest px-4 py-3 text-white text-xs flex items-center justify-between">
          <span>{ctwaSceneContent.toast.title}</span>
          <span className="font-semibold text-lime">{ctwaSceneContent.toast.tag}</span>
        </div>
      </div>
    </div>
  );
}

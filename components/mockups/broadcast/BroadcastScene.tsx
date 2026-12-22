"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useInView } from "framer-motion";
import { broadcastSceneContent } from "@/content/broadcast-scene";
import { MessagePreview } from "./MessagePreview";
import { CampaignCard } from "./CampaignCard";
import { RecipientNode } from "./RecipientNode";
import { StatCard } from "./StatCard";
import { FloatingIcon } from "./FloatingIcon";
import { Paths } from "./Paths";
import { useBroadcastTimeline } from "./useBroadcastTimeline";

export function BroadcastScene() {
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
      const width = entries[0]?.contentRect.width || 1000;
      setScale(Math.min(1, width / 1000));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { status, progress, showReply, statsActive } = useBroadcastTimeline(
    tabHidden,
    isInView
  );

  return (
    <div
      ref={wrapperRef}
      role="img"
      aria-label={broadcastSceneContent.ariaLabel}
      className="w-full"
    >
      {/* Desktop & Tablet (>=768px): Scaled 1000x640 artboard */}
      <div
        className="hidden md:block relative w-full overflow-hidden"
        style={{ height: 640 * scale }}
      >
        <div
          style={{
            width: 1000,
            height: 640,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
            backgroundImage: "radial-gradient(rgba(0,31,63,0.14) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
          className="relative rounded-[24px] rounded-bl-[4px] border border-midnight/10 bg-mist overflow-hidden"
        >
          {/* Sample data label */}
          <span className="absolute left-5 top-4 z-30 rounded-full border border-midnight/10 bg-paper px-3 py-1 text-[11px] font-medium text-midnight/70">
            {broadcastSceneContent.sampleLabel}
          </span>

          <Paths active={statsActive} />

          <MessagePreview showReply={showReply} />

          {/* Official WhatsApp logo tile (x348 y26, 64x64) */}
          <div
            aria-hidden="true"
            style={{ left: 348, top: 26, width: 64, height: 64 }}
            className="absolute z-30 flex items-center justify-center rounded-[18px] rounded-bl-[4px] border border-midnight/10 bg-paper shadow-lg"
          >
            <Image
              src="/brand/whatsapp.png"
              alt="WhatsApp"
              width={36}
              height={36}
              className="h-9 w-9 object-contain"
            />
          </div>

          <CampaignCard status={status} progress={progress} />

          {broadcastSceneContent.recipients.map((r) => (
            <RecipientNode key={r.id} id={r.id} x={r.x} y={r.y} status={status} />
          ))}

          {broadcastSceneContent.stats.map((s, idx) => (
            <StatCard
              key={s.id}
              x={s.x}
              y={s.y}
              value={s.value}
              suffix={s.suffix}
              label={s.label}
              icon={s.icon}
              delay={idx * 0.15}
            />
          ))}

          {broadcastSceneContent.floatingIcons.map((f) => (
            <FloatingIcon
              key={f.id}
              x={f.x}
              y={f.y}
              icon={f.icon}
              delay={f.delay}
            />
          ))}
        </div>
      </div>

      {/* Mobile (<768px): Vertical compact layout */}
      <div className="md:hidden rounded-[24px] rounded-bl-[4px] border border-midnight/10 bg-mist p-4 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-midnight">
            {broadcastSceneContent.campaign.title}
          </span>
          <span className="rounded-full bg-paper px-2.5 py-0.5 text-[11px] text-midnight/70 border border-midnight/10">
            {broadcastSceneContent.sampleLabel}
          </span>
        </div>

        <div className="rounded-[16px] rounded-bl-[4px] border border-midnight/10 bg-paper p-4 space-y-2">
          <div className="text-sm font-semibold text-midnight">
            {broadcastSceneContent.preview.headline}
          </div>
          <p className="text-xs text-midnight/80">{broadcastSceneContent.preview.body}</p>
          <div className="h-2 w-full rounded-full bg-mist overflow-hidden mt-2">
            <div className="h-full bg-forest" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {broadcastSceneContent.stats.map((s) => (
            <div
              key={s.id}
              className="rounded-[14px] rounded-bl-[4px] border border-midnight/10 bg-paper p-3"
            >
              <div className="text-base font-bold text-midnight">
                {s.value.toLocaleString("en-IN")}
                {s.suffix}
              </div>
              <div className="text-xs text-midnight/65">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

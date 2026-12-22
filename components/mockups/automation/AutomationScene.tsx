"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Zap } from "lucide-react";
import { automationSceneContent } from "@/content/automation-scene";
import { Hub } from "./Hub";
import { AppNode } from "./AppNode";
import { Connectors } from "./Connectors";
import { PhoneOrder } from "./PhoneOrder";
import { useAutomationTimeline } from "./useAutomationTimeline";

export function AutomationScene() {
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

  const { activeAppId, showTrigger, showMessage, showRowAdded } =
    useAutomationTimeline(tabHidden, isInView);

  const nodePositions = automationSceneContent.apps.map((app) => {
    const rad = (app.angle * Math.PI) / 180;
    return {
      ...app,
      x: Math.round(230 + 180 * Math.cos(rad)),
      y: Math.round(340 + 180 * Math.sin(rad)),
    };
  });

  return (
    <div
      ref={wrapperRef}
      role="img"
      aria-label={automationSceneContent.ariaLabel}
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
          {/* Top chip (x60 y40) */}
          <div
            aria-hidden="true"
            style={{ left: 60, top: 40 }}
            className="absolute z-20 inline-flex items-center gap-2 rounded-full border border-midnight/10 bg-paper px-3.5 py-1.5 text-[12px] font-medium text-midnight shadow-xs"
          >
            <Zap className="h-3.5 w-3.5 text-forest" />
            <span>{automationSceneContent.topChip}</span>
          </div>

          <span className="absolute right-5 top-4 z-30 rounded-full border border-midnight/10 bg-paper px-3 py-1 text-[11px] font-medium text-midnight/70">
            {automationSceneContent.sampleLabel}
          </span>

          <Connectors nodePositions={nodePositions} activeAppId={activeAppId} />
          <Hub />

          {nodePositions.map((n, idx) => (
            <AppNode
              key={n.id}
              id={n.id}
              name={n.name}
              monogram={n.monogram}
              x={n.x}
              y={n.y}
              active={activeAppId === n.id}
              showRowAdded={showRowAdded}
              delay={idx * 0.25}
            />
          ))}

          <PhoneOrder showTrigger={showTrigger} showMessage={showMessage} />
        </div>
      </div>

      {/* Mobile (<768px): 4-col logo grid, hub, message card */}
      <div className="md:hidden rounded-[24px] rounded-bl-[4px] border border-midnight/10 bg-mist p-4 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-midnight">
            {automationSceneContent.topChip}
          </span>
          <span className="rounded-full bg-paper px-2.5 py-0.5 text-[11px] text-midnight/70 border border-midnight/10">
            {automationSceneContent.sampleLabel}
          </span>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {automationSceneContent.apps.slice(0, 4).map((app) => (
            <div
              key={app.id}
              className="rounded-xl border border-midnight/10 bg-paper py-2 text-center text-xs font-bold text-midnight"
            >
              {app.monogram}
            </div>
          ))}
        </div>

        <div className="rounded-[16px] rounded-bl-[4px] border border-midnight/10 bg-paper p-3.5 space-y-1.5">
          <div className="text-xs font-semibold text-forest">
            {automationSceneContent.phone.orderId}
          </div>
          <p className="text-xs text-midnight/85">{automationSceneContent.phone.body}</p>
        </div>
      </div>
    </div>
  );
}

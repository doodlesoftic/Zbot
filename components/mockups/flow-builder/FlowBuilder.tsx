"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { flowBuilderContent } from "@/content/flow-builder";
import { BlocksPanel } from "./BlocksPanel";
import { Toolbar } from "./Toolbar";
import { Canvas } from "./Canvas";
import { DemoCursor } from "./DemoCursor";
import { useFlowTimeline } from "./useFlowTimeline";

export function FlowBuilder() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(wrapperRef, { amount: 0.2 });
  const [scale, setScale] = useState(1);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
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

  const paused = Boolean(hoveredNodeId) || tabHidden;
  const { elapsed, activeNodeId, saved, edgesDrawn } = useFlowTimeline(paused, isInView);

  const mobileNodes = flowBuilderContent.nodes.filter((n) =>
    ["N1", "N2", "N4", "N6"].includes(n.id)
  );

  return (
    <div
      ref={wrapperRef}
      role="img"
      aria-label={flowBuilderContent.ariaLabel}
      className="w-full"
    >
      {/* Desktop & Tablet (>=768px): Scaled 1000x620 artboard */}
      <div
        className="hidden md:block relative w-full overflow-hidden"
        style={{ height: 620 * scale }}
      >
        <div
          style={{
            width: 1000,
            height: 620,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
          className="relative flex rounded-[24px] rounded-bl-[4px] border border-midnight/10 bg-paper shadow-[0_30px_80px_rgba(0,31,63,0.12)] overflow-hidden"
        >
          <BlocksPanel />
          <div className="flex flex-1 flex-col">
            <Toolbar saved={saved} />
            <Canvas
              activeNodeId={activeNodeId}
              hoveredNodeId={hoveredNodeId}
              onHoverNode={setHoveredNodeId}
              edgesDrawn={edgesDrawn}
            />
          </div>
          <DemoCursor elapsed={elapsed} />
        </div>
      </div>

      {/* Mobile (<768px): Vertical 4-node flow */}
      <div className="md:hidden rounded-[24px] rounded-bl-[4px] border border-midnight/10 bg-mist p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-midnight">Chatbot Builder</span>
          <span className="rounded-full bg-paper px-2.5 py-0.5 text-[11px] text-midnight/70 border border-midnight/10">
            {flowBuilderContent.sampleLabel}
          </span>
        </div>
        {mobileNodes.map((node, idx) => (
          <div key={node.id} className="space-y-3">
            <div className="rounded-[12px] border border-midnight/15 bg-paper p-3.5">
              <div className="text-xs font-medium text-forest">{node.title}</div>
              <div className="mt-1 text-[13px] font-medium text-midnight">{node.body}</div>
              {node.price && (
                <div className="mt-1 text-xs font-semibold text-forest">{node.price}</div>
              )}
            </div>
            {idx < mobileNodes.length - 1 && (
              <div className="mx-auto h-4 w-0.5 bg-forest/40" aria-hidden="true" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

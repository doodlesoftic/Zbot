"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { carouselSceneContent } from "@/content/carousel-scene";
import { Phone } from "./Phone";
import { CarouselCard } from "./CarouselCard";
import { useCarouselTimeline } from "./useCarouselTimeline";
import { cn } from "@/lib/utils";

export function CarouselScene() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(wrapperRef, { amount: 0.2 });
  const [scale, setScale] = useState(1);
  const [tabHidden, setTabHidden] = useState(false);
  const [manualIndex, setManualIndex] = useState<number | null>(null);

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

  const { centerIndex, showAdded } = useCarouselTimeline(
    tabHidden,
    isInView,
    manualIndex
  );

  const cards = carouselSceneContent.cards;
  const leftIdx = (centerIndex + 2) % 3;
  const rightIdx = (centerIndex + 1) % 3;

  return (
    <div
      ref={wrapperRef}
      role="region"
      aria-label={carouselSceneContent.ariaLabel}
      className="w-full space-y-3"
    >
      {/* Desktop & Tablet (>=768px): Scaled 1000x600 artboard */}
      <div
        className="hidden md:block relative w-full overflow-hidden"
        style={{ height: 600 * scale }}
      >
        <div
          style={{
            width: 1000,
            height: 600,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
            backgroundImage: "radial-gradient(rgba(0,31,63,0.14) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
          className="relative rounded-[24px] rounded-bl-[4px] border border-midnight/10 bg-mist overflow-hidden"
        >
          <span className="absolute right-5 top-4 z-30 rounded-full border border-midnight/10 bg-paper px-3 py-1 text-[11px] font-medium text-midnight/70">
            {carouselSceneContent.sampleLabel}
          </span>

          <Phone />

          <CarouselCard
            name={cards[leftIdx].name}
            detail={cards[leftIdx].detail}
            image={cards[leftIdx].image}
            position="left"
            showAdded={false}
          />
          <CarouselCard
            name={cards[centerIndex].name}
            detail={cards[centerIndex].detail}
            image={cards[centerIndex].image}
            position="center"
            showAdded={showAdded}
          />
          <CarouselCard
            name={cards[rightIdx].name}
            detail={cards[rightIdx].detail}
            image={cards[rightIdx].image}
            position="right"
            showAdded={false}
          />

          {/* Controls */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setManualIndex(leftIdx)}
              aria-label="Previous card"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-midnight/15 bg-paper text-midnight hover:bg-mist cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex gap-1.5">
              {cards.map((c, i) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setManualIndex(i)}
                  aria-label={`Show ${c.name}`}
                  className={cn(
                    "h-2 rounded-full transition-all cursor-pointer",
                    i === centerIndex ? "w-5 bg-forest" : "w-2 bg-midnight/25"
                  )}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setManualIndex(rightIdx)}
              aria-label="Next card"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-midnight/15 bg-paper text-midnight hover:bg-mist cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile (<768px): Swipeable cards */}
      <div className="md:hidden rounded-[24px] rounded-bl-[4px] border border-midnight/10 bg-mist p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-midnight">Carousel Message</span>
          <span className="rounded-full bg-paper px-2.5 py-0.5 text-[11px] text-midnight/70 border border-midnight/10">
            {carouselSceneContent.sampleLabel}
          </span>
        </div>
        <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-1">
          {cards.map((c) => (
            <div
              key={c.id}
              className="snap-start min-w-[230px] rounded-[16px] rounded-bl-[4px] border border-midnight/10 bg-paper p-3.5"
            >
              <div className="text-sm font-semibold text-midnight">{c.name}</div>
              <div className="text-xs text-midnight/70 mt-0.5">{c.detail}</div>
              <div className="mt-3 rounded-lg bg-forest py-2 text-center text-xs font-semibold text-white">
                {carouselSceneContent.buttons.buy}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

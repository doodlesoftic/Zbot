"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { formSceneContent } from "@/content/form-scene";
import { InterestForm } from "./InterestForm";
import { SignupForm } from "./SignupForm";
import { SuccessState } from "./SuccessState";
import { CarouselScene } from "@/components/mockups/carousel/CarouselScene";
import { useFormTimeline } from "./useFormTimeline";

export function FormScene({ forceCarousel = false }: { forceCarousel?: boolean }) {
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
      const width = entries[0]?.contentRect.width || 900;
      setScale(Math.min(1, width / 900));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const {
    scene,
    checkedCount,
    confirmed,
    typedName,
    typedEmail,
    termsChecked,
    showSuccess,
  } = useFormTimeline(tabHidden, isInView);

  const showCarousel = forceCarousel || scene === "carousel";

  return (
    <div
      ref={wrapperRef}
      role="img"
      aria-label={formSceneContent.ariaLabel}
      className="w-full"
    >
      {/* Desktop & Tablet (>=768px): Scaled 900x620 artboard */}
      <div
        className="hidden md:block relative w-full overflow-hidden"
        style={{ height: 620 * scale }}
      >
        <div
          style={{
            width: 900,
            height: 620,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
            backgroundImage: "radial-gradient(rgba(0,31,63,0.14) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
          className="relative rounded-[24px] rounded-bl-[4px] border border-midnight/10 bg-mist overflow-hidden p-8 flex items-center"
        >
          <span className="absolute right-5 top-4 z-30 rounded-full border border-midnight/10 bg-paper px-3 py-1 text-[11px] font-medium text-midnight/70">
            {formSceneContent.sampleLabel}
          </span>

          {showCarousel ? (
            <CarouselScene />
          ) : (
            <>
              <InterestForm checkedCount={checkedCount} confirmed={confirmed} />
              <SignupForm
                typedName={typedName}
                typedEmail={typedEmail}
                termsChecked={termsChecked}
              />
              <SuccessState show={showSuccess} />
            </>
          )}
        </div>
      </div>

      {/* Mobile (<768px): Compact stacked form / carousel */}
      <div className="md:hidden rounded-[24px] rounded-bl-[4px] border border-midnight/10 bg-mist p-4 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-midnight">
            {forceCarousel ? "Carousel Template" : "WhatsApp Form Flows"}
          </span>
          <span className="rounded-full bg-paper px-2.5 py-0.5 text-[11px] text-midnight/70 border border-midnight/10">
            {formSceneContent.sampleLabel}
          </span>
        </div>
        <CarouselScene />
      </div>
    </div>
  );
}

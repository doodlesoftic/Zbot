"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { IndianRupee, ShoppingBag, Truck } from "lucide-react";
import { commerceSceneContent } from "@/content/commerce-scene";
import { PhoneChat } from "./PhoneChat";
import { CatalogPanel } from "./CatalogPanel";
import { PaymentToast } from "./PaymentToast";
import { useCommerceTimeline } from "./useCommerceTimeline";

export function CommerceScene() {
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

  const { selectedCount, total, processing, showToast, showConfirm } =
    useCommerceTimeline(tabHidden, isInView);

  return (
    <div
      ref={wrapperRef}
      role="img"
      aria-label={commerceSceneContent.ariaLabel}
      className="w-full"
    >
      {/* Desktop & Tablet (>=768px): Scaled 900x640 artboard */}
      <div
        className="hidden md:block relative w-full overflow-hidden"
        style={{ height: 640 * scale }}
      >
        <div
          style={{
            width: 900,
            height: 640,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
            backgroundImage: "radial-gradient(rgba(0,31,63,0.14) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
          className="relative rounded-[24px] rounded-bl-[4px] border border-midnight/10 bg-mist overflow-hidden"
        >
          <span className="absolute right-5 top-4 z-30 rounded-full border border-midnight/10 bg-paper px-3 py-1 text-[11px] font-medium text-midnight/70">
            {commerceSceneContent.sampleLabel}
          </span>

          {/* Dashed connector from View catalogue (340, 350) to Catalogue panel (450, 280) */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 900 640"
          >
            <path
              d="M 340 350 C 390 350, 400 280, 450 280"
              fill="none"
              stroke="#00804C"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
          </svg>

          <PhoneChat showConfirm={showConfirm} />
          <CatalogPanel
            selectedCount={selectedCount}
            total={total}
            processing={processing}
          />
          <PaymentToast show={showToast} />

          {/* Floating 44px tiles */}
          <div
            aria-hidden="true"
            style={{ left: 395, top: 75, width: 44, height: 44 }}
            className="absolute z-10 flex items-center justify-center rounded-[14px] rounded-bl-[4px] border border-midnight/10 bg-paper text-forest shadow-md"
          >
            <ShoppingBag className="h-5 w-5" />
          </div>
          <div
            aria-hidden="true"
            style={{ left: 395, top: 430, width: 44, height: 44 }}
            className="absolute z-10 flex items-center justify-center rounded-[14px] rounded-bl-[4px] border border-midnight/10 bg-paper text-forest shadow-md"
          >
            <IndianRupee className="h-5 w-5" />
          </div>
          <div
            aria-hidden="true"
            style={{ left: 820, top: 555, width: 44, height: 44 }}
            className="absolute z-10 flex items-center justify-center rounded-[14px] rounded-bl-[4px] border border-midnight/10 bg-paper text-forest shadow-md"
          >
            <Truck className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* Mobile (<768px): Stacked product message, 3-row catalogue, payment toast */}
      <div className="md:hidden rounded-[24px] rounded-bl-[4px] border border-midnight/10 bg-mist p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-midnight">WhatsApp Commerce</span>
          <span className="rounded-full bg-paper px-2.5 py-0.5 text-[11px] text-midnight/70 border border-midnight/10">
            {commerceSceneContent.sampleLabel}
          </span>
        </div>
        <div className="rounded-[16px] rounded-bl-[4px] border border-midnight/10 bg-paper p-3.5 space-y-2">
          <div className="text-sm font-semibold text-midnight">
            {commerceSceneContent.phone.headline}
          </div>
          <p className="text-xs text-midnight/75">{commerceSceneContent.phone.body}</p>
        </div>
        <div className="rounded-[16px] rounded-bl-[4px] border border-midnight/10 bg-paper p-3.5 space-y-2">
          {commerceSceneContent.catalog.items.slice(0, 3).map((item) => (
            <div key={item.id} className="flex items-center justify-between text-xs">
              <span className="font-medium text-midnight">{item.name}</span>
              <span className="font-semibold text-forest">₹{item.price.toLocaleString("en-IN")}</span>
            </div>
          ))}
        </div>
        <div className="rounded-[14px] rounded-bl-[4px] bg-midnight px-4 py-3 text-white text-xs flex items-center justify-between">
          <span>{commerceSceneContent.toast.title}</span>
          <span className="font-bold text-lime">₹2,447</span>
        </div>
      </div>
    </div>
  );
}

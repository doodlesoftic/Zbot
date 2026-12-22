"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, ShoppingBag } from "lucide-react";
import { formSceneContent } from "@/content/form-scene";
import { cn } from "@/lib/utils";

export function ProductCarousel() {
  const { carousel } = formSceneContent;
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => Math.max(0, i - 1));
  const next = () => setIndex((i) => Math.min(carousel.cards.length - 1, i + 1));

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-midnight px-3.5 py-1 text-xs font-medium text-white">
          {carousel.bubbleTitle}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous product"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-midnight/15 bg-paper text-midnight hover:bg-mist cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next product"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-midnight/15 bg-paper text-midnight hover:bg-mist cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="overflow-hidden">
        <div
          className="flex gap-4 transition-transform duration-300"
          style={{ transform: `translateX(-${index * 236}px)` }}
        >
          {carousel.cards.map((card) => (
            <div
              key={card.id}
              className="w-[220px] h-[270px] shrink-0 flex flex-col justify-between rounded-[20px] rounded-bl-[4px] border border-midnight/10 bg-paper p-4 shadow-sm"
            >
              <div>
                <div className="flex h-32 w-full items-center justify-center rounded-xl bg-mist border border-midnight/10">
                  <ShoppingBag className="h-8 w-8 text-forest" />
                </div>
                <div className="mt-3 text-sm font-semibold text-midnight">{card.name}</div>
                <div className="text-xs font-semibold text-forest">{card.price}</div>
              </div>
              <span className="flex h-9 w-full items-center justify-center rounded-[10px] bg-mist text-xs font-semibold text-midnight border border-midnight/10">
                View
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center gap-1.5">
        {carousel.cards.map((c, i) => (
          <span
            key={c.id}
            className={cn(
              "h-2 rounded-full transition-all",
              i === index ? "w-5 bg-forest" : "w-2 bg-midnight/20"
            )}
          />
        ))}
      </div>
    </div>
  );
}

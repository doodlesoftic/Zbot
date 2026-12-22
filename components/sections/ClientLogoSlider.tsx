"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { clientsContent, type ClientLogo } from "@/content/clients";

export function ClientLogoSlider() {
  const items = clientsContent.items;
  if (items.length === 0) {
    return null;
  }

  return <ClientLogoMarquee items={items} />;
}

function ClientLogoMarquee({ items }: { items: ClientLogo[] }) {
  const shouldReduceMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [offset, setOffset] = useState(0);

  const slotStep = 180 + 56; // 180px slot + 56px gap
  const setWidth = items.length * slotStep;
  const repeatCount = Math.max(2, Math.ceil(2560 / setWidth) + 1);

  useEffect(() => {
    if (shouldReduceMotion || paused || hovered) return;
    let rafId: number;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setOffset((prev) => (prev + dt * 60) % setWidth); // 60px/s
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [shouldReduceMotion, paused, hovered, setWidth]);

  return (
    <section
      aria-label="Client logos"
      className="w-full bg-paper py-10 lg:py-14 overflow-hidden"
    >
      <div className="mb-6 flex items-center justify-center gap-3 px-5">
        <p className="text-center text-xs font-medium uppercase tracking-[0.14em] text-midnight/60">
          {clientsContent.label}
        </p>
        {!shouldReduceMotion && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play client logos" : "Pause client logos"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-midnight/15 text-midnight/70 hover:border-forest hover:text-forest cursor-pointer"
          >
            {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
          </button>
        )}
      </div>

      {shouldReduceMotion ? (
        <div className="mx-auto flex max-w-[1390px] flex-wrap items-center justify-center gap-8 px-5">
          {items.map((client) => (
            <LogoSlot key={client.name} client={client} />
          ))}
        </div>
      ) : (
        <div
          className="relative w-full overflow-hidden"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 md:w-28 bg-gradient-to-r from-paper to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 md:w-28 bg-gradient-to-l from-paper to-transparent"
          />

          <div
            className="flex items-center gap-[56px] will-change-transform"
            style={{ transform: `translateX(-${offset}px)` }}
          >
            {items.map((client) => (
              <LogoSlot key={client.name} client={client} />
            ))}
            {Array.from({ length: repeatCount - 1 }).map((_, repIdx) => (
              <div key={repIdx} aria-hidden="true" className="flex items-center gap-[56px]">
                {items.map((client) => (
                  <LogoSlot key={`${repIdx}-${client.name}`} client={client} />
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

function LogoSlot({ client }: { client: ClientLogo }) {
  const img = (
    <div className="flex h-[72px] w-[180px] shrink-0 items-center justify-center">
      <Image
        src={`/brand/clients/${client.file}`}
        alt={client.name}
        width={160}
        height={40}
        className="max-h-[40px] w-auto object-contain transition-all duration-250 md:grayscale md:opacity-55 hover:grayscale-0 hover:opacity-100 hover:scale-[1.06]"
      />
    </div>
  );

  if (client.website) {
    return (
      <a
        href={client.website}
        target="_blank"
        rel="noopener noreferrer"
        className="shrink-0"
      >
        {img}
      </a>
    );
  }

  return img;
}

"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play, Star } from "lucide-react";
import { testimonialsContent, type TestimonialItem } from "@/content/testimonials";
import { Container } from "@/components/ui/Container";
import { TitleWithMarker } from "@/components/ui/TitleWithMarker";
import { Badge } from "@/components/ui/Badge";

export function TestimonialsSection() {
  const isProd = process.env.NODE_ENV === "production";
  const realItems = testimonialsContent.items.filter((i) => !i.isPlaceholder);

  if (isProd && realItems.length < 3) {
    return null;
  }

  const items = isProd ? realItems : testimonialsContent.items;
  return <TestimonialsSlider items={items} />;
}

function TestimonialsSlider({ items }: { items: TestimonialItem[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.15 });
  const shouldReduceMotion = useReducedMotion();

  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [offset, setOffset] = useState(0);

  const cardStep = 444; // 420px + 24px gap
  const totalWidth = items.length * cardStep;

  useEffect(() => {
    if (shouldReduceMotion || paused || hovered || !isInView) return;
    let rafId: number;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setOffset((prev) => (prev + dt * 32) % totalWidth);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [shouldReduceMotion, paused, hovered, isInView, totalWidth]);

  const stepBy = (dir: -1 | 1) => {
    setOffset((prev) => {
      const next = (prev + dir * cardStep) % totalWidth;
      return next < 0 ? next + totalWidth : next;
    });
  };

  const progressPct = Math.round(((offset % totalWidth) / totalWidth) * 100);

  return (
    <section
      ref={sectionRef}
      aria-label="Customer testimonials"
      className="w-full bg-mist py-[72px] lg:py-[128px] overflow-hidden"
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <TitleWithMarker
              text={testimonialsContent.heading}
              highlight={testimonialsContent.highlight}
              className="text-h2 text-midnight"
            />
            <p className="mt-3 text-lg text-midnight/80">{testimonialsContent.sub}</p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => stepBy(-1)}
              aria-label="Previous testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-tail-sm border border-midnight/15 bg-paper text-midnight hover:border-forest hover:text-forest cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => stepBy(1)}
              aria-label="Next testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-tail-sm border border-midnight/15 bg-paper text-midnight hover:border-forest hover:text-forest cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Play testimonials" : "Pause testimonials"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-tail-sm border border-midnight/15 bg-paper text-midnight hover:border-forest hover:text-forest cursor-pointer"
            >
              {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div className="mt-6 h-1 w-full rounded-full bg-midnight/10 overflow-hidden">
          <div
            className="h-full bg-lime transition-all duration-150"
            style={{ width: `${Math.max(8, progressPct)}%` }}
          />
        </div>
      </Container>

      {/* Edge-to-edge slider track */}
      <div
        className="relative mt-10 w-full overflow-hidden"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
      >
        {/* Faded edges */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 md:w-24 bg-gradient-to-r from-mist to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 md:w-24 bg-gradient-to-l from-mist to-transparent"
        />

        <div
          ref={trackRef}
          className="flex gap-6 pl-5 md:pl-8"
          style={{ transform: `translateX(-${offset}px)` }}
        >
          {items.map((item) => (
            <TestimonialCard key={item.id} item={item} />
          ))}
          {/* Cloned cards for seamless loop, hidden from screen readers */}
          <div aria-hidden="true" className="flex gap-6">
            {items.map((item) => (
              <TestimonialCard key={`clone-${item.id}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <article className="w-[84vw] md:w-[420px] shrink-0 flex flex-col justify-between rounded-tail border border-midnight/10 bg-paper p-8 transition-all duration-150 hover:-translate-y-1 hover:border-forest">
      <div>
        <div className="flex items-center justify-between">
          <span className="text-4xl font-bold leading-none text-lime" aria-hidden="true">
            “
          </span>
          {item.isPlaceholder && <Badge variant="mist">Placeholder</Badge>}
        </div>

        {typeof item.rating === "number" && (
          <div className="mt-3 flex gap-1 text-forest">
            {Array.from({ length: item.rating }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-forest" aria-hidden="true" />
            ))}
          </div>
        )}

        <h3 className="mt-3 text-lg font-medium text-midnight">{item.title}</h3>
        <p className="mt-2 text-base text-midnight/80">{item.quote}</p>
      </div>

      <div className="mt-6 border-t border-midnight/10 pt-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-midnight text-xs font-bold text-lime">
            {item.name.replace(/[\[\]]/g, "").slice(0, 2).toUpperCase()}
          </span>
          <div>
            <div className="text-sm font-medium text-midnight">{item.name}</div>
            <div className="text-xs text-midnight/65">
              {item.company}
              {item.city ? `, ${item.city}` : ""}
            </div>
          </div>
        </div>
        <div className="text-right text-xs text-midnight/50">
          <div>{item.date}</div>
          {item.sourceUrl && (
            <a
              href={item.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-forest hover:underline"
            >
              Source
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

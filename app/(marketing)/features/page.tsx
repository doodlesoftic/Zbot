"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { featureGroups } from "@/content/navigation";
import { featuresOverviewContent } from "@/content/features";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { TitleWithMarker } from "@/components/ui/TitleWithMarker";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { FinalCta } from "@/components/sections/FinalCta";
import { cn } from "@/lib/utils";

const filterOptions = ["All", "Converse", "Grow", "Sell", "Connect"] as const;

export default function FeaturesOverviewPage() {
  const [filter, setFilter] = useState<(typeof filterOptions)[number]>("All");
  const visibleGroups =
    filter === "All"
      ? featureGroups
      : featureGroups.filter((g) => g.group === filter);

  return (
    <main>
      {/* 1. Hero */}
      <section className="w-full bg-paper pt-14 pb-16 lg:pt-24 lg:pb-24">
        <div className="mx-auto max-w-[1390px] px-5 md:px-8 lg:px-12 text-center">
          <Eyebrow>Platform</Eyebrow>
          <TitleWithMarker
            as="h1"
            text={featuresOverviewContent.hero.headline}
            highlight="needs"
            className="mx-auto mt-4 max-w-[18ch] text-display text-midnight"
          />
          <p className="mx-auto mt-6 max-w-[52ch] text-lg text-midnight/80">
            {featuresOverviewContent.hero.text}
          </p>
          <div className="mt-8 flex justify-center">
            <Button variant="primary" href={featuresOverviewContent.hero.cta.href}>
              {featuresOverviewContent.hero.cta.label}
            </Button>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {filterOptions.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setFilter(opt)}
                className={cn(
                  "min-h-[44px] rounded-full px-5 py-2 text-sm font-medium transition-colors cursor-pointer",
                  filter === opt
                    ? "bg-midnight text-white"
                    : "bg-mist text-midnight hover:bg-lime/50"
                )}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Feature Index */}
      <section className="w-full bg-mist py-[72px] lg:py-[128px] border-y border-midnight/10">
        <div className="mx-auto max-w-[1390px] px-5 md:px-8 lg:px-12">
          <h2 className="text-h2 text-midnight">
            {featuresOverviewContent.index.headline}
          </h2>
          <div className="mt-12 space-y-12">
            {visibleGroups.map((group) => (
              <div
                key={group.group}
                className="grid gap-6 border-t border-midnight/15 pt-8 lg:grid-cols-12"
              >
                <div className="lg:col-span-4">
                  <h3 className="text-3xl font-medium text-midnight">{group.group}</h3>
                </div>
                <div className="lg:col-span-8 divide-y divide-midnight/10">
                  {group.items.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/features/${item.slug}`}
                      className="group flex items-center justify-between gap-4 py-5 px-2 sm:px-4 sm:-mx-4 rounded-tail-sm transition-colors hover:bg-paper"
                    >
                      <div>
                        <div className="flex items-center gap-2.5">
                          <span className="text-xl font-medium text-midnight group-hover:text-forest">
                            {item.name}
                          </span>
                          {item.comingSoon && <Badge variant="lime">Coming soon</Badge>}
                        </div>
                        <p className="mt-1 text-sm text-midnight/75">{item.description}</p>
                      </div>
                      <ArrowRight
                        className="h-5 w-5 shrink-0 text-midnight/40 transition-transform group-hover:translate-x-1 group-hover:text-forest"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Shared Foundation */}
      <section className="w-full bg-midnight text-white py-[72px] lg:py-[128px]">
        <div className="mx-auto max-w-[1390px] px-5 md:px-8 lg:px-12 text-center">
          <h2 className="text-h2 text-white">
            {featuresOverviewContent.sharedFoundation.headline}
          </h2>
          <p className="mx-auto mt-4 max-w-[54ch] text-lg text-white/75">
            {featuresOverviewContent.sharedFoundation.text}
          </p>
          <div className="mx-auto mt-10 max-w-2xl rounded-tail border border-white/15 bg-white/5 p-6">
            <div className="text-xs uppercase tracking-[0.14em] text-lime">
              Central Contact Record
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {featuresOverviewContent.sharedFoundation.modules.map((mod) => (
                <div
                  key={mod}
                  className="rounded-tail-sm border border-white/10 bg-midnight/70 px-4 py-3 text-sm font-medium text-white"
                >
                  {mod}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Final CTA */}
      <FinalCta
        headline={featuresOverviewContent.finalCta.headline}
        sub={featuresOverviewContent.finalCta.text}
        primaryCta={featuresOverviewContent.finalCta.button}
        dark={false}
      />
    </main>
  );
}

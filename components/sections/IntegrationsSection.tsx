"use client";

import { useState } from "react";
import { Code, Webhook } from "lucide-react";
import { homeContent } from "@/content/home";
import { TitleWithMarker } from "@/components/ui/TitleWithMarker";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/utils";

const toolMonograms: Record<string, string> = {
  Shopify: "S",
  WooCommerce: "W",
  Razorpay: "R",
  Stripe: "S",
  PhonePe: "P",
  Zapier: "Z",
  "Pabbly Connect": "PC",
  "Google Sheets": "GS",
  "Google Forms": "GF",
  OpenAI: "AI",
};

export function IntegrationsSection() {
  const { integrations } = homeContent;
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filterTabs = ["All", ...integrations.categories.map((c) => c.name)];

  const visibleTools = integrations.categories.flatMap((cat) =>
    selectedCategory === "All" || selectedCategory === cat.name
      ? cat.tools.map((tool) => ({ tool, category: cat.name }))
      : []
  );

  return (
    <section
      className="w-full bg-midnight text-white py-[72px] lg:py-[128px]"
      style={{
        backgroundImage: "radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left 4 cols */}
          <div className="min-w-0 lg:col-span-4">
            <Eyebrow dark>Zbot Integrations</Eyebrow>
            <TitleWithMarker
              text={integrations.headline}
              highlight={integrations.highlight}
              dark
              className="mt-4 text-h2 text-white"
            />
            <p className="mt-4 text-base text-white/75">{integrations.sub}</p>

            {/* Filter Pills */}
            <div className="mt-7 flex flex-wrap gap-2">
              {filterTabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSelectedCategory(tab)}
                  className={cn(
                    "min-h-[38px] rounded-full px-4 text-xs font-medium transition-colors cursor-pointer",
                    selectedCategory === tab
                      ? "bg-lime text-midnight font-semibold"
                      : "border border-white/15 bg-white/5 text-white/80 hover:bg-white/10"
                  )}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="mt-8">
              <Button variant="link" darkSurface href={integrations.cta.href}>
                {integrations.cta.label}
              </Button>
            </div>
          </div>

          {/* Right 8 cols: Integration Tiles Grid */}
          <div className="min-w-0 lg:col-span-8">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {visibleTools.map(({ tool }) => (
                <div
                  key={tool}
                  className="flex h-[60px] items-center gap-3 rounded-tail-sm border border-white/12 bg-white/5 px-3.5 text-sm text-white/95 transition-colors hover:border-lime/50 hover:bg-white/10"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-white text-xs font-bold text-midnight">
                    {tool === "Webhooks" ? (
                      <Webhook className="h-4 w-4 text-midnight" strokeWidth={1.75} aria-hidden="true" />
                    ) : tool === "REST API" ? (
                      <Code className="h-4 w-4 text-midnight" strokeWidth={1.75} aria-hidden="true" />
                    ) : (
                      toolMonograms[tool] || tool.slice(0, 2).toUpperCase()
                    )}
                  </span>
                  <span className="truncate font-medium">{tool}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

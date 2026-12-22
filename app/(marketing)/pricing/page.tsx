"use client";

import { useState } from "react";
import { Check, Minus, ChevronDown } from "lucide-react";
import { siteConfig, isTodoValue } from "@/content/config";
import { pricingContent } from "@/content/pricing";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { TitleWithMarker } from "@/components/ui/TitleWithMarker";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { FaqSection } from "@/components/sections/FaqSection";
import { cn } from "@/lib/utils";

type Billing = "yearly" | "monthly";
type Currency = "INR" | "USD";
type MobilePlan = "growth" | "scale" | "custom";

export default function PricingPage() {
  const [billing, setBilling] = useState<Billing>("yearly");
  const [currency, setCurrency] = useState<Currency>("INR");
  const [includedOpen, setIncludedOpen] = useState(false);
  const [mobilePlan, setMobilePlan] = useState<MobilePlan>("growth");

  const getPriceDisplay = (plan: "growth" | "scale") => {
    const p = siteConfig.pricing[plan];
    if (billing === "yearly") {
      return currency === "INR"
        ? { main: `${p.yearlyMonthlyInr}/month`, sub: `billed ${p.yearlyTotalInr} a year + 18% GST` }
        : { main: `${p.yearlyMonthlyUsd}/month`, sub: p.yearlyMonthlyUsdNote };
    }
    const raw = currency === "INR" ? p.monthlyInr : p.monthlyUsd;
    if (isTodoValue(raw)) {
      return { main: "Contact us for monthly pricing", sub: raw };
    }
    return { main: raw, sub: "+ 18% GST" };
  };

  const growthPrice = getPriceDisplay("growth");
  const scalePrice = getPriceDisplay("scale");

  return (
    <main>
      {/* 1. Hero + Toggles */}
      <section className="w-full bg-paper pt-14 pb-12 lg:pt-24 lg:pb-16">
        <div className="mx-auto max-w-[1390px] px-5 md:px-8 lg:px-12 text-center">
          <Eyebrow>Pricing</Eyebrow>
          <TitleWithMarker
            as="h1"
            text={pricingContent.hero.headline}
            highlight={pricingContent.hero.highlight}
            className="mx-auto mt-5 max-w-[18ch] text-display text-midnight"
          />
          <p className="mx-auto mt-6 max-w-[54ch] text-lg text-midnight/80">
            {pricingContent.hero.text}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            {/* Billing Toggle */}
            <div className="inline-flex items-center rounded-tail-sm border border-midnight/15 bg-mist p-1">
              <button
                type="button"
                onClick={() => setBilling("monthly")}
                className={cn(
                  "min-h-[40px] rounded-[10px] px-4 text-sm font-medium transition-colors cursor-pointer",
                  billing === "monthly" ? "bg-midnight text-white" : "text-midnight"
                )}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBilling("yearly")}
                className={cn(
                  "min-h-[40px] rounded-[10px] px-4 text-sm font-medium transition-colors flex items-center gap-2 cursor-pointer",
                  billing === "yearly" ? "bg-midnight text-white" : "text-midnight"
                )}
              >
                <span>Yearly</span>
                <Badge variant="lime">{pricingContent.hero.savingsTag}</Badge>
              </button>
            </div>

            {/* Currency Toggle */}
            <div className="inline-flex items-center rounded-tail-sm border border-midnight/15 bg-mist p-1">
              {(["INR", "USD"] as const).map((cur) => (
                <button
                  key={cur}
                  type="button"
                  onClick={() => setCurrency(cur)}
                  className={cn(
                    "min-h-[40px] rounded-[10px] px-4 text-sm font-medium transition-colors cursor-pointer",
                    currency === cur ? "bg-midnight text-white" : "text-midnight"
                  )}
                >
                  {cur}
                </button>
              ))}
            </div>
          </div>
          <p className="mt-3 text-xs text-midnight/60">{siteConfig.pricing.gstNote}</p>
        </div>
      </section>

      {/* 2-4. Three-column Plan Grid */}
      <section className="w-full bg-paper pb-16 lg:pb-24">
        <div className="mx-auto max-w-[1390px] px-5 md:px-8 lg:px-12">
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Growth */}
            <Card variant="paper" className="relative flex flex-col justify-between border-forest">
              <div>
                <div className="flex items-center justify-between">
                  <h2 className="text-h3 text-midnight">Growth</h2>
                  <Badge variant="lime">Most popular</Badge>
                </div>
                <div className="mt-5">
                  <div className="text-3xl font-medium text-midnight">{growthPrice.main}</div>
                  <div className="mt-1 text-sm text-midnight/65">{growthPrice.sub}</div>
                </div>
                <p className="mt-4 text-sm text-midnight/80">
                  For growing businesses scaling broadcasts and daily conversations.
                </p>
                <ul className="mt-6 space-y-2.5 text-sm text-midnight/85 border-t border-midnight/10 pt-5">
                  <li>WhatsApp accounts: <strong>1</strong></li>
                  <li>Contacts: <strong>10,000</strong></li>
                  <li>Team members: <strong>Unlimited</strong></li>
                  <li>Messages: <strong>Unlimited platform volume, Meta fees extra</strong></li>
                  <li>Support: <strong>WhatsApp and remote-control help</strong></li>
                </ul>
              </div>
              <div className="mt-8">
                <Button variant="primary" href="/signup?plan=growth" className="w-full">
                  Get Growth
                </Button>
              </div>
            </Card>

            {/* Scale */}
            <Card variant="mist" className="flex flex-col justify-between">
              <div>
                <h2 className="text-h3 text-midnight">Scale</h2>
                <div className="mt-5">
                  <div className="text-3xl font-medium text-midnight">{scalePrice.main}</div>
                  <div className="mt-1 text-sm text-midnight/65">{scalePrice.sub}</div>
                </div>
                <p className="mt-4 text-sm text-midnight/80">
                  For high-volume teams that need more numbers and higher limits.
                </p>
                <ul className="mt-6 space-y-2.5 text-sm text-midnight/85 border-t border-midnight/10 pt-5">
                  <li>WhatsApp accounts: <strong>3</strong></li>
                  <li>Contacts: <strong>30,000</strong></li>
                  <li>Team members: <strong>Unlimited</strong></li>
                  <li>Messages: <strong>Unlimited platform volume, Meta fees extra</strong></li>
                  <li>Support: <strong>WhatsApp, remote-control and phone call</strong></li>
                </ul>
              </div>
              <div className="mt-8">
                <Button variant="primary" href="/signup?plan=scale" className="w-full">
                  Get Scale
                </Button>
              </div>
            </Card>

            {/* Custom */}
            <Card variant="midnight" className="flex flex-col justify-between">
              <div>
                <h2 className="text-h3 text-white">Custom</h2>
                <div className="mt-5">
                  <div className="text-3xl font-medium text-lime">Tailored annual volume</div>
                  <div className="mt-1 text-sm text-white/70">Custom terms</div>
                </div>
                <p className="mt-4 text-sm text-white/80">
                  For large teams, enterprises and high-volume broadcasts. Everything in Scale, plus:
                </p>
                <ul className="mt-6 space-y-2.5 text-sm text-white/85 border-t border-white/15 pt-5">
                  <li>Numbers and contacts: <strong>Custom</strong></li>
                  <li>Team members: <strong>Unlimited</strong></li>
                  <li>Account manager: <strong>Dedicated, on WhatsApp and Slack</strong></li>
                  <li>API: <strong>Custom webhook and API limits</strong></li>
                  <li>Support: <strong>Priority</strong></li>
                </ul>
              </div>
              <div className="mt-8">
                <Button variant="dark" darkSurface href="/contact?topic=sales" className="w-full">
                  Chat on WhatsApp
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* 5. Included in Growth and Scale */}
      <section className="w-full bg-mist py-16 lg:py-24 border-y border-midnight/10">
        <div className="mx-auto max-w-[1390px] px-5 md:px-8 lg:px-12">
          <div className="flex items-center justify-between">
            <h2 className="text-h2 text-midnight">{pricingContent.included.headline}</h2>
            <button
              type="button"
              onClick={() => setIncludedOpen((v) => !v)}
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-forest md:hidden cursor-pointer"
            >
              <span>{includedOpen ? "Hide list" : "Show list"}</span>
              <ChevronDown className={cn("h-4 w-4 transition-transform", includedOpen && "rotate-180")} />
            </button>
          </div>

          <ul
            className={cn(
              "mt-8 grid gap-x-8 gap-y-3 md:grid-cols-3",
              !includedOpen && "hidden md:grid"
            )}
          >
            {pricingContent.included.items.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-midnight/85">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. Meta charges */}
      <section className="w-full bg-midnight text-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1390px] px-5 md:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h2 className="text-h2 text-white">{pricingContent.metaCharges.headline}</h2>
              <p className="mt-3 text-lg text-white/75">{pricingContent.metaCharges.text}</p>
            </div>
            <Button
              variant="secondary"
              darkSurface
              href={siteConfig.pricing.metaPricingUrl}
            >
              {pricingContent.metaCharges.ctaLabel}
            </Button>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pricingContent.metaCharges.tiles.map((tile) => (
              <div
                key={tile.category}
                className="rounded-tail-sm border border-white/15 bg-white/5 p-5"
              >
                <div className="text-xs font-medium uppercase tracking-[0.14em] text-lime">
                  {tile.category}
                </div>
                <div className="mt-3 text-lg font-medium text-white">{tile.rate}</div>
              </div>
            ))}
          </div>
          <p className="mt-5 text-xs text-white/60">{pricingContent.metaCharges.note}</p>
        </div>
      </section>

      {/* 7. Compare Table */}
      <section className="w-full bg-paper py-16 lg:py-24">
        <div className="mx-auto max-w-[1390px] px-5 md:px-8 lg:px-12">
          <h2 className="text-h2 text-midnight">{pricingContent.compare.headline}</h2>

          {/* Mobile plan selector */}
          <div className="mt-6 flex gap-2 md:hidden">
            {(["growth", "scale", "custom"] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setMobilePlan(p)}
                className={cn(
                  "flex-1 min-h-[44px] rounded-tail-sm text-sm font-medium capitalize cursor-pointer",
                  mobilePlan === p ? "bg-midnight text-white" : "bg-mist text-midnight"
                )}
              >
                {p}
              </button>
            ))}
          </div>

          <div className="mt-8 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="sticky top-[72px] bg-paper border-b border-midnight/15">
                <tr>
                  <th className="py-4 pr-4 font-medium text-midnight">Feature</th>
                  <th className={cn("py-4 px-4 font-medium text-midnight", mobilePlan !== "growth" && "hidden md:table-cell")}>
                    Growth
                  </th>
                  <th className={cn("py-4 px-4 font-medium text-midnight", mobilePlan !== "scale" && "hidden md:table-cell")}>
                    Scale
                  </th>
                  <th className={cn("py-4 px-4 font-medium text-midnight", mobilePlan !== "custom" && "hidden md:table-cell")}>
                    Custom
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-midnight/10">
                {pricingContent.compare.rows.map((row) => (
                  <tr key={row.feature}>
                    <td className="py-4 pr-4 font-medium text-midnight">{row.feature}</td>
                    {(["growth", "scale", "custom"] as const).map((col) => {
                      const val = row[col];
                      return (
                        <td
                          key={col}
                          className={cn(
                            "py-4 px-4 text-midnight/80",
                            mobilePlan !== col && "hidden md:table-cell"
                          )}
                        >
                          {val === "Yes" ? (
                            <span className="inline-flex items-center text-forest">
                              <Check className="h-4 w-4" aria-hidden="true" />
                              <span className="sr-only">Yes</span>
                            </span>
                          ) : val === "No" ? (
                            <span className="inline-flex items-center text-midnight/35">
                              <Minus className="h-4 w-4" aria-hidden="true" />
                              <span className="sr-only">No</span>
                            </span>
                          ) : (
                            val
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 8. FAQ */}
      <FaqSection headline={pricingContent.faq.headline} items={pricingContent.faq.items} />
    </main>
  );
}

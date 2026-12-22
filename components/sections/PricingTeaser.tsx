"use client";

import { useState } from "react";
import { CheckCircle2, Diamond, Rocket, Tag } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { TitleWithMarker } from "@/components/ui/TitleWithMarker";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

type Billing = "yearly" | "monthly";
type Currency = "INR" | "USD";

const growthHighlights = [
  "1 WhatsApp Account",
  "Unlimited Monthly Messages",
  "Unlimited Team Members (Agent Logins)",
  "10,000 Subscribers (Contacts)",
  "0% markup on Meta official fees",
  "Shared Team Inbox & AI Agent",
  "High-Speed Bulk Broadcasting",
];

const scaleHighlights = [
  "3 WhatsApp Accounts",
  "Unlimited Monthly Messages",
  "Unlimited Team Members (Agent Logins)",
  "30,000 Subscribers (Contacts)",
  "0% markup on Meta official fees",
  "Everything in Growth",
  "Call Support",
];

const customHighlights = [
  "Custom WhatsApp Accounts",
  "Unlimited Monthly Messages",
  "Unlimited Team Members",
  "Custom Subscriber Capacity",
  "Dedicated Account Manager",
  "Custom Webhook & API Limits",
  "Priority WhatsApp Support",
];

export function PricingTeaser() {
  const [billing, setBilling] = useState<Billing>("yearly");
  const [currency, setCurrency] = useState<Currency>("INR");

  const growthPrice =
    billing === "yearly"
      ? currency === "INR"
        ? { main: "₹800", sub: "Billed ₹9,600/year + 18% GST Extra", note: "You save 43%" }
        : { main: "$9", sub: "Billed $108/year + applicable taxes", note: "You save 43%" }
      : currency === "INR"
      ? { main: "₹1,400", sub: "Billed monthly + 18% GST Extra", note: "Switch to yearly and save 43%" }
      : { main: "$17", sub: "Billed monthly + applicable taxes", note: "Switch to yearly and save 43%" };

  const scalePrice =
    billing === "yearly"
      ? currency === "INR"
        ? { main: "₹1,400", sub: "Billed ₹16,800/year + 18% GST Extra", note: "You save 43%" }
        : { main: "$15", sub: "Billed $180/year + applicable taxes", note: "You save 43%" }
      : currency === "INR"
      ? { main: "₹2,450", sub: "Billed monthly + 18% GST Extra", note: "Switch to yearly and save 43%" }
      : { main: "$29", sub: "Billed monthly + applicable taxes", note: "Switch to yearly and save 43%" };

  return (
    <section className="w-full bg-mist py-[72px] lg:py-[128px] border-y border-midnight/10">
      <Container>
        <div className="text-center">
          <div className="flex justify-center">
            <Eyebrow>TRANSPARENT PRICING</Eyebrow>
          </div>
          <TitleWithMarker
            text="No Markups. No Surprises. Just Transparent Pricing."
            highlight="Just Transparent Pricing."
            className="mx-auto mt-4 max-w-[20ch] text-h2 text-midnight"
          />
          <p className="mx-auto mt-4 max-w-[58ch] text-lg text-midnight/80">
            Pay only for your Zbot plan and Meta&apos;s official conversation charges.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <div className="inline-flex items-center rounded-full border border-midnight/15 bg-paper p-1">
              <button
                type="button"
                onClick={() => setBilling("monthly")}
                className={cn(
                  "min-h-[40px] rounded-full px-5 text-sm font-medium transition-colors cursor-pointer",
                  billing === "monthly" ? "bg-midnight text-white" : "text-midnight"
                )}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBilling("yearly")}
                className={cn(
                  "min-h-[40px] rounded-full px-5 text-sm font-medium transition-colors flex items-center gap-2 cursor-pointer",
                  billing === "yearly" ? "bg-midnight text-white" : "text-midnight"
                )}
              >
                <span>Yearly</span>
                <Badge variant="lime">Save 43%</Badge>
              </button>
            </div>

            <div className="inline-flex items-center rounded-full border border-midnight/15 bg-paper p-1">
              {(["INR", "USD"] as const).map((cur) => (
                <button
                  key={cur}
                  type="button"
                  onClick={() => setCurrency(cur)}
                  className={cn(
                    "min-h-[40px] rounded-full px-5 text-sm font-medium transition-colors cursor-pointer",
                    currency === cur ? "bg-midnight text-white" : "text-midnight"
                  )}
                >
                  {cur === "INR" ? "₹ INR" : "$ USD"}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-midnight/10 bg-paper px-4 py-1.5 text-xs font-medium text-midnight/80">
            <Tag className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
            <span>Activate Your Plan Today — Save 43% on Yearly</span>
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3 items-stretch">
          {/* Growth */}
          <div className="relative flex flex-col justify-between rounded-tail border-2 border-forest bg-paper p-6 md:p-8 shadow-[0_24px_60px_-15px_rgba(0,31,63,0.12)]">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-forest px-4 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
              MOST POPULAR
            </div>
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-tail-sm bg-mist text-forest">
                    <Rocket className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-h3 text-midnight">Growth</h3>
                </div>
                {billing === "yearly" && <Badge variant="lime">43% OFF</Badge>}
              </div>
              <div className="mt-5">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-midnight">{growthPrice.main}</span>
                  <span className="text-sm text-midnight/65">/month</span>
                </div>
                <div className="mt-1 text-xs text-midnight/65">{growthPrice.sub}</div>
                <div className="mt-1 text-xs font-medium text-forest">{growthPrice.note}</div>
              </div>
              <ul className="mt-6 space-y-2.5 border-t border-midnight/10 pt-5 text-sm text-midnight/85">
                {growthHighlights.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8">
              <Button variant="primary" href="/signup?plan=growth" className="w-full">
                Get Growth
              </Button>
            </div>
          </div>

          {/* Scale */}
          <div className="flex flex-col justify-between rounded-tail border border-midnight/15 bg-paper p-6 md:p-8">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-tail-sm bg-mist text-nuit">
                    <Diamond className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-h3 text-midnight">Scale</h3>
                </div>
                {billing === "yearly" && <Badge variant="lime">43% OFF</Badge>}
              </div>
              <div className="mt-5">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-midnight">{scalePrice.main}</span>
                  <span className="text-sm text-midnight/65">/month</span>
                </div>
                <div className="mt-1 text-xs text-midnight/65">{scalePrice.sub}</div>
                <div className="mt-1 text-xs font-medium text-forest">{scalePrice.note}</div>
              </div>
              <ul className="mt-6 space-y-2.5 border-t border-midnight/10 pt-5 text-sm text-midnight/85">
                {scaleHighlights.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8">
              <Button variant="dark" darkSurface={false} href="/signup?plan=scale" className="w-full bg-midnight text-white hover:bg-midnight/90">
                Get Scale
              </Button>
            </div>
          </div>

          {/* Custom Plan */}
          <div className="flex flex-col justify-between rounded-tail border border-midnight/15 bg-paper p-6 md:p-8">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-tail-sm bg-mist text-forest">
                  <Diamond className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-h3 text-midnight">Custom Plan</h3>
              </div>
              <div className="mt-5">
                <div className="text-4xl font-bold text-midnight">Custom</div>
                <div className="mt-1 text-xs text-midnight/65">
                  Tailored annual volume &amp; enterprise terms
                </div>
              </div>
              <ul className="mt-6 space-y-2.5 border-t border-midnight/10 pt-5 text-sm text-midnight/85">
                {customHighlights.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8">
              <Button variant="primary" href="/contact?topic=sales" className="w-full">
                Chat on WhatsApp
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          <Button variant="secondary" href="/pricing">
            Compare all 36 plan features
          </Button>
        </div>
      </Container>
    </section>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Check,
  CheckCircle2,
  Diamond,
  HeartHandshake,
  ListChecks,
  Minus,
  Plus,
  Rocket,
  ShieldCheck,
  Tag,
  Zap,
} from "lucide-react";
import { siteConfig } from "@/content/config";
import { pricingContent } from "@/content/pricing";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { TitleWithMarker } from "@/components/ui/TitleWithMarker";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { FaqSection } from "@/components/sections/FaqSection";
import { cn } from "@/lib/utils";

type Billing = "yearly" | "monthly";
type Currency = "INR" | "USD";

const growthFeatures = [
  "1 WhatsApp Account",
  "Unlimited Monthly Messages",
  "Unlimited Team Members (Agent Logins)",
  "10,000 Subscribers (Contacts)",
  "0% markup on Meta official fees",
  "All Integrations Included",
  "WhatsApp Coexistence",
  "WhatsApp AI Agent",
  "High-Speed Bulk Broadcasting",
  "Click to WhatsApp Ads",
  "Appointment Booking",
  "Shared Team Inbox",
  "WhatsApp Automation",
  "Advanced Chatbot Builder",
  "Drip Campaigns",
  "Audience Segregation",
  "Bulk Contact Import",
  "Contact List Management",
  "Template Management",
  "Carousel Template",
  "Form Flows",
  "WhatsApp Catalog",
  "WhatsApp Pay",
  "Chat Widget (Unlimited Websites)",
  "Shopify Integration",
  "WooCommerce Integration",
  "Google Sheet Integration",
  "Outbound Webhook",
  "Inbound Webhook",
  "Endpoint Developer API",
  "HTTP API Calls in Chatbot",
  "Phone Number Masking",
  "WhatsApp & Remote-Control Support",
];

const scaleFeatures = [
  "3 WhatsApp Accounts",
  "Unlimited Monthly Messages",
  "Unlimited Team Members (Agent Logins)",
  "30,000 Subscribers (Contacts)",
  ...growthFeatures.slice(4),
  "Call Support",
];

const customFeatures = [
  "Custom WhatsApp Accounts",
  "Unlimited Monthly Messages",
  "Unlimited Team Members",
  "Custom Subscriber Capacity",
  "All Growth & Scale features included",
  "0% markup on Meta official fees",
  "Dedicated Account Manager",
  "Custom Webhook & API Limits",
  "Priority WhatsApp Support",
];

function MetaChargesSection() {
  return (
    <section className="w-full bg-midnight text-white py-14 lg:py-20">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-lime px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-midnight">
              0% MARKUP
            </div>
            <h2 className="mt-4 text-h2 text-white">WHATSAPP API CHARGES (INDIA)</h2>
            <p className="mt-3 max-w-[56ch] text-base text-white/75">
              Official Meta conversation fees — billed directly by Meta with zero markup from Zbot.
            </p>
          </div>
          <a
            href={siteConfig.pricing.metaPricingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center text-sm font-medium text-lime hover:underline underline-offset-4"
          >
            See other country conversation charges →
          </a>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Marketing", rate: "₹0.8631 / msg" },
            { label: "Utility", rate: "₹0.1150 / msg" },
            { label: "Authentication", rate: "₹0.1150 / msg" },
            { label: "Service", rate: "1,000 free/mo, then ₹0.1150" },
          ].map((tile) => (
            <div
              key={tile.label}
              className="rounded-tail-sm border border-white/15 bg-white/5 p-5"
            >
              <div className="text-xs font-medium uppercase tracking-[0.14em] text-lime">
                {tile.label}
              </div>
              <div className="mt-3 text-lg font-medium text-white">{tile.rate}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default function PricingPage() {
  const [billing, setBilling] = useState<Billing>("yearly");
  const [currency, setCurrency] = useState<Currency>("INR");
  const [compareOpen, setCompareOpen] = useState(false);
  const [growthExpanded, setGrowthExpanded] = useState(false);
  const [scaleExpanded, setScaleExpanded] = useState(false);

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
    <main>
      {/* 1. Hero + Toggles */}
      <section className="w-full bg-paper pt-14 pb-10 lg:pt-20 lg:pb-12">
        <Container className="text-center">
          <div className="flex justify-center">
            <Eyebrow>TRANSPARENT PRICING</Eyebrow>
          </div>
          <TitleWithMarker
            as="h1"
            text="No Markups. No Surprises. Just Transparent Pricing."
            highlight="Just Transparent Pricing."
            className="mx-auto mt-5 max-w-[20ch] text-display text-midnight"
          />
          <p className="mx-auto mt-5 max-w-[60ch] text-lg text-midnight/80">
            Run WhatsApp marketing, automation, and AI agents with transparent pricing. Pay only for your Zbot plan and Meta&apos;s official conversation charges.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <div className="inline-flex items-center rounded-full border border-midnight/15 bg-mist p-1">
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

            <div className="inline-flex items-center rounded-full border border-midnight/15 bg-mist p-1">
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

          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-midnight/10 bg-mist px-4 py-1.5 text-xs font-medium text-midnight/80">
            <Tag className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
            <span>Activate Your Plan Today — Save 43% on Yearly</span>
          </div>
        </Container>
      </section>

      {/* 2. Three-column Plan Grid */}
      <section className="w-full bg-paper pb-16">
        <Container>
          <div className="grid gap-6 lg:grid-cols-3 items-stretch">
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
                    <h2 className="text-h3 text-midnight">Growth</h2>
                  </div>
                  {billing === "yearly" && <Badge variant="lime">43% OFF</Badge>}
                </div>

                <p className="mt-3 text-sm text-midnight/75">
                  For growing businesses scaling customer broadcasts and daily conversations.
                </p>

                <div className="mt-5">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-midnight">{growthPrice.main}</span>
                    <span className="text-sm text-midnight/65">/month</span>
                  </div>
                  <div className="mt-1 text-xs text-midnight/65">{growthPrice.sub}</div>
                  <div className="mt-1 text-xs font-medium text-forest">{growthPrice.note}</div>
                </div>

                <div className="mt-6">
                  <Button variant="primary" href="/signup?plan=growth" className="w-full">
                    Get Growth
                  </Button>
                </div>

                <div className="mt-7 border-t border-midnight/10 pt-5">
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-midnight/60">
                    <span>INCLUDED IN GROWTH:</span>
                    <Badge variant="mist">33 included</Badge>
                  </div>
                  <ul className="mt-4 space-y-2.5 text-sm text-midnight/85">
                    {(growthExpanded ? growthFeatures : growthFeatures.slice(0, 20)).map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                        <span className="flex items-center gap-2 flex-wrap">
                          <span>{feat}</span>
                          {feat === "Click to WhatsApp Ads" && (
                            <Badge variant="lime" className="text-[10px] px-2 py-0.5">COMING SOON</Badge>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => setGrowthExpanded((v) => !v)}
                    className="mt-3 text-xs font-semibold text-forest hover:underline cursor-pointer"
                  >
                    {growthExpanded ? "Show less" : `Read more (+${growthFeatures.length - 20} more features)`}
                  </button>
                  <div>
                    <Link
                      href="/contact?topic=sales"
                      className="mt-2 inline-block text-xs font-medium text-midnight/70 hover:text-forest hover:underline"
                    >
                      Need a higher limit? Chat with our team
                    </Link>
                  </div>
                </div>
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
                    <h2 className="text-h3 text-midnight">Scale</h2>
                  </div>
                  {billing === "yearly" && <Badge variant="lime">43% OFF</Badge>}
                </div>

                <p className="mt-3 text-sm text-midnight/75">
                  For high-volume teams requiring multi-number routing and higher limits.
                </p>

                <div className="mt-5">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-midnight">{scalePrice.main}</span>
                    <span className="text-sm text-midnight/65">/month</span>
                  </div>
                  <div className="mt-1 text-xs text-midnight/65">{scalePrice.sub}</div>
                  <div className="mt-1 text-xs font-medium text-forest">{scalePrice.note}</div>
                </div>

                <div className="mt-6">
                  <Button variant="dark" darkSurface={false} href="/signup?plan=scale" className="w-full bg-midnight text-white hover:bg-midnight/90">
                    Get Scale
                  </Button>
                </div>

                <div className="mt-7 border-t border-midnight/10 pt-5">
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-midnight/60">
                    <span>EVERYTHING IN GROWTH, PLUS:</span>
                    <Badge variant="mist">34 included</Badge>
                  </div>
                  <ul className="mt-4 space-y-2.5 text-sm text-midnight/85">
                    {(scaleExpanded ? scaleFeatures : scaleFeatures.slice(0, 20)).map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                        <span className="flex items-center gap-2 flex-wrap">
                          <span>{feat}</span>
                          {feat === "Click to WhatsApp Ads" && (
                            <Badge variant="lime" className="text-[10px] px-2 py-0.5">COMING SOON</Badge>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => setScaleExpanded((v) => !v)}
                    className="mt-3 text-xs font-semibold text-forest hover:underline cursor-pointer"
                  >
                    {scaleExpanded ? "Show less" : `Read more (+${scaleFeatures.length - 20} more features)`}
                  </button>
                  <div>
                    <Link
                      href="/contact?topic=sales"
                      className="mt-2 inline-block text-xs font-medium text-midnight/70 hover:text-forest hover:underline"
                    >
                      Need a higher limit? Chat with our team
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Custom Plan */}
            <div className="flex flex-col justify-between rounded-tail border border-midnight/15 bg-paper p-6 md:p-8">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-tail-sm bg-mist text-forest">
                    <Diamond className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="text-h3 text-midnight">Custom Plan</h2>
                </div>

                <p className="mt-3 text-sm text-midnight/75">
                  For large teams, enterprises &amp; high-volume broadcasts requiring tailored limits.
                </p>

                <div className="mt-5">
                  <div className="text-4xl font-bold text-midnight">Custom</div>
                  <div className="mt-1 text-xs text-midnight/65">
                    Tailored annual volume &amp; enterprise terms
                  </div>
                </div>

                <div className="mt-6">
                  <Button variant="primary" href="/contact?topic=sales" className="w-full">
                    Chat on WhatsApp
                  </Button>
                </div>

                <div className="mt-7 border-t border-midnight/10 pt-5">
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-midnight/60">
                    <span>EVERYTHING IN SCALE, PLUS:</span>
                    <Badge variant="mist">All included</Badge>
                  </div>
                  <ul className="mt-4 space-y-2.5 text-sm text-midnight/85">
                    {customFeatures.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Collapsible Compare All 36 Plan Features */}
          <div className="mt-10 rounded-tail border border-midnight/15 bg-paper p-5 md:p-6">
            <button
              type="button"
              onClick={() => setCompareOpen((v) => !v)}
              aria-expanded={compareOpen}
              className="flex w-full items-center justify-between text-left cursor-pointer"
            >
              <div>
                <h2 className="text-lg font-medium text-midnight">
                  Compare all 36 plan features
                </h2>
                <p className="text-sm text-midnight/65">
                  Usage limits and the complete platform, side by side.
                </p>
              </div>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-mist text-midnight">
                {compareOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </span>
            </button>

            {compareOpen && (
              <div className="mt-6 overflow-x-auto border-t border-midnight/10 pt-6">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-midnight/15">
                      <th className="py-3 pr-4 font-medium text-midnight">Feature</th>
                      <th className="py-3 px-4 font-medium text-midnight">Growth</th>
                      <th className="py-3 px-4 font-medium text-midnight">Scale</th>
                      <th className="py-3 px-4 font-medium text-midnight">Custom</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-midnight/10">
                    {pricingContent.compare.rows.map((row) => (
                      <tr key={row.feature}>
                        <td className="py-3 pr-4 font-medium text-midnight">{row.feature}</td>
                        <td className="py-3 px-4 text-midnight/80">{row.growth}</td>
                        <td className="py-3 px-4 text-midnight/80">{row.scale}</td>
                        <td className="py-3 px-4 text-midnight/80">{row.custom}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* 4. Why Businesses Choose Zbot */}
          <div className="mt-10 rounded-tail border border-midnight/15 bg-mist p-6 md:p-10">
            <div className="text-center text-xs font-semibold uppercase tracking-[0.14em] text-forest">
              WHY BUSINESSES CHOOSE ZBOT
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {[
                { icon: ShieldCheck, text: "Official WhatsApp Business API Platform" },
                { icon: Check, text: "Direct Meta pricing (No markup)" },
                { icon: Zap, text: "Powerful automation & AI tools" },
                { icon: HeartHandshake, text: "Built for marketing and customer support" },
                { icon: ListChecks, text: "Trusted by growing businesses" },
              ].map((item) => (
                <div
                  key={item.text}
                  className="flex flex-col items-start gap-3 rounded-tail-sm border border-midnight/10 bg-paper p-5 text-sm font-medium text-midnight shadow-xs"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-tail-sm bg-lime text-midnight">
                    <item.icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="leading-snug">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 5. Separate WhatsApp API Charges (India) Section */}
      <MetaChargesSection />

      {/* 5. Billing FAQ */}
      <FaqSection headline={pricingContent.faq.headline} items={pricingContent.faq.items} />
    </main>
  );
}

import { FeaturePageData } from "@/content/features";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { TitleWithMarker } from "@/components/ui/TitleWithMarker";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCta } from "@/components/sections/FinalCta";
import { FlowBuilder } from "@/components/mockups/flow-builder/FlowBuilder";
import { BroadcastScene } from "@/components/mockups/broadcast/BroadcastScene";
import { TeamInbox } from "@/components/mockups/inbox/TeamInbox";
import { CommerceScene } from "@/components/mockups/commerce/CommerceScene";
import { AutomationScene } from "@/components/mockups/automation/AutomationScene";
import { AdsScene } from "@/components/mockups/ctwa/AdsScene";
import { FormScene } from "@/components/mockups/forms/FormScene";

export function FeatureTemplate({ feature }: { feature: FeaturePageData }) {
  return (
    <main className="overflow-x-clip">
      {/* 1. Hero */}
      <section className="w-full bg-paper pt-10 pb-[56px] md:pb-[88px] lg:pt-20 lg:pb-[120px]">
        <div className="mx-auto w-full max-w-[1390px] px-5 md:px-8 lg:px-12">
          <div className="grid items-center gap-10 lg:gap-12 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-6">
              <div className="flex items-center gap-3">
                <Eyebrow>{feature.name}</Eyebrow>
                {feature.comingSoon && <Badge variant="lime">Coming soon</Badge>}
              </div>
              <TitleWithMarker
                as="h1"
                text={feature.hero.headline}
                className="mt-5 text-display text-midnight"
              />
              <p className="mt-6 max-w-[52ch] text-lg text-midnight/80">
                {feature.hero.text}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button variant="primary" href={feature.hero.primaryCta.href}>
                  {feature.hero.primaryCta.label}
                </Button>
                <Button variant="secondary" href={feature.hero.secondaryCta.href}>
                  {feature.hero.secondaryCta.label}
                </Button>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6">
              {feature.slug === "chatbot-builder" ? (
                <FlowBuilder />
              ) : feature.slug === "broadcasting" ? (
                <BroadcastScene />
              ) : feature.slug === "live-chat" ? (
                <TeamInbox />
              ) : feature.slug === "commerce" ? (
                <CommerceScene />
              ) : feature.slug === "automation" ? (
                <AutomationScene />
              ) : feature.slug === "ctwa-ads" ? (
                <AdsScene />
              ) : feature.slug === "form-flows" ? (
                <FormScene />
              ) : (
                <Card variant="product" className="bg-mist/50">
                  <div className="flex items-center justify-between border-b border-midnight/10 pb-3">
                    <span className="text-sm font-medium text-midnight">
                      {feature.mockup.title}
                    </span>
                    <Badge variant="lime">{feature.mockup.badge}</Badge>
                  </div>
                  <div className="mt-4 space-y-3">
                    {feature.mockup.rows.map((row, idx) => (
                      <div
                        key={idx}
                        className="rounded-tail-sm border border-midnight/10 bg-paper p-3.5 text-sm text-midnight"
                      >
                        {row}
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 text-xs text-midnight/50">Sample data</div>
                </Card>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. How it works */}
      <section className="w-full bg-mist py-[72px] lg:py-[128px] border-y border-midnight/10">
        <div className="mx-auto max-w-[1390px] px-5 md:px-8 lg:px-12">
          <h2 className="text-h2 text-midnight">{feature.howItWorks.headline}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {feature.howItWorks.steps.map((step) => (
              <Card key={step.label} variant="paper">
                <div className="text-xs font-medium uppercase tracking-[0.14em] text-forest">
                  {step.label}
                </div>
                <p className="mt-3 text-lg text-midnight">{step.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Capabilities */}
      <section className="w-full bg-paper py-[72px] lg:py-[128px]">
        <div className="mx-auto max-w-[1390px] px-5 md:px-8 lg:px-12">
          <h2 className="text-h2 text-midnight">{feature.capabilities.headline}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {feature.capabilities.items.map((cap, idx) => (
              <Card key={cap.title} variant={idx === 0 ? "mist" : "paper"}>
                <h3 className="text-h3 text-midnight">{cap.title}</h3>
                <p className="mt-2 text-base text-midnight/75">{cap.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why it matters */}
      <section className="w-full bg-midnight text-white py-[72px] lg:py-[128px]">
        <div className="mx-auto max-w-[1390px] px-5 md:px-8 lg:px-12">
          <div className="max-w-3xl">
            <Eyebrow dark>Why it matters</Eyebrow>
            <h2 className="mt-4 text-h2 text-white">{feature.whyItMatters.headline}</h2>
            <p className="mt-5 text-xl text-white/80">{feature.whyItMatters.text}</p>
          </div>
        </div>
      </section>

      {/* 5. Use cases */}
      <section className="w-full bg-paper py-[72px] lg:py-[128px]">
        <div className="mx-auto max-w-[1390px] px-5 md:px-8 lg:px-12">
          <h2 className="text-h2 text-midnight">{feature.useCases.headline}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {feature.useCases.items.map((uc) => (
              <Card key={uc.title} variant="mist">
                <h3 className="text-h3 text-midnight">{uc.title}</h3>
                <p className="mt-2 text-base text-midnight/80">{uc.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQ */}
      <FaqSection headline={feature.faq.headline} items={feature.faq.items} />

      {/* 7. Final CTA */}
      <FinalCta
        headline={feature.finalCta.headline}
        sub={feature.finalCta.text}
        primaryCta={feature.finalCta.button}
        dark={false}
      />
    </main>
  );
}

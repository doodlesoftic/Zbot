import Image from "next/image";
import { CalendarCheck, CreditCard, MessageCircle } from "lucide-react";
import { siteConfig } from "@/content/config";
import { homeContent } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { RotatingHeroHeadline } from "@/components/ui/RotatingHeroHeadline";
import { HeroBoardMockup } from "@/components/mockups/HeroBoardMockup";

export function HeroSection() {
  const { hero } = homeContent;

  return (
    <section className="w-full bg-paper pt-8 pb-16 lg:pt-12 lg:pb-20 overflow-x-clip">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[46fr_54fr] lg:gap-12">
          {/* Left 46% */}
          <div className="min-w-0">
            {/* 1. Trust Badges */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <div className="inline-flex min-h-10 max-w-full items-center gap-2.5 rounded-full border border-midnight/15 bg-paper pl-2.5 pr-4 py-1.5 text-[12px] sm:text-[13px] font-medium text-midnight shadow-xs">
                <Image
                  src="/brand/whatsapp.png"
                  alt="WhatsApp"
                  width={22}
                  height={22}
                  className="h-[20px] w-[20px] sm:h-[22px] sm:w-[22px] shrink-0 object-contain"
                />
                <span className="leading-tight">Powered by Official WhatsApp Business API</span>
              </div>

              {siteConfig.isMetaBusinessPartner && (
                <div className="inline-flex min-h-10 max-w-full items-center gap-2.5 rounded-full border border-midnight/15 bg-paper pl-2.5 pr-4 py-1.5 text-[12px] sm:text-[13px] font-medium text-nuit shadow-xs">
                  <Image
                    src="/brand/meta.png"
                    alt="Meta"
                    width={22}
                    height={16}
                    className="h-[15px] w-auto shrink-0 object-contain"
                  />
                  <span className="leading-tight">Meta Business Partner</span>
                </div>
              )}
            </div>

            {/* Headline */}
            <RotatingHeroHeadline />

            {/* 2. Subheading */}
            <p className="mt-5 max-w-[52ch] text-[19px] leading-[1.55] text-midnight/80">
              Zbot brings campaigns, chatbots, team inbox and checkout into one
              workspace.{" "}
              <span className="font-medium text-midnight">No code</span> to
              write, and{" "}
              <span className="font-medium text-midnight">no markup</span> on
              Meta&apos;s message fees.
            </p>

            {/* Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Button variant="primary" href={hero.primaryCta.href}>
                {hero.primaryCta.label}
              </Button>
              <Button variant="secondary" href={hero.secondaryCta.href}>
                {hero.secondaryCta.label}
              </Button>
            </div>

            {/* 3. Three Points */}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-midnight/80">
              <span className="inline-flex items-center gap-2">
                <CreditCard className="h-[18px] w-[18px] text-forest shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>No credit card required</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <CalendarCheck className="h-[18px] w-[18px] text-forest shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>7-day free trial</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <MessageCircle className="h-[18px] w-[18px] text-forest shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>WhatsApp support</span>
              </span>
            </div>
          </div>

          {/* Right 54% */}
          <div className="min-w-0">
            <HeroBoardMockup />
          </div>
        </div>
      </Container>
    </section>
  );
}

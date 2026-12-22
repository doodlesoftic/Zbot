import type { Metadata } from "next";
import { homeContent } from "@/content/home";
import { HeroSection } from "@/components/sections/HeroSection";
import { CapabilityRail } from "@/components/sections/CapabilityRail";
import { PlatformPillars } from "@/components/sections/PlatformPillars";
import { FeatureShowcase } from "@/components/sections/FeatureShowcase";
import { AiAssistantSection } from "@/components/sections/AiAssistantSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { IntegrationsSection } from "@/components/sections/IntegrationsSection";
import { SolutionsSection } from "@/components/sections/SolutionsSection";
import { PricingTeaser } from "@/components/sections/PricingTeaser";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ResponsibleMessaging } from "@/components/sections/ResponsibleMessaging";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: homeContent.seo.title,
  description: homeContent.seo.description,
};

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <CapabilityRail />
      <FeatureShowcase />
      <PlatformPillars />
      <AiAssistantSection />
      <HowItWorksSection />
      <IntegrationsSection />
      <SolutionsSection />
      <PricingTeaser />
      <TestimonialsSection />
      <ResponsibleMessaging />
      <FaqSection
        headline={homeContent.faq.headline}
        highlight={homeContent.faq.highlight}
        items={homeContent.faq.items}
      />
      <FinalCta
        headline={homeContent.finalCta.headline}
        sub={homeContent.finalCta.sub}
        primaryCta={homeContent.finalCta.primaryCta}
        secondaryCta={homeContent.finalCta.secondaryCta}
      />
    </main>
  );
}

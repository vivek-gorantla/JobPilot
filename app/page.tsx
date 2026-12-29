import { MotionConfig } from "framer-motion";

import { ScrollProgressBar } from "@/components/marketing/motion-primitives";
import { MarketingNavbar } from "@/components/marketing/navbar";
import { HeroSection } from "@/components/marketing/hero-section";
import { CapabilityStrip } from "@/components/marketing/capability-strip";
import { FeatureStorytelling } from "@/components/marketing/feature-storytelling";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { ProductShowcase } from "@/components/marketing/product-showcase";
import {
  PricingSection,
  AboutSection,
  FinalCtaSection,
} from "@/components/marketing/pricing-about-cta";
import { MarketingFooter } from "@/components/marketing/footer";

export default function HomePage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-cream text-forest">
        <ScrollProgressBar />
        <MarketingNavbar />
        <main className="flex-1">
          <HeroSection />
          <CapabilityStrip />
          <FeatureStorytelling />
          <HowItWorks />
          <ProductShowcase />
          <PricingSection />
          <AboutSection />
          <FinalCtaSection />
        </main>
        <MarketingFooter />
      </div>
    </MotionConfig>
  );
}

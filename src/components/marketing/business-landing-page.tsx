import { ClosingCtaSection, FaqSection } from "./faq-section";
import { DeveloperSection } from "./developer-section";
import { HeroSection } from "./hero-section";
import { LandingAmbient } from "./landing-ambient";
import { LandingReveal } from "./landing-reveal";
import { ProductBentoSection } from "./product-bento-section";
import { SecuritySection } from "./security-section";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

export function BusinessLandingPage() {
  return (
    <div className="landing-root flex min-h-screen flex-col antialiased [text-wrap:pretty]">
      <LandingAmbient />
      <SiteHeader />
      <main className="flex-grow">
        <HeroSection />
        <LandingReveal>
          <ProductBentoSection />
        </LandingReveal>
        <LandingReveal>
          <DeveloperSection />
        </LandingReveal>
        <LandingReveal>
          <SecuritySection />
        </LandingReveal>
        <LandingReveal>
          <FaqSection />
        </LandingReveal>
        <LandingReveal>
          <ClosingCtaSection />
        </LandingReveal>
      </main>
      <SiteFooter />
    </div>
  );
}

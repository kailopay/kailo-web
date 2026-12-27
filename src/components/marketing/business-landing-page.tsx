import { ClosingCtaSection, FaqSection } from "./faq-section";
import { DeveloperSection } from "./developer-section";
import { HeroSection } from "./hero-section";
import { ProductBentoSection } from "./product-bento-section";
import { SecuritySection } from "./security-section";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

export function BusinessLandingPage() {
  return (
    <div className="landing-root flex min-h-screen flex-col antialiased [text-wrap:pretty]">
      <SiteHeader />
      <main className="flex-grow">
        <HeroSection />
        <ProductBentoSection />
        <DeveloperSection />
        <SecuritySection />
        <FaqSection />
        <ClosingCtaSection />
      </main>
      <SiteFooter />
    </div>
  );
}

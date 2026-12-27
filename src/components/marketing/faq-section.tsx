import { faqItems } from "@/content/landing";

import { FaqAccordion } from "./faq-accordion";
import { MarketingButton } from "../ui/marketing-button";

export function FaqSection() {
  return (
    <section className="landing-section">
      <div className="landing-wrap" style={{ display: "flex", flexWrap: "wrap", gap: 48 }}>
        <h2 style={{ flex: "0 1 280px", whiteSpace: "pre-line" }}>
          Frequently{"\n"}asked questions
        </h2>
        <FaqAccordion items={faqItems} />
      </div>
    </section>
  );
}

export function ClosingCtaSection() {
  return (
    <section className="landing-cta landing-section-warm">
      <h2>Build the IDR on-ramp and off-ramp corridor on Stellar.</h2>
      <MarketingButton href="/register?next=/dashboard" size="lg">
        Get Started
      </MarketingButton>
    </section>
  );
}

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
      <div className="landing-cta-glow" aria-hidden="true" />
      <h2>Run the sandbox IDR and XLM corridor.</h2>
      <p className="landing-section-lead">
        Try the Individuals widget, or create an account and open a test key.
      </p>
      <MarketingButton href="/register?next=/dashboard" size="lg">
        Get Started
      </MarketingButton>
    </section>
  );
}

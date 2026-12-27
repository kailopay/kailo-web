import { MarketingButton } from "../ui/marketing-button";

export function DeveloperSection() {
  return (
    <section className="landing-section">
      <div className="landing-wrap landing-dev">
        <div>
          <h2>Built for developers. One endpoint for on-ramp and off-ramp.</h2>
          <p className="landing-section-lead">
            API infrastructure for IDR on-ramp and off-ramp on Stellar.
            Integrate QRIS, bank transfer, and e-wallet checkout with sandbox
            test keys.
          </p>
          <MarketingButton href="/register?next=/dashboard" size="md">
            Get Started
          </MarketingButton>
        </div>
        <div className="landing-code">
          <div className="landing-code-bar">
            <span>POST</span>
            <span>/v1/quotes</span>
          </div>
          <pre>{`{
  "direction": "onramp",
  "currencyIn": "IDR",
  "currencyOut": "XLM",
  "amount": "100000"
}`}</pre>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";

import { MarketingButton } from "../ui/marketing-button";
import { ParallaxStage } from "./parallax-stage";

export function HeroSection() {
  return (
    <section className="landing-hero">
      <div className="landing-kicker">
        <span className="landing-kicker-dot" />
        Sandbox · Stellar Testnet
      </div>
      <h1>IDR to XLM, the way Indonesia already pays.</h1>
      <p>
        One API to buy XLM with Rupiah, or sell XLM back to IDR, using QRIS,
        bank transfer, and e-wallets.
      </p>
      <div className="landing-hero-actions">
        <MarketingButton href="/register?next=/dashboard" size="md">
          Get Started
        </MarketingButton>
        <Link href="/individuals" className="landing-secondary">
          Try Individuals
        </Link>
      </div>

      <ParallaxStage>
        <div className="landing-orb landing-orb-one" />
        <div className="landing-orb landing-orb-two" />
        <div className="landing-layer landing-chip landing-chip-qris">
          QRIS · GoPay · VA
        </div>
        <div className="landing-layer landing-chip landing-chip-xlm">29.60 XLM</div>
        <div className="landing-layer landing-card landing-quote">
          <div className="landing-quote-label">Locked quote · 30s</div>
          <div className="landing-quote-amount">Rp 100.000</div>
          <div className="landing-quote-row">
            <span>You receive</span>
            <strong>29.60 XLM</strong>
          </div>
          <div className="landing-quote-row">
            <span>Network</span>
            <strong>Stellar Testnet</strong>
          </div>
        </div>
        <div className="landing-layer landing-card landing-wallet">
          <div className="landing-wallet-label">Wallet</div>
          <div className="landing-wallet-amount">842.10 XLM</div>
          <div className="landing-quote-row">
            <span>IDR</span>
            <strong>398.470</strong>
          </div>
        </div>
      </ParallaxStage>
    </section>
  );
}

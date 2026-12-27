import { SiteFooter } from "../marketing/site-footer";
import { SiteHeader } from "../marketing/site-header";
import { ParallaxStage } from "../marketing/parallax-stage";
import { RampWidget } from "./ramp-widget";

export function IndividualsPage() {
  return (
    <div className="landing-root flex min-h-screen flex-col antialiased [text-wrap:pretty]">
      <SiteHeader />
      <main className="landing-individuals individuals-ramp-main">
        <div className="landing-individuals-copy">
          <div className="landing-kicker">
            <span className="landing-kicker-dot" />
            Sandbox · Stellar Testnet
          </div>
          <h1>Buy and sell XLM with Rupiah.</h1>
          <p>
            Get a live quote, then continue with QRIS, bank transfer, or an
            e-wallet. No real IDR moves in this sandbox.
          </p>
        </div>
        <ParallaxStage>
          <div className="landing-orb landing-orb-one" />
          <div className="landing-orb landing-orb-two" />
          <div className="landing-layer landing-chip landing-chip-qris">QRIS</div>
          <div className="landing-layer landing-chip landing-chip-xlm">XLM</div>
        </ParallaxStage>
        <RampWidget />
      </main>
      <SiteFooter />
    </div>
  );
}

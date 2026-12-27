import { LandingAmbient } from "../marketing/landing-ambient";
import { LandingReveal } from "../marketing/landing-reveal";
import { SiteFooter } from "../marketing/site-footer";
import { SiteHeader } from "../marketing/site-header";
import { RampWidget } from "./ramp-widget";

const buySteps = [
  {
    step: "01",
    title: "Lock a quote",
    description: "Enter an IDR amount and review the XLM you will receive.",
  },
  {
    step: "02",
    title: "Pay in sandbox",
    description:
      "Add a Stellar testnet account, then complete QRIS or bank transfer.",
  },
  {
    step: "03",
    title: "Receive XLM",
    description: "After payment confirms, XLM arrives on the testnet account.",
  },
] as const;

export function IndividualsPage() {
  return (
    <div className="landing-root flex min-h-screen flex-col antialiased [text-wrap:pretty]">
      <LandingAmbient />
      <SiteHeader />
      <main>
        <div className="landing-individuals individuals-ramp-main">
          <div className="landing-individuals-copy landing-hero-enter">
            <div className="landing-kicker">
              <span className="landing-kicker-dot" />
              Sandbox · Stellar Testnet
            </div>
            <h1>Buy and sell with Rupiah.</h1>
            <p>
              Get a live quote, then continue with QRIS or bank transfer. No
              real IDR moves in this sandbox.
            </p>
          </div>
          <div className="landing-individuals-glow" aria-hidden="true">
            <div className="landing-orb landing-orb-one" />
            <div className="landing-orb landing-orb-two" />
          </div>
          <div className="landing-individuals-widget landing-hero-enter landing-hero-enter-delay-2">
            <RampWidget />
          </div>
        </div>

        <LandingReveal>
          <section className="landing-feature landing-feature-follow">
          <div className="landing-wrap landing-steps">
            <div>
              <h2>Buy in three steps.</h2>
              <p className="landing-section-lead">
                The widget uses the same sandbox corridor as the API. Sell
                reverses it: send XLM, then follow the sandbox payout.
              </p>
              <ol className="landing-step-list">
                {buySteps.map((item) => (
                  <li key={item.step}>
                    <span>{item.step}</span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="landing-scene">
              <div className="landing-scene-bar">
                <span>Individuals widget</span>
                <span>Sandbox</span>
              </div>
              <div className="landing-scene-grid">
                <div className="landing-scene-card">
                  <div className="landing-bento-mock-kicker">You pay</div>
                  <strong>Rp 100.000</strong>
                  <p>Locked quote</p>
                </div>
                <div className="landing-scene-card">
                  <div className="landing-bento-mock-kicker">You receive</div>
                  <strong>29.60 XLM</strong>
                  <p>Stellar Testnet</p>
                </div>
              </div>
              <div className="landing-scene-card landing-scene-sell">
                <div className="landing-bento-mock-kicker">Sell path</div>
                <strong>Send exact XLM</strong>
                <p>Sandbox IDR payout. No real Rupiah moves.</p>
              </div>
            </div>
          </div>
          </section>
        </LandingReveal>
      </main>
      <SiteFooter />
    </div>
  );
}

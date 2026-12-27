import { MarketingButton } from "../ui/marketing-button";

const integrateSteps = [
  {
    step: "01",
    title: "Create a test key",
    description: "Register, turn on Developer Mode, and create a pk_test_ key.",
  },
  {
    step: "02",
    title: "Create an order",
    description:
      "Quote the amount, then open a sandbox on-ramp or off-ramp order.",
  },
  {
    step: "03",
    title: "Follow settlement",
    description:
      "Poll order status or receive signed webhooks, then read the testnet hash.",
  },
] as const;

export function DeveloperSection() {
  return (
    <section className="landing-feature landing-feature-follow">
      <div className="landing-wrap landing-steps">
        <div>
          <h2>Integrate in three steps.</h2>
          <p className="landing-section-lead">
            The API follows the same corridor as the Individuals widget: quote,
            order, then settlement you can inspect.
          </p>
          <ol className="landing-step-list">
            {integrateSteps.map((item) => (
              <li key={item.step}>
                <span>{item.step}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
          <MarketingButton href="/register?next=/dashboard" size="md">
            Get Started
          </MarketingButton>
        </div>

        <div className="landing-scene">
          <div className="landing-scene-bar">
            <span>POST /v1/onramps</span>
            <span>Sandbox</span>
          </div>
          <pre>{`{
  "fiat": { "currency": "IDR", "amount_minor": "100000" },
  "payment_method": "xendit",
  "stellar_destination": { "account": "G...", "memo": null }
}`}</pre>
          <div className="landing-scene-grid">
            <div className="landing-scene-card">
              <div className="landing-bento-mock-kicker">Checkout</div>
              <strong>QRIS or VA</strong>
              <p>Hosted sandbox payment</p>
            </div>
            <div className="landing-scene-card">
              <div className="landing-bento-mock-kicker">Order completed</div>
              <strong>29.60 XLM</strong>
              <p>Stellar Testnet hash stored</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

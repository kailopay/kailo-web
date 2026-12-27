"use client";

import { useState } from "react";

import { MarketingButton } from "../ui/marketing-button";

const integrateSteps = [
  {
    step: "01",
    title: "Create a test key",
    description: "Register, turn on Developer Mode, and create a pk_test_ key.",
    scene: "key",
  },
  {
    step: "02",
    title: "Create an order",
    description:
      "Quote the amount, then open a sandbox on-ramp or off-ramp order.",
    scene: "order",
  },
  {
    step: "03",
    title: "Follow settlement",
    description:
      "Poll order status or receive signed webhooks, then read the testnet hash.",
    scene: "settle",
  },
] as const;

export function DeveloperSection() {
  const [active, setActive] = useState(0);
  const current = integrateSteps[active];

  return (
    <section className="landing-feature landing-feature-follow">
      <div className="landing-wrap landing-steps">
        <div>
          <h2>Integrate in three steps.</h2>
          <p className="landing-section-lead">
            The API follows the same corridor as the Individuals widget: quote,
            order, then settlement you can inspect.
          </p>
          <ol className="landing-step-list landing-step-picker">
            {integrateSteps.map((item, index) => (
              <li key={item.step}>
                <button
                  type="button"
                  className={index === active ? "is-active" : undefined}
                  aria-pressed={index === active}
                  onClick={() => setActive(index)}
                >
                  <span>{item.step}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </button>
              </li>
            ))}
          </ol>
          <MarketingButton href="/register?next=/dashboard" size="md">
            Get Started
          </MarketingButton>
        </div>

        <div className="landing-scene">
          <div className="landing-scene-bar">
            <span>
              {current.scene === "key"
                ? "Developer Mode"
                : current.scene === "order"
                  ? "POST /v1/onramps"
                  : "GET /v1/orders/{id}"}
            </span>
            <span>Sandbox</span>
          </div>
          {current.scene === "key" ? (
            <div className="landing-scene-body">
              <div className="landing-bento-mock-kicker">Test key</div>
              <strong>pk_test_...</strong>
              <p>Create the key after Developer Mode is on. Use it only for sandbox orders.</p>
            </div>
          ) : current.scene === "order" ? (
            <>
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
                  <div className="landing-bento-mock-kicker">Quote</div>
                  <strong>29.60 XLM</strong>
                  <p>Locked before checkout</p>
                </div>
              </div>
            </>
          ) : (
            <div className="landing-scene-grid landing-scene-grid-follow">
              <div className="landing-scene-card">
                <div className="landing-bento-mock-kicker">Order status</div>
                <strong>Completed</strong>
                <p>Webhook or poll returns the same record</p>
              </div>
              <div className="landing-scene-card">
                <div className="landing-bento-mock-kicker">Stellar Testnet</div>
                <strong>Hash stored</strong>
                <p>Read the testnet transaction from the order</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

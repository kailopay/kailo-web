"use client";

import { useState } from "react";

const buyStops = [
  {
    id: "quote",
    step: "01",
    title: "Lock a quote",
    kicker: "Sandbox quote",
    detail: "Enter an IDR amount and review the XLM you will receive.",
    from: "Rp 100.000",
    to: "29.60 XLM",
    note: "The rate stays on the quote until checkout.",
  },
  {
    id: "checkout",
    step: "02",
    title: "Pay on sandbox checkout",
    kicker: "Sandbox checkout",
    detail: "Use QRIS or a virtual account. No real Rupiah moves.",
    from: "QRIS or VA",
    to: "Payment confirmed",
    note: "XLM is released only after that payment confirms.",
  },
  {
    id: "receive",
    step: "03",
    title: "Receive on Stellar testnet",
    kicker: "Stellar Testnet",
    detail: "XLM arrives on the testnet account you provide.",
    from: "Order completed",
    to: "Testnet hash stored",
    note: "The order record keeps the Stellar testnet hash.",
  },
] as const;

export function BuyRoadmap() {
  const [active, setActive] = useState(0);
  const current = buyStops[active];

  return (
    <div className="landing-roadmap">
      <div className="landing-roadmap-track" role="tablist" aria-label="Buy roadmap">
        {buyStops.map((stop, index) => {
          const selected = index === active;
          const reached = index <= active;

          return (
            <button
              key={stop.id}
              type="button"
              role="tab"
              aria-selected={selected}
              className={`landing-roadmap-stop${selected ? " is-active" : ""}${reached ? " is-reached" : ""}`}
              onClick={() => setActive(index)}
            >
              <span className="landing-roadmap-node">{stop.step}</span>
              <strong>{stop.title}</strong>
            </button>
          );
        })}
      </div>

      <div className="landing-roadmap-panel" role="tabpanel">
        <div className="landing-bento-kicker">{current.kicker}</div>
        <h4>{current.title}</h4>
        <p>{current.detail}</p>
        <div className="landing-roadmap-flow">
          <div>
            <span>From</span>
            <strong>{current.from}</strong>
          </div>
          <span className="landing-roadmap-arrow" aria-hidden="true">
            →
          </span>
          <div>
            <span>Then</span>
            <strong>{current.to}</strong>
          </div>
        </div>
        <p className="landing-roadmap-note">{current.note}</p>
      </div>
    </div>
  );
}

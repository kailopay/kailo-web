"use client";

import NumberFlow from "@number-flow/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { TOKEN_META, type RampMode } from "@/content/individuals";
import { useQuotePreview } from "@/lib/kailopay/use-quote-preview";
import {
  formatCrypto,
  formatDecimalInput,
  formatIdr,
  formatIntegerInput,
  parseAmountInput,
  parseIntegerInput,
} from "@/lib/ramp-format";

import { ParallaxStage } from "./parallax-stage";

export function HeroProductStage() {
  const router = useRouter();
  const [mode, setMode] = useState<RampMode>("buy");
  const [payAmount, setPayAmount] = useState("100.000");
  const [error, setError] = useState<string | null>(null);
  const [activeStep, setActiveStep] = useState(0);

  const payNumeric =
    mode === "buy" ? parseIntegerInput(payAmount) : parseAmountInput(payAmount);
  const {
    source,
    loading,
    error: quoteError,
    receiveAmount,
    rateIdr,
  } = useQuotePreview(mode, payNumeric);

  const receiveValue = !payNumeric ? 0 : receiveAmount;

  const displayError =
    error ??
    (quoteError ? "Live quote unavailable. Showing an estimate." : null);

  const quoteStatus = !payNumeric
    ? "Enter an amount"
    : loading
      ? "Fetching quote"
      : source === "api"
        ? "Live quote"
        : "Estimate";

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveStep((step) => (step + 1) % 3);
    }, 2400);

    return () => window.clearInterval(timer);
  }, []);

  function switchMode(next: RampMode) {
    if (next === mode) return;
    setMode(next);
    setPayAmount(next === "buy" ? "100.000" : "30");
    setError(null);
  }

  function handleContinue() {
    if (!payNumeric) {
      setError("Enter an amount to continue.");
      return;
    }
    router.push("/individuals");
  }

  const payToken = mode === "buy" ? TOKEN_META.IDR : TOKEN_META.XLM;
  const receiveToken = mode === "buy" ? TOKEN_META.XLM : TOKEN_META.IDR;
  const receiveLabel = loading
    ? "..."
    : mode === "buy"
      ? `${formatCrypto(receiveValue, 4)} XLM`
      : `Rp ${formatIdr(receiveValue)}`;

  return (
    <ParallaxStage className="landing-hero-stage">
      <div className="landing-orb landing-orb-one" />
      <div className="landing-orb landing-orb-two" />
      <div className="landing-hero-glow" aria-hidden="true" />
      <div className="landing-hero-beam" aria-hidden="true" />

      <form
        className="landing-hero-quote"
        onSubmit={(event) => {
          event.preventDefault();
          handleContinue();
        }}
      >
        <div className="landing-hero-quote-top">
          <div>
            <div className="landing-bento-kicker">Sandbox · Stellar Testnet</div>
            <h2>{mode === "buy" ? "Buy XLM" : "Sell XLM"}</h2>
          </div>
          <div className="landing-hero-tabs" role="tablist" aria-label="Quote direction">
            {(["buy", "sell"] as RampMode[]).map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={mode === tab}
                className={mode === tab ? "is-active" : undefined}
                onClick={() => switchMode(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="landing-hero-pair" aria-hidden="true">
          <span className="landing-hero-pair-token">
            <img src={payToken.icon} alt="" />
            {payToken.symbol}
          </span>
          <span className="landing-hero-pair-track">
            <span className="landing-hero-pair-pulse" />
          </span>
          <span className="landing-hero-pair-token">
            <img src={receiveToken.icon} alt="" />
            {receiveToken.symbol}
          </span>
        </div>

        <div className="landing-hero-amount-well">
          <label>
            <span>You pay</span>
            <div className="landing-hero-amount-row">
              <input
                aria-label="You pay"
                inputMode={mode === "buy" ? "numeric" : "decimal"}
                value={payAmount}
                placeholder="0"
                onChange={(event) => {
                  const raw = event.target.value;
                  setPayAmount(
                    mode === "buy"
                      ? formatIntegerInput(raw)
                      : formatDecimalInput(raw, 7),
                  );
                  setError(null);
                }}
              />
              <span className="landing-hero-token">
                <img src={payToken.icon} alt="" />
                {payToken.symbol}
              </span>
            </div>
          </label>

          <div className="landing-hero-swap-row">
            <button
              type="button"
              className="landing-hero-swap"
              aria-label={mode === "buy" ? "Switch to sell" : "Switch to buy"}
              onClick={() => switchMode(mode === "buy" ? "sell" : "buy")}
            >
              <span aria-hidden="true">↕</span>
            </button>
          </div>

          <label>
            <span>You receive</span>
            <div className="landing-hero-amount-row">
              <strong aria-live="polite" className={loading ? "is-loading" : undefined}>
                {!payNumeric ? (
                  "0"
                ) : loading ? (
                  "..."
                ) : (
                  <NumberFlow
                    locales="id-ID"
                    value={receiveValue}
                    format={
                      mode === "buy"
                        ? { maximumFractionDigits: 4 }
                        : { maximumFractionDigits: 0 }
                    }
                  />
                )}
              </strong>
              <span className="landing-hero-token">
                <img src={receiveToken.icon} alt="" />
                {receiveToken.symbol}
              </span>
            </div>
          </label>
        </div>

        <div className="landing-hero-meta">
          <span>1 XLM ≈ Rp {rateIdr ? formatIdr(Math.round(rateIdr)) : "—"}</span>
          <span className={`landing-hero-status${source === "api" ? " is-live" : ""}`}>
            {quoteStatus}
          </span>
        </div>
        {displayError ? (
          <p className={`landing-hero-error${error ? "" : " is-soft"}`}>{displayError}</p>
        ) : null}
        <button className="landing-hero-continue" type="submit">
          Continue
        </button>
      </form>

      <aside className="landing-hero-order">
        <div className="landing-bento-kicker">Order after this quote</div>
        <h2>{mode === "buy" ? "Pay, then receive XLM." : "Send XLM, then follow payout."}</h2>
        <p>
          {mode === "buy"
            ? "Sandbox checkout confirms the payment before XLM moves on Stellar testnet."
            : "The sell completes only after the exact XLM deposit is verified. No real Rupiah moves."}
        </p>
        <ol className="landing-hero-timeline">
          <li className={activeStep === 0 ? "is-live" : undefined}>
            <span>01</span>
            <div>
              <strong>Quote locked</strong>
              <p>
                {payNumeric
                  ? `${mode === "buy" ? `Rp ${payAmount}` : `${payAmount} XLM`} → ${receiveLabel}`
                  : "Enter an amount to preview the corridor."}
              </p>
            </div>
          </li>
          <li className={activeStep === 1 ? "is-live" : undefined}>
            <span>02</span>
            <div>
              <strong>{mode === "buy" ? "Sandbox checkout" : "Exact deposit"}</strong>
              <p>{mode === "buy" ? "QRIS or virtual account" : "Match amount, account, and network"}</p>
            </div>
          </li>
          <li className={activeStep === 2 ? "is-live" : undefined}>
            <span>03</span>
            <div>
              <strong>{mode === "buy" ? "Stellar Testnet" : "Sandbox IDR payout"}</strong>
              <p>
                {mode === "buy"
                  ? "XLM arrives on the testnet account"
                  : "Payout reference stored on the order"}
              </p>
            </div>
          </li>
        </ol>
      </aside>
    </ParallaxStage>
  );
}

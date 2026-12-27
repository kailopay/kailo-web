import Link from "next/link";

import { HeroProductStage } from "./hero-product-stage";

export function HeroSection() {
  return (
    <section className="landing-hero landing-hero-product">
      <div className="landing-kicker landing-hero-enter">
        <span className="landing-kicker-dot" />
        Sandbox · Stellar Testnet
      </div>
      <h1 className="landing-hero-enter landing-hero-enter-delay-1">
        The IDR and XLM corridor, in one order.
      </h1>
      <p className="landing-hero-enter landing-hero-enter-delay-2">
        See the quote, the sandbox checkout, and the testnet settlement before
        you create an account.
      </p>
      <div className="landing-hero-actions landing-hero-enter landing-hero-enter-delay-3">
        <Link href="/individuals" className="landing-hero-primary">
          Try Individuals
        </Link>
        <Link href="/register?next=/dashboard" className="landing-secondary">
          Get Started
        </Link>
      </div>
      <HeroProductStage />
    </section>
  );
}

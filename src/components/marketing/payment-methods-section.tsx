import { paymentMethodLogos, type PaymentMethodLogo } from "@/content/landing";

import { MarqueeRow } from "../ui/marquee-row";

function PaymentLogo({ name, src }: { name: string; src: string }) {
  return (
    <div className="flex h-16 w-16 flex-none items-center justify-center overflow-hidden rounded-full bg-white shadow-card-soft">
      <img
        src={src}
        alt={name}
        className="block h-[52px] w-[52px] object-contain"
      />
    </div>
  );
}

function rotateLogos<T>(logos: readonly T[], offset: number): T[] {
  if (logos.length === 0) {
    return [];
  }

  const shift = ((offset % logos.length) + logos.length) % logos.length;
  return [...logos.slice(shift), ...logos.slice(0, shift)];
}

function renderLogos(logos: readonly PaymentMethodLogo[]) {
  return logos.map((logo) => <PaymentLogo key={logo.src} {...logo} />);
}

const secondaryRowLogos = rotateLogos(
  paymentMethodLogos,
  Math.floor(paymentMethodLogos.length / 2) + 5,
);

export function PaymentMethodsSection() {
  return (
    <section className="landing-section landing-section-warm" style={{ paddingTop: 56, paddingBottom: 52 }}>
      <div className="landing-wrap">
        <h2>One integration, 30+ Indonesian payment methods</h2>
        <p className="landing-section-lead">
          QRIS, bank transfer, and e-wallets for on-ramp and off-ramp between
          IDR and XLM on Stellar.
        </p>
      </div>

      <div
        style={{
          overflow: "hidden",
          maskImage:
            "linear-gradient(90deg,transparent,#000 9%,#000 91%,transparent)",
          WebkitMaskImage:
            "linear-gradient(90deg,transparent,#000 9%,#000 91%,transparent)",
        }}
      >
        <MarqueeRow direction="left" duration={88}>
          {renderLogos(paymentMethodLogos)}
        </MarqueeRow>

        <MarqueeRow direction="right" duration={124} delay={-42}>
          {renderLogos(secondaryRowLogos)}
        </MarqueeRow>
      </div>
    </section>
  );
}

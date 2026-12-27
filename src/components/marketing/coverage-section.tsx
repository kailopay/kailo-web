import { coverageStats } from "@/content/landing";

import { StatGrid } from "../ui/stat-grid";

export function CoverageSection() {
  return (
    <section className="landing-section" style={{ paddingBottom: 0 }}>
      <div className="landing-wrap">
        <h2>Built for how Indonesia already pays.</h2>
        <p className="landing-section-lead">
          QRIS, bank transfer, and e-wallet checkout for on-ramp and off-ramp on
          Stellar testnet, with sandbox flows you can demo end to end today.
        </p>
      </div>

      <iframe
        src="/coverage-map.html"
        title="Coverage map"
        loading="lazy"
        className="landing-map"
      />

      <div className="landing-wrap" style={{ padding: "0 0 72px" }}>
        <StatGrid items={coverageStats} />
      </div>
    </section>
  );
}

import { securityFeatures } from "@/content/landing";

export function SecuritySection() {
  return (
    <section className="landing-section">
      <div className="landing-wrap">
        <h2>What you can verify today</h2>
        <p className="landing-section-lead">
          Every public flow in this release stays on sandbox checkout and
          Stellar testnet. The order record is the proof.
        </p>
        <div className="landing-grid-4">
          {securityFeatures.map((feature) => (
            <article key={feature.title} className="landing-tile">
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

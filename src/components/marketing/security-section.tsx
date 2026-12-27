import { securityFeatures } from "@/content/landing";

export function SecuritySection() {
  return (
    <section className="landing-section landing-section-warm">
      <div className="landing-wrap">
        <h2>Secure payments</h2>
        <p className="landing-section-lead">
          Sandbox-first flows, verified checkout, and non-custodial settlement
          on Stellar testnet.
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

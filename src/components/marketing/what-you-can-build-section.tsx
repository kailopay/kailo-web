export function WhatYouCanBuildSection() {
  return (
    <section className="landing-section">
      <div className="landing-wrap">
        <h2>What you can build</h2>
        <p className="landing-section-lead">
          The same IDR and XLM corridor, whether you need an API, a drop-in
          widget, or a wallet your users control.
        </p>
        <div className="landing-grid-3">
          <article className="landing-tile">
            <h3>P2P Liquidity API</h3>
            <p>
              On-ramp and off-ramp between IDR and XLM on Stellar, through one
              endpoint.
            </p>
          </article>
          <article className="landing-tile">
            <h3>Widget and SDK</h3>
            <p>
              Drop-in buy and sell flow for the IDR/XLM corridor inside your
              app.
            </p>
          </article>
          <article className="landing-tile">
            <h3>Embedded wallets</h3>
            <p>
              Stellar testnet wallets your users control, funded from their
              first IDR top-up.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

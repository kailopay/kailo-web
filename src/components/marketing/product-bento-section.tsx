export function ProductBentoSection() {
  return (
    <section className="landing-dark">
      <div className="landing-wrap">
        <h2>Three things the corridor does.</h2>
        <p className="landing-section-lead">
          Buy XLM with Rupiah, sell XLM back to IDR, and run the same sandbox
          flow from a test API key.
        </p>
        <div className="landing-bento">
          <article className="landing-bento-tile landing-bento-buy">
            <div className="landing-bento-icon">B</div>
            <h3>Buy XLM</h3>
            <p>
              Lock a quote, pay with QRIS or bank transfer on sandbox checkout,
              then receive XLM on Stellar testnet.
            </p>
            <div className="landing-bento-mock">
              <div className="landing-bento-mock-kicker">Buy order</div>
              <strong>Rp 100.000</strong>
              <div className="landing-bento-row">
                <span>You receive</span>
                <span>29.60 XLM</span>
              </div>
              <div className="landing-bento-row">
                <span>Checkout</span>
                <span>QRIS or VA</span>
              </div>
              <div className="landing-bento-row">
                <span>Network</span>
                <span>Stellar Testnet</span>
              </div>
            </div>
          </article>

          <article className="landing-bento-tile landing-bento-sell">
            <div className="landing-bento-icon">S</div>
            <h3>Sell XLM</h3>
            <p>
              Send the exact XLM amount, then follow the sandbox payout. No real
              IDR moves in this release.
            </p>
            <div className="landing-bento-mock">
              <div className="landing-bento-row">
                <span>Deposit</span>
                <span>29.60 XLM</span>
              </div>
              <div className="landing-bento-row">
                <span>Verified</span>
                <span>Exact amount</span>
              </div>
              <div className="landing-bento-row">
                <span>Payout</span>
                <span>Sandbox IDR</span>
              </div>
            </div>
          </article>

          <article className="landing-bento-tile landing-bento-api">
            <div className="landing-bento-icon">A</div>
            <h3>Developer API</h3>
            <p>
              Create a <code>pk_test_</code> key, open an order, and reconcile
              status, webhooks, and the testnet hash.
            </p>
            <div className="landing-bento-mock">
              <div className="landing-bento-row">
                <span>POST</span>
                <span>/v1/quotes</span>
              </div>
              <div className="landing-bento-row">
                <span>POST</span>
                <span>/v1/onramps</span>
              </div>
              <div className="landing-bento-row">
                <span>GET</span>
                <span>/v1/orders/:id</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

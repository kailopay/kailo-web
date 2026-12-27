export function ProductBentoSection() {
  return (
    <section className="landing-feature">
      <div className="landing-wrap">
        <h2>One corridor, two directions.</h2>
        <p className="landing-section-lead">
          Buy turns Rupiah into XLM. Sell turns XLM back into a sandbox IDR
          payout. Developers run the same orders from a test key.
        </p>
        <div className="landing-bento">
          <article className="landing-bento-tile landing-bento-buy">
            <div className="landing-bento-kicker">Buy</div>
            <h3>Pay in Rupiah, receive XLM.</h3>
            <p>
              The quote locks the rate. Checkout stays on sandbox QRIS or bank
              transfer. XLM is released only after that payment confirms.
            </p>
            <ol className="landing-bento-flow">
              <li>
                <span>01</span>
                <div>
                  <strong>Lock a quote</strong>
                  <p>Enter an IDR amount and review the XLM you will receive.</p>
                </div>
              </li>
              <li>
                <span>02</span>
                <div>
                  <strong>Pay on sandbox checkout</strong>
                  <p>Use QRIS or a virtual account. No real Rupiah moves.</p>
                </div>
              </li>
              <li>
                <span>03</span>
                <div>
                  <strong>Receive on Stellar testnet</strong>
                  <p>XLM arrives on the testnet account you provide.</p>
                </div>
              </li>
            </ol>
            <div className="landing-bento-rail" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          </article>

          <article className="landing-bento-tile landing-bento-sell">
            <div className="landing-bento-kicker">Sell</div>
            <h3>Send XLM, follow the payout.</h3>
            <p>
              A sell completes only after the exact deposit is verified. This
              release records a sandbox IDR payout and does not transfer real
              Rupiah.
            </p>
            <ul className="landing-bento-facts">
              <li>
                <strong>Exact amount</strong>
                <p>The deposit must match the quoted XLM, account, and network.</p>
              </li>
              <li>
                <strong>Sandbox payout</strong>
                <p>The order stores a payout reference after the asset is retired.</p>
              </li>
            </ul>
          </article>

          <article className="landing-bento-tile landing-bento-api">
            <div className="landing-bento-kicker">Developers</div>
            <h3>Same corridor, from a test key.</h3>
            <p>
              Create a <code>pk_test_</code> key and open the same buy or sell
              order. Status, signed webhooks, and the testnet hash stay on the
              order record.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

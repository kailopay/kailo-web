# Individuals ramp

The Individuals ramp lets a visitor enter an IDR or XLM amount, request a quote, and continue into sign-in.

## Sub-features

- `ramp-buy` shows the buy amount step with a default IDR amount.
- `ramp-quote` sends `POST /v1/quotes` with asset code `KXLM`.
- `ramp-continue` opens the sign-in step after a successful quote, and stays on the amount step when the quote fails.
- `ramp-sell` switches the widget to sell XLM.
- `ramp-empty` rejects continue with an empty amount.

## How to get to it (user POV)

- Open `/individuals`.
- Choose the `Individuals` tab on `/`.
- Choose `buy` or `sell`, edit `You pay`, then choose `Continue`.

## Driving it with Playwright

Preconditions:

- The web app is healthy at `http://127.0.0.1:3000`.
- The local API is ready, and the frontend `/readyz` rewrite reaches it.
- `.cursor/skills/verify-kailo-web/scripts/doctor.sh` reports ready.

- **Open buy.** Visit `/individuals`. Run `cd e2e && npx playwright test tests/individuals.spec.ts -g "buy amount continue"`. Heading `Buy XLM` is visible and `You pay` starts at `100.000`.
- **Request a quote.** Change the amount to `150000`. The browser posts `/v1/quotes` with `fiat.amount_minor` `150000` and `asset.code` `KXLM`. If the API returns success, no `.ramp-error-message` is shown. If the API returns an error, `.ramp-error-message` is visible and the widget still shows a receive estimate.
- **Continue.** Choose `Continue`. After a successful quote, heading `Sign in` and the Email field appear. After a failed quote, the quote error stays visible and heading `Buy XLM` remains.
- **Switch to sell.** Choose `sell`. Run `cd e2e && npx playwright test tests/individuals.spec.ts -g "sell tab"`. Heading `Sell XLM` is visible and `You pay` is `30`.
- **Empty amount.** Clear `You pay` and choose `Continue`. Run `cd e2e && npx playwright test tests/individuals.spec.ts -g "empty amount"`. Alert `Enter an amount to continue.` appears and the buy heading remains.
- **Proof.** Run `cd e2e && npx playwright test tests/individuals.spec.ts`. Keep screenshots of the buy step. Keep the sign-in step screenshot only when the quote succeeded.

## Gotchas

- The public API quote contract uses asset code `KXLM`. The widget displays XLM to the user.
- Live quote success needs a working CoinMarketCap key. A dummy key produces HTTP 503 and a visible quote error with a fallback estimate. Continue then refuses to open sign-in, so the sign-in step is unverified until a live quote succeeds.
- Quote requests are debounced. Wait for the `/v1/quotes` response, not a fixed sleep.
- Continue without a verified session stops at sign-in. That is the expected next step.

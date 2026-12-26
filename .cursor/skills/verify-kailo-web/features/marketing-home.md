# Marketing home

Marketing home lets a visitor read the business landing page and move to the Individuals ramp or account registration.

## Sub-features

- `home-open` shows the KailoPay landing headline and audience tabs.
- `home-individuals` opens the Individuals buy widget from the header tab.
- `home-register` opens registration from Get Started.

## How to get to it (user POV)

- Open `/`.
- Choose the `Individuals` tab.
- Choose `Get Started`.

## Driving it with Playwright

Preconditions:

- The web app is healthy at `http://127.0.0.1:3000`.
- `.cursor/skills/verify-kailo-web/scripts/doctor.sh` reports ready.

- **Open home.** Visit the landing page. Run `cd e2e && npx playwright test tests/marketing.spec.ts -g "business landing"`. The banner link `KailoPay home` and the heading `The crypto payment rail for every financial application.` are visible, with `Business`, `Individuals`, and `Get Started`.
- **Open Individuals.** Choose `Individuals`. Run `cd e2e && npx playwright test tests/marketing.spec.ts -g "Individuals tab"`. The URL is `/individuals` and the heading `Buy XLM` is visible.
- **Open registration.** Choose `Get Started`. Run `cd e2e && npx playwright test tests/marketing.spec.ts -g "Get Started"`. The URL includes `/register` and `Create account` is visible.
- **Proof.** Run `cd e2e && npx playwright test tests/marketing.spec.ts`. Keep the screenshots showing the KailoPay logo and the landing headline.

## Gotchas

- The first Next.js compile of `/` or `/individuals` can be slow. Wait for the heading, not a fixed sleep.
- Placeholder marketing links such as Book a demo are disabled. Do not treat them as navigation.

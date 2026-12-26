# Dashboard gate

The dashboard gate keeps signed-out visitors out of `/dashboard` and sends them to sign-in.

## Sub-features

- `dashboard-redirect` redirects an unauthenticated `/dashboard` visit to `/login`.
- `dashboard-next` preserves the intended path in the `next` query.

## How to get to it (user POV)

- Open `/dashboard` while signed out.
- Follow a dashboard bookmark or the post-login `next=/dashboard` flow.

## Driving it with Playwright

Preconditions:

- The web app is healthy at `http://127.0.0.1:3000`.
- The browser has no `kailopay_session` cookie.
- `.cursor/skills/verify-kailo-web/scripts/doctor.sh` reports ready.

- **Open dashboard signed out.** Visit `/dashboard`. Run `cd e2e && npx playwright test tests/dashboard.spec.ts`. The URL becomes `/login?next=%2Fdashboard` and the form `Sign in` button is visible.
- **Proof.** Keep the Playwright screenshot of the sign-in page after the redirect.

## Gotchas

- Middleware validates the session against `API_ORIGIN`. If that still points at the deployed API, local cookies will not match.
- A leftover session cookie from an earlier spec can skip the redirect. Use a fresh browser context.

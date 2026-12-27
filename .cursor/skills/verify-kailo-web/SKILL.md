---
name: verify-kailo-web
description: Drive the KailoPay Next.js app in Chromium with the Playwright e2e suite. Use when verifying frontend behavior, running kailo-web e2e, or proving marketing, Individuals ramp, registration, email verification, or the dashboard auth gate.
---

# Verify KailoPay web

KailoPay web is a Next.js app. Users touch marketing pages, the Individuals buy/sell widget, login/register, and the developer dashboard. The maintained proof path is the Playwright suite in `e2e/`.

The app proxies `/auth/*` and `/v1/*` to the Go API. Local verification must set `API_ORIGIN=http://localhost:8080`. The code default is the deployed API.

The sibling backend lives in `kailo-be`. API-only proof belongs to `verify-kailo-be`.

## Launch

From the `kailo-web` repository root:

```sh
.cursor/skills/verify-kailo-web/scripts/launch.sh
```

If the local API is not ready, launch starts the backend with `kailo-be/.cursor/skills/verify-kailo-be/scripts/launch.sh`. Then it starts `API_ORIGIN=http://localhost:8080 npm run dev -- --port 3000` and waits until `GET /` returns 200.

Ready means the homepage HTML contains the marketing headline `The IDR and XLM corridor` and the frontend `/readyz` rewrite reaches the local API.

Default ports: frontend `3000`, API `8080`. Two stacks cannot share those ports. Launch refuses to start when `3000` is owned by a process this run did not start.

The backend checkout is `../kailo-be` unless `KAILO_BE_ROOT` is set.

State, PIDs, and logs go under `/tmp/kailo-web-verify-$VERIFY_RUN_ID`. The current state directory is recorded in `/tmp/kailo-web-verify-current`.

Teardown:

```sh
.cursor/skills/verify-kailo-web/scripts/cleanup.sh
```

## Doctor

```sh
.cursor/skills/verify-kailo-web/scripts/doctor.sh
```

Doctor is read-only. It checks this run's frontend PID, homepage content, backend `/readyz`, and that the frontend `/readyz` rewrite is talking to the local API. Run doctor first whenever a drive fails. Never drive a frontend this run did not launch. Never point local e2e at `https://kailopay.com` or `https://api.kailopay.com`.

## Drive

Read [features/README.md](features/README.md), then drive the mapped feature.

Full suite:

```sh
.cursor/skills/verify-kailo-web/scripts/drive.sh
```

That command runs `cd e2e && npm run test:e2e` in Chromium.

One feature:

```sh
cd e2e
WEB_BASE_URL=http://localhost:3000 \
VERIFY_WORKER_LOG="$(cat /tmp/kailo-be-verify-current)/worker.log" \
  npx playwright test tests/marketing.spec.ts
```

Prefer ARIA roles and accessible names. The buy/sell tabs are named `buy` and `sell`. Amount entry is the textbox named `You pay`.

## Evidence

Capture the user action and the resulting page.

- UI proof: Playwright screenshot with KailoPay branding visible, plus the assertion output.
- Auth proof: the verify-email card, then the verification success page after opening the console link, then `/dashboard`.
- Quote proof: the browser `POST /v1/quotes` and the resulting receive amount or visible quote error.
- Store artifacts under `/tmp/kailo-verify-artifacts/$VERIFY_RUN_ID/web`. `drive.sh` copies the Playwright report and test-results there.

Exercise the real pages. Do not set the session cookie by hand. Console verification links come from the worker log because `EMAIL_PROVIDER=console` is the local inbox.

Live quote success needs a working CoinMarketCap key on the API. Without it the widget shows a quote error and a fallback estimate. Record that outcome. Do not report a live rate as verified.

Persona KYC, Xendit hosted checkout, and Freighter wallet signing are outside the current mapped features. If a journey needs them, report the unmet precondition.

## Cleanup

```sh
.cursor/skills/verify-kailo-web/scripts/cleanup.sh
```

Cleanup kills only the frontend PID recorded by this run. If this run also started the backend, it then runs the backend cleanup helper. It does not `killall` Node or Next. Proof artifacts stay in the artifact directory named by launch.

## Helpers

All helpers are executable:

```sh
.cursor/skills/verify-kailo-web/scripts/launch.sh
.cursor/skills/verify-kailo-web/scripts/doctor.sh
.cursor/skills/verify-kailo-web/scripts/drive.sh
.cursor/skills/verify-kailo-web/scripts/cleanup.sh
```

# KailoPay web end-to-end suite

Playwright browser suite for the Next.js app in this repository. Specs drive the
real pages a user sees: marketing home, the Individuals buy/sell widget,
registration, email verification, sign-in, and the dashboard auth gate.

The frontend proxies `/auth/*` and `/v1/*` to the Go API. Start the backend
first, including the worker when a spec needs a console verification link.

## Prerequisites

- Node.js 20+
- A running KailoPay API at `API_BASE_URL` (default `http://localhost:8080`)
- The Next.js app at `WEB_BASE_URL` (default `http://localhost:3000`) with
  `API_ORIGIN` pointing at that local API. The app default is the deployed API.
- For the verified sign-in spec: `EMAIL_PROVIDER=console` and the worker log
  path in `VERIFY_WORKER_LOG`

## Setup

```sh
cd e2e
npm install
npx playwright install chromium
cp .env.example .env
```

Start the frontend from the repository root:

```sh
API_ORIGIN=http://localhost:8080 npm run dev
```

Then run:

```sh
npm run test:e2e
```

from `e2e/`, or `npm run test:e2e` from the repository root.

## What it proves

- Public marketing pages render and route to Individuals and registration.
- The Individuals widget accepts an amount, requests a quote, and continues to
  sign-in.
- Registration creates an unverified account and shows the verify-email card.
- A console verification link verifies the email, and sign-in reaches
  `/dashboard`.
- Unauthenticated `/dashboard` redirects to `/login`.

Live quote success also needs a working CoinMarketCap key on the API. Without
it the widget shows the quote error and a fallback estimate; the spec records
that response instead of pretending a live rate arrived.

## Environment

| Variable | Required | Default | Purpose |
| --- | --- | --- | --- |
| `WEB_BASE_URL` | no | `http://localhost:3000` | Frontend under test |
| `API_BASE_URL` | no | `http://localhost:8080` | Backend used by helpers |
| `VERIFY_WORKER_LOG` | no | `/tmp/kailo-worker.log` | Worker log with verification links |

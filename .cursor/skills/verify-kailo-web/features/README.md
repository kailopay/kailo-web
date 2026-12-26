# KailoPay web verification map

This directory is the maintained source for verifying the user-facing behavior of the KailoPay web app. Read this index before driving the app, then use the matching feature file as the recipe.

## Baseline preconditions

- Launch the web app at `http://127.0.0.1:3000` with `API_ORIGIN=http://localhost:8080`.
- Launch the local API and worker from the sibling `kailo-be` checkout.
- Run `.cursor/skills/verify-kailo-web/scripts/doctor.sh` and require the homepage headline and local `/readyz` rewrite.
- Never drive an instance that was not started by this verification run.
- Never drive `https://kailopay.com` as a substitute for the local app.

## Driving conventions

- Start every recipe from the baseline state unless its preconditions say otherwise.
- Prefer ARIA roles and accessible names over CSS selectors or DOM position.
- Treat every command as literal. Keep quoted names and flags unchanged.
- Run browser actions through Playwright in `e2e/`.
- Restore a signed-out browser after a mutation. Do not remove proof artifacts during cleanup.

## Proof and skip reporting

- Capture the user action and the resulting state, not only the final screen.
- UI proof includes a Playwright screenshot with KailoPay branding visible.
- Mutation proof includes a second user-facing view of the stored result, such as the dashboard after verified sign-in.
- Record the feature ID and entry point used with every artifact.
- Report an unreachable path with the attempted command and the unmet precondition.
- Do not report a skipped entry point as verified through a different path.

## Feature entry contract

Each feature file starts with an H1 title and one paragraph describing the user-visible behavior. It then uses exactly four H2 sections in this order.

1. `Sub-features` lists short IDs with one line for each behavior.
2. `How to get to it (user POV)` lists every user entry point.
3. `Driving it with Playwright` starts with `Preconditions:` and uses labeled bullets that pair each user action with an exact command and observable result.
4. `Gotchas` lists traps that can waste or invalidate a verification run.

## Features

- [Marketing home](./marketing-home.md) covers the business landing page and navigation to Individuals and registration.
- [Individuals ramp](./individuals-ramp.md) covers buy/sell amount entry, quote request, and continue to sign-in.
- [Register and verify](./register-and-verify.md) covers account creation, console email verification, and verified sign-in.
- [Dashboard gate](./dashboard-gate.md) covers the unauthenticated redirect to sign-in.

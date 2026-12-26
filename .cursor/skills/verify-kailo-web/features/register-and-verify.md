# Register and verify

Register and verify lets a new user create an account, confirm the email from the console inbox, and sign in to the dashboard.

## Sub-features

- `register-create` submits email and password and shows the verify-email card.
- `register-verify` opens the console verification link and confirms the email.
- `register-signin` signs in with the verified account and reaches `/dashboard`.
- `signin-reject` keeps a wrong password on the sign-in form.

## How to get to it (user POV)

- Choose `Get Started` on `/`.
- Open `/register` or `/login`.
- Open the verification link delivered by the local console email sender.

## Driving it with Playwright

Preconditions:

- The web app is healthy at `http://127.0.0.1:3000`.
- The API and worker are running with `EMAIL_PROVIDER=console`.
- `VERIFY_WORKER_LOG` points at the worker log from this run.
- `.cursor/skills/verify-kailo-web/scripts/doctor.sh` reports ready.

- **Register.** Open `/register?next=/dashboard`, fill Email and Password, and choose `Create account`. Run `cd e2e && npx playwright test tests/auth.spec.ts -g "register asks"`. Heading `Verify your email` appears with the submitted address.
- **Verify email.** Read the latest console link for that address from the worker log and open it. Run `cd e2e && npx playwright test tests/auth.spec.ts -g "console verification"`. The page shows `Your email is verified. You can continue your transaction.`
- **Sign in.** Open `/login?next=/dashboard`, submit the verified credentials, and choose the form `Sign in` button. The URL pathname is `/dashboard` and the `Overview` link is visible. A URL match of `/dashboard` is not enough, because `/login?next=/dashboard` also contains that string.
- **Reject bad password.** Submit an unknown account on `/login`. Run `cd e2e && npx playwright test tests/auth.spec.ts -g "wrong password"`. The URL stays on `/login` and an error message is visible.
- **Proof.** Run `cd e2e && npx playwright test tests/auth.spec.ts`. Keep screenshots of the verify-email card, the verification success page, and the dashboard after sign-in.

## Gotchas

- Registration does not sign the user into the dashboard. Email verification is required.
- The API queues the verification email. The worker must be running or the console link never appears.
- Password minimum on register is 10 characters.
- The login form enables developer mode after a successful verified sign-in, then redirects to `/dashboard`.
- The verification token is single-use. A remount must reuse the first verify request; a second POST returns `invalid or expired token` even after the email was verified.
- The login page has two `Sign in` controls: the tab and the form submit button. Target the form button.

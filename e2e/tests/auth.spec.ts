import { expect, test } from '@playwright/test';
import { waitForVerificationLink } from './helpers/inbox';

function uniqueEmail(): string {
  return `e2e-${Date.now()}-${Math.random().toString(16).slice(2)}@example.com`;
}

test.describe('account registration and sign-in', () => {
  test('register asks the user to verify email before dashboard access', async ({ page }) => {
    const email = uniqueEmail();
    const password = 'longpassword1';

    await page.goto('/register?next=/dashboard');
    await page.getByPlaceholder('Display name (optional)').fill('E2E User');
    await page.getByPlaceholder('Email').fill(email);
    await page.getByPlaceholder('Password').fill(password);
    await page.getByRole('button', { name: 'Create account' }).click();

    await expect(page.getByRole('heading', { name: 'Verify your email' })).toBeVisible();
    await expect(page.getByText(email)).toBeVisible();
  });

  test('console verification link verifies the email and sign-in reaches the dashboard', async ({
    page,
  }) => {
    const email = uniqueEmail();
    const password = 'longpassword1';

    await page.goto('/register?next=/dashboard');
    await page.getByPlaceholder('Email').fill(email);
    await page.getByPlaceholder('Password').fill(password);
    await page.getByRole('button', { name: 'Create account' }).click();
    await expect(page.getByRole('heading', { name: 'Verify your email' })).toBeVisible();

    const link = await waitForVerificationLink(email);
    await page.goto(link);
    await expect(page.getByRole('heading', { name: 'Email verification' })).toBeVisible();
    await expect(page.getByText('Your email is verified. You can continue your transaction.')).toBeVisible();

    await page.goto('/login?next=/dashboard');
    await page.getByPlaceholder('Email').fill(email);
    await page.getByPlaceholder('Password').fill(password);
    await page.locator('form').getByRole('button', { name: 'Sign in' }).click();

    await expect(page).toHaveURL(/\/dashboard$/, { timeout: 30_000 });
    await expect(page.getByRole('link', { name: 'Overview' })).toBeVisible({ timeout: 30_000 });
  });

  test('wrong password stays on the sign-in form', async ({ page }) => {
    await page.goto('/login');
    await page.getByPlaceholder('Email').fill('nobody@example.com');
    await page.getByPlaceholder('Password').fill('wrong-password');
    await page.locator('form').getByRole('button', { name: 'Sign in' }).click();

    await expect(page).toHaveURL(/\/login/);
    await expect(page.locator('form').getByRole('button', { name: 'Sign in' })).toBeVisible();
    await expect(page.locator('form .ramp-error-message')).toBeVisible();
  });
});

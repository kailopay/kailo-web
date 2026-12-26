import { expect, test } from '@playwright/test';

test.describe('dashboard gate', () => {
  test('unauthenticated dashboard redirects to sign in', async ({ page }) => {
    await page.goto('/dashboard');

    await expect(page).toHaveURL(/\/login\?next=%2Fdashboard/);
    await expect(page.locator('form').getByRole('button', { name: 'Sign in' })).toBeVisible();
  });
});

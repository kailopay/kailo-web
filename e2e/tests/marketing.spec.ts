import { expect, test } from '@playwright/test';

test.describe('marketing home', () => {
  test('business landing shows the payment-rail headline and audience tabs', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('banner').getByRole('link', { name: 'KailoPay home' })).toBeVisible();
    await expect(
      page.getByRole('heading', {
        name: 'IDR to XLM, the way Indonesia already pays.',
      }),
    ).toBeVisible();
    await expect(page.getByRole('link', { name: 'Business' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Individuals', exact: true })).toBeVisible();
    await expect(page.getByRole('banner').getByRole('link', { name: 'Get Started' })).toBeVisible();
  });

  test('Individuals tab opens the buy and sell widget', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Individuals', exact: true }).click();

    await expect(page).toHaveURL(/\/individuals$/);
    await expect(page.getByRole('heading', { name: 'Buy XLM' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'You pay' })).toBeVisible();
  });

  test('Get Started opens account registration', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('banner').getByRole('link', { name: 'Get Started' }).click();

    await expect(page).toHaveURL(/\/register/);
    await expect(page.getByRole('button', { name: 'Create account' })).toBeVisible();
  });
});

import { expect, test } from '@playwright/test';

test.describe('individuals ramp', () => {
  test('buy amount continue records the quote outcome', async ({ page }) => {
    await page.goto('/individuals');

    await expect(page.getByRole('heading', { name: 'Buy XLM' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'You pay' })).toHaveValue('100.000');

    const quoteResponse = page.waitForResponse((response) => {
      if (!response.url().includes('/v1/quotes') || response.request().method() !== 'POST') {
        return false;
      }
      const body = response.request().postDataJSON() as {
        fiat?: { amount_minor?: string };
      };
      return body.fiat?.amount_minor === '150000';
    });
    await page.getByRole('textbox', { name: 'You pay' }).fill('150000');
    const quote = await quoteResponse;
    const requestBody = quote.request().postDataJSON() as {
      asset?: { code?: string };
    };
    expect(requestBody.asset?.code).toBe('KXLM');

    if (quote.ok()) {
      await expect(page.locator('.ramp-error-message')).toHaveCount(0);
      await page.getByRole('button', { name: 'Continue' }).click();
      await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
      await expect(page.getByPlaceholder('Email')).toBeVisible();
    } else {
      await expect(page.locator('.ramp-error-message')).toBeVisible();
      await page.getByRole('button', { name: 'Continue' }).click();
      await expect(page.locator('.ramp-error-message')).toBeVisible();
      await expect(page.getByRole('heading', { name: 'Buy XLM' })).toBeVisible();
    }
  });

  test('sell tab switches the pay currency to XLM', async ({ page }) => {
    await page.goto('/individuals');
    await page.getByRole('button', { name: 'sell' }).click();

    await expect(page.getByRole('heading', { name: 'Sell XLM' })).toBeVisible();
    await expect(page.getByText('XLM', { exact: true }).first()).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'You pay' })).toHaveValue('30');
  });

  test('empty amount shows a continue error', async ({ page }) => {
    await page.goto('/individuals');
    await page.getByRole('textbox', { name: 'You pay' }).fill('');
    await page.getByRole('button', { name: 'Continue' }).click();

    await expect(page.locator('.ramp-error-message')).toHaveText('Enter an amount to continue.');
    await expect(page.getByRole('heading', { name: 'Buy XLM' })).toBeVisible();
  });
});

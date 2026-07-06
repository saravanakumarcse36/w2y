import { expect, test } from '@playwright/test';

test.describe('Home page', () => {
  test('renders the headline and primary CTA', async ({ page }) => {
    await page.goto('/');

    await expect(
      page.getByRole('heading', { name: 'Everything you need, one cart' }),
    ).toBeVisible();
    await expect(
      page.getByText('Food, groceries, and electronics — delivered to your saved home address.'),
    ).toBeVisible();
    await expect(page.getByRole('button', { name: 'Start browsing' })).toBeVisible();
  });

  test('has no obvious accessibility violations in heading structure', async ({ page }) => {
    await page.goto('/');

    // Exactly one h1 per page (SEO/accessibility requirement — see docs/SEO_CHECKLIST.md).
    await expect(page.locator('h1')).toHaveCount(1);
  });
});

test.describe('Login page', () => {
  test('renders the login form', async ({ page }) => {
    await page.goto('/login');

    await expect(page).toHaveTitle(/log in/i);
  });
});

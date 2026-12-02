
import { test, expect } from '@playwright/test';

test('DASH-001 - Verify authenticated user can access dashboard', async ({ page }) => {

  await page.goto('/en/dashboard/');

  await expect(page).toHaveURL(/\/en\/dashboard\/$/);

  await expect(
    page.locator('summary').filter({ hasText: 'SU' })
  ).toBeVisible();

});

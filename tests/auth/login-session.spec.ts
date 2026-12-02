
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';

test.describe('Authentication - Security and Session', () => {

  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
  });

  test('AUTH-033 - Access dashboard without logging in', async ({ page }) => {

    // Attempt to access protected dashboard
    await page.goto('/en/dashboard/');

    // Verify unauthenticated access is blocked
    await expect(page).toHaveURL(/\/en\/accounts\/login\/(?:\?.*)?$/);

    await expect(loginPage.signInButton).toBeVisible();

  });

  test('AUTH-035 - Session persists after page refresh', async ({ page }) => {

    await loginPage.navigate();

    await loginPage.login(
      process.env.ADMIN_USERNAME!,
      process.env.ADMIN_PASSWORD!
    );

    await loginPage.verifySuccessfulLogin();

    // Refresh dashboard
    await page.reload();

    // Verify user remains authenticated
    await loginPage.verifySuccessfulLogin();

    await expect(loginPage.profileMenu).toBeVisible();

  });

  test('AUTH-036 - Access dashboard after logout', async ({ page }) => {

    await loginPage.navigate();

    await loginPage.login(
      process.env.ADMIN_USERNAME!,
      process.env.ADMIN_PASSWORD!
    );

    await loginPage.verifySuccessfulLogin();

    // Sign out
    await loginPage.logout();

    // Attempt to access dashboard again
    await page.goto('/en/dashboard/');

    // Verify previous session is no longer valid
    await expect(page).toHaveURL(/\/en\/accounts\/login\/(?:\?.*)?$/);

    await expect(loginPage.signInButton).toBeVisible();

  });

});

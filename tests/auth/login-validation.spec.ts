
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';

test.describe('Authentication - Field Validation', () => {

  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigate();
  });

  test('AUTH-009 - Login with empty username', async () => {

    await loginPage.login('', process.env.ADMIN_PASSWORD!);

    const usernameMissing = await loginPage.usernameInput.evaluate(
      (element: HTMLInputElement) => element.validity.valueMissing
    );

    expect(usernameMissing).toBe(true);

    await loginPage.verifyLoginBlocked();
  });

  test('AUTH-010 - Login with empty password', async () => {

    await loginPage.login(process.env.ADMIN_USERNAME!, '');

    const passwordMissing = await loginPage.passwordInput.evaluate(
      (element: HTMLInputElement) => element.validity.valueMissing
    );

    expect(passwordMissing).toBe(true);

    await loginPage.verifyLoginBlocked();
  });

  test('AUTH-011 - Login with both fields empty', async () => {

    await loginPage.login('', '');

    const usernameMissing = await loginPage.usernameInput.evaluate(
      (element: HTMLInputElement) => element.validity.valueMissing
    );

    const passwordMissing = await loginPage.passwordInput.evaluate(
      (element: HTMLInputElement) => element.validity.valueMissing
    );

    expect(usernameMissing).toBe(true);
    expect(passwordMissing).toBe(true);

    await loginPage.verifyLoginBlocked();
  });

test('AUTH-012 - Login with whitespace-only username', async () => {

  await loginPage.login('   ', process.env.ADMIN_PASSWORD!);

  await expect(loginPage.page.getByText(
    'Login: This field is required.',
    { exact: true }
  )).toBeVisible();

  await loginPage.verifyLoginBlocked();

});

});

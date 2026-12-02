
import { test } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';
import { invalidLoginData } from '../../test-data/login.data';

test.describe('Authentication - Login', () => {

  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {

    loginPage = new LoginPage(page);

    if (!process.env.ADMIN_USERNAME || !process.env.ADMIN_PASSWORD) {
      throw new Error('Login credentials are missing from .env');
    }

    await loginPage.navigate();
  });

  test('AUTH-001 - Login with valid credentials', async () => {

    await loginPage.login(
      process.env.ADMIN_USERNAME!,
      process.env.ADMIN_PASSWORD!
    );

    await loginPage.verifySuccessfulLogin();
  });
test('AUTH-007 - Login using Enter key', async () => {

  await loginPage.loginWithEnter(
    process.env.ADMIN_USERNAME!,
    process.env.ADMIN_PASSWORD!
  );

  await loginPage.verifySuccessfulLogin();

});
  for (const data of invalidLoginData) {

    test(`${data.id} - ${data.scenario}`, async () => {

      await loginPage.login(
        data.username,
        data.password
      );

      await loginPage.verifyFailedLogin();
    });
  }

});

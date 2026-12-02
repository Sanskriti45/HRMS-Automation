
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';

test.describe('Authentication - UI and Usability', () => {

  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigate();
  });

  test('AUTH-024 - Password masked by default', async () => {

    await loginPage.passwordInput.fill('TestPassword123!');

    await expect(loginPage.passwordInput)
      .toHaveAttribute('type', 'password');

  });

  test('AUTH-025 - Show and hide password', async () => {

    await loginPage.passwordInput.fill('TestPassword123!');

    // Show password
    await loginPage.passwordToggleButton.click();

    await expect(loginPage.passwordInput)
      .toHaveAttribute('type', 'text');

    await expect(loginPage.passwordInput)
      .toHaveValue('TestPassword123!');

    // Hide password
    await loginPage.passwordToggleButton.click();

    await expect(loginPage.passwordInput)
      .toHaveAttribute('type', 'password');

    await expect(loginPage.passwordInput)
      .toHaveValue('TestPassword123!');

  });

  test('AUTH-027 - Remember me checkbox selection', async () => {

    // Verify unchecked by default
    await expect(loginPage.rememberMeCheckbox)
      .not.toBeChecked();

    // Select checkbox
    await loginPage.rememberMeCheckbox.check();

    await expect(loginPage.rememberMeCheckbox)
      .toBeChecked();

    // Deselect checkbox
    await loginPage.rememberMeCheckbox.uncheck();

    await expect(loginPage.rememberMeCheckbox)
      .not.toBeChecked();

  });

});

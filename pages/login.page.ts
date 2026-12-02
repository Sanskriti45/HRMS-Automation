
import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {

  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly signInButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;

    this.usernameInput = page.getByRole('textbox', {
      name: 'Username or Email'
    });

    this.passwordInput = page.getByRole('textbox', {
      name: 'Password'
    });

    this.signInButton = page.getByRole('button', {
      name: 'Sign In'
    });

    this.errorMessage = page.getByText(
      'The e-mail address and/or password you specified are not correct.',
      { exact: true }
    );
  }

  async navigate() {
    await this.page.goto('/en/login/');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
  }
async loginWithEnter(username: string, password: string) {
  await this.usernameInput.fill(username);
  await this.passwordInput.fill(password);
  await this.passwordInput.press('Enter');
}
  async verifySuccessfulLogin() {
    await expect(this.page).toHaveURL(/\/en\/dashboard\/$/);
  }

  async verifyFailedLogin() {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.page).toHaveURL(/\/en\/login\/(?:\?.*)?$/);
  }
}

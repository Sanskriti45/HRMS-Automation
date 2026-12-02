
import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {

  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly signInButton: Locator;
  readonly errorMessage: Locator;
  readonly passwordToggleButton: Locator;
  readonly rememberMeCheckbox: Locator;
  readonly profileMenu: Locator;
readonly signOutLink: Locator;
readonly confirmSignOutButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.usernameInput = page.getByRole('textbox', {
      name: 'Username or Email'
    });

     this.passwordInput = page.locator('#login-password');
    this.signInButton = page.getByRole('button', {
      name: 'Sign In'
    });
    this.passwordToggleButton = page.getByRole('button').nth(1);

   this.rememberMeCheckbox = page.getByRole('checkbox', {
      name: 'Remember me'
    });

    this.profileMenu = page.locator('summary').filter({
  hasText: 'SU'
});

this.signOutLink = page.getByRole('link', {
  name: 'Sign Out',
  exact: true
});

this.confirmSignOutButton = page.getByRole('button', {
  name: 'Yes, Sign Out'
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
  async verifyLoginBlocked() {
  await expect(this.page).toHaveURL(/\/en\/login\/(?:\?.*)?$/);
  await expect(this.signInButton).toBeVisible();
}
async logout() {
  await this.profileMenu.click();
  await this.signOutLink.click();
  await this.confirmSignOutButton.click();
}
  async verifyFailedLogin() {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.page).toHaveURL(/\/en\/login\/(?:\?.*)?$/);
  }
}

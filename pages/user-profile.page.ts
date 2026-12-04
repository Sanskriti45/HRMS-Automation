
import { Page, Locator, expect } from '@playwright/test';
import { UserData } from '../test-data/user.data';

export class UserProfilePage {
  readonly page: Page;
  readonly mainContent: Locator;
  readonly viewProfileLink: Locator;

  constructor(page: Page) {
    this.page = page;

    this.mainContent = page.getByRole('main', {
      name: 'Page content',
    });

    this.viewProfileLink = page.getByRole('link', {
      name: 'View Profile',
      exact: true,
    });
  }

  async openUserProfile(email: string) {
    const userRow = this.page.getByRole('row').filter({
      hasText: email,
    });

    await expect(userRow).toBeVisible();

    await userRow.locator('td').nth(7)
      .locator('.ui-btn').click();

    await this.viewProfileLink.click();

    await expect(
      this.mainContent.getByText('Personal Information', {
        exact: true,
      })
    ).toBeVisible();
  }

  async verifyPersonalInformation(user: UserData) {
    await expect(this.mainContent).toContainText(
      `${user.firstName} ${user.lastName}`
    );

    await expect(this.mainContent).toContainText(
      user.email
    );

    await expect(this.mainContent).toContainText(
      user.contactNumber
    );

    await expect(this.mainContent).toContainText(
      user.secondaryContactNumber
    );

    await expect(this.mainContent).toContainText(
      'Unmarried'
    );
  }

  async verifyEmergencyContact(user: UserData) {
    await expect(this.mainContent).toContainText(
      user.emergencyContactName
    );

    await expect(this.mainContent).toContainText(
      user.emergencyContactNumber
    );
  }

  async refreshProfile() {
    await this.page.reload();

    await expect(
      this.mainContent.getByText('Personal Information', {
        exact: true,
      })
    ).toBeVisible();
  }
}

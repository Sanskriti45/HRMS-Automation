
import { Page, Locator, expect } from '@playwright/test';
import { UserData } from '../test-data/user.data';

export class UserCreatePage {
  readonly page: Page;

  // Personal details
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly contactNumberInput: Locator;
  readonly genderDropdown: Locator;
  readonly dateOfBirthInput: Locator;
  readonly maritalStatusDropdown: Locator;

  // Password
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;

  // Additional contact details
  readonly secondaryContactNumberInput: Locator;
  readonly emergencyContactNameInput: Locator;
  readonly emergencyContactNumberInput: Locator;

  // Access flags
  readonly activeCheckbox: Locator;
  readonly staffCheckbox: Locator;
  readonly superuserCheckbox: Locator;

  // Actions
  readonly saveUserButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.firstNameInput = page.getByRole('textbox', {
      name: 'First Name *',
    });

    this.lastNameInput = page.getByRole('textbox', {
      name: 'Last Name *',
    });

    this.emailInput = page.getByRole('textbox', {
      name: 'Email *',
    });

    this.contactNumberInput = page.getByRole('textbox', {
      name: 'Contact Number *',
    });

    this.genderDropdown = page.getByLabel('Gender *');

    this.dateOfBirthInput = page.getByRole('textbox', {
      name: 'Date of Birth',
    });

    this.maritalStatusDropdown = page.getByLabel(
      'Marital Status'
    );

    this.passwordInput = page.getByRole('textbox', {
      name: 'Password *',
      exact: true,
    });

    this.confirmPasswordInput = page.getByRole('textbox', {
      name: 'Confirm Password *',
    });

    this.secondaryContactNumberInput = page.getByRole('textbox', {
      name: 'Secondary Contact Number',
    });

    this.emergencyContactNameInput = page.getByRole('textbox', {
      name: 'Contact Name',
    });

    this.emergencyContactNumberInput = page.getByRole('textbox', {
      name: 'Contact Number',
      exact: true,
    });

    this.activeCheckbox = page.getByRole('checkbox', {
      name: 'Active User can log in',
    });

    this.staffCheckbox = page.getByRole('checkbox', {
      name: 'Staff Can access the admin',
    });

    this.superuserCheckbox = page.getByRole('checkbox', {
      name: 'Superuser Full access to',
    });

    this.saveUserButton = page.getByRole('button', {
      name: 'Save User',
    });

    this.cancelButton = page.getByRole('button', {
      name: 'Cancel',
      exact: true,
    });
  }

  async navigate() {
    await this.page.goto('/en/users/create-user/');
    await expect(this.saveUserButton).toBeVisible();
  }

  async fillMandatoryFields(user: UserData) {
    await this.firstNameInput.fill(user.firstName);
    await this.lastNameInput.fill(user.lastName);
    await this.emailInput.fill(user.email);
    await this.contactNumberInput.fill(user.contactNumber);
    await this.genderDropdown.selectOption(user.gender);
    await this.passwordInput.fill(user.password);
    await this.confirmPasswordInput.fill(user.password);
  }

  async fillDateOfBirth(dateOfBirth: string) {
    await this.dateOfBirthInput.fill(dateOfBirth);
  }

  async fillOptionalFields(user: UserData) {
    await this.fillDateOfBirth(user.dateOfBirth);

    await this.secondaryContactNumberInput.fill(
      user.secondaryContactNumber
    );

    await this.emergencyContactNameInput.fill(
      user.emergencyContactName
    );

    await this.emergencyContactNumberInput.fill(
      user.emergencyContactNumber
    );

await this.page.getByText('Select Marital Status×', {
  exact: true,
}).click();

await this.page.getByRole('option', {
  name: 'Unmarried',
  exact: true,
}).click();

await expect(this.maritalStatusDropdown).toHaveValue(
  user.maritalStatus
);
  }

  async setAccessFlags(user: UserData) {
    await this.activeCheckbox.setChecked(user.active);
    await this.staffCheckbox.setChecked(user.staff);
    await this.superuserCheckbox.setChecked(user.superuser);
  }

  async saveUser() {
    await this.saveUserButton.click();
  }

  async verifyUserCreated(email: string) {
    await expect(this.page).toHaveURL(
      /\/en\/users\/list\/?(?:\?.*)?$/
    );

    const userRow = this.page.getByRole('row').filter({
      hasText: email,
    });

    await expect(userRow).toBeVisible();
  }

  async cancel() {
    await this.cancelButton.click();
  }
}

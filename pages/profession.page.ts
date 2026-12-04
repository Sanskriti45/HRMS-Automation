
import { Page, Locator, expect } from '@playwright/test';
import { ProfessionData } from '../test-data/profession.data';

export class ProfessionPage {
  readonly page: Page;
  readonly hrmsButton: Locator;
  readonly professionsLink: Locator;
  readonly addProfessionButton: Locator;
  readonly nameInput: Locator;
  readonly descriptionInput: Locator;
  readonly minimumSalaryInput: Locator;
  readonly maximumSalaryInput: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.hrmsButton = page.getByRole('button', {
      name: 'HRMS',
      exact: true,
    });

    this.professionsLink = page.getByRole('link', {
      name: 'Professions',
      exact: true,
    });

    this.addProfessionButton = page.getByRole('button', {
      name: 'Add Profession',
    });

    this.nameInput = page.getByRole('textbox', {
      name: 'Profession Name',
    });

    this.descriptionInput = page.getByRole('textbox', {
      name: 'Description',
    });

    this.minimumSalaryInput = page.getByRole('spinbutton', {
      name: 'Minimum Salary',
    });

    this.maximumSalaryInput = page.getByRole('spinbutton', {
      name: 'Maximum Salary',
    });

    this.saveButton = page.getByRole('button', {
      name: 'Save',
      exact: true,
    });
  }

  async navigate() {
    await this.page.goto('/en/dashboard/');
    await this.hrmsButton.click();
    await this.professionsLink.click();

    await expect(this.addProfessionButton).toBeVisible();
  }

  async openCreateForm() {
    await this.addProfessionButton.click();
    await expect(this.nameInput).toBeVisible();
  }

  async fillProfessionDetails(profession: ProfessionData) {
    await this.nameInput.fill(profession.name);
    await this.descriptionInput.fill(profession.description);
    await this.minimumSalaryInput.fill(profession.minimumSalary);
    await this.maximumSalaryInput.fill(profession.maximumSalary);
  }

  async saveProfession() {
    await this.saveButton.click();
  }

  async verifyProfessionCreated(name: string) {
    await expect(this.nameInput).toBeHidden();

    const professionRow = this.page.getByRole('row').filter({
      has: this.page.getByText(name, { exact: true }),
    });

    await expect(professionRow).toBeVisible();
  }

  async createProfession(profession: ProfessionData) {
    await this.openCreateForm();
    await this.fillProfessionDetails(profession);
    await this.saveProfession();
    await this.verifyProfessionCreated(profession.name);
  }
}

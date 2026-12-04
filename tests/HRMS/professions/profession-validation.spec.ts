
import { test, expect } from '@playwright/test';
import { ProfessionPage } from '../../../pages/profession.page';
import { professionData } from '../../../test-data/profession.data';

test.describe('HRMS - Profession Validation', () => {

  let professionPage: ProfessionPage;

  test.beforeEach(async ({ page }) => {
    professionPage = new ProfessionPage(page);
    await professionPage.navigate();
    await professionPage.openCreateForm();
  });

  test('PROF-006 - Prevent duplicate profession creation', async ({ page }) => {

    await professionPage.fillProfessionDetails(professionData[0]);
    await professionPage.saveProfession();

    await expect(
      page.getByText('Profession with this Name already exists.', {
        exact: true,
      })
    ).toBeVisible();

    await expect(professionPage.nameInput).toBeVisible();
  });

  test('PROF-004 - Validate empty mandatory name', async () => {

    await professionPage.saveProfession();

    await expect(professionPage.nameInput).toBeVisible();

    const isInvalid = await professionPage.nameInput.evaluate(
      (element: HTMLInputElement) => element.validity.valueMissing
    );

    expect(isInvalid).toBe(true);
  });

  test('PROF-005 - Prevent minimum salary greater than maximum salary', async () => {

    await professionPage.fillProfessionDetails({
      name: 'Salary Range Validation',
      description: 'Testing invalid salary range.',
      minimumSalary: '80000',
      maximumSalary: '30000',
    });

    await professionPage.saveProfession();

    await expect(professionPage.nameInput).toBeVisible();
  });

  test('PROF-011 - Prevent negative minimum salary', async () => {

    await professionPage.fillProfessionDetails({
      name: 'Minimum Salary Validation',
      description: 'Testing negative minimum salary.',
      minimumSalary: '-5000',
      maximumSalary: '30000',
    });

    await professionPage.saveProfession();

    await expect(professionPage.nameInput).toBeVisible();
  });

  test('PROF-012 - Prevent negative maximum salary', async () => {

    await professionPage.fillProfessionDetails({
      name: 'Maximum Salary Validation',
      description: 'Testing negative maximum salary.',
      minimumSalary: '20000',
      maximumSalary: '-5000',
    });

    await professionPage.saveProfession();

    await expect(professionPage.nameInput).toBeVisible();
  });

  test('PROF-013 - Prevent whitespace-only profession name', async () => {

    await professionPage.fillProfessionDetails({
      name: '   ',
      description: 'Testing whitespace validation.',
      minimumSalary: '20000',
      maximumSalary: '40000',
    });

    await professionPage.saveProfession();

    await expect(professionPage.nameInput).toBeVisible();
  });

});

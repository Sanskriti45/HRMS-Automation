
import { test } from '@playwright/test';
import { ProfessionPage } from '../../../pages/profession.page';
import {
  professionData,
  generateProfessionData,
} from '../../../test-data/profession.data';

test.describe('HRMS - Profession Management', () => {

  let professionPage: ProfessionPage;

  test.beforeEach(async ({ page }) => {
    professionPage = new ProfessionPage(page);
    await professionPage.navigate();
  });

  for (const data of professionData) {

    test(`PROF-001 / PROF-003 - Create ${data.name}`, async () => {

      const profession = generateProfessionData(data);

      await test.step('Open profession creation form', async () => {
        await professionPage.openCreateForm();
      });

      await test.step('Fill profession details', async () => {
        await professionPage.fillProfessionDetails(profession);
      });

      await test.step('Save profession', async () => {
        await professionPage.saveProfession();
      });

      await test.step('Verify profession in listing', async () => {
        await professionPage.verifyProfessionCreated(profession.name);
      });

    });

  }

});

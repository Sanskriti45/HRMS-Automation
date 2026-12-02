
import { test as setup } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import fs from 'node:fs';

const authFile = 'playwright/.auth/admin.json';

setup('Authenticate as admin', async ({ page }) => {

  const loginPage = new LoginPage(page);

  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;

  if (!username || !password) {
    throw new Error('Admin credentials are missing from .env');
  }

  await loginPage.navigate();

  await loginPage.login(username, password);

  await loginPage.verifySuccessfulLogin();

  fs.mkdirSync('playwright/.auth', { recursive: true });

  await page.context().storageState({
    path: authFile,
  });

});

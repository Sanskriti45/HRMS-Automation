
import { test } from '@playwright/test';
import { UserCreatePage } from '../../pages/user-create.page';
import { UserProfilePage } from '../../pages/user-profile.page';
import { generateUserData } from '../../test-data/user.data';

test.describe('User Management - Create User', () => {

  let userCreatePage: UserCreatePage;
  let userProfilePage: UserProfilePage;

  test.beforeEach(async ({ page }) => {
    userCreatePage = new UserCreatePage(page);
    userProfilePage = new UserProfilePage(page);

    await userCreatePage.navigate();
  });

  test('USER-001 / USER-004 - Create user with mandatory fields and verify listing', async () => {

    const user = generateUserData();

    await test.step('Fill mandatory user details', async () => {
      await userCreatePage.fillMandatoryFields(user);
    });

    await test.step('Configure access flags', async () => {
      await userCreatePage.setAccessFlags(user);
    });

    await test.step('Save new user', async () => {
      await userCreatePage.saveUser();
    });

    await test.step('Verify user appears in listing', async () => {
      await userCreatePage.verifyUserCreated(user.email);
    });

  });

  test('USER-002 / USER-010 - Create user with optional details and verify saved profile', async () => {

    const user = generateUserData();

    await test.step('Fill mandatory user details', async () => {
      await userCreatePage.fillMandatoryFields(user);
    });

    await test.step('Fill optional personal and contact details', async () => {
      await userCreatePage.fillOptionalFields(user);
    });

    await test.step('Configure access flags', async () => {
      await userCreatePage.setAccessFlags(user);
    });

    await test.step('Save new user', async () => {
      await userCreatePage.saveUser();
    });

    await test.step('Verify user appears in listing', async () => {
      await userCreatePage.verifyUserCreated(user.email);
    });

    await test.step('Open newly created user profile', async () => {
      await userProfilePage.openUserProfile(user.email);
    });

    await test.step('Verify saved personal information', async () => {
      await userProfilePage.verifyPersonalInformation(user);
    });

    await test.step('Verify saved emergency contact information', async () => {
      await userProfilePage.verifyEmergencyContact(user);
    });

    await test.step('Refresh profile and verify data persistence', async () => {
      await userProfilePage.refreshProfile();

      await userProfilePage.verifyPersonalInformation(user);

      await userProfilePage.verifyEmergencyContact(user);
    });

  });

});

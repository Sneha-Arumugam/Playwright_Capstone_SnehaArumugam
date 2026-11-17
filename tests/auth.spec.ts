import { expect, test } from '../fixtures/testFixtures';
import usersData from '../testdata/users.json';
import { generateUniqueUser } from '../utils/dataGenerator';

test.describe('User Registration, Login, and Logout', () => {
  test('TC01 - Register new user, verify login, logout, and delete account', async ({
    homePage,
    loginSignupPage,
  }) => {
    const newUser = generateUniqueUser('reg');

    await homePage.open();
    await homePage.goToLoginSignup();
    await loginSignupPage.completeRegistration(newUser);
    await homePage.verifyLoggedInAs(newUser.name);

    await homePage.logout();
    await loginSignupPage.verifyUrl(/\/login/);

    await loginSignupPage.login(newUser.email, newUser.password);
    await homePage.verifyLoggedInAs(newUser.name);

    await homePage.deleteAccount();
    await homePage.verifyPageTitle(/automation exercise/i);
  });

  test('TC02 - Login with valid fixture-provisioned user and logout', async ({
    homePage,
    loginSignupPage,
    registeredUser,
  }) => {
    await loginSignupPage.open();
    await loginSignupPage.login(registeredUser.email, registeredUser.password);
    await homePage.verifyLoggedInAs(registeredUser.name);

    await homePage.logout();
    await expect(loginSignupPage.loginButton).toBeVisible();
  });

  for (const data of usersData.invalidLogins) {
    test(`TC03 - Data-driven invalid login: ${data.scenario}`, async ({ loginSignupPage }) => {
      await loginSignupPage.open();
      await loginSignupPage.login(data.email, data.password);
      await expect(loginSignupPage.loginErrorMessage).toHaveText(data.expectedError);
    });
  }
});

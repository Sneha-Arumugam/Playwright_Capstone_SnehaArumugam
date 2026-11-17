import { expect, test } from '../fixtures/testFixtures';

test.describe('Visual Regression Testing', () => {
  test('TC11 - Login page form visual snapshot', async ({ loginSignupPage }) => {
    await loginSignupPage.open();
    const loginForm = loginSignupPage.loginButton.locator('xpath=ancestor::div[contains(@class,"login-form")]');
    await expect(loginForm).toHaveScreenshot('login-form.png');
  });
});

import { test as base } from '@playwright/test';
import { envConfig } from '../config/env.config';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { ContactUsPage } from '../pages/ContactUsPage';
import { HomePage } from '../pages/HomePage';
import { LoginSignupPage } from '../pages/LoginSignupPage';
import { PaymentPage } from '../pages/PaymentPage';
import { ProductsPage } from '../pages/ProductsPage';
import { ApiHelper } from '../utils/apiHelper';
import { GeneratedUser, generateUniqueUser } from '../utils/dataGenerator';
import { enableAdBlocker } from '../utils/networkHelper';

export interface AppFixtures {
  homePage: HomePage;
  loginSignupPage: LoginSignupPage;
  productsPage: ProductsPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  paymentPage: PaymentPage;
  contactUsPage: ContactUsPage;
  apiHelper: ApiHelper;
  registeredUser: GeneratedUser;
}

export const test = base.extend<AppFixtures>({
  page: async ({ page }, use) => {
    if (envConfig.blockAds) {
      await enableAdBlocker(page);
    }
    await use(page);
  },

  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },

  loginSignupPage: async ({ page }, use) => {
    await use(new LoginSignupPage(page));
  },

  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },

  paymentPage: async ({ page }, use) => {
    await use(new PaymentPage(page));
  },

  contactUsPage: async ({ page }, use) => {
    await use(new ContactUsPage(page));
  },

  apiHelper: async ({ request }, use) => {
    await use(new ApiHelper(request));
  },

  /**
   * Provisions a fresh user via API before the test and automatically cleans up
   * the account after the test completes.
   */
  registeredUser: async ({ apiHelper }, use) => {
    const user = generateUniqueUser('fixture');
    await apiHelper.createUserAccount(user);
    await use(user);
    await apiHelper.deleteUserAccount(user.email, user.password).catch(() => undefined);
  },
});

export { expect } from '@playwright/test';

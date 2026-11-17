import { Locator, Page, expect } from '@playwright/test';
import { testConfig } from '../config/test.config';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly heroSlider: Locator;
  readonly loggedInUserText: Locator;
  readonly logoutLink: Locator;
  readonly deleteAccountLink: Locator;
  readonly accountDeletedHeading: Locator;
  readonly continueButton: Locator;

  constructor(page: Page) {
    super(page);
    this.heroSlider = page.locator('#slider-carousel');
    this.loggedInUserText = page.locator('a', { hasText: 'Logged in as' });
    this.logoutLink = page.getByRole('link', { name: /logout/i });
    this.deleteAccountLink = page.getByRole('link', { name: /delete account/i });
    this.accountDeletedHeading = page.locator('[data-qa="account-deleted"]');
    this.continueButton = page.locator('[data-qa="continue-button"]');
  }

  async open(): Promise<void> {
    await this.navigate(testConfig.routes.home);
    await expect(this.heroSlider).toBeVisible();
  }

  async goToLoginSignup(): Promise<void> {
    await this.clickNavLink(/signup \/ login/i);
  }

  async goToProducts(): Promise<void> {
    await this.clickNavLink(/products/i);
  }

  async goToCart(): Promise<void> {
    await this.clickNavLink(/cart/i);
  }

  async goToContactUs(): Promise<void> {
    await this.clickNavLink(/contact us/i);
  }

  async verifyLoggedInAs(username: string): Promise<void> {
    await expect(this.loggedInUserText).toContainText(`Logged in as ${username}`);
  }

  async logout(): Promise<void> {
    await this.logoutLink.click();
  }

  async deleteAccount(): Promise<void> {
    await this.deleteAccountLink.click();
    await expect(this.accountDeletedHeading).toBeVisible();
    await this.continueButton.click();
  }
}

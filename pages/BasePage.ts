import { Locator, Page, expect } from '@playwright/test';

export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  async navigate(path: string): Promise<void> {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
    await this.dismissConsentBannerIfVisible();
  }

  async dismissConsentBannerIfVisible(): Promise<void> {
    const consentButton = this.page.getByRole('button', { name: /consent/i });
    if (await consentButton.isVisible({ timeout: 1500 }).catch(() => false)) {
      await consentButton.click();
    }
  }

  async verifyPageTitle(expectedTitle: string | RegExp): Promise<void> {
    await expect(this.page).toHaveTitle(expectedTitle);
  }

  async verifyUrl(expectedUrl: string | RegExp): Promise<void> {
    await expect(this.page).toHaveURL(expectedUrl);
  }

  protected get navbar(): Locator {
    return this.page.locator('header .shop-menu');
  }

  async clickNavLink(linkText: string | RegExp): Promise<void> {
    await this.navbar.getByRole('link', { name: linkText }).click();
  }
}

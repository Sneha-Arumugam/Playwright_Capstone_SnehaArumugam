import { Locator, Page, expect } from '@playwright/test';
import { testConfig } from '../config/test.config';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly cartTableRows: Locator;
  readonly proceedToCheckoutButton: Locator;
  readonly emptyCartMessage: Locator;
  readonly checkoutModalRegisterLoginLink: Locator;

  constructor(page: Page) {
    super(page);
    this.cartTableRows = page.locator('#cart_info_table tbody tr');
    this.proceedToCheckoutButton = page.locator('a.check_out');
    this.emptyCartMessage = page.locator('#empty_cart');
    this.checkoutModalRegisterLoginLink = page.locator('#checkoutModal a[href="/login"]');
  }

  async open(): Promise<void> {
    await this.navigate(testConfig.routes.cart);
  }

  async verifyProductInCart(productName: string, expectedQuantity?: string): Promise<void> {
    const row = this.cartTableRows.filter({ hasText: productName });
    await expect(row).toBeVisible();
    if (expectedQuantity) {
      await expect(row.locator('.cart_quantity button')).toHaveText(expectedQuantity);
    }
  }

  async removeProductByName(productName: string): Promise<void> {
    const row = this.cartTableRows.filter({ hasText: productName });
    await expect(row).toBeVisible();
    const deleteBtn = row.locator('.cart_quantity_delete');
    await deleteBtn.scrollIntoViewIfNeeded();
    await Promise.all([
      this.page.waitForResponse((res) => res.url().includes('delete_cart') && res.status() === 200),
      deleteBtn.click(),
    ]);
    await expect(row).toBeHidden();
  }

  async proceedToCheckout(): Promise<void> {
    await this.proceedToCheckoutButton.click();
  }
}

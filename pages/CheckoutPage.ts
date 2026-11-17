import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
  readonly deliveryAddressBox: Locator;
  readonly billingAddressBox: Locator;
  readonly orderItemsRows: Locator;
  readonly orderCommentTextarea: Locator;
  readonly placeOrderLink: Locator;

  constructor(page: Page) {
    super(page);
    this.deliveryAddressBox = page.locator('#address_delivery');
    this.billingAddressBox = page.locator('#address_invoice');
    this.orderItemsRows = page.locator('#cart_info tbody tr[id^="product-"]');
    this.orderCommentTextarea = page.locator('textarea[name="message"]');
    this.placeOrderLink = page.getByRole('link', { name: /place order/i });
  }

  async verifyAddressContains(text: string): Promise<void> {
    await expect(this.deliveryAddressBox).toContainText(text);
    await expect(this.billingAddressBox).toContainText(text);
  }

  async verifyOrderContainsProduct(productName: string): Promise<void> {
    const row = this.orderItemsRows.filter({ hasText: productName });
    await expect(row).toBeVisible();
  }

  async placeOrder(comment?: string): Promise<void> {
    if (comment) {
      await this.orderCommentTextarea.fill(comment);
    }
    await this.placeOrderLink.click();
  }
}

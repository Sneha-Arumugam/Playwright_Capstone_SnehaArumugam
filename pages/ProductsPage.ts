import { Locator, Page, expect } from '@playwright/test';
import { testConfig } from '../config/test.config';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly productsHeading: Locator;
  readonly productCards: Locator;
  readonly cartModal: Locator;
  readonly continueShoppingButton: Locator;
  readonly viewCartModalLink: Locator;

  constructor(page: Page) {
    super(page);
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');
    this.productsHeading = page.locator('.features_items h2.title');
    this.productCards = page.locator('.features_items .product-image-wrapper');
    this.cartModal = page.locator('#cartModal');
    this.continueShoppingButton = this.cartModal.getByRole('button', { name: /continue shopping/i });
    this.viewCartModalLink = this.cartModal.getByRole('link', { name: /view cart/i });
  }

  async open(): Promise<void> {
    await this.navigate(testConfig.routes.products);
    await expect(this.productsHeading).toHaveText(/all products/i);
  }

  async searchProduct(keyword: string): Promise<void> {
    await this.searchInput.fill(keyword);
    await this.searchButton.click();
    await expect(this.productsHeading).toHaveText(/searched products/i);
  }

  async addProductToCartByName(productName: string, continueShopping = true): Promise<void> {
    const productCard = this.productCards.filter({
      has: this.page.locator('.productinfo p', { hasText: productName }),
    }).first();

    await expect(productCard).toBeVisible();
    await productCard.scrollIntoViewIfNeeded();
    await productCard.locator('.productinfo .add-to-cart').click();
    await expect(this.cartModal).toBeVisible();

    if (continueShopping) {
      await this.continueShoppingButton.click();
      await expect(this.cartModal).toBeHidden();
    } else {
      await this.viewCartModalLink.click();
    }
  }
}

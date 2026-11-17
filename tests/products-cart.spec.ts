import { expect, test } from '../fixtures/testFixtures';
import productsData from '../testdata/products.json';

test.describe('Product Search and Cart Management', () => {
  for (const query of productsData.searchQueries) {
    test(`TC04 - Data-driven product search for "${query.keyword}"`, async ({ productsPage }) => {
      await productsPage.open();
      await productsPage.searchProduct(query.keyword);

      const count = await productsPage.productCards.count();
      expect(count).toBeGreaterThanOrEqual(query.minExpectedResults);
    });
  }

  test('TC05 - Add products to cart, verify items, and remove product from cart', async ({
    productsPage,
    cartPage,
  }) => {
    const [firstProduct, secondProduct] = productsData.cartProducts;

    await productsPage.open();
    await productsPage.addProductToCartByName(firstProduct.name, true);
    await productsPage.addProductToCartByName(secondProduct.name, false);

    await cartPage.verifyProductInCart(firstProduct.name, String(firstProduct.quantity));
    await cartPage.verifyProductInCart(secondProduct.name, String(secondProduct.quantity));

    await cartPage.removeProductByName(firstProduct.name);
    await cartPage.verifyProductInCart(secondProduct.name, String(secondProduct.quantity));
  });
});

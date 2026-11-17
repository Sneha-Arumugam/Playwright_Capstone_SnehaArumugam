import { test } from '../fixtures/testFixtures';
import paymentData from '../testdata/payment.json';
import productsData from '../testdata/products.json';

test.describe('Checkout Flow and Order Placement', () => {
  test('TC06 - Complete checkout flow and validate order placement', async ({
    homePage,
    loginSignupPage,
    productsPage,
    cartPage,
    checkoutPage,
    paymentPage,
    registeredUser,
  }) => {
    const targetProduct = productsData.cartProducts[0];

    // 1. Login with fixture-provisioned user
    await loginSignupPage.open();
    await loginSignupPage.login(registeredUser.email, registeredUser.password);
    await homePage.verifyLoggedInAs(registeredUser.name);

    // 2. Add product to cart
    await productsPage.open();
    await productsPage.addProductToCartByName(targetProduct.name, false);
    await cartPage.verifyProductInCart(targetProduct.name);

    // 3. Proceed to checkout and validate address & order summary
    await cartPage.proceedToCheckout();
    await checkoutPage.verifyAddressContains(registeredUser.address1);
    await checkoutPage.verifyAddressContains(registeredUser.city);
    await checkoutPage.verifyOrderContainsProduct(targetProduct.name);

    // 4. Place order & submit payment
    await checkoutPage.placeOrder(paymentData.orderComment);
    await paymentPage.submitPayment(paymentData.validCard);
    await paymentPage.verifyOrderConfirmed();
  });
});

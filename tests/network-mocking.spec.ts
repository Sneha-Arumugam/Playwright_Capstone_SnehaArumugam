import { expect, test } from '../fixtures/testFixtures';
import { mockJsonEndpoint } from '../utils/networkHelper';

test.describe('Network Interception and Mocking', () => {
  test('TC08 - Mock API productsList response and verify intercepted payload', async ({ page }) => {
    const mockedPayload = {
      responseCode: 200,
      products: [
        {
          id: 999,
          name: 'Mocked Enterprise Jacket',
          price: 'Rs. 2500',
          brand: 'Perficient QA',
        },
      ],
    };

    await mockJsonEndpoint(page, '**/api/productsList', mockedPayload, 200);
    await page.goto('/');

    const response = await page.evaluate(async () => {
      const res = await fetch('/api/productsList');
      return { status: res.status, body: await res.json() };
    });

    expect(response.status).toBe(200);
    expect(response.body.products[0].name).toBe('Mocked Enterprise Jacket');
  });

  test('TC09 - Simulate 500 server error on searchProduct API', async ({ page }) => {
    await mockJsonEndpoint(
      page,
      '**/api/searchProduct',
      { responseCode: 500, message: 'Simulated Internal Server Error' },
      500
    );

    await page.goto('/');

    const response = await page.evaluate(async () => {
      const res = await fetch('/api/searchProduct', {
        method: 'POST',
        body: new URLSearchParams({ search_product: 'Top' }),
      });
      return { status: res.status, body: await res.json() };
    });

    expect(response.status).toBe(500);
    expect(response.body.message).toBe('Simulated Internal Server Error');
  });
});

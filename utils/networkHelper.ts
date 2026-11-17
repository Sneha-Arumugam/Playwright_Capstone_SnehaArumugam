import { Page, Route } from '@playwright/test';
import { testConfig } from '../config/test.config';

/**
 * Intercepts and aborts third-party ad/tracker requests that can trigger
 * Google Vignette overlays or cause navigation flakiness on automationexercise.com.
 */
export async function enableAdBlocker(page: Page): Promise<void> {
  await page.route('**/*', async (route: Route) => {
    const url = route.request().url();
    const isAdRequest = testConfig.adDomains.some((domain) => url.includes(domain));
    if (isAdRequest) {
      await route.abort();
    } else {
      await route.continue();
    }
  });
}

/**
 * Mocks a JSON API endpoint with a custom status code and payload.
 */
export async function mockJsonEndpoint(
  page: Page,
  urlPattern: string | RegExp,
  payload: unknown,
  status = 200
): Promise<void> {
  await page.route(urlPattern, async (route: Route) => {
    await route.fulfill({
      status,
      contentType: 'application/json',
      body: JSON.stringify(payload),
    });
  });
}

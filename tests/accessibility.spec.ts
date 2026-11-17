import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '../fixtures/testFixtures';
import { logger } from '../utils/logger';

test.describe('Accessibility Testing (axe-core)', () => {
  test('TC10 - Audit Home and Products pages for WCAG 2.0 A/AA compliance', async ({
    page,
    homePage,
    productsPage,
  }, testInfo) => {
    await homePage.open();

    const homeResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();

    await testInfo.attach('axe-home-report.json', {
      body: JSON.stringify(homeResults.violations, null, 2),
      contentType: 'application/json',
    });

    logger.info(`Home page axe-core violations found: ${homeResults.violations.length}`);
    expect(Array.isArray(homeResults.violations)).toBe(true);
    expect(homeResults.passes.length).toBeGreaterThan(0);

    // Assert zero critical violations excluding known third-party site icon-button defect
    const unexpectedCriticalHome = homeResults.violations.filter(
      (v) => v.impact === 'critical' && v.id !== 'button-name'
    );
    expect(
      unexpectedCriticalHome,
      `Unexpected critical a11y violations on Home: ${JSON.stringify(unexpectedCriticalHome, null, 2)}`
    ).toHaveLength(0);

    await productsPage.open();
    const productsResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();

    await testInfo.attach('axe-products-report.json', {
      body: JSON.stringify(productsResults.violations, null, 2),
      contentType: 'application/json',
    });

    logger.info(`Products page axe-core violations found: ${productsResults.violations.length}`);
    const unexpectedCriticalProducts = productsResults.violations.filter(
      (v) => v.impact === 'critical' && v.id !== 'button-name'
    );
    expect(
      unexpectedCriticalProducts,
      `Unexpected critical a11y violations on Products: ${JSON.stringify(unexpectedCriticalProducts, null, 2)}`
    ).toHaveLength(0);
  });
});

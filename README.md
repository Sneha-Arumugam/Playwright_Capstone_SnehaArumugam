# Enterprise E-Commerce Playwright Automation Framework

A scalable, maintainable **Playwright + TypeScript** test automation framework built for [`https://automationexercise.com/`](https://automationexercise.com/), following enterprise QA engineering best practices.

---

## Project Structure

```text
playwright-ecommerce-framework/
├── config/
│   ├── env.config.ts           # Environment variables & runtime configuration
│   └── test.config.ts          # Routes, API endpoints, timeouts, and ad-block domains
├── fixtures/
│   └── testFixtures.ts         # Custom Playwright fixtures (POM injection, ad-blocking, API user lifecycle)
├── pages/
│   ├── BasePage.ts             # Shared navigation, consent handling, and common assertions
│   ├── HomePage.ts             # Home page & authenticated header actions
│   ├── LoginSignupPage.ts      # Login, signup, and full account registration flows
│   ├── ProductsPage.ts         # Product catalog, search, and add-to-cart actions
│   ├── CartPage.ts             # Cart verification, item removal, and checkout navigation
│   ├── CheckoutPage.ts         # Delivery/billing address & order summary validation
│   ├── PaymentPage.ts          # Payment submission & order confirmation
│   └── ContactUsPage.ts        # Contact Us form submission & file upload
├── testdata/
│   ├── users.json              # Invalid login datasets & default user profile
│   ├── products.json           # Search keywords & cart product datasets
│   ├── contact.json            # Contact Us form test data
│   ├── payment.json            # Payment card test data
│   └── sample-attachment.txt   # Sample file for Contact Us upload validation
├── tests/
│   ├── auth.spec.ts            # Registration, login/logout, data-driven invalid login
│   ├── products-cart.spec.ts   # Data-driven product search, add/remove cart items
│   ├── checkout-order.spec.ts  # End-to-end checkout & order placement validation
│   ├── contact-us.spec.ts      # Contact Us form & file upload validation
│   ├── network-mocking.spec.ts # API response mocking & 500 error simulation
│   ├── accessibility.spec.ts   # WCAG 2.0 A/AA audits using @axe-core/playwright
│   └── visual-regression.spec.ts # Component visual snapshot comparison
├── utils/
│   ├── apiHelper.ts            # REST API helper for fast test user setup/teardown
│   ├── dataGenerator.ts        # Unique dynamic user data generation
│   ├── networkHelper.ts        # Ad-blocker & JSON endpoint mocking utilities
│   └── logger.ts               # Structured timestamped logging
├── docs/
│   └── PRESENTATION.md         # Architecture & design decisions presentation outline
├── reports/                    # Generated HTML, JSON, JUnit reports, screenshots, and traces
├── playwright.config.ts        # Cross-browser, reporting, trace, and snapshot configuration
├── tsconfig.json               # Strict TypeScript configuration
└── .env.example                # Environment variable template
```

---

## Key Engineering Practices

1. **Page Object Model (POM)**: Encapsulates page locators and user workflows in `pages/`, keeping test specs clean and readable.
2. **Locator Strategy & Synchronization**: Prioritizes semantic `getByRole()` and stable `[data-qa="..."]` attributes over brittle XPath/CSS chains, paired with Playwright's web-first assertions (`toBeVisible`, `toHaveText`, `toHaveURL`) with zero arbitrary `waitForTimeout` calls.
3. **Custom Fixtures (`fixtures/testFixtures.ts`)**:
   - Injects initialized Page Objects into every test.
   - Automatically enables third-party ad/tracker blocking (`enableAdBlocker`) via `page.route()` to prevent Google Vignette overlays and reduce flakiness.
   - Provides a `registeredUser` fixture that provisions a fresh user via API before the test and deletes it afterward.
4. **Data-Driven Testing**: Externalizes test inputs in `testdata/*.json` and dynamically generates unique user emails per run to support parallel execution.
5. **Network Interception & Mocking**: Demonstrates `page.route()` for both ad-domain abortion and API response/error mocking (`tests/network-mocking.spec.ts`).
6. **Accessibility & Visual Regression**:
   - Integrates `@axe-core/playwright` (`wcag2a`, `wcag2aa`) and attaches violation reports to the Playwright HTML report.
   - Uses `toHaveScreenshot()` with disabled animations and a configurable pixel diff ratio for visual stability.
7. **Cross-Browser & Debugging**: Configured for **Chromium**, **Firefox**, and **WebKit** with `trace: 'on-first-retry'`, `screenshot: 'only-on-failure'`, and `video: 'retain-on-failure'`.

---

## Setup & Execution

```bash
# 1. Install dependencies
npm install

# 2. Install Playwright browsers
npx playwright install

# 3. Copy environment template (optional)
cp .env.example .env

# 4. Run TypeScript type check
npm run typecheck

# 5. Run tests (all browsers or single browser)
npm test
npm run test:chromium
npm run test:firefox
npm run test:webkit

# 6. View HTML execution report
npm run report
```

### Debugging with Trace Viewer

When a test fails on retry, Playwright saves a trace zip under `reports/test-results/`. Open it with:

```bash
npx playwright show-trace reports/test-results/<test-folder>/trace.zip
```

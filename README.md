# Toolshop | Checkout regression suite

[![Playwright](https://github.com/Darlin12/toolshop-playwright/actions/workflows/tests.yml/badge.svg)](https://github.com/Darlin12/toolshop-playwright/actions/workflows/tests.yml)

Nine scenarios exercise [Toolshop](https://practicesoftwaretesting.com/) and its [API](https://api.practicesoftwaretesting.com/api/documentation). Four browser scenarios run in two viewports, yielding 13 executions with the five API checks.

| Spec | Risk covered |
| --- | --- |
| tests/ui/catalog.spec.js | Search opens the correct detail page and reset restores an empty search |
| tests/ui/checkout.spec.js | Quantity changes survive reload, totals match catalog prices and guests reach sign-in |
| tests/api/catalog.spec.js | Detail and list prices agree, unknown products return an empty result |
| tests/api/cart.spec.js | Line identity, separate products and rejected writes |

## Design

Follow the checkout spec into fixtures/shop.js. ShopClient selects in-stock items at runtime. ProductPage and CheckoutPage handle interaction while the spec computes the expected total independently in cents. CatalogPage opens the collapsed filters on mobile. Each cart test creates a fresh guest cart. No orders are placed.

Set BASE_URL and API_URL together for another deployment. A demo catalog reset can invalidate product IDs. A missing quantity currently returns 404 instead of a field validation error. The regression test records that behavior and verifies the cart stays empty.

## Run locally

Use Node.js 22 and npm. Run from the repository root.

```sh
npm ci
npx playwright install --with-deps chromium
npm test
npm run report
```

| Command | Scope |
| --- | --- |
| npm run test:smoke | Critical paths tagged @smoke |
| npm run test:api | HTTP checks without a browser |
| npm run test:ui | Desktop Chromium |
| npm run test:mobile | Pixel 7 emulation in Chromium |
| npx playwright test --last-failed | Reproduce failures from the last run |

## CI and diagnostics

CI runs all five API checks. The public storefront presents Cloudflare verification to hosted browsers, so run browser checks locally with npm test. GitHub Actions runs on pushes, pull requests and manual dispatch. Open the workflow run and download playwright-report within seven days. Extract the archive and run `npx playwright show-report path/to/extracted-folder`. Failed tests retain traces and browser failures include screenshots. One worker limits traffic to the shared demo. No automatic retries mask failures.

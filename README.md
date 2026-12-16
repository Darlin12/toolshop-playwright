# toolshop-playwright

Playwright UI and API tests for cart totals and quantity changes.

## Scenario

The [Toolshop API](https://api.practicesoftwaretesting.com/api/documentation) supplies an available product and its unit price. Chromium opens the matching product on [Toolshop](https://practicesoftwaretesting.com/), adds two units, then changes the quantity to three at checkout. The test calculates totals in integer cents and verifies the cart again after a reload.

The test uses an isolated guest session. It creates no customer accounts and places no orders. A catalog reset during the run can invalidate the selected product ID.

## CI coverage

GitHub-hosted browsers encounter a Cloudflare verification page on the storefront. CI runs the cart API scenario only. It creates a guest cart and checks the saved product, quantity and price. Run npm test locally for both browser and API coverage.

## Run locally

Use Node.js 22 and npm.

```sh
npm ci
npx playwright install --with-deps chromium
npm test
npm run report
```

GitHub Actions runs the suite on pushes, pull requests and manual dispatch. Download the playwright-report artifact from the run and open index.html to inspect individual assertions. Reports expire after seven days.


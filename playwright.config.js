const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 65000,
  expect: { timeout: 10000 },
  workers: 1,
  forbidOnly: !!process.env.CI,
  retries: 0,
  grepInvert: (process.env.BASE_URL || process.env.API_URL) && process.env.ALLOW_CARTS !== '1' ? /@cart/ : undefined,
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ...(process.env.CI ? [['github'], ['junit', { outputFile: 'test-results/junit.xml' }]] : []),
  ],
  use: {
    actionTimeout: 12000,
    navigationTimeout: 30000,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    testIdAttribute: 'data-test',
  },
  projects: [
    {
      name: 'api',
      testDir: './tests/api',
      use: { baseURL: process.env.API_URL || 'https://api.practicesoftwaretesting.com' },
    },
    ...[['chromium', 'Desktop Chrome'], ['mobile', 'Pixel 7']].map(([name, device]) => ({
      name,
      testDir: './tests/ui',
      use: { ...devices[device], baseURL: process.env.BASE_URL || 'https://practicesoftwaretesting.com' },
    })),
  ],
});

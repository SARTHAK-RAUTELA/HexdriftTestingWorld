// AUK23 — Homepage Sticky Buy Button (mobile only). Run: npx playwright test -c auk23.config.js --project="Pixel 5"
const { defineConfig, devices } = require('@playwright/test');
module.exports = defineConfig({
  testDir: './testing',
  testMatch: /auk23-sticky-buy-button\.spec\.js/,
  timeout: 300000,
  retries: 0,
  workers: 1,
  reporter: [['list'], ['json', { outputFile: 'qa-knowledge-base/auk/auk23-results/results.json' }]],
  use: { headless: true, ignoreHTTPSErrors: true, navigationTimeout: 120000, actionTimeout: 30000, screenshot: 'only-on-failure' },
  projects: [
    { name: 'Pixel 5', use: { ...devices['Pixel 5'] } },
    { name: 'iPhone 12', use: { ...devices['iPhone 12'] } },
    { name: 'Galaxy S8 (360)', use: { ...devices['Galaxy S8'] } },
    { name: 'iPhone SE (375)', use: { ...devices['iPhone SE'] } },
    { name: 'Pixel 5 landscape', use: { ...devices['Pixel 5 landscape'] } },
    { name: 'Desktop Chrome (negative)', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
  ],
});

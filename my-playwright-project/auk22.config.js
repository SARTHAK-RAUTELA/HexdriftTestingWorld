// AUK22 — Homepage: Add Buy Card Higher Up. Run ONE project at a time (memory): npx playwright test -c auk22.config.js --project="Desktop Chrome"
const { defineConfig, devices } = require('@playwright/test');
module.exports = defineConfig({
  testDir: './testing',
  testMatch: /auk22-buy-card-higher\.spec\.js/,
  timeout: 240000,
  retries: 0,
  workers: 1,
  reporter: [['list'], ['json', { outputFile: 'qa-knowledge-base/auk/auk22-results/results.json' }]],
  use: { headless: true, ignoreHTTPSErrors: true, navigationTimeout: 90000, actionTimeout: 30000, screenshot: 'only-on-failure' },
  projects: [
    { name: 'Desktop Chrome', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'Desktop Edge', use: { ...devices['Desktop Edge'], channel: 'msedge', viewport: { width: 1440, height: 900 } } },
    { name: 'Desktop Firefox', use: { ...devices['Desktop Firefox'], viewport: { width: 1440, height: 900 } } },
    { name: 'Desktop Safari', use: { ...devices['Desktop Safari'], viewport: { width: 1440, height: 900 } } },
    { name: 'Tablet 1024', use: { ...devices['Desktop Chrome'], viewport: { width: 1024, height: 768 } } },
    { name: 'Pixel 5', use: { ...devices['Pixel 5'] } },
    { name: 'iPhone 12', use: { ...devices['iPhone 12'] } },
  ],
});

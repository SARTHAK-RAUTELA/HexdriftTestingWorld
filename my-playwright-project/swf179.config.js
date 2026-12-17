// SWF179 — PIG Donation Matching V2. Run ONE project at a time (memory):
//   npx playwright test -c swf179.config.js --project="Chrome Desktop"
const { defineConfig, devices } = require('@playwright/test');
const desk = { width: 1440, height: 900 };
module.exports = defineConfig({
  testDir: './testing',
  testMatch: /swf179-donation-matching-v2\.spec\.js/,
  timeout: 180000,
  retries: 0,
  workers: 2,
  reporter: [['list'], ['json', { outputFile: 'qa-knowledge-base/pet-insurance-gurus/swf179-results/' + (process.env.SWF179_OUT || 'results') + '.json' }]],
  use: { headless: true, ignoreHTTPSErrors: true, navigationTimeout: 90000, actionTimeout: 30000 },
  projects: [
    { name: 'Chrome Desktop', use: { ...devices['Desktop Chrome'], channel: 'chrome', viewport: desk } },
    { name: 'Safari Desktop', use: { ...devices['Desktop Safari'], viewport: desk } },
    { name: 'Mobile Chrome (Pixel 5)', use: { ...devices['Pixel 5'] } },
    { name: 'Mobile Safari (iPhone 12)', use: { ...devices['iPhone 12'] } },
  ],
});

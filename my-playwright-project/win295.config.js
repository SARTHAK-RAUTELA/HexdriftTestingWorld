// WIN295 — WinkBeds Targeted Offer V3 (Exit Intent). Run ONE project at a time (memory):
//   npx playwright test -c win295.config.js --project="Chrome Desktop"
const { defineConfig, devices } = require('@playwright/test');
const desk = { width: 1440, height: 900 };
module.exports = defineConfig({
  testDir: './testing',
  testMatch: /win295-exit-intent-offer\.spec\.js/,
  timeout: 240000,
  retries: 0,
  workers: 1,
  reporter: [['list']],
  use: { headless: true, ignoreHTTPSErrors: true, navigationTimeout: 120000, actionTimeout: 30000 },
  projects: [
    { name: 'Chrome Desktop', use: { ...devices['Desktop Chrome'], channel: 'chrome', viewport: desk } },
    { name: 'Edge Desktop', use: { ...devices['Desktop Edge'], channel: 'msedge', viewport: desk } },
    { name: 'Firefox Desktop', use: { ...devices['Desktop Firefox'], viewport: desk } },
    { name: 'Safari Desktop', use: { ...devices['Desktop Safari'], viewport: desk } },
    { name: 'Mobile Chrome (Pixel 5)', use: { ...devices['Pixel 5'] } },
    { name: 'Mobile Safari (iPhone 12)', use: { ...devices['iPhone 12'] } },
  ],
});

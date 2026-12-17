// PAY26 — pay.com.au Getting Started Modal V3 (mobile only). Run ONE project at a time (memory):
//   PAY26_OUT=pixel5 npx playwright test -c pay26.config.js --project="Mobile Chrome (Pixel 5)"
const { defineConfig, devices } = require('@playwright/test');
module.exports = defineConfig({
  testDir: './testing',
  testMatch: /pay26-getting-started-modal-v3\.spec\.js/,
  timeout: 120000,
  retries: 0,
  workers: 3,
  reporter: [['list'], ['json', { outputFile: 'qa-knowledge-base/pay-com-au/pay26-results/' + (process.env.PAY26_OUT || 'results') + '.json' }]],
  use: { headless: true, ignoreHTTPSErrors: true, navigationTimeout: 90000, actionTimeout: 30000 },
  projects: [
    { name: 'Mobile Chrome (Pixel 5)', use: { ...devices['Pixel 5'] } },
    { name: 'Mobile Safari (iPhone 12)', use: { ...devices['iPhone 12'] } },
  ],
});

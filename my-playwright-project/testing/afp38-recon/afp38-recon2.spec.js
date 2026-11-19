// AFP38 recon 2: login (env creds) → header cart → dump cart DOM. Never clicks Check-Out.
const { test } = require('@playwright/test');
const fs = require('fs'); const path = require('path');
const R = require('./afp38-shared');
test('recon2', async ({ page }) => {
  test.setTimeout(300000);
  const arm = process.env.AFP38_ARM || 'variation';
  await R.login(page, arm);
  await page.goto(R.EWEB + '?_vis_preview_data=' + R.PD[arm], { waitUntil: 'domcontentloaded' }); await page.waitForTimeout(4000);
  await page.screenshot({ path: path.join(__dirname, `${arm}-03-eweb-loggedin.png`) });
  const links = await page.evaluate(() => [...document.querySelectorAll('a')].filter(a => /cart|AFPCDE|Shopping/i.test((a.href || '') + (a.innerHTML || '') + (a.title || ''))).map(a => ({ href: a.getAttribute('href'), title: a.title, text: a.textContent.trim().slice(0, 30), aria: a.getAttribute('aria-label') })));
  fs.writeFileSync(path.join(__dirname, `${arm}-cartlinks.json`), JSON.stringify({ url: page.url(), links }, null, 1));
});

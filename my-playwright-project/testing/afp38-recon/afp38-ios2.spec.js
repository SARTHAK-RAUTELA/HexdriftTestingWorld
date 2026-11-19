// AFP38 iOS 2: what overflows the iPhone viewport (both arms) + names of other live VWO experiments on the cart.
const { test } = require('@playwright/test');
const fs = require('fs'); const path = require('path');
const R = require('./afp38-shared');
for (const arm of ['variation', 'control']) {
  test(`ios2 ${arm}`, async ({ page }) => {
    test.setTimeout(600000);
    await R.login(page, arm);
    await R.addWebinar(page);
    const d = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - innerWidth,
      wide: [...document.querySelectorAll('body *')].filter(e => e.getBoundingClientRect().right > innerWidth + 0.5 && e.getBoundingClientRect().width > 0).slice(0, 8).map(e => e.tagName + '.' + String(e.className).slice(0, 40) + ' right=' + Math.round(e.getBoundingClientRect().right) + ' w=' + Math.round(e.getBoundingClientRect().width)),
    }));
    fs.writeFileSync(path.join(__dirname, `ios2-${arm}.json`), JSON.stringify(d, null, 1));
  });
}
test('live experiments on cart (no preview)', async ({ page }) => {
  test.setTimeout(600000);
  if (!process.env.AFP38_EMAIL) throw new Error('env');
  page.on('dialog', d => d.dismiss().catch(() => {}));
  await page.goto(R.EWEB + 'DynamicPage.aspx?webcode=LoginRequired&Site=afp', { waitUntil: 'domcontentloaded' });
  await page.locator('input[id$="_txtEmail"]').fill(process.env.AFP38_EMAIL);
  await page.locator('input[id$="_txtPassword"]').fill(process.env.AFP38_PASS);
  await page.addStyleTag({ content: '#vwo-debugger{display:none!important}' }).catch(() => {});
  await Promise.all([page.waitForLoadState('domcontentloaded'), page.locator('#btnContinue').evaluate(b => b.click())]);
  await page.waitForTimeout(5000);
  await R.addWebinar(page);
  const d = await page.evaluate(() => Object.keys(window._vwo_exp || {}).map(k => ({ id: k, name: window._vwo_exp[k].name, status: window._vwo_exp[k].status, combo: window._vwo_exp[k].combination_chosen, type: window._vwo_exp[k].type })));
  fs.writeFileSync(path.join(__dirname, 'live-exps.json'), JSON.stringify(d, null, 1));
});

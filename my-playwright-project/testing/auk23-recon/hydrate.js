// AUK23 hydrate: realistic user — load, read hero, scroll slowly; log when ATC hydrates + whether CTA ever appears
const { chromium, devices } = require('@playwright/test');
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ ...devices['Pixel 5'] });
  await ctx.route(/convertexperiments\.com\/v1\/js\//, async route => {
    const res = await route.fetch(); let body = await res.text();
    body = body.replace(/"device":\{[^}]*\}/, '"device":{"mobile":true,"tablet":false,"desktop":false}');
    await route.fulfill({ response: res, body });
  });
  const page = await ctx.newPage();
  await page.goto('https://www.auk.com/?country=US', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForTimeout(2500);
  await page.goto('https://www.auk.com/?cro_mode=qa&_conv_eforce=100053232.1000258252', { waitUntil: 'domcontentloaded', timeout: 90000 });
  const t0 = Date.now();
  const st = async () => page.evaluate(() => ({ y: Math.round(scrollY), atc: !!document.querySelector('.main-content .bg-main-bg [data-testid="add-to-cart"]'), cta: !!document.querySelector('.cre-t-23-cta'), buybox: !!document.querySelector('[data-testid="variant-group-Color"]'), conv: Object.keys(window.convert.currentData.experiences).includes('100053232') }));
  await page.waitForTimeout(6000); console.log('after dcl+6s', JSON.stringify(await st()));
  await page.waitForTimeout(3000);
  // user scrolls past hero slowly: 150px every 400ms down to 6000px (~16s)
  for (let y = 0; y <= 6000; y += 150) { await page.mouse.wheel(0, 150); await page.waitForTimeout(400); if (y % 1500 === 0) console.log(((Date.now() - t0) / 1000).toFixed(1) + 's', JSON.stringify(await st())); }
  await page.waitForTimeout(3000);
  console.log('at ~6000 after', ((Date.now() - t0) / 1000).toFixed(1) + 's', JSON.stringify(await st()));
  // now jump near the buy box
  await page.evaluate(() => scrollTo(0, 16000)); await page.waitForTimeout(3000);
  console.log('near buybox', JSON.stringify(await st()));
  await page.evaluate(() => scrollTo(0, 3000)); await page.waitForTimeout(2000);
  console.log('back up', JSON.stringify(await st()));
  await browser.close();
})();

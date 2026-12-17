// AUK23 recon 4: find Convert script + its device detection logic
const { chromium, devices } = require('@playwright/test');
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ ...devices['Pixel 5'] });
  const page = await ctx.newPage();
  const urls = [];
  page.on('request', r => { if (/convert/i.test(r.url())) urls.push(r.url() + ' | ch-mobile=' + r.headers()['sec-ch-ua-mobile'] + ' ua=' + (r.headers()['user-agent'] || '').slice(0, 60)); });
  await page.goto('https://www.auk.com/?country=US&cro_mode=qa', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(6000);
  console.log(urls.slice(0, 8).join('\n'));
  const r = await page.evaluate(() => JSON.stringify({ def: window.convert.getDefaultSegments && window.convert.getDefaultSegments(), vis: window.convert.getVisitorSegments && window.convert.getVisitorSegments() }));
  console.log(r);
  await browser.close();
})();

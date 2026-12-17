// AUK23 recon 5: check device field in the Convert bundle as served to Playwright
const { chromium, devices } = require('@playwright/test');
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ ...devices['Pixel 5'], extraHTTPHeaders: { 'sec-ch-ua-platform': '"Android"' } });
  const page = await ctx.newPage();
  page.on('response', async r => {
    if (/convertexperiments\.com\/v1\/js/.test(r.url())) {
      const req = r.request();
      const h = await req.allHeaders();
      let body = ''; try { body = await r.text(); } catch (e) { body = 'ERR ' + e.message; }
      console.log(JSON.stringify(h), r.url(), r.status(), 'fromSW=' + r.fromServiceWorker(), '\nUA=' + h['user-agent'], '\nDEVICE=' + (body.match(/"device":\{[^}]*\}/) || ['none'])[0]);
    }
  });
  await page.goto('https://www.auk.com/?country=US&cro_mode=qa', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(6000);
  await browser.close();
})();

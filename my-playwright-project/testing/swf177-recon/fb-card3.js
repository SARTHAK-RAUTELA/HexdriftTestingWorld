// SWF177 feedback: card #3 (Fetch) vertical centring + area above #1, V2 1440
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  for (const w of [1440, 1280]) {
  const page = await b.newPage({ viewport: { width: w, height: 900 } });
  await page.goto('https://petinsurancegurus.com/?cro_mode=qa&_conv_eforce=100053185.1000258162', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForSelector('.plan-box', { state: 'attached', timeout: 60000 }); await page.waitForTimeout(12000);
  const cards = page.locator('.plan-repeater[data-unique="comparison-table"] > [data-unique^="outbound-partner-clicks-"]');
  await cards.nth(2).scrollIntoViewIfNeeded(); await page.waitForTimeout(1500); await cards.nth(2).screenshot({ timeout: 60000, path: `swf177-recon/out/fb-v2-card3-${w}.png` });
  const top = await page.locator('.quote-container').first().boundingBox();
  await page.screenshot({ path: `swf177-recon/out/fb-v2-gap-${w}.png`, clip: { x: 0, y: top.y - 120, width: w, height: 400 }, fullPage: true });
  await page.close(); }
  await b.close();
})();

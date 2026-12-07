// SWF177 feedback: card 1+3 screenshots at 1536 (V2)
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const page = await b.newPage({ viewport: { width: 1536, height: 900 } });
  await page.goto('https://petinsurancegurus.com/?cro_mode=qa&_conv_eforce=100053185.1000258162', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForSelector('.plan-box', { state: 'attached', timeout: 60000 }); await page.waitForTimeout(12000);
  const r = page.locator('.plan-repeater[data-unique="comparison-table"]').first();
  await r.scrollIntoViewIfNeeded(); await page.waitForTimeout(1500);
  const bb = await r.boundingBox(); const scrollFix = await page.evaluate(() => scrollY);
  await page.screenshot({ path: 'swf177-recon/out/fb-v2-1536-top.png', clip: { x: 0, y: bb.y + scrollFix - 120, width: 1536, height: 1100 }, fullPage: true, timeout: 60000 });
  await b.close();
})();

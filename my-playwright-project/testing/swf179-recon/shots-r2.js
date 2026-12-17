// R2 evidence screenshots: header crops at key widths, deployed CSS only
const { chromium, devices } = require('@playwright/test');
const ARMS = { C: '1000258324', V1: '1000258325', V4: '1000258328' };
const SH = [['V4', 1080, 'desk'], ['V4', 1024, 'desk'], ['C', 1080, 'desk'], ['V4', 390, 'mob'], ['V4', 375, 'mob'], ['V1', 390, 'mob'], ['V1', 320, 'mob'], ['V4', 320, 'mob']];
(async () => {
  const b = await chromium.launch();
  for (const [arm, w, kind] of SH) {
    const ctx = await b.newContext(kind === 'mob' ? { ...devices['iPhone 12'], viewport: { width: w, height: 800 } } : { viewport: { width: w, height: 900 } });
    const p = await ctx.newPage();
    await p.goto(`https://petinsurancegurus.com/?utm_campaign=Cro179mode&_conv_eforce=100053265.${ARMS[arm]}`, { waitUntil: 'domcontentloaded', timeout: 90000 });
    await p.waitForSelector('.cre-t-179-vetApprovedLink', { state: 'attached', timeout: 30000 }); await p.waitForTimeout(3000);
    const sw = await p.evaluate(() => document.documentElement.scrollWidth);
    await p.screenshot({ path: `qa-knowledge-base/pet-insurance-gurus/swf179-screenshots/r2-${arm}-${w}.png`, clip: { x: 0, y: 0, width: Math.max(w, sw), height: kind === 'mob' ? 130 : 120 } });
    console.log(arm, w, 'scrollWidth', sw);
    await ctx.close();
  }
  await b.close();
})();

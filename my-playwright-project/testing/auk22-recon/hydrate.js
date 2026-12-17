// AUK22 hydrate: how does the Buy Box render, and does the moved section ever get its content?
// node testing/auk22-recon/hydrate.js [variation|control] [width] [height] [mode: wheel|jump] [blockMp4: 1|0]
const { chromium } = require('@playwright/test');
const arm = process.argv[2] || 'variation';
const W = +(process.argv[3] || 1440), H = +(process.argv[4] || 900);
const mode = process.argv[5] || 'wheel';
const blockMp4 = (process.argv[6] || '1') === '1';
const URLS = {
  control: 'https://www.auk.com/?cro_mode=qa&_conv_eforce=100053237.1000258262',
  variation: 'https://www.auk.com/?cro_mode=qa&_conv_eforce=100053237.1000258263',
};
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: W, height: H } });
  if (blockMp4) await ctx.route(/\.mp4(\?|$)/, r => r.abort());
  const page = await ctx.newPage();
  await page.goto('https://www.auk.com/?country=US', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForTimeout(2500);
  await page.goto(URLS[arm], { waitUntil: 'domcontentloaded', timeout: 90000 });
  const t0 = Date.now();
  const st = () => page.evaluate(() => {
    const ps = document.querySelector('.shopify-section.ProductBlock');
    const b = document.querySelector('#auk-mini-2');
    return { t: 0, y: Math.round(scrollY), active: document.body.classList.contains('cre-t-22-auk'), atTop: !!(ps && ps.classList.contains('cre-t-22-auk-at-top')),
      kids: ps ? ps.children.length : -1, h: ps ? Math.round(ps.getBoundingClientRect().height) : -1, block: !!b, atc: !!(ps && ps.querySelector('[data-testid="add-to-cart"]')) };
  });
  const log = async label => { const s = await st(); s.t = ((Date.now() - t0) / 1000).toFixed(1); console.log(label, JSON.stringify(s)); return s; };
  await page.waitForTimeout(1500);
  console.log('PS HTML', await page.evaluate(() => { const ps = document.querySelector('.shopify-section.ProductBlock'); return ps ? ps.outerHTML.slice(0, 1500) : null; }));
  await log('load+1.5s');
  if (mode === 'wheel') {
    await page.mouse.move(W / 2, H / 2);
    for (let i = 0; i < 80; i++) { await page.mouse.wheel(0, 120); await page.waitForTimeout(250); const s = await st(); if (s.active) break; }
  } else {
    await page.evaluate(() => scrollTo({ top: 7600, behavior: 'instant' }));
  }
  await log('activated?');
  for (let i = 0; i < 8; i++) { await page.mouse.wheel(0, 120); await page.waitForTimeout(500); await log('wheel+' + (i + 1)); }
  await page.waitForTimeout(6000);
  await log('wait 6s');
  await page.evaluate(() => scrollTo({ top: document.documentElement.scrollHeight - 2500, behavior: 'instant' }));
  await page.waitForTimeout(3000);
  await log('near bottom');
  await page.evaluate(() => scrollTo({ top: 7400, behavior: 'instant' }));
  await page.waitForTimeout(500); await page.mouse.wheel(0, 200); await page.waitForTimeout(2500);
  await log('back at target');
  await browser.close();
})();

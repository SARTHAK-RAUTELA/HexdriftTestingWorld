// Recon 3: why is the variation not applied? dump Convert runtime state per URL form
const { chromium } = require('@playwright/test');
const urls = [
  'https://www.travelfullyinsured.com/?cro_mode=qa&utm_campaign=Cro170mode&_conv_eforce=100053139.1000258059',
  'https://www.travelfullyinsured.com/?utm_campaign=Cro170mode&_conv_eforce=100053139.1000258059',
  'https://www.travelfullyinsured.com/?_conv_eforce=100053139.1000258059&utm_campaign=Cro170mode&convert_action=convert_vpreview&convert_e=100053139&convert_v=1000258059',
];
(async () => {
  const browser = await chromium.launch();
  for (const u of urls) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    const cons = []; page.on('console', m => { const t = m.text(); if (/convert|100053139|cre-t/i.test(t)) cons.push(t.slice(0, 300)); });
    await page.goto(u, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(7000);
    const st = await page.evaluate(() => {
      const c = window.convert || {};
      const pick = o => { try { return JSON.stringify(o).slice(0, 1500); } catch (e) { return String(e); } };
      return {
        v1: !!document.querySelector('.cre-t-170-dest'), href: location.href,
        currentData: pick(c.currentData), historical: pick(c.historicalData),
        cookies: document.cookie.split('; ').filter(x => /conv|_conv/i.test(x)).map(x => x.slice(0, 300)),
      };
    });
    console.log('\n### ' + u + '\n', JSON.stringify(st, null, 1), '\nconsole:', cons.slice(0, 15).join('\n'));
    await ctx.close();
  }
  await browser.close();
})();

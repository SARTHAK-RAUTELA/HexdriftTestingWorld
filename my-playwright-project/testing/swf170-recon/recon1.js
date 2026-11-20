const { chromium } = require('@playwright/test');
const fs = require('fs');
const OUT = 'qa-knowledge-base/travel-insurance-gurus/swf170-recon/';
const B = 'https://www.travelfullyinsured.com/?cro_mode=qa&_conv_eforce=100053139.';
const arms = { control: '1000258058', v1: '1000258059', v2: '1000258060' };
(async () => {
  const browser = await chromium.launch();
  for (const [arm, id] of Object.entries(arms)) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    const convertUrls = [];
    page.on('request', r => { if (/convert/i.test(r.url())) convertUrls.push(r.method() + ' ' + r.url().slice(0, 300)); });
    const errs = [];
    page.on('pageerror', e => errs.push(e.message));
    await page.goto(B + id, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(8000);
    const info = await page.evaluate(() => ({
      bodyClass: document.body.className,
      v1: !!document.querySelector('.cre-t-170-dest'),
      v2: !!document.querySelector('.cre-t-170-card'),
      h1: document.querySelector('h1')?.innerText,
      ctas: [...document.querySelectorAll('form[action="/go/quote"]')].map(f => ({ txt: f.innerText.trim(), vis: f.offsetParent !== null, inHeader: !!f.closest('header'), inSection: !!f.closest('section') })),
      links: [...document.querySelectorAll('a[href*="quote"]')].map(a => a.getAttribute('href') + ' | ' + a.innerText.trim()),
      convertData: (() => { try { const c = window.convert; return c ? Object.keys(c).slice(0, 30) : null; } catch (e) { return 'err'; } })(),
      scripts: [...document.scripts].map(s => s.src).filter(s => /convert/.test(s)),
    }));
    fs.writeFileSync(OUT + `recon1-${arm}.json`, JSON.stringify({ info, errs, convertUrls }, null, 2));
    await page.screenshot({ path: OUT + `recon1-${arm}-desktop.png` });
    await page.screenshot({ path: OUT + `recon1-${arm}-desktop-full.png`, fullPage: true });
    console.log(arm, JSON.stringify(info).slice(0, 1500), 'errs', errs.length);
    await ctx.close();
  }
  await browser.close();
})();

const { chromium } = require('@playwright/test');
const fs = require('fs');
const OUT = 'qa-knowledge-base/travel-insurance-gurus/swf178-recon/';
fs.mkdirSync(OUT, { recursive: true });
const EXP = '100053199';
const arms = { control: '1000258187', v1: '1000258188' };
const RES = 'https://www.travelfullyinsured.com/quote?step=select&dest=France&dep=2027-01-03&ret=2027-01-16&state=CA&cost=15000&type=FLIGHT&paid=2026-11-25&dob=1991-01-01%2C1993-01-01';

(async () => {
  const browser = await chromium.launch();
  let bundleSaved = false;
  for (const [arm, id] of Object.entries(arms)) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    await ctx.addCookies([{ name: 'cro_mode', value: 'qa', domain: '.travelfullyinsured.com', path: '/' }]);
    const page = await ctx.newPage();
    const errs = []; page.on('pageerror', e => errs.push(e.message));
    const convertReqs = [];
    page.on('request', r => { if (/convert/i.test(r.url())) convertReqs.push(r.method() + ' ' + r.url().slice(0, 250)); });
    page.on('response', async r => {
      if (!bundleSaved && /convertexperiments\.com\/v1\/js\/.*\.js/.test(r.url())) {
        try { const t = await r.text(); fs.writeFileSync(OUT + 'bundle.js', t); bundleSaved = true; } catch (e) {}
      }
    });
    await page.goto(RES + `&cro_mode=qa&_conv_eforce=${EXP}.${id}`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(12000);
    const info = await page.evaluate(() => {
      const prices = [...document.querySelectorAll('*')].filter(e => e.children.length === 0 && /^\$[\d,]+\.\d\d$/.test(e.textContent.trim()));
      const cards = [];
      for (const p of prices) {
        let c = p; for (let i = 0; i < 12 && c.parentElement; i++) { c = c.parentElement; if (c.querySelector('img') && c.getBoundingClientRect().height > 200) break; }
        if (!cards.includes(c)) cards.push(c);
      }
      return {
        url: location.href,
        bodyClass: document.body.className,
        creEls: [...document.querySelectorAll('[class*="cre-t-178"],[id*="cre-t-178"]')].map(e => e.tagName + '.' + e.className + ' | ' + e.textContent.trim().slice(0, 60)),
        cards: cards.slice(0, 8).map((c, i) => {
          const cs = getComputedStyle(c);
          return { i, cls: c.className.slice(0, 150), img: c.querySelector('img')?.alt, plan: c.innerText.split('\n').filter(Boolean).slice(0, 4).join(' / '), price: c.innerText.match(/\$[\d,]+\.\d\d/)?.[0], border: cs.border, outline: cs.outline, boxShadow: cs.boxShadow };
        }),
        sort: [...document.querySelectorAll('button,select')].map(b => b.innerText || b.value).filter(t => /price|rating|sort/i.test(t)).slice(0, 5),
      };
    });
    fs.writeFileSync(OUT + `recon1-${arm}.json`, JSON.stringify({ info, errs, convertReqs }, null, 2));
    await page.screenshot({ path: OUT + `recon1-${arm}-desktop.png` });
    console.log('=====', arm, JSON.stringify(info, null, 1).slice(0, 4000), 'errs', errs);
    await ctx.close();
  }
  await browser.close();
})();

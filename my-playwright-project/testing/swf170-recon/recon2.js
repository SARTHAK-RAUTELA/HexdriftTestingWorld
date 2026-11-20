// Recon 2: render each arm with the QA audience param, desktop + mobile; probe native funnel + blog form
const { chromium, devices } = require('@playwright/test');
const fs = require('fs');
const OUT = 'qa-knowledge-base/travel-insurance-gurus/swf170-recon/';
const B = 'https://www.travelfullyinsured.com/?cro_mode=qa&utm_campaign=Cro170mode&_conv_eforce=100053139.';
const arms = { control: '1000258058', v1: '1000258059', v2: '1000258060' };
(async () => {
  const browser = await chromium.launch();
  const log = {};
  for (const [dev, opts] of [['desktop', { viewport: { width: 1440, height: 900 } }], ['mobile', devices['Pixel 5']]]) {
    for (const [arm, id] of Object.entries(arms)) {
      const ctx = await browser.newContext(opts);
      const page = await ctx.newPage();
      const errs = []; page.on('pageerror', e => errs.push(e.message));
      await page.goto(B + id, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(7000);
      log[`${arm}-${dev}`] = await page.evaluate(() => ({
        bodyClass: document.body.className,
        v1: !!document.querySelector('.cre-t-170-dest'), v2: !!document.querySelector('.cre-t-170-card'),
        visibleCtas: [...document.querySelectorAll('form[action="/go/quote"]')].filter(f => f.offsetParent !== null && getComputedStyle(f).display !== 'none').map(f => ({ txt: f.innerText.trim(), header: !!f.closest('header'), top: Math.round(f.getBoundingClientRect().top + scrollY) })),
        heroText: document.querySelector('main section')?.innerText.slice(0, 600),
        errs: 0,
      }));
      log[`${arm}-${dev}`].errs = errs;
      await page.screenshot({ path: OUT + `r2-${arm}-${dev}.png` });
      await page.screenshot({ path: OUT + `r2-${arm}-${dev}-full.png`, fullPage: true });
      await ctx.close();
    }
  }
  // native funnel
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto('https://www.travelfullyinsured.com/quote', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(5000);
  log.funnelStep1 = await page.evaluate(() => document.querySelector('main')?.innerText.slice(0, 1500));
  await page.screenshot({ path: OUT + 'r2-funnel-step1.png' });
  await page.goto('https://www.travelfullyinsured.com/quote?dest=Italy', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(5000);
  log.funnelDestItalyNoVariation = await page.evaluate(() => ({ url: location.href, text: document.querySelector('main')?.innerText.slice(0, 600) }));
  await page.screenshot({ path: OUT + 'r2-funnel-dest-italy-native.png' });
  // blog form
  await page.goto('https://www.travelfullyinsured.com/blogs/5-lessons-learned-from-denied-travel-insurance-claims', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(5000);
  log.blogForm = await page.evaluate(() => [...document.querySelectorAll('form')].map(f => ({ action: f.getAttribute('action'), text: f.innerText.slice(0, 800), inputs: [...f.querySelectorAll('input,select,button')].map(i => `${i.tagName}:${i.type}:${i.name}:${i.getAttribute('placeholder') || ''}`) })));
  await page.screenshot({ path: OUT + 'r2-blog-form.png', fullPage: false });
  fs.writeFileSync(OUT + 'recon2.json', JSON.stringify(log, null, 2));
  console.log(JSON.stringify(log, null, 1).slice(0, 9000));
  await browser.close();
})();

// Recon 5: (a) is body.cre-t-170 lost to React hydration on every load / browser?
// (b) what does /quote look like after V1 hero submit (is the variation running there?)
// (c) render with class restored, to judge the intended design vs wireframe
const { chromium, webkit, devices } = require('@playwright/test');
const fs = require('fs');
const OUT = 'qa-knowledge-base/travel-insurance-gurus/swf170-recon/';
const url = id => `https://www.travelfullyinsured.com/?utm_campaign=Cro170mode&convert_action=convert_vpreview&convert_e=100053139&convert_v=${id}&_conv_eforce=100053139.${id}`;
const ID = { v1: '1000258059', v2: '1000258060' };
const log = { loads: [] };

(async () => {
  for (const [bn, bt] of [['chromium', chromium], ['webkit', webkit]]) {
    const browser = await bt.launch();
    for (const arm of ['v1', 'v2']) {
      for (let i = 0; i < 3; i++) {
        const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
        const page = await ctx.newPage();
        const errs = [];
        page.on('pageerror', e => errs.push(e.message.slice(0, 40)));
        await page.goto(url(ID[arm]), { waitUntil: 'domcontentloaded' });
        await page.waitForTimeout(6000);
        const st = await page.evaluate(() => ({
          base: document.body.classList.contains('cre-t-170'),
          ready: document.body.classList.contains('cre-t-170-ready'),
          injected: !!document.querySelector('.cre-t-170-dest, .cre-t-170-card'),
          styleTag: [...document.querySelectorAll('style')].some(s => s.textContent.includes('cre-t-170')),
        }));
        log.loads.push({ bn, arm, i, ...st, react418: errs.some(e => e.includes('#418')) });
        await ctx.close();
      }
    }
    await browser.close();
  }

  const browser = await chromium.launch();
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(url(ID.v1), { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.cre-t-170-dest');
    await page.waitForTimeout(1500);
    await page.selectOption('#cre-t-170-dest-select', 'France');
    await Promise.all([page.waitForURL(/\/quote/), page.click('.cre-t-170-dest__btn')]);
    await page.waitForTimeout(5000);
    log.v1Quote = await page.evaluate(() => ({
      url: location.href,
      h2: document.querySelector('main h2')?.textContent,
      destValue: document.querySelector('main input[name="destination"], main #destination')?.value,
      convertExps: Object.keys((window.convert && window.convert.currentData && window.convert.currentData.experiences) || {}),
      body: document.body.className,
      skipKey: sessionStorage.getItem('cre-t-170-skip-destination'),
      cookieExp: (decodeURIComponent((document.cookie.match(/_conv_v=([^;]+)/) || [])[1] || '').match(/exp:\{[^*]*/) || [])[0],
    }));
    await page.screenshot({ path: OUT + 'r5-v1-quote-after-hero.png' });
    await page.goto('https://www.travelfullyinsured.com/quote?dest=France', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(4000);
    log.nativeDestPrefill = await page.evaluate(() => document.querySelector('main input[name="destination"], main #destination')?.value);
    await page.goto('https://www.travelfullyinsured.com/quote?dest=France&utm_campaign=Cro170mode&convert_action=convert_vpreview&convert_e=100053139&convert_v=1000258059&_conv_eforce=100053139.1000258059', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(5000);
    log.v1QuoteWithPreviewParams = await page.evaluate(() => ({ h2: document.querySelector('main h2')?.textContent, body: document.body.className, exps: Object.keys((window.convert && window.convert.currentData && window.convert.currentData.experiences) || {}) }));
    await ctx.close();
  }
  for (const [dev, opts] of [['desktop', { viewport: { width: 1440, height: 900 } }], ['mobile', devices['Pixel 5']]]) {
    for (const arm of ['v1', 'v2']) {
      const ctx = await browser.newContext(opts);
      const page = await ctx.newPage();
      await page.goto(url(ID[arm]), { waitUntil: 'domcontentloaded' });
      await page.waitForSelector('.cre-t-170-dest, .cre-t-170-card');
      await page.waitForTimeout(3000);
      await page.evaluate(() => document.body.classList.add('cre-t-170'));
      await page.waitForTimeout(800);
      await page.screenshot({ path: OUT + `r5-${arm}-${dev}-class-restored.png` });
      await page.screenshot({ path: OUT + `r5-${arm}-${dev}-class-restored-full.png`, fullPage: true });
      log[`restored-${arm}-${dev}`] = await page.evaluate(() => ({
        headerCtaVisible: [...document.querySelectorAll('form[action="/go/quote"]')].filter(f => !f.closest('main section') && f.getClientRects().length && getComputedStyle(f).display !== 'none').length,
        docW: document.documentElement.scrollWidth,
        card: (() => { const c = document.querySelector('.cre-t-170-card'); if (!c) return null; const r = c.getBoundingClientRect(); return { top: Math.round(r.top + scrollY), h: Math.round(r.height), l: Math.round(r.left), w: Math.round(r.width) }; })(),
      }));
      await ctx.close();
    }
  }
  await browser.close();
  fs.writeFileSync(OUT + 'recon5.json', JSON.stringify(log, null, 2));
  console.log(JSON.stringify(log, null, 1));
})();

// Recon 4: working preview URL (convert_vpreview), flows for V1 + V2
const { chromium, devices } = require('@playwright/test');
const fs = require('fs');
const OUT = 'qa-knowledge-base/travel-insurance-gurus/swf170-recon/';
const url = id => `https://www.travelfullyinsured.com/?utm_campaign=Cro170mode&convert_action=convert_vpreview&convert_e=100053139&convert_v=${id}&_conv_eforce=100053139.${id}`;
const ID = { control: '1000258058', v1: '1000258059', v2: '1000258060' };
const log = {};
const stepTitle = p => p.evaluate(() => (document.querySelector('main h2')?.textContent || '').trim());

(async () => {
  const browser = await chromium.launch();
  const mk = async (opts) => {
    const ctx = await browser.newContext(opts);
    const page = await ctx.newPage();
    page.errs = [];
    page.on('pageerror', e => page.errs.push(e.message));
    return { ctx, page };
  };

  for (const [dev, opts] of [['desktop', { viewport: { width: 1440, height: 900 } }], ['mobile', devices['Pixel 5']]]) {
    for (const arm of Object.keys(ID)) {
      const { ctx, page } = await mk(opts);
      await page.goto(url(ID[arm]), { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(6000);
      log[`${arm}-${dev}`] = await page.evaluate(() => ({
        bodyClass: document.body.className,
        visibleQuoteForms: [...document.querySelectorAll('form[action="/go/quote"]')]
          .filter(f => f.getClientRects().length && getComputedStyle(f).visibility !== 'hidden')
          .map(f => ({ txt: f.innerText.trim(), top: Math.round(f.getBoundingClientRect().top + scrollY) })),
        hero: document.querySelector('.cre-t-170-hero')?.innerText.slice(0, 900),
        card: (() => { const c = document.querySelector('.cre-t-170-card'); if (!c) return null; const r = c.getBoundingClientRect(); return { top: Math.round(r.top + scrollY), h: Math.round(r.height), l: Math.round(r.left), w: Math.round(r.width) }; })(),
        dest: (() => { const c = document.querySelector('.cre-t-170-dest'); if (!c) return null; const r = c.getBoundingClientRect(); return { top: Math.round(r.top + scrollY), w: Math.round(r.width) }; })(),
        docW: document.documentElement.scrollWidth, vw: innerWidth,
      }));
      log[`${arm}-${dev}`].errs = page.errs;
      await page.screenshot({ path: OUT + `r4-${arm}-${dev}.png` });
      await page.screenshot({ path: OUT + `r4-${arm}-${dev}-full.png`, fullPage: true });
      await ctx.close();
    }
  }

  // V1 flows
  {
    const { ctx, page } = await mk({ viewport: { width: 1440, height: 900 } });
    await page.goto(url(ID.v1), { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.cre-t-170-dest');
    await page.waitForTimeout(1500);
    await page.click('.cre-t-170-dest__btn');
    await page.waitForTimeout(500);
    log.v1EmptySubmit = await page.evaluate(() => ({
      invalid: document.querySelector('.cre-t-170-dest').classList.contains('is-invalid'),
      err: getComputedStyle(document.querySelector('.cre-t-170-dest__error')).display,
      conv: JSON.stringify(window._conv_q || []).slice(0, 300),
    }));
    await page.screenshot({ path: OUT + 'r4-v1-empty-submit.png' });
    log.v1Options = await page.evaluate(() => {
      const s = document.querySelector('#cre-t-170-dest-select');
      return { n: s.options.length, first: [...s.options].slice(0, 12).map(o => o.text), disabledN: [...s.options].filter(o => o.disabled).length };
    });
    await page.selectOption('#cre-t-170-dest-select', 'Italy');
    await Promise.all([page.waitForURL(/\/quote/), page.click('.cre-t-170-dest__btn')]);
    const t0 = Date.now(); const seen = [];
    for (let i = 0; i < 40; i++) {
      const t = await stepTitle(page);
      if (!seen.length || seen[seen.length - 1].t !== t) seen.push({ t, ms: Date.now() - t0 });
      await page.waitForTimeout(150);
    }
    log.v1HeroSubmit = {
      url: page.url(), titles: seen,
      body: await page.evaluate(() => document.body.className),
      main: await page.evaluate(() => document.querySelector('main')?.innerText.slice(0, 500)),
    };
    await page.screenshot({ path: OUT + 'r4-v1-after-submit.png' });
    await page.goBack();
    await page.waitForTimeout(3000);
    log.v1Back = { url: page.url(), title: await stepTitle(page), main: await page.evaluate(() => document.querySelector('main')?.innerText.slice(0, 300)) };
    await page.screenshot({ path: OUT + 'r4-v1-back.png' });
    await page.goto(url(ID.v1), { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.cre-t-170-dest');
    await page.waitForTimeout(1500);
    const hdr = page.locator('form[action="/go/quote"]:not(main section form) button').filter({ visible: true }).first();
    await Promise.all([page.waitForURL(/\/quote/), hdr.click()]);
    await page.waitForTimeout(4000);
    log.v1HeaderCta = { url: page.url(), title: await stepTitle(page) };
    await page.screenshot({ path: OUT + 'r4-v1-header-cta.png' });
    log.v1errs = page.errs;
    await ctx.close();
  }

  // V2 flows
  {
    const { ctx, page } = await mk({ viewport: { width: 1440, height: 900 } });
    await page.goto(url(ID.v2), { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.cre-t-170-card');
    await page.waitForTimeout(1500);
    await page.click('.cre-t-170-card__btn');
    await page.waitForTimeout(500);
    log.v2EmptyErrors = await page.$$eval('.cre-t-170-field.is-invalid', f => f.map(x => x.dataset.field + ': ' + x.querySelector('.cre-t-170-error').textContent));
    await page.screenshot({ path: OUT + 'r4-v2-empty-submit.png' });
    log.v2Tooltips = await page.$$eval('.cre-t-170-tip__bubble', b => b.map(x => x.textContent));
    await page.hover('[data-field="destination"] .cre-t-170-tip');
    await page.waitForTimeout(400);
    await page.screenshot({ path: OUT + 'r4-v2-tooltip.png' });
    await page.evaluate(() => scrollTo(0, 1500));
    await page.waitForTimeout(500);
    const bodyCta = page.locator('main section form[action="/go/quote"] button').filter({ visible: true }).first();
    await bodyCta.click();
    await page.waitForTimeout(1500);
    log.v2BodyCtaClicked = await bodyCta.evaluate(b => b.outerHTML.slice(0, 200)).catch(e => 'detached: ' + e.message.slice(0, 80));
    log.v2BodyCta = await page.evaluate(() => { const c = document.querySelector('.cre-t-170-card'); return { url: location.href, scrollY, cardTop: c ? Math.round(c.getBoundingClientRect().top) : null, focus: document.activeElement?.id, h2: document.querySelector('main h2')?.textContent }; });
    await page.screenshot({ path: OUT + 'r4-v2-body-cta.png' });
    if (!log.v2BodyCta.cardTop && log.v2BodyCta.cardTop !== 0) {
      await page.goto(url(ID.v2), { waitUntil: 'domcontentloaded' });
      await page.waitForSelector('.cre-t-170-card');
      await page.waitForTimeout(1500);
    }
    const d = n => { const x = new Date(); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10); };
    await page.selectOption('#cre-t-170-dest', 'Italy');
    await page.fill('#cre-t-170-dep', d(30));
    await page.fill('#cre-t-170-ret', d(40));
    await page.selectOption('#cre-t-170-state', 'CA');
    await page.fill('.cre-t-170-age input', '35');
    await page.click('.cre-t-170-ages__add');
    await page.locator('.cre-t-170-age input').nth(1).fill('8');
    await page.fill('#cre-t-170-cost', '3000');
    await page.fill('#cre-t-170-paid', d(-10));
    await page.screenshot({ path: OUT + 'r4-v2-filled.png' });
    await Promise.all([page.waitForURL(/\/quote/), page.click('.cre-t-170-card__btn')]);
    await page.waitForTimeout(8000);
    log.v2Submit = { url: page.url(), title: await stepTitle(page), main: await page.evaluate(() => document.querySelector('main')?.innerText.slice(0, 1200)) };
    await page.screenshot({ path: OUT + 'r4-v2-results.png' });
    await page.screenshot({ path: OUT + 'r4-v2-results-full.png', fullPage: true });
    log.v2errs = page.errs;
    await ctx.close();
  }

  {
    const { ctx, page } = await mk({ viewport: { width: 1440, height: 900 } });
    await page.goto('https://www.travelfullyinsured.com/quote', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(4000);
    log.funnelStep1Html = await page.evaluate(() => document.querySelector('main form')?.outerHTML.slice(0, 3000));
    await ctx.close();
  }

  fs.writeFileSync(OUT + 'recon4.json', JSON.stringify(log, null, 2));
  console.log(JSON.stringify(log, null, 1).slice(0, 14000));
  await browser.close();
})();

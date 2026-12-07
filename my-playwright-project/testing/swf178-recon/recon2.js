// SWF178 recon 2: goal selectors, sort switching, filters, hover colour, mobile
const { chromium } = require('@playwright/test');
const fs = require('fs');
const OUT = 'qa-knowledge-base/travel-insurance-gurus/swf178-recon/';
const EXP = '100053199';
const arms = { control: '1000258187', v1: '1000258188' };
const RES = 'https://www.travelfullyinsured.com/quote?step=select&dest=France&dep=2027-01-03&ret=2027-01-16&state=CA&cost=15000&type=FLIGHT&paid=2026-11-25&dob=1991-01-01%2C1993-01-01';
const G1 = '.cre-t-178-faye-first';
const G2 = '[data-unique*="-Listing-Only"]:first-child:not([data-unique="outbound-partner-clicks-Faye-Listing-Only"]) [data-unique="outbound-partner-see-plans-button"]';

const snap = (page) => page.evaluate(({ G1, G2 }) => {
  const items = [...document.querySelectorAll('[data-unique*="Listing-Only"]')].filter(e => e.offsetParent !== null);
  const parent = items[0]?.parentElement;
  return {
    sort: [...document.querySelectorAll('button[data-slot="select-trigger"] > span[data-slot="select-value"]')].map(s => s.textContent.trim() + (s.parentElement.offsetParent ? '(vis)' : '(hid)')).join(' | '),
    directChildren: items.every(i => i.parentElement === parent),
    order: items.slice(0, 6).map(i => {
      const cs = getComputedStyle(i, '::before');
      return `${i.getAttribute('data-unique').replace('outbound-partner-clicks-', '')} ${i.innerText.match(/\$[\d,]+\.\d\d/)?.[0]} ${i.classList.contains('cre-t-178-faye-first') ? '[TAGGED ' + getComputedStyle(i).borderTopWidth + ' before=' + cs.content + ']' : ''} first-child=${i.matches(':first-child')}`;
    }),
    g1: document.querySelectorAll(G1).length,
    g2: [...document.querySelectorAll(G2)].map(b => b.closest('[data-unique*="Listing-Only"]').getAttribute('data-unique') + ' ' + b.closest('[data-unique*="Listing-Only"]').innerText.match(/\$[\d,]+\.\d\d/)?.[0]),
    fayeCount: items.filter(i => /Faye/.test(i.getAttribute('data-unique'))).length,
  };
}, { G1, G2 });

(async () => {
  const browser = await chromium.launch();
  const log = {};
  for (const [arm, id] of Object.entries(arms)) {
    const L = log[arm] = { steps: [], errs: [] };
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    page.on('pageerror', e => L.errs.push(e.message.slice(0, 200)));
    page.on('console', m => { if (m.type() === 'error') L.errs.push('console: ' + m.text().slice(0, 200)); });
    await page.goto(RES + `&cro_mode=qa&_conv_eforce=${EXP}.${id}`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(10000);
    L.steps.push({ step: 'load', ...(await snap(page)) });

    const second = page.locator('[data-unique*="Listing-Only"]:visible').nth(1);
    await second.hover(); await page.waitForTimeout(500);
    L.hoverBorder = await second.evaluate(e => getComputedStyle(e).borderTopColor + ' ' + getComputedStyle(e).borderTopWidth);
    L.tagStyle = await page.evaluate(() => { const e = document.querySelector('.cre-t-178-faye-first'); if (!e) return null; const b = getComputedStyle(e, '::before'); return { content: b.content, bg: b.backgroundColor, font: b.fontSize + ' ' + b.fontWeight + ' ' + b.fontFamily.slice(0, 40), pad: b.padding, radius: b.borderTopLeftRadius, cardRadius: getComputedStyle(e).borderTopLeftRadius, cardBorder: getComputedStyle(e).border }; });
    await page.mouse.move(5, 5);

    const trigger = page.locator('button[data-slot="select-trigger"]:visible').first();
    await trigger.click(); await page.waitForTimeout(800);
    const opts = await page.locator('[role="option"]').allInnerTexts();
    L.sortOptions = opts;
    await page.keyboard.press('Escape');
    for (const o of [...opts.filter(x => !/low to high/i.test(x)), ...opts.filter(x => /low to high/i.test(x))]) {
      await trigger.click(); await page.waitForTimeout(600);
      await page.locator('[role="option"]', { hasText: o }).first().click();
      await page.waitForTimeout(3000);
      L.steps.push({ step: 'sort→' + o, ...(await snap(page)) });
      await page.screenshot({ path: OUT + `r2-${arm}-sort-${o.replace(/[^a-z]+/gi, '_')}.png` });
    }

    const cfar = page.getByText(/Cancel trip for any reason/i).first();
    if (await cfar.count()) {
      await cfar.click(); await page.waitForTimeout(4000);
      L.steps.push({ step: 'CFAR on', ...(await snap(page)) });
      await page.screenshot({ path: OUT + `r2-${arm}-cfar-on.png` });
      await cfar.click(); await page.waitForTimeout(4000);
      L.steps.push({ step: 'CFAR off', ...(await snap(page)) });
    }

    const reqs = [];
    page.on('request', r => { if (/metrics|convertexperiments.*(track|goal)|\/v1\/track/i.test(r.url())) reqs.push(r.url().slice(0, 300) + ' ' + (r.postData() || '').slice(0, 400)); });
    ctx.on('page', p => p.close().catch(() => {}));
    await page.route(/^(?!https:\/\/(www\.travelfullyinsured\.com|[^/]*convert))/, r => r.request().isNavigationRequest() && r.request().frame() === page.mainFrame() ? r.abort() : r.continue());
    const firstNonFaye = page.locator('[data-unique*="-Listing-Only"]:visible:not([data-unique="outbound-partner-clicks-Faye-Listing-Only"])').first().locator('[data-unique="outbound-partner-see-plans-button"]:visible').first();
    await firstNonFaye.click({ modifiers: ['Control'] }).catch(e => L.errs.push('click2 ' + e.message.slice(0, 100)));
    await page.waitForTimeout(3000);
    L.goal2ClickReqs = reqs.splice(0);
    const faye = page.locator('[data-unique="outbound-partner-clicks-Faye-Listing-Only"]:visible').first().locator('[data-unique="outbound-partner-see-plans-button"]:visible').first();
    await faye.click({ modifiers: ['Control'] }).catch(e => L.errs.push('click1 ' + e.message.slice(0, 100)));
    await page.waitForTimeout(3000);
    L.goal1ClickReqs = reqs.splice(0);
    await ctx.close();

    for (const [dev, vp] of [['mobile390', { width: 390, height: 844 }], ['tablet820', { width: 820, height: 1180 }]]) {
      const mctx = await browser.newContext({ viewport: vp, isMobile: dev === 'mobile390', hasTouch: dev === 'mobile390' });
      const mp = await mctx.newPage();
      await mp.goto(RES + `&cro_mode=qa&_conv_eforce=${EXP}.${id}`, { waitUntil: 'domcontentloaded' });
      await mp.waitForTimeout(10000);
      L.steps.push({ step: dev, ...(await snap(mp)) });
      const first = mp.locator('[data-unique*="Listing-Only"]:visible').first();
      await first.scrollIntoViewIfNeeded(); await mp.evaluate(() => window.scrollBy(0, -80));
      await mp.screenshot({ path: OUT + `r2-${arm}-${dev}.png` });
      L[dev + 'Overlap'] = await mp.evaluate(() => {
        const c = document.querySelector('.cre-t-178-faye-first'); if (!c) return null;
        const r = c.getBoundingClientRect();
        const kids = [...c.querySelectorAll('img,span,p,div')].filter(e => e.offsetParent && e.children.length === 0 && e.textContent.trim() || e.tagName === 'IMG').map(e => ({ t: (e.alt || e.textContent.trim()).slice(0, 30), top: e.getBoundingClientRect().top - r.top, left: e.getBoundingClientRect().left - r.left }));
        return kids.filter(k => k.top < 40 && k.left < 260).slice(0, 5);
      });
      await mctx.close();
    }
  }
  fs.writeFileSync(OUT + 'recon2.json', JSON.stringify(log, null, 2));
  console.log(JSON.stringify(log, null, 1));
  await browser.close();
})();

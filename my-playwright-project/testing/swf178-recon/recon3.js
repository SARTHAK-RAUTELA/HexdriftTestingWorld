// SWF178 recon 3: which Convert goals fire per click (full payload), CFAR filter, second search
const { chromium } = require('@playwright/test');
const fs = require('fs');
const OUT = 'qa-knowledge-base/travel-insurance-gurus/swf178-recon/';
const EXP = '100053199';
const arms = { control: '1000258187', v1: '1000258188' };
const SEARCHES = {
  france: 'dest=France&dep=2027-01-03&ret=2027-01-16&state=CA&cost=15000&type=FLIGHT&paid=2026-11-25&dob=1991-01-01%2C1993-01-01',
  japan1: 'dest=Japan&dep=2027-03-01&ret=2027-03-08&state=NY&cost=2000&type=FLIGHT&paid=2026-11-25&dob=1985-01-01',
  mexicoSenior: 'dest=Mexico&dep=2027-02-10&ret=2027-02-20&state=TX&cost=4000&type=FLIGHT&paid=2026-11-25&dob=1950-01-01',
};
const url = (q, id) => `https://www.travelfullyinsured.com/quote?step=select&${q}&cro_mode=qa&_conv_eforce=${EXP}.${id}`;
const order = (page) => page.evaluate(() => [...document.querySelectorAll('[data-unique*="Listing-Only"]')].filter(e => e.offsetParent).slice(0, 5).map(i => i.getAttribute('data-unique').replace(/outbound-partner-clicks-|-Listing-Only/g, '') + ' ' + i.innerText.match(/\$[\d,]+\.\d\d/)?.[0] + (i.classList.contains('cre-t-178-faye-first') ? ' [TAG]' : '')));

(async () => {
  const browser = await chromium.launch();
  const log = {};
  for (const [arm, id] of Object.entries(arms)) {
    const L = log[arm] = { clicks: {}, searches: {} };
    const targets = {
      fayeSelectBtn: '[data-unique="outbound-partner-clicks-Faye-Listing-Only"] [data-unique="outbound-partner-see-plans-button"]',
      fayePlanNameArea: '[data-unique="outbound-partner-clicks-Faye-Listing-Only"] img',
      topNonFayeSelectBtn: '[data-unique*="-Listing-Only"]:not([data-unique="outbound-partner-clicks-Faye-Listing-Only"]) [data-unique="outbound-partner-see-plans-button"]',
    };
    for (const [name, sel] of Object.entries(targets)) {
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await ctx.newPage();
      const goals = [];
      page.on('request', r => { if (/metrics\.convertexperiments\.com\/v1\/track/.test(r.url())) { const d = r.postData() || ''; goals.push(...[...d.matchAll(/"goalId":"(\d+)"/g)].map(m => m[1])); } });
      ctx.on('page', p => { if (p !== page) p.close().catch(() => {}); });
      await page.goto(url(SEARCHES.france, id), { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(10000);
      goals.length = 0;
      await page.route('**/*', r => (r.request().isNavigationRequest() && r.request().frame() === page.mainFrame() && !/travelfullyinsured\.com\/quote\?step=select/.test(r.request().url())) ? r.abort() : r.continue());
      const el = page.locator(sel).locator('visible=true').first();
      L.clicks[name] = { target: await el.evaluate(e => e.closest('[data-unique*="Listing-Only"]').innerText.match(/\$[\d,]+\.\d\d/)?.[0]).catch(() => 'n/a') };
      await el.click({ timeout: 8000 }).catch(e => { L.clicks[name].err = e.message.slice(0, 80); });
      await page.waitForTimeout(4000);
      L.clicks[name].goals = [...new Set(goals)];
      L.clicks[name].swf178 = { '100038507 (Faye)': goals.includes('100038507'), '100038508 (#1 non-Faye)': goals.includes('100038508') };
      await ctx.close();
    }
    for (const [sname, q] of Object.entries(SEARCHES)) {
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await ctx.newPage();
      await page.goto(url(q, id), { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(10000);
      const S = L.searches[sname] = { load: await order(page) };
      if (sname === 'france') {
        const cb = page.locator('button[role="checkbox"]:visible, input[type="checkbox"]:visible').first();
        S.cfarFound = await cb.count();
        if (S.cfarFound) {
          await cb.click(); await page.waitForTimeout(5000);
          S.cfarOn = await order(page);
          await page.screenshot({ path: OUT + `r3-${arm}-cfar-on.png` });
          await cb.click(); await page.waitForTimeout(5000);
          S.cfarOff = await order(page);
        }
      }
      await page.screenshot({ path: OUT + `r3-${arm}-${sname}.png` });
      await ctx.close();
    }
  }
  fs.writeFileSync(OUT + 'recon3.json', JSON.stringify(log, null, 2));
  console.log(JSON.stringify(log, null, 1));
  await browser.close();
})();

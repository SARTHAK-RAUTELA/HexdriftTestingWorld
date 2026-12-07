// SWF178 R2 (2026-12-01): goal firing vs client rules — default sort, other sort, CFAR filter; both arms.
// Select plan moves the SPA to the next step, so every click gets a fresh page.
const { chromium } = require('@playwright/test');
const fs = require('fs');
const OUT = 'qa-knowledge-base/travel-insurance-gurus/swf178-recon/r2/';
const EXP = '100053199', arms = { control: '1000258187', v1: '1000258188' };
const Q = 'dest=France&dep=2027-01-03&ret=2027-01-16&state=CA&cost=15000&type=FLIGHT&paid=2026-11-25&dob=1991-01-01%2C1993-01-01';
const BTN = '[data-unique="outbound-partner-see-plans-button"]:visible';
const CARD = '[data-unique*="Listing-Only"]:visible';
const order = p => p.evaluate(() => [...document.querySelectorAll('[data-unique*="Listing-Only"]')].filter(e => e.offsetParent).slice(0, 3).map(i => i.getAttribute('data-unique').replace(/outbound-partner-clicks-|-Listing-Only/g, '') + ' ' + (i.innerText.match(/\$[\d,]+\.\d\d/) || [''])[0] + (i.classList.contains('cre-t-178-faye-first') ? ' [TAG]' : '')));
async function setup(b, id, sc) {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage(); const goals = [];
  page.on('request', r => { if (/metrics\.convertexperiments\.com\/v1\/track/.test(r.url())) goals.push(...[...(r.postData() || '').matchAll(/"goalId":"(\d+)"/g)].map(m => m[1])); });
  ctx.on('page', p => { if (p !== page) p.close().catch(() => {}); });
  await page.goto(`https://www.travelfullyinsured.com/quote?step=select&${Q}&cro_mode=qa&_conv_eforce=${EXP}.${id}`, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(10000);
  if (sc === 'sortHighToLow' || sc === 'sortBestRated') {
    await page.locator('button[data-slot="select-trigger"]:visible').first().click(); await page.waitForTimeout(800);
    await page.locator('[role="option"]', { hasText: sc === 'sortBestRated' ? /Best Rated/ : /High to Low/ }).first().click(); await page.waitForTimeout(5000);
  }
  if (sc === 'cfarFilter') { await page.getByText('Cancel For Any Reason').locator('visible=true').first().click(); await page.waitForTimeout(6000); }
  await page.route('**/*', r => (r.request().isNavigationRequest() && r.request().frame() === page.mainFrame() && !/quote\?step=select/.test(r.request().url())) ? r.abort() : r.continue());
  return { ctx, page, goals };
}
(async () => {
  const b = await chromium.launch(); const res = {};
  for (const [arm, id] of Object.entries(arms)) for (const sc of ['default', 'sortHighToLow', 'sortBestRated', 'cfarFilter']) {
    const R = res[`${arm}/${sc}`] = {};
    for (const n of [0, 1]) {
      const { ctx, page, goals } = await setup(b, id, sc);
      if (n === 0) { R.order = await order(page); await page.screenshot({ path: OUT + `${arm}-${sc}.png` }); }
      const card = page.locator(CARD).nth(n);
      const who = (await card.getAttribute('data-unique')).replace(/outbound-partner-clicks-|-Listing-Only/g, '');
      goals.length = 0;
      await card.locator(BTN).first().click({ timeout: 8000 }).catch(e => R['err' + n] = e.message.slice(0, 120));
      await page.waitForTimeout(8000);
      const g = [...new Set(goals)];
      R[`#${n + 1} ${who}`] = `507=${g.includes('100038507')} 508=${g.includes('100038508')} [${g.join(',')}]`;
      await ctx.close();
    }
    console.log(arm, sc, JSON.stringify(R));
  }
  fs.writeFileSync(OUT + 'r2-goals.json', JSON.stringify(res, null, 2));
  await b.close();
})();

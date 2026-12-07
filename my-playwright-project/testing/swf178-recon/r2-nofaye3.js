// SWF178: search combos (destination, state, age, trip length, cost) — is Faye present? what does V1 do?
const { chromium } = require('@playwright/test');
const fs = require('fs');
const OUT = 'qa-knowledge-base/travel-insurance-gurus/swf178-recon/r2/';
const base = { dest: 'France', dep: '2027-01-03', ret: '2027-01-16', state: 'CA', cost: '15000', type: 'FLIGHT', paid: '2026-11-25', dob: '1991-01-01' };
const S = {
  'dep in 2 days (retry)': { dep: '2026-12-03', ret: '2026-12-10' }, 'dep in 3 days': { dep: '2026-12-04', ret: '2026-12-11' },
  'dep tomorrow': { dep: '2026-12-02', ret: '2026-12-09' },
  'cost $500 (retry)': { cost: '500' }, 'cost $750': { cost: '750' }, 'cost $900': { cost: '900' },
};
(async () => {
  const b = await chromium.launch(); const res = {};
  for (const [name, o] of Object.entries(S)) {
    const p = { ...base, ...o };
    const q = Object.entries(p).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join('&');
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage(); const errs = [];
    page.on('pageerror', e => errs.push(e.message.slice(0, 100)));
    try {
      await page.goto(`https://www.travelfullyinsured.com/quote?step=select&${q}&cro_mode=qa&_conv_eforce=100053199.1000258188`, { waitUntil: 'domcontentloaded', timeout: 60000 });
      await page.waitForTimeout(22000);
      const r = await page.evaluate(() => {
        const cards = [...document.querySelectorAll('[data-unique*="Listing-Only"]')].filter(e => e.offsetParent);
        const names = cards.map(i => i.getAttribute('data-unique').replace(/outbound-partner-clicks-|-Listing-Only/g, ''));
        const counts = {}; names.forEach(n => counts[n] = (counts[n] || 0) + 1);
        return { n: cards.length, faye: names.filter(n => n === 'Faye').length, tag: document.querySelectorAll('.cre-t-178-faye-first').length,
          top3: cards.slice(0, 3).map(i => i.getAttribute('data-unique').replace(/outbound-partner-clicks-|-Listing-Only/g, '') + ' ' + (i.innerText.match(/\$[\d,]+\.\d\d/) || [''])[0]),
          partners: counts, msg: cards.length ? '' : document.body.innerText.replace(/\s+/g, ' ').slice(0, 160) };
      });
      res[name] = { ...r, errs };
    } catch (e) { res[name] = { err: e.message.slice(0, 100) }; }
    console.log(name.padEnd(22), JSON.stringify(res[name]));
    if (res[name].faye === 0) await page.screenshot({ path: OUT + `nofaye-${name.replace(/\W+/g, '-')}.png` }).catch(() => {});
    await ctx.close();
  }
  fs.writeFileSync(OUT + 'r2-nofaye3.json', JSON.stringify(res, null, 2));
  await b.close();
})();

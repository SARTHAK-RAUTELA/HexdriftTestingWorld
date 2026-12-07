// SWF178: search combos (destination, state, age, trip length, cost) — is Faye present? what does V1 do?
const { chromium } = require('@playwright/test');
const fs = require('fs');
const OUT = 'qa-knowledge-base/travel-insurance-gurus/swf178-recon/r2/';
const base = { dest: 'France', dep: '2027-01-03', ret: '2027-01-16', state: 'CA', cost: '15000', type: 'FLIGHT', paid: '2026-11-25', dob: '1991-01-01' };
const S = {
  'France CA 35y (ref)': {},
  'Japan NY': { dest: 'Japan', state: 'NY' },
  'Mexico TX': { dest: 'Mexico', state: 'TX' },
  'Canada WA': { dest: 'Canada', state: 'WA' },
  'United Kingdom FL': { dest: 'United Kingdom', state: 'FL' },
  'Australia IL': { dest: 'Australia', state: 'IL' },
  'Cuba FL': { dest: 'Cuba', state: 'FL' },
  'Italy PA': { dest: 'Italy', state: 'PA' },
  'state NY': { state: 'NY' },
  'state WA': { state: 'WA' },
  'state MD': { state: 'MD' },
  'state IN': { state: 'IN' },
  'state NH': { state: 'NH' },
  'state MO': { state: 'MO' },
  'state HI': { state: 'HI' },
  'age 75': { dob: '1951-06-01' },
  'age 85': { dob: '1941-06-01' },
  'age 90': { dob: '1936-06-01' },
  'infant 1y': { dob: '2025-06-01' },
  'trip 95 days': { ret: '2027-04-08' },
  'trip 200 days': { ret: '2027-07-22' },
  'trip 1 day': { ret: '2027-01-04' },
  'cost $500': { cost: '500' },
  'cost $100000': { cost: '100000' },
  'cost $0': { cost: '0' },
  'dep in 2 days': { dep: '2026-12-03', ret: '2026-12-10' },
  'dep 18 months out': { dep: '2028-05-01', ret: '2028-05-10' },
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
      await page.waitForTimeout(11000);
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
  fs.writeFileSync(OUT + 'r2-nofaye.json', JSON.stringify(res, null, 2));
  await b.close();
})();

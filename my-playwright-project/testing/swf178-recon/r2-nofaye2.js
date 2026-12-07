// SWF178: search combos (destination, state, age, trip length, cost) — is Faye present? what does V1 do?
const { chromium } = require('@playwright/test');
const fs = require('fs');
const OUT = 'qa-knowledge-base/travel-insurance-gurus/swf178-recon/r2/';
const base = { dest: 'France', dep: '2027-01-03', ret: '2027-01-16', state: 'CA', cost: '15000', type: 'FLIGHT', paid: '2026-11-25', dob: '1991-01-01' };
const S = {
  'state IN (retry)': { state: 'IN' },
  'dep 18 months (retry)': { dep: '2028-05-01', ret: '2028-05-10' },
  'cost $1000': { cost: '1000' }, 'cost $1500': { cost: '1500' }, 'cost $2000': { cost: '2000' }, 'cost $3000': { cost: '3000' },
  'dep in 4 days': { dep: '2026-12-05', ret: '2026-12-12' }, 'dep in 7 days': { dep: '2026-12-08', ret: '2026-12-15' },
  'dep in 10 days': { dep: '2026-12-11', ret: '2026-12-18' }, 'dep in 15 days': { dep: '2026-12-16', ret: '2026-12-23' },
  'dep in 21 days': { dep: '2026-12-22', ret: '2026-12-29' },
  'Cuba CA': { dest: 'Cuba' }, 'Iran CA': { dest: 'Iran' }, 'North Korea CA': { dest: 'North Korea' }, 'Russia CA': { dest: 'Russia' }, 'Ukraine CA': { dest: 'Ukraine' },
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
  fs.writeFileSync(OUT + 'r2-nofaye2.json', JSON.stringify(res, null, 2));
  await b.close();
})();

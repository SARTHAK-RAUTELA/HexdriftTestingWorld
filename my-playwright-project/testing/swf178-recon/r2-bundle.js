// SWF178 R2: save current Convert bundle + print goal 100038507/508 definitions
const { chromium } = require('@playwright/test');
const fs = require('fs');
const OUT = 'qa-knowledge-base/travel-insurance-gurus/swf178-recon/r2/';
const RES = 'https://www.travelfullyinsured.com/quote?step=select&dest=France&dep=2027-01-03&ret=2027-01-16&state=CA&cost=15000&type=FLIGHT&paid=2026-11-25&dob=1991-01-01%2C1993-01-01';
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext();
  await ctx.addCookies([{ name: 'cro_mode', value: 'qa', domain: '.travelfullyinsured.com', path: '/' }]);
  const page = await ctx.newPage(); let saved = '';
  page.on('response', async r => { if (!saved && /convertexperiments\.com\/v1\/js\/.*\.js/.test(r.url())) { try { saved = await r.text(); fs.writeFileSync(OUT + 'bundle.js', saved); } catch (e) {} } });
  await page.goto(RES + '&cro_mode=qa&_conv_eforce=100053199.1000258187', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(10000);
  const old = fs.existsSync(OUT + '../bundle.js') ? fs.readFileSync(OUT + '../bundle.js', 'utf8') : '';
  console.log('bundle len', saved.length, 'old len', old.length, 'same', saved === old);
  for (const id of ['100038507', '100038508']) {
    let i = saved.indexOf('"' + id + '"'); if (i < 0) i = saved.indexOf(id);
    console.log('\n==', id, i, '\n', saved.slice(Math.max(0, i - 50), i + 900));
  }
  const v = saved.indexOf('1000258188'); console.log('\n== exp version near', saved.slice(saved.indexOf('100053199'), saved.indexOf('100053199') + 300));
  await b.close();
})();

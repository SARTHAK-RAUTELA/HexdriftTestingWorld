// SWF177 R2: grab deployed Convert bundle(s), extract cre-t-177 code per variation.
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext();
  const page = await ctx.newPage();
  const bodies = [];
  page.on('response', async r => { if (/convertexperiments\.com/.test(r.url()) && /javascript|json/.test(r.headers()['content-type'] || '')) { try { bodies.push({ u: r.url(), t: await r.text() }); } catch {} } });
  await page.goto('https://petinsurancegurus.com/?cro_mode=qa&_conv_eforce=100053185.1000258161', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(12000);
  for (const x of bodies) console.log(x.u, x.t.length, (x.t.match(/cre-t-177/g) || []).length, /MutationObserver/.test(x.t));
  const all = bodies.map(x => x.t).join('\n');
  fs.writeFileSync('out/bundle-r2.js', all);
  const exp = (all.match(/100053185[^]{0,300}/) || [''])[0];
  console.log('EXP snippet:', exp.slice(0, 300));
  await b.close();
})();

// Does id.pay.com.au run the same Optimizely snippet, and does the User_Modal_* attribute carry over there?
const { chromium, devices } = require('playwright');
const P = 'https://pay.com.au/?optimizely_token=c2067cc73a557dd052f189d5d338df08f72f639a54823769691c3b1e650a1cda&optimizely_x_audiences=5173035429265408%2C5278072321081344%2C4890433231257600&optimizely_preview_layer_ids=4677274937589760&optimizely_snippet=s3-5421506776268800&optimizely_preview_mode_CAMPAIGN=4677274937589760&optimizely_embed_editor=false&optimizely_x=6565418192601088';
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ ...devices['Pixel 5'] }); const p = await ctx.newPage();
  await p.goto(P, { waitUntil: 'domcontentloaded' });
  await p.waitForSelector('.cre-t-26-modal-main.active', { state: 'attached', timeout: 40000 }); await p.waitForTimeout(1000);
  await p.click('.cre-t-26-modal-cross-icon-wrapper'); await p.waitForTimeout(1000);
  const a1 = await p.evaluate(() => ({ custom: window.optimizely.get('visitor').custom, vid: window.optimizely.get('visitor_id'), ls: Object.keys(localStorage).filter(k => /optimizely/.test(k)) }));
  console.log('pay.com.au', JSON.stringify(a1));
  const ck = (await ctx.cookies()).filter(c => /optimizely/i.test(c.name)).map(c => c.name + '@' + c.domain + '=' + c.value.slice(0, 20));
  console.log('optly cookies', ck);
  await p.goto('https://id.pay.com.au/register', { waitUntil: 'domcontentloaded', timeout: 90000 }); await p.waitForTimeout(10000);
  const a2 = await p.evaluate(() => ({ hasOptly: !!(window.optimizely && window.optimizely.get), snippet: [...document.scripts].map(s => s.src).filter(s => /optimizely/.test(s)), custom: window.optimizely && window.optimizely.get ? window.optimizely.get('visitor').custom : null, vid: window.optimizely && window.optimizely.get ? window.optimizely.get('visitor_id') : null, events: window.optimizely && window.optimizely.get ? Object.values(window.optimizely.get('data').events).filter(e => e.eventType === 'custom').map(e => e.apiName).slice(0, 40) : null }));
  console.log('id.pay.com.au', JSON.stringify(a2));
  await b.close();
})();

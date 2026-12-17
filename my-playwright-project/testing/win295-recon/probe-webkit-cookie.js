const { webkit, devices } = require('@playwright/test');
(async () => {
  const b = await webkit.launch();
  const ctx = await b.newContext({ ...devices['Desktop Safari'], viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  await p.goto('https://www.winkbeds.com/pages/shop-winkbed?utm_campaign=Cro295mode&_conv_eforce=100351337.1003186530', { waitUntil: 'domcontentloaded', timeout: 120000 });
  await p.waitForTimeout(8000);
  console.log('doc.cookie', await p.evaluate(() => { document.cookie = 'qa_test=1; path=/'; return document.cookie.split('; ').map(c => c.split('=')[0]); }));
  console.log('ctx cookies', (await ctx.cookies()).map(c => c.name + '@' + c.domain));
  const r = await p.evaluate(async () => { const a = await fetch('/cart/add.js', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: [] }) }); const c = await (await fetch('/cart.js')).json(); return { token: c.token, n: c.item_count }; });
  console.log('cart', r);
  await b.close();
})();

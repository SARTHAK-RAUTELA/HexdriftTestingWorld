const { webkit, chromium, devices } = require('@playwright/test');
(async () => {
  for (const [name, bt, dev] of [['webkit', webkit, 'Desktop Safari'], ]) {
    const b = await bt.launch(); const ctx = await b.newContext({ ...devices[dev] }); const p = await ctx.newPage();
    try {
      await p.goto('https://www.winkbeds.com/pages/shop-winkbed?utm_campaign=Cro295mode&_conv_eforce=100351337.1003186530', { waitUntil: 'domcontentloaded', timeout: 90000 });
      await p.waitForTimeout(6000);
      const r = await p.evaluate(async () => {
        const u = await fetch('/cart/update.js', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ updates: { '33210297426': 1 } }) });
        const t = await u.text(); const c2 = await fetch('/cart.js'); const t2 = await c2.text(); return { status: u.status, body: t.slice(0, 140), cartStatus: c2.status, cartBody: t2.slice(0, 100), server: u.headers.get('server'), cfmit: u.headers.get('cf-mitigated') };
        return { title: document.title.slice(0, 30), updateCount: uj.item_count, cartCount: c.item_count, sameToken: uj.token === c.token, cookieCart: /(^|; )cart=/.test(document.cookie), cre: document.cookie.split('; ').filter(x => /cre295/.test(x)).map(x => x.split('=')[0]) };
      });
      console.log(name, JSON.stringify(r));
      await p.evaluate(() => fetch('/cart/clear.js', { method: 'POST' }));
    } catch (e) { console.log(name, 'ERR', e.message.slice(0, 120)); }
    await b.close();
  }
})();

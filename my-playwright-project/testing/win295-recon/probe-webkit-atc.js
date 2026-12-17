const { webkit, devices } = require('@playwright/test');
(async () => {
  const b = await webkit.launch();
  const ctx = await b.newContext({ ...devices['Desktop Safari'], viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  const log = []; p.on('pageerror', e => log.push('pageerror ' + e.message.slice(0, 200)));
  p.on('console', m => { if (/295|WIN/i.test(m.text())) log.push('console ' + m.text().slice(0, 150)); });
  p.on('response', async r => { if (/cart\/(add|update)/.test(r.url()) && r.request().method()==='POST') { let t=''; try{t=(await r.text()).slice(0,160)}catch(e){} log.push('POSTBODY ' + (r.request().postData()||'').slice(0,160) + ' => ' + t); } if (/cart\/(add|update|clear)|cart\.js/.test(r.url())) log.push('resp ' + r.status() + ' ' + r.request().method() + ' ' + r.url().replace(/^https:\/\/[^/]+/, '').slice(0, 60)); });
  await p.goto('https://www.winkbeds.com/pages/shop-winkbed?utm_campaign=Cro295mode&_conv_eforce=100351337.1003186530', { waitUntil: 'commit', timeout: 120000 });
  await p.waitForSelector('.order-form .order-form__add.button', { state: 'attached', timeout: 90000 });
  console.log('title', await p.title(), 'helpers', await p.evaluate(() => !!window.CRE295_helpers), 'fetchHooked', await p.evaluate(() => String(window.fetch).slice(0, 80)));
  await p.waitForTimeout(3000);
  await p.evaluate(() => document.querySelector('.order-form .order-form__add.button').click());
  await p.waitForTimeout(6000);
  console.log('cookies', await p.evaluate(() => document.cookie.split('; ').filter(c => /cre295|^cart=/.test(c))));
  console.log('cart', await p.evaluate(async () => (await (await fetch('/cart.js')).json()).item_count));
  console.log(log.slice(0, 40).join('\n'));
  await b.close();
})();

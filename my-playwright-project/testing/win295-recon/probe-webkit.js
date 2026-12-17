const { webkit, devices } = require('@playwright/test');
(async () => {
  const b = await webkit.launch({ headless: process.env.HEADED ? false : true });
  const ctx = await b.newContext({ ...devices['Desktop Safari'], viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (/295|rror/i.test(m.text())) errs.push('console: ' + m.text().slice(0, 160)); });
  const fails = []; p.on('requestfailed', r => fails.push(r.url().slice(0, 100) + ' ' + (r.failure() || {}).errorText));
  await p.goto('https://www.winkbeds.com/pages/shop-winkbed?utm_campaign=Cro295mode&_conv_eforce=100351337.1003186530', { waitUntil: 'commit', timeout: 120000 });
  for (const s of [5, 15, 30]) {
    await p.waitForTimeout(s === 5 ? 5000 : 10000);
    console.log(s + 's', JSON.stringify(await p.evaluate(() => ({ title: document.title, convert: !!window.convert, helpers: !!window.CRE295_helpers, btn: !!document.querySelector('.order-form .order-form__add.button'), cookies: document.cookie.split('; ').filter(c => /295|conv/.test(c)).map(c => c.slice(0, 40)) }))));
  }
  await p.screenshot({ path: __dirname + '/out/webkit-cloudflare.png' });
  console.log('ERR', errs.slice(0, 15).join('\n')); console.log('FAILED', fails.filter(f => /convert|winkbeds/.test(f)).slice(0, 10).join('\n'));
  await b.close();
})();

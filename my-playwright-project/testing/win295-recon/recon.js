// WIN295 recon: real ATC on V1 force URL, watch cookies + cart writes, then exit intent at ~12s.
const { chromium } = require('@playwright/test');
const URL = 'https://www.winkbeds.com/pages/shop-winkbed?utm_campaign=Cro295mode&_conv_eforce=100351337.' + (process.argv[2] === 'control' ? '1003186529' : '1003186530');
const log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(1) + 's', ...a);
let T0 = Date.now();
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.addInitScript(() => Object.defineProperty(navigator, 'webdriver', { get: () => false }));
  page.on('request', (r) => { if (/\/cart\/(add|update|change|clear)/.test(r.url())) log('REQ', r.method(), r.url().replace('https://www.winkbeds.com', ''), (r.postData() || '').slice(0, 120)); });
  page.on('console', (m) => { if (/295|286/.test(m.text())) log('CONSOLE', m.text().slice(0, 140)); });
  const cookies = async () => (await ctx.cookies()).filter((c) => /29[5]|286/.test(c.name)).map((c) => `${c.name}=${c.value}`).join(' | ');
  await page.goto(URL, { waitUntil: 'domcontentloaded', timeout: 90000 });
  T0 = Date.now();
  await page.waitForTimeout(8000);
  log('cookies after load:', await cookies());
  const atc = await page.evaluate(() => { const b = document.querySelector('.order-form .order-form__add.button'); return b ? (b.tagName + ' ' + b.innerText.trim()) : null; });
  log('ATC button:', atc);
  await page.evaluate(() => document.querySelector('.order-form .order-form__add.button').click());
  await page.waitForTimeout(5000);
  log('cookies after ATC:', await cookies());
  const cart = await page.evaluate(async () => (await (await fetch('/cart.js')).json()).items.map((i) => `${i.quantity}x ${i.title} [${i.variant_title}]`));
  log('cart:', cart);
  const drawer = await page.evaluate(() => {
    const out = [];
    document.querySelectorAll('a[href*="checkout"], button[name="checkout"], [class*="checkout"]').forEach((e) => {
      const r = e.getBoundingClientRect(); if (r.width) out.push(`${e.tagName}.${[...e.classList].slice(0, 3).join('.')} href=${e.getAttribute('href')} "${e.innerText.trim().slice(0, 30)}"`);
    });
    return { popCls: document.querySelector('.pop-cart')?.className, checkoutEls: out };
  });
  log('drawer:', JSON.stringify(drawer, null, 1));
  await page.screenshot({ path: __dirname + '/out/recon-after-atc.png' });
  await page.evaluate(() => document.querySelector('.pop-cart__close')?.click());
  await page.waitForTimeout(1500);
  const exit = () => page.evaluate(() => document.dispatchEvent(new MouseEvent('mouseout', { bubbles: true, clientX: 700, clientY: -2, relatedTarget: null })));
  await exit(); await page.waitForTimeout(2500);
  log('early exit -> modal open?', await page.evaluate(() => document.body.classList.contains('cre-t-295-modal-open')), await cookies());
  await page.waitForTimeout(6000);
  await page.mouse.move(700, 300); await page.mouse.move(700, 5); await page.mouse.move(700, -20);
  await page.waitForTimeout(3000);
  log('real-mouse exit -> modal open?', await page.evaluate(() => document.body.classList.contains('cre-t-295-modal-open')), await cookies());
  if (!(await page.evaluate(() => document.body.classList.contains('cre-t-295-modal-open')))) { await exit(); await page.waitForTimeout(3000); }
  log('body classes', await page.evaluate(() => [...document.body.classList].filter((c) => /cre-t/.test(c)).join(' ')));
  await page.screenshot({ path: __dirname + '/out/recon-modal-' + (process.argv[2] || 'variation') + '.png' });
  await page.reload({ waitUntil: 'domcontentloaded' }); await page.waitForTimeout(8000);
  log('after reload cookies:', await cookies(), 'modal?', await page.evaluate(() => document.body.classList.contains('cre-t-295-modal-open')));
  await page.evaluate(() => fetch('/cart/clear.js', { method: 'POST' }));
  await b.close();
})();

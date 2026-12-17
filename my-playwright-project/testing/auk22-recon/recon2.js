// AUK22 recon 2: buy box at the top position — layout, swatch, add to cart, goals.
// node testing/auk22-recon/recon2.js [variation|control] [width] [height]
const { chromium } = require('@playwright/test');
const path = require('path');
const arm = process.argv[2] || 'variation';
const W = +(process.argv[3] || 1440), H = +(process.argv[4] || 900);
const URLS = {
  control: 'https://www.auk.com/?cro_mode=qa&_conv_eforce=100053237.1000258262',
  variation: 'https://www.auk.com/?cro_mode=qa&_conv_eforce=100053237.1000258263',
};
const GOALS = ['100038580', '100038581', '100038582'];
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: W, height: H } });
  await ctx.route(/\.mp4(\?|$)/, r => r.abort());
  const page = await ctx.newPage();
  const goals = [], logs = [], nav = [];
  page.on('request', r => {
    if (r.method() === 'POST' && /metrics\.convertexperiments\.com\/v1\/track/.test(r.url()))
      for (const m of (r.postData() || '').matchAll(/"goalId":"(\d+)"/g)) if (GOALS.includes(m[1])) goals.push(m[1]);
    if (/cart\/add|cart\.js|\/cart/.test(r.url()) && r.resourceType() !== 'image') nav.push(r.method() + ' ' + r.url().slice(0, 100));
  });
  page.on('pageerror', e => logs.push('PAGEERROR ' + e.message));
  page.on('console', m => { if (/cre-t-22|error/i.test(m.text())) logs.push(m.type() + ': ' + m.text().slice(0, 200)); });
  await page.goto('https://www.auk.com/?country=US', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForTimeout(2500);
  await page.goto(URLS[arm], { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForTimeout(6000);
  for (let y = 0; y <= 7800; y += 400) { await page.evaluate(v => scrollTo({ top: v, behavior: 'instant' }), y); await page.waitForTimeout(150); }
  await page.waitForTimeout(2500);
  const info = await page.evaluate(() => {
    const r = el => { if (!el) return null; const b = el.getBoundingClientRect(); return { top: Math.round(b.top + scrollY), bottom: Math.round(b.bottom + scrollY), left: Math.round(b.left), width: Math.round(b.width), height: Math.round(b.height) }; };
    const ps = document.querySelector('.shopify-section.ProductBlock');
    const prev = ps && ps.previousElementSibling;
    const tgt = document.querySelector('.shopify-section.SeedsSlider > section');
    const blk = document.querySelector('#auk-mini-2');
    const atc = document.querySelectorAll('[data-testid="add-to-cart"]');
    const h = tgt && tgt.querySelector('h2, h3');
    return {
      atTop: ps && ps.classList.contains('cre-t-22-auk-at-top'), prevSection: prev && prev.className,
      prevContent: prev && r(prev.querySelector('section') || prev), section: r(ps), block: r(blk), target: r(tgt), targetHeading: h && h.textContent.trim(),
      atcCount: atc.length, atcs: [...atc].map(a => ({ text: a.textContent.trim(), ...r(a), inPS: !!a.closest('.shopify-section.ProductBlock') })),
      psChildren: ps && [...ps.children].map(c => c.tagName + '#' + c.id + '.' + String(c.className).slice(0, 60)),
      anchors: [...document.querySelectorAll('a[href*="#"]')].map(a => a.getAttribute('href')).filter((v, i, s) => s.indexOf(v) === i).slice(0, 20),
      swatches: [...document.querySelectorAll('[data-testid="variant-group-Color"] label')].map(l => l.getAttribute('aria-label') || l.textContent.trim()).slice(0, 10),
    };
  });
  console.log('INFO', JSON.stringify(info, null, 1));
  const tag = `${arm}_${W}`;
  await page.evaluate(() => { const b = document.querySelector('#auk-mini-2'); scrollTo({ top: b.getBoundingClientRect().top + scrollY - 250, behavior: 'instant' }); });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: path.join(__dirname, tag + '_buybox_top.png') });
  // colour change
  const sw = page.locator('.shopify-section.ProductBlock [data-testid="variant-group-Color"] label').nth(2);
  if (await sw.count()) { await sw.click(); await page.waitForTimeout(1500); }
  console.log('AFTER SWATCH', page.url(), await page.evaluate(() => (document.querySelector('[data-testid="order-total"]') || {}).innerText));
  // add to cart
  await page.locator('.shopify-section.ProductBlock [data-testid="add-to-cart"]').first().click();
  await page.waitForTimeout(5000);
  console.log('AFTER ATC url', page.url());
  await page.screenshot({ path: path.join(__dirname, tag + '_after_atc.png') });
  console.log('CART REQ', nav.join('\n'));
  console.log('GOALS', JSON.stringify(goals));
  console.log('LOGS', logs.join('\n'));
  await browser.close();
})();

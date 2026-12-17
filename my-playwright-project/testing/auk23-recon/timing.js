// AUK23 timing: when does the buy-box ATC appear vs when Convert runs the variation? (no user scroll)
const { chromium, devices } = require('@playwright/test');
const scrollFirst = process.argv[2] === 'scroll';
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ ...devices['Pixel 5'] });
  await ctx.route(/convertexperiments\.com\/v1\/js\//, async route => {
    const res = await route.fetch(); let body = await res.text();
    body = body.replace(/"device":\{[^}]*\}/, '"device":{"mobile":true,"tablet":false,"desktop":false}');
    await route.fulfill({ response: res, body });
  });
  await ctx.addInitScript(() => {
    window.__t0 = performance.now(); window.__marks = {};
    new MutationObserver(() => {
      const m = window.__marks;
      if (!m.atc && document.querySelector('.main-content .bg-main-bg [data-testid="add-to-cart"]')) m.atc = Math.round(performance.now());
      if (!m.body23 && document.body && document.body.classList.contains('cre-t-23')) m.body23 = Math.round(performance.now());
      if (!m.cta && document.querySelector('.cre-t-23-cta')) m.cta = Math.round(performance.now());
    }).observe(document, { childList: true, subtree: true, attributes: true });
  });
  const page = await ctx.newPage();
  page.on('console', m => { if (/cre-t-23/.test(m.text())) console.log('CONSOLE @', Date.now(), m.text()); });
  await page.goto('https://www.auk.com/?country=US', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForTimeout(2500);
  await page.goto('https://www.auk.com/?cro_mode=qa&_conv_eforce=100053232.1000258252', { waitUntil: 'domcontentloaded', timeout: 90000 });
  if (scrollFirst) { await page.waitForTimeout(1500); for (let y = 0; y < 20000; y += 1500) { await page.evaluate(v => scrollTo(0, v), y); await page.waitForTimeout(100); } }
  await page.waitForTimeout(25000);
  const r = await page.evaluate(() => ({ marks: window.__marks, loadEnd: Math.round(performance.timing.loadEventEnd - performance.timing.navigationStart), cur: Object.keys(window.convert.currentData.experiences), hist: Object.keys(window.convert.historicalData.experiences) }));
  console.log(scrollFirst ? 'SCROLL-FIRST' : 'NO-SCROLL', JSON.stringify(r));
  await browser.close();
})();

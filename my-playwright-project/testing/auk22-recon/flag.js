// AUK22: find which script sets window.test_AUK22_Experiment and when (scroll position), and whether Convert activates after it.
const { chromium } = require('@playwright/test');
const W = +(process.argv[2] || 1440), H = +(process.argv[3] || 900);
const URL_V = 'https://www.auk.com/?cro_mode=qa&_conv_eforce=100053237.1000258263';
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: W, height: H } });
  await ctx.route(/\.mp4(\?|$)/, r => r.abort());
  const hits = [];
  ctx.on('response', async res => {
    const t = res.request().resourceType();
    if (t !== 'script' && t !== 'document') return;
    try { const b = await res.text(); const i = b.search(/test_AUK2\d|AUK22|auk22/i); if (i >= 0) hits.push(res.url().slice(0, 140) + ' :: ' + b.slice(Math.max(0, i - 600), i + 400).replace(/\s+/g, ' ')); } catch (e) {}
  });
  await ctx.addInitScript(() => {
    window.__flagLog = [];
    let v;
    Object.defineProperty(window, 'test_AUK22_Experiment', {
      configurable: true,
      get() { return v; },
      set(x) { v = x; window.__flagLog.push({ val: x, y: Math.round(scrollY), t: Math.round(performance.now()), stack: (new Error().stack || '').split('\n').slice(1, 5).join(' | ') }); },
    });
  });
  const page = await ctx.newPage();
  await page.goto('https://www.auk.com/?country=US', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForTimeout(2500);
  await page.goto(URL_V, { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForTimeout(8000);
  const st = () => page.evaluate(() => ({ y: Math.round(scrollY), flag: window.test_AUK22_Experiment, body: document.body.classList.contains('cre-t-22-auk'), exps: window.convert && window.convert.currentData ? Object.keys(window.convert.currentData.experiences || {}) : null, log: window.__flagLog }));
  console.log('AFTER LOAD', JSON.stringify(await st()));
  for (let y = 0; y < 21000; y += 250) {
    await page.evaluate(v => window.scrollTo({ top: v, behavior: 'instant' }), y);
    await page.waitForTimeout(150);
    const s = await page.evaluate(() => ({ f: window.test_AUK22_Experiment, b: document.body.classList.contains('cre-t-22-auk') }));
    if (s.f || s.b) { console.log('FLAG/ACTIVE at y', y, JSON.stringify(s)); break; }
  }
  await page.waitForTimeout(3000);
  console.log('END', JSON.stringify(await st()));
  console.log('HITS\n' + hits.join('\n\n'));
  await browser.close();
})();

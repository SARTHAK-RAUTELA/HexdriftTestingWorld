// AUK23 recon 6: full site QA panel text (with device patch), screenshot, Convert activation state
const { chromium, devices } = require('@playwright/test');
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ ...devices['Pixel 5'] });
  await ctx.route(/convertexperiments\.com\/v1\/js\//, async route => {
    const res = await route.fetch(); let body = await res.text();
    body = body.replace(/"device":\{[^}]*\}/, '"device":{"mobile":true,"tablet":false,"desktop":false}');
    await route.fulfill({ response: res, body });
  });
  const page = await ctx.newPage();
  const logs = []; page.on('console', m => logs.push(m.text().slice(0, 200)));
  await page.goto('https://www.auk.com/?country=US', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(3000);
  await page.goto('https://www.auk.com/?cro_mode=qa&_conv_eforce=100053232.1000258252', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(10000);
  await page.screenshot({ path: __dirname + '/r6.png' });
  const d = await page.evaluate(() => {
    const els = [...document.querySelectorAll('body *')].filter(x => /Experiment preview/.test(x.innerText || '') && (x.innerText || '').length < 6000).sort((a, b) => b.innerText.length - a.innerText.length);
    return { panel: els[0] && els[0].innerText, url: location.href, cur: JSON.stringify(window.convert.currentData).slice(0, 300), hist: JSON.stringify(window.convert.historicalData), portal: [...document.querySelectorAll('.portal')].map(p => p.innerText.slice(0, 80)) };
  });
  console.log(JSON.stringify(d, null, 1));
  console.log(logs.filter(l => /conv|cre|qa/i.test(l)).slice(0, 15).join('\n'));
  await browser.close();
})();

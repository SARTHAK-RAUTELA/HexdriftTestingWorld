// AUK23 recon 2: dump QA panel text + country links, then pick US and look for the buy box
const { chromium, devices } = require('@playwright/test');
const path = require('path');
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ ...devices['Pixel 5'] });
  const page = await ctx.newPage();
  await page.goto('https://www.auk.com/?cro_mode=qa&_conv_eforce=100053232.1000258252', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(8000);
  const d = await page.evaluate(() => {
    const asides = [...document.querySelectorAll('aside')].map(a => a.innerText).join('\n=====\n');
    let exps = null;
    try { const d = window.convert.data; exps = JSON.stringify(Object.keys(d)) + ' | ' + JSON.stringify((d.experiences || []).map(e => [e.id, e.name, e.status, e.type, (e.variations || []).map(v => v.id + ':' + v.name)])).slice(0, 3000); } catch (e) { exps = 'err ' + e.message; }
    const panel = asides + '\n\nCONVERT EXPS: ' + exps;
    const links = [...document.querySelectorAll('.portal a, .portal button')].map(a => (a.innerText || '').trim() + ' -> ' + (a.getAttribute('href') || a.getAttribute('data-country') || '')).filter(s => s.length < 120).slice(0, 40);
    return { url: location.href, panel: panel, links, cookies: document.cookie.split('; ').filter(c => /conv|cro|country|locale|currency|_conv/i.test(c)) };
  });
  console.log(JSON.stringify(d, null, 1));
  await browser.close();
})();

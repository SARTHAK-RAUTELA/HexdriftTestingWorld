// AUK23 recon 3: dump Convert config for exp 100053232 (audiences/locations) + the site QA panel
const { chromium, devices } = require('@playwright/test');
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ ...devices['Pixel 5'] });
  const page = await ctx.newPage();
  await page.goto('https://www.auk.com/?country=US', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2000);
  await page.goto('https://www.auk.com/?cro_mode=qa&_conv_eforce=100053232.1000258252', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(8000);
  const d = await page.evaluate(() => {
    const D = window.convert.data;
    const e = D.experiences.find(x => x.id == '100053232');
    const strip = o => JSON.stringify(o, (k, v) => (k === 'changes' ? '[changes x' + v.length + ']' : v));
    const auds = (e.audiences || []).map(id => D.audiences.find(a => a.id == id));
    const locs = (e.locations || []).map(id => D.locations.find(a => a.id == id));
    const panel = [...document.querySelectorAll('body *')].filter(x => /Experiment preview/.test(x.innerText || '') && x.children.length > 1).sort((a, b) => a.innerText.length - b.innerText.length)[0];
    return { exp: strip(e).slice(0, 2500), auds: JSON.stringify(auds).slice(0, 2500), locs: JSON.stringify(locs).slice(0, 1500), panel: panel && panel.innerText };
  });
  for (const k in d) console.log('### ' + k + '\n' + d[k]);
  await browser.close();
})();

// Collect sample NP/LP links + pro service page hrefs from control page
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  await p.goto('https://www.thumbtack.com/k/house-cleaning/near-me', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await p.waitForSelector('#pro_list_header', { state: 'attached', timeout: 40000 }); await p.waitForTimeout(3000);
  const r = await p.evaluate(() => {
    const hs = [...document.querySelectorAll('a[href]')].map(a => a.href.split('?')[0]);
    return { np: [...new Set(hs.filter(h => /\/k\/[^/]+\/near-me/.test(h)))].slice(0, 12), lp: [...new Set(hs.filter(h => /thumbtack\.com\/[a-z]{2}\/[a-z-]+\/[a-z-]+\/?$/.test(h)))].slice(0, 12), svc: [...new Set(hs.filter(h => /\/service\//.test(h)))].slice(0, 3),
      cta: [...document.querySelectorAll('[class*="pro-list-results-front-door"] a, [class*="pro-list-results-front-door"] button')].slice(0, 6).map(e => e.tagName + ' ' + (e.innerText || '').slice(0, 30) + ' ' + (e.href || '')) };
  });
  console.log(JSON.stringify(r, null, 1));
  await b.close();
})();

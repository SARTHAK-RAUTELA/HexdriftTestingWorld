// list visible form controls near the comparison list (V1 /comparison/)
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const page = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  await page.goto('https://petinsurancegurus.com/comparison/?cro_mode=qa&_conv_eforce=100053185.1000258161', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(10000);
  console.log((await page.evaluate(() => [...document.querySelectorAll('input, select, button')].filter(e => e.offsetParent).map(e => `${e.tagName} type=${e.type} id=${e.id} name=${e.name} ph=${e.placeholder || ''} cls=${String(e.className).slice(0, 40)} txt=${(e.innerText || '').trim().slice(0, 25)}`))).join('\n'));
  await b.close();
})();

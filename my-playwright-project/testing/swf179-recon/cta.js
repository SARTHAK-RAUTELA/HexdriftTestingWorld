const { chromium } = require('@playwright/test');
(async () => { const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  await p.goto('https://petinsurancegurus.com/?utm_campaign=Cro179mode&_conv_eforce=100053265.1000258324', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(6000);
  console.log(JSON.stringify(await p.evaluate(() => [...document.querySelectorAll('a[href]')].filter(a => a.offsetParent && !a.href.includes('petinsurancegurus.com') ).slice(0, 8).map(a => ({ t: a.textContent.trim().slice(0, 30), h: a.getAttribute('href').slice(0, 90), c: a.className, rel: a.rel, tgt: a.target, p: a.parentElement.className.slice(0, 60) }))), null, 1));
  console.log(await p.evaluate(() => (window.convert && JSON.stringify(Object.values(window.convert.data.experiences).filter(e => String(e.id) === '100052764').map(e => ({ id: e.id, status: e.status })))) ));
  await b.close(); })();

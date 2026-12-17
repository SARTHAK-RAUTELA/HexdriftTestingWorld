// FDRPL R2: dump the deployed FD-Remove-Pro-List CSS/JS from a live V1 page. node r2-code.js
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
(async () => { const b = await chromium.launch({ channel: 'chrome' }); const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  await p.goto('https://www.thumbtack.com/k/house-cleaning/near-me?TT_QA=fd_remove', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await p.waitForSelector('h1', { state: 'attached', timeout: 60000 }); await p.waitForTimeout(5000);
  const out = await p.evaluate(() => ({ body: document.body.className,
    styles: [...document.querySelectorAll('style')].map(s => s.textContent).filter(t => /FD-Remove-Pro-List/.test(t)),
    scripts: [...document.scripts].map(s => s.textContent).filter(t => /FD-Remove-Pro-List/.test(t)).map(t => { const i = t.indexOf('FD-Remove-Pro-List'); return t.slice(Math.max(0, i - 300), i + 2500); }) }));
  fs.writeFileSync(path.join(__dirname, 'r2-deployed.json'), JSON.stringify(out, null, 1));
  console.log(out.body); out.styles.forEach(s => console.log('--- STYLE ---\n' + s)); console.log('scripts w/ name:', out.scripts.length);
  await b.close(); })();

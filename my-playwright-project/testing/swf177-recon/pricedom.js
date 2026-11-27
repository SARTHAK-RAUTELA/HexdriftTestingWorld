const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  for (const p of ['/home/', '/']) {
    const page = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
    await page.goto(`https://petinsurancegurus.com${p}?cro_mode=qa&_conv_eforce=100053185.1000258161`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.plan-box', { state: 'attached', timeout: 60000 }); await page.waitForTimeout(18000);
    console.log('==', p, await page.evaluate(() => {
      const c = document.querySelector('.plan-repeater[data-unique="comparison-table"] > [data-unique^="outbound-partner-clicks-"]');
      return c.getAttribute('data-unique') + ' body:' + document.body.className.match(/cre-t-\d+|SWF\d+/g) + '\n' + [...c.querySelectorAll('.plan-detail-content')].map(e => e.outerHTML.replace(/\s+/g, ' ').slice(0, 400)).join('\n');
    }));
  }
  await b.close();
})();

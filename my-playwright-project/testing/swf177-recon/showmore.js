// SWF177: V1 — user clicks Show More after init; are #8/#9 ratings updated?
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  for (let i = 0; i < +(process.argv[2] || 5); i++) {
    const page = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
    await page.goto(`https://petinsurancegurus.com/?cro_mode=qa&_conv_eforce=100053185.1000258161&r=${Date.now()}`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.plan-box', { state: 'attached', timeout: 60000 }); await page.waitForTimeout(18000);
    await page.locator('.oxy-read-more-link').first().click(); await page.waitForTimeout(5000);
    console.log(`#${i}`, await page.evaluate(() => [...document.querySelectorAll('.plan-repeater[data-unique="comparison-table"] > [data-unique$="-Listing-Only"]')].slice(7, 10)
      .map(c => c.getAttribute('data-unique').replace(/outbound-partner-clicks-|-Listing-Only/g, '') + ' ' + (c.querySelector('.score .rating, .scorecard .rating') || {}).innerText?.replace(/\s+/g, ' ')).join(' | ')));
    await page.context().close();
  }
  await b.close();
})();

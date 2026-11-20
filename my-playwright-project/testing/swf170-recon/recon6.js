// Recon 6: iPhone 12 (WebKit) + Pixel 5 spot-check of class loss, V2 header CTA, V2 body CTA
const { webkit, chromium, devices } = require('@playwright/test');
const fs = require('fs');
const OUT = 'qa-knowledge-base/travel-insurance-gurus/swf170-recon/';
const url = id => `https://www.travelfullyinsured.com/?utm_campaign=Cro170mode&convert_action=convert_vpreview&convert_e=100053139&convert_v=${id}&_conv_eforce=100053139.${id}`;
const ID = { control: '1000258058', v1: '1000258059', v2: '1000258060' };
const log = {};
(async () => {
  for (const [name, bt, dev] of [['iphone12', webkit, devices['iPhone 12']], ['pixel5', chromium, devices['Pixel 5']]]) {
    const browser = await bt.launch();
    for (const arm of Object.keys(ID)) {
      const ctx = await browser.newContext(dev);
      const page = await ctx.newPage();
      await page.goto(url(ID[arm]), { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(7000);
      const st = await page.evaluate(() => ({
        base: document.body.classList.contains('cre-t-170'),
        home: document.body.classList.contains('cre-t-170-home'),
        headerCta: [...document.querySelectorAll('form[action="/go/quote"]')].filter(f => !f.closest('main section') && f.getClientRects().length && getComputedStyle(f).display !== 'none').length,
        docW: document.documentElement.scrollWidth, vw: innerWidth,
      }));
      await page.screenshot({ path: OUT + `r6-${arm}-${name}.png` });
      if (arm === 'v2') {
        const cta = page.locator('main section form[action="/go/quote"] button').filter({ visible: true }).nth(1);
        await cta.scrollIntoViewIfNeeded().catch(() => {});
        await cta.click({ timeout: 8000 }).catch(e => st.ctaErr = e.message.slice(0, 80));
        await page.waitForTimeout(2500);
        st.afterBodyCta = page.url().replace(/\?.*/, '');
      }
      log[`${arm}-${name}`] = st;
      await ctx.close();
    }
    await browser.close();
  }
  fs.writeFileSync(OUT + 'recon6.json', JSON.stringify(log, null, 2));
  console.log(JSON.stringify(log));
})();

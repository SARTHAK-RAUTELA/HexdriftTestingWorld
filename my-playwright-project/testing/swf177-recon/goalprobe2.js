// SWF177: goals fired per clicked element (#1 CTA, #1 logo, Best Overall CTA, #2 ASPCA CTA) per arm.
const { chromium } = require('playwright');
const ARMS = { control: '1000258160', v1: '1000258161', v2: '1000258162', v3: '1000258163' };
const P = process.env.P || '/';
const TARGETS = {
  first_cta: `.plan-repeater[data-unique="comparison-table"] > [data-unique^="outbound-partner-clicks-"]:not(.best-overall-container):not(:has(.best-overall-bubble)) .see-plans-button`,
  first_logo: `.plan-repeater[data-unique="comparison-table"] > [data-unique^="outbound-partner-clicks-"]:not(.best-overall-container):not(:has(.best-overall-bubble)) .provider-link`,
  best_cta: `[data-unique="best-overall"] .see-plans-button, .plan-repeater[data-unique="comparison-table"] > [data-unique^="outbound-partner-clicks-"]:has(.best-overall-bubble) .see-plans-button`,
  aspca_cta: `[data-unique="outbound-partner-clicks-ASPCA-Listing-Only"] .see-plans-button`,
};
(async () => {
  const b = await chromium.launch();
  for (const arm of (process.env.ARMS || 'control,v1,v2,v3').split(',')) for (const [tn, sel] of Object.entries(TARGETS)) {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
    await ctx.route(/go\.petinsurancegurus\.com\/9W598/, r => r.fulfill({ status: 200, body: 'stub' }));
    const page = await ctx.newPage();
    const posts = [];
    page.on('request', r => { if (/metrics\.convertexperiments\.com/.test(r.url())) posts.push(r.postData() || ''); });
    await page.goto(`https://petinsurancegurus.com${P}?cro_mode=qa&_conv_eforce=100053185.${ARMS[arm]}`, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForSelector('.plan-box', { state: 'attached', timeout: 60000 }); await page.waitForTimeout(18000);
    const el = page.locator(sel).first();
    const card = await el.evaluate(e => (e.closest('[data-unique$="-Listing-Only"]') || {}).getAttribute?.('data-unique')).catch(() => 'n/a');
    const n0 = posts.length;
    await el.click({ timeout: 10000 }).catch(e => console.log('clickErr', e.message.split('\n')[0]));
    await page.waitForTimeout(8000);
    const g = [...new Set([...posts.slice(n0).join(' ').matchAll(/"goalId":"?(\d+)/g)].map(m => m[1]))];
    console.log(`${arm.padEnd(8)} ${P} ${tn.padEnd(11)} ${String(card).replace(/outbound-partner-clicks-|-Listing-Only/g, '').padEnd(9)} goals=${g.join(',')}`);
    await ctx.close();
  }
  await b.close();
})();

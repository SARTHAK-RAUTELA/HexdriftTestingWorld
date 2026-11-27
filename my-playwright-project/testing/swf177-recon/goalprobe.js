// SWF177: Convert track payloads (goal ids) on load vs on #1 CTA click.
const { chromium } = require('playwright');
const ARMS = { control: '1000258160', v1: '1000258161', v2: '1000258162', v3: '1000258163' };
(async () => {
  const b = await chromium.launch();
  for (const arm of (process.env.ARMS || 'control,v1,v2,v3').split(',')) {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
    await ctx.route(/go\.petinsurancegurus\.com\/9W598/, r => r.fulfill({ status: 200, body: 'stub' }));
    const page = await ctx.newPage();
    const posts = [];
    page.on('request', r => { if (/metrics\.convertexperiments\.com/.test(r.url())) posts.push(r.postData() || ''); });
    await page.goto(`https://petinsurancegurus.com/?cro_mode=qa&_conv_eforce=100053185.${ARMS[arm]}`, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForSelector('.plan-box', { state: 'attached', timeout: 60000 }); await page.waitForTimeout(18000);
    const n0 = posts.length;
    const goalsOf = s => [...new Set([...s.matchAll(/"goalId":"?(\d+)/g)].map(m => m[1]))];
    const first = page.locator('.plan-repeater[data-unique="comparison-table"] > [data-unique^="outbound-partner-clicks-"] .see-plans-button').first();
    const du = await first.evaluate(e => e.closest('[data-unique^="outbound"]').getAttribute('data-unique'));
    await first.click(); await page.waitForTimeout(9000);
    console.log(`== ${arm} card1=${du}\n  load goals: ${goalsOf(posts.slice(0, n0).join(' '))}\n  click goals: ${goalsOf(posts.slice(n0).join(" "))} perReq=${posts.slice(n0).map(x=>goalsOf(x).join("+")).join(" | ")} b110=${(posts.join(" ").match(/100053110":"(d+)/)||[])[1]}\n  click payload sample: ${posts.slice(n0).join(' ').slice(0, 600)}`);
    await ctx.close();
  }
  await b.close();
})();

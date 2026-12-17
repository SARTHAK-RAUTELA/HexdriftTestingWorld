const { webkit, devices } = require('@playwright/test');
(async () => { const b = await webkit.launch(); let hits = 0, n = 0;
  for (const u of ['/', '/comparison/', '/', '/comparison/', '/', '/comparison/', '/', '/comparison/']) {
    const ctx = await b.newContext({ ...devices['iPhone 12'] }); const p = await ctx.newPage(); const e = [];
    p.on('pageerror', x => e.push(x.message));
    await p.goto('https://petinsurancegurus.com' + u + '?utm_campaign=Cro179mode&_conv_eforce=100053265.' + process.argv[2], { waitUntil: 'load', timeout: 90000 }).catch(() => {}); await p.waitForTimeout(3000);
    n++; if (e.some(m => /tippy/.test(m))) hits++; console.log(u, e.map(m => m.slice(0, 60)));
    await ctx.close(); }
  console.log('tippy errors arm ' + process.argv[2] + `: ${hits}/${n}`); await b.close(); })();

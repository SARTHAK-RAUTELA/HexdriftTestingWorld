// FDRPL R2: repeat the Pro List flash sampler N times (V1). node r2-flash.js [runs] [url]
const { chromium } = require('playwright');
const N = +(process.argv[2] || 6); const URL = process.argv[3] || 'https://www.thumbtack.com/k/house-cleaning/near-me?TT_QA=fd_remove';
(async () => { const b = await chromium.launch({ channel: 'chrome' });
  for (let i = 0; i < N; i++) { const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }); const p = await ctx.newPage();
    await p.addInitScript(() => { window.__fd = { first: null, gone: null, classAt: null, styleAt: null };
      const tick = () => { const el = document.getElementById('pro_list_header'); const vis = el && el.getBoundingClientRect().height > 0 && getComputedStyle(el).display !== 'none'; const t = Math.round(performance.now());
        if (vis && !window.__fd.first) window.__fd.first = t; if (!vis && window.__fd.first && !window.__fd.gone) window.__fd.gone = t;
        if (!window.__fd.classAt && document.body && document.body.classList.contains('FD-Remove-Pro-List')) window.__fd.classAt = t;
        if (!window.__fd.styleAt && [...document.querySelectorAll('style')].some(s => s.textContent.includes('FD-Remove-Pro-List'))) window.__fd.styleAt = t;
        if (performance.now() < 15000) requestAnimationFrame(tick); }; requestAnimationFrame(tick); });
    await p.goto(URL, { waitUntil: 'domcontentloaded', timeout: 90000 }); await p.waitForTimeout(9000);
    const fd = await p.evaluate(() => window.__fd); console.log(i + 1, JSON.stringify(fd), fd.first ? `FLASH ${(fd.gone || fd.classAt) - fd.first}ms` : 'no flash');
    await ctx.close(); }
  await b.close(); })();

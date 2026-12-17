// R2: desktop/tablet header overflow per arm (deployed CSS only)
const { chromium } = require('@playwright/test');
const ARMS = { C: '1000258324', V1: '1000258325', V4: '1000258328' };
const W = [992, 1000, 1010, 1020, 1030, 1040, 1050, 1060, 1061, 1080, 1100, 1150, 1200, 1280];
(async () => {
  const b = await chromium.launch();
  for (const [arm, id] of Object.entries(ARMS)) {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }); const p = await ctx.newPage();
    await p.goto(`https://petinsurancegurus.com/?utm_campaign=Cro179mode&_conv_eforce=100053265.${id}`, { waitUntil: 'domcontentloaded', timeout: 90000 });
    await p.waitForSelector('.cre-t-179-vetApprovedLink', { state: 'attached', timeout: 30000 }); await p.waitForTimeout(2500);
    const row = [];
    for (const w of W) {
      await p.setViewportSize({ width: w, height: 900 }); await p.waitForTimeout(300);
      const m = await p.evaluate(() => { const lis = [...document.querySelectorAll('.oxy-site-navigation.header-nav ul > li')].filter(l => l.offsetParent && l.textContent.trim());
        const li = document.querySelector('.cre-t-179-vetApprovedLink'); const r = li.getBoundingClientRect();
        return { sw: document.documentElement.scrollWidth, vw: document.documentElement.clientWidth, rows: new Set(lis.map(l => Math.round(l.getBoundingClientRect().top))).size, lh: Math.round(r.height) }; });
      row.push(`${w}:${m.sw > m.vw ? 'OVER+' + (m.sw - m.vw) : 'ok'}${m.rows > 1 ? '/wrap' + m.rows : ''}${m.lh > 40 ? '/tall' + m.lh : ''}`);
      if (arm === 'V4' && (w === 1000 || w === 1040)) await p.screenshot({ path: `testing/swf179-recon/out/probe/r2-desk-${w}-${arm}.png`, clip: { x: 0, y: 0, width: w, height: 140 } });
    }
    console.log(arm, row.join(' '));
    await ctx.close();
  }
  await b.close();
})();

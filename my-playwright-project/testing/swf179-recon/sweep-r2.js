// Header overflow sweep per arm, with and without a candidate CSS fix
const { chromium, devices } = require('@playwright/test');
const ARMS = { C: '1000258324', V1: '1000258325', V2: '1000258326', V3: '1000258327', V4: '1000258328' };
const FIX = `@media (max-width:430px){html body .oxy-header-right nav li{margin-right:5px !important}html body .oxy-header-right nav li a,html body .cre-t-179-vetApprovedLink{font-size:13px !important}html body .cre-t-179-navHeart{margin-left:3px}}
@media (max-width:370px){html body .oxy-header-right nav li{margin-right:4px !important}html body .oxy-header-right nav li a,html body .cre-t-179-vetApprovedLink{font-size:11px !important}html body .cre-t-179-navHeart{width:10px !important;height:9px}}`;
const W = [320, 330, 350, 360, 365, 370, 371, 375, 380, 390, 393, 400, 412, 414, 430, 500, 600, 768, 769, 800, 900, 991, 1000]; const W0 = [320, 340, 360, 375, 390, 393, 414, 430];
(async () => {
  const b = await chromium.launch();
  for (const [arm, id] of Object.entries(ARMS)) {
    const ctx = await b.newContext({ ...devices['Pixel 5'] }); const p = await ctx.newPage();
    await p.goto(`https://petinsurancegurus.com/?utm_campaign=Cro179mode&_conv_eforce=100053265.${id}`, { waitUntil: 'domcontentloaded', timeout: 90000 });
    await p.waitForSelector('.cre-t-179-vetApprovedLink', { state: 'attached', timeout: 30000 }); await p.waitForTimeout(2500);
    const row = [];
    for (const fix of [false]) {
      if (fix) await p.addStyleTag({ content: FIX });
      for (const w of W) {
        await p.setViewportSize({ width: w, height: 800 }); await p.waitForTimeout(250);
        const m = await p.evaluate(() => { const lis = [...document.querySelectorAll('.oxy-site-navigation.header-nav ul > li')].filter(l => l.offsetParent && l.textContent.trim());
          return { r: Math.round(Math.max(...lis.map(l => l.getBoundingClientRect().right))), sw: document.documentElement.scrollWidth, vw: document.documentElement.clientWidth, rows: new Set(lis.map(l => Math.round(l.getBoundingClientRect().top))).size }; });
        row.push(`${fix ? 'FIX ' : ''}${w}:${m.sw > m.vw ? 'OVER+' + (m.sw - m.vw) : 'ok'}${m.rows > 1 ? '/wrap' : ''}`);
      }
      if (fix) await p.setViewportSize({ width: 390, height: 800 }), await p.screenshot({ path: `testing/swf179-recon/out/probe/fix-390-${arm}.png`, clip: { x: 0, y: 0, width: 390, height: 130 } });
      if (fix) await p.setViewportSize({ width: 320, height: 800 }), await p.screenshot({ path: `testing/swf179-recon/out/probe/fix-320-${arm}.png`, clip: { x: 0, y: 0, width: 320, height: 130 } });
    }
    console.log(arm, row.join(' '));
    await ctx.close();
  }
  await b.close();
})();

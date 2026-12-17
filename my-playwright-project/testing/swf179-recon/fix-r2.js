// R2: verify a candidate CSS fix that wins over the dev's (body.cre-t-179 ...) rules, all arms, mobile + desktop bands
const { chromium } = require('@playwright/test');
const ARMS = { C: '1000258324', V1: '1000258325', V2: '1000258326', V3: '1000258327', V4: '1000258328' };
const N = 'html body.cre-t-179 .oxy-header-right .oxy-site-navigation.header-nav ul li';
const FIX = `@media screen and (max-width:430px){${N}{margin-right:5px !important}${N},${N} a{font-size:13px !important}}
@media screen and (max-width:370px){${N}{margin-right:4px !important}${N},${N} a{font-size:11px !important}html body .cre-t-179-navHeart{width:10px !important;height:9px;margin-right:3px}}
@media screen and (min-width:992px) and (max-width:1149px){html body .oxy-header-left img{width:330px !important}${N}{margin-left:12px !important}}`;
const W = [320, 340, 360, 370, 371, 375, 390, 393, 414, 430, 431, 500, 768, 992, 1000, 1024, 1060, 1061, 1080, 1100, 1149, 1150, 1200];
(async () => {
  const b = await chromium.launch();
  const ctx0 = await b.newContext(); const p0 = await ctx0.newPage();
  await p0.goto(`https://petinsurancegurus.com/?utm_campaign=Cro179mode&_conv_eforce=100053265.1000258328`, { waitUntil: 'domcontentloaded', timeout: 90000 });
  await p0.waitForSelector('.cre-t-179-vetApprovedLink', { state: 'attached' }); await p0.waitForTimeout(2000);
  for (const w of [1080, 1200, 1440]) { await p0.setViewportSize({ width: w, height: 900 }); await p0.waitForTimeout(300);
    console.log('base', w, JSON.stringify(await p0.evaluate(() => { const li = [...document.querySelectorAll('.oxy-site-navigation.header-nav ul > li')].find(l => l.offsetParent && l.querySelector('a')); const img = document.querySelector('.oxy-header-left img'); const s = getComputedStyle(li); return { mr: s.marginRight, ml: s.marginLeft, pl: s.paddingLeft, pr: s.paddingRight, fs: getComputedStyle(li.querySelector('a')).fontSize, logo: img && Math.round(img.getBoundingClientRect().width) }; }))); }
  await ctx0.close();
  for (const [arm, id] of Object.entries(ARMS)) {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }); const p = await ctx.newPage();
    await p.goto(`https://petinsurancegurus.com/?utm_campaign=Cro179mode&_conv_eforce=100053265.${id}`, { waitUntil: 'domcontentloaded', timeout: 90000 });
    await p.waitForSelector('.cre-t-179-vetApprovedLink', { state: 'attached', timeout: 30000 }); await p.waitForTimeout(2500);
    await p.addStyleTag({ content: FIX });
    const row = [];
    for (const w of W) {
      await p.setViewportSize({ width: w, height: 800 }); await p.waitForTimeout(250);
      const m = await p.evaluate(() => { const lis = [...document.querySelectorAll('.oxy-site-navigation.header-nav ul > li')].filter(l => l.offsetParent && l.textContent.trim());
        return { sw: document.documentElement.scrollWidth, vw: document.documentElement.clientWidth, rows: new Set(lis.map(l => Math.round(l.getBoundingClientRect().top))).size }; });
      row.push(`${w}:${m.sw > m.vw ? 'OVER+' + (m.sw - m.vw) : 'ok'}${m.rows > 1 ? '/wrap' : ''}`);
      if (arm === 'V4' && [320, 390, 1080].includes(w)) await p.screenshot({ path: `qa-knowledge-base/pet-insurance-gurus/swf179-screenshots/r2-fix-${arm}-${w}.png`, clip: { x: 0, y: 0, width: w, height: w < 500 ? 130 : 120 } });
    }
    console.log(arm, row.join(' '));
    await ctx.close();
  }
  await b.close();
})();

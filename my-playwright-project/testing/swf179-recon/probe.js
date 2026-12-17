// Quick live probe of all 5 SWF179 arms: nav, heart, hero copy, overflow, screenshots
const { chromium, devices } = require('@playwright/test');
const fs = require('fs'); const path = require('path');
const OUT = path.join(__dirname, 'out', 'probe'); fs.mkdirSync(OUT, { recursive: true });
const ARMS = { C: '1000258324', V1: '1000258325', V2: '1000258326', V3: '1000258327', V4: '1000258328' };
const SIZES = { desk: { viewport: { width: 1440, height: 900 } }, m390: devices['iPhone 12'], m320: { ...devices['iPhone SE'], viewport: { width: 320, height: 568 } } };
(async () => {
  const b = await chromium.launch();
  for (const [sz, dev] of Object.entries(SIZES)) for (const [arm, id] of Object.entries(ARMS)) {
    const ctx = await b.newContext({ ...dev }); const page = await ctx.newPage();
    const errs = []; page.on('pageerror', e => errs.push(e.message));
    await page.goto(`https://petinsurancegurus.com/?utm_campaign=Cro179mode&_conv_eforce=100053265.${id}`, { waitUntil: 'domcontentloaded', timeout: 90000 });
    await page.waitForSelector('.cre-t-179-accordion_item', { state: 'attached', timeout: 30000 }).catch(() => errs.push('NO 179 ITEM'));
    await page.waitForTimeout(3000);
    const r = await page.evaluate(() => {
      const li = document.querySelector('.cre-t-179-vetApprovedLink');
      const nav = [...document.querySelectorAll('.oxy-site-navigation.header-nav ul > li')].filter(l => l.offsetParent).map(l => l.textContent.trim());
      const heart = li && li.querySelector('img'); const hr = heart && heart.getBoundingClientRect();
      const lr = li && li.getBoundingClientRect();
      const range = li && document.createRange(); let tr = null;
      if (li) { const tn = [...li.childNodes].find(n => n.nodeType === 3 && n.textContent.trim()); if (tn) { range.selectNodeContents(tn); const x = range.getBoundingClientRect(); tr = { l: Math.round(x.left), r: Math.round(x.right), t: Math.round(x.top), b: Math.round(x.bottom) }; } }
      const hero = document.querySelector('.hero-content-container .ct-span p.small.grey');
      const hs = hero && getComputedStyle(hero); const add = document.querySelector('.cre-t-179-heroCopy'); const as = add && getComputedStyle(add);
      const imgs = [...document.querySelectorAll('[class*=cre-t-179] img, img[class*=cre-t-179]')].map(i => ({ c: i.className, ok: i.complete && i.naturalWidth > 0, w: Math.round(i.getBoundingClientRect().width), h: Math.round(i.getBoundingClientRect().height) }));
      const ul = document.querySelector('.cre-t-179-heroCopy-underline'); const m = document.querySelector('.cre-t-179-heroCopy-match');
      const hh = document.querySelector('.cre-t-179-heroCopy-heart');
      const R = e => { if (!e) return null; const x = e.getBoundingClientRect(); return { l: Math.round(x.left), r: Math.round(x.right), t: Math.round(x.top), b: Math.round(x.bottom) }; };
      const ls = li && getComputedStyle(li); const sib = li && li.previousElementSibling && li.parentElement.querySelector('li:not(.cre-t-179-contact):not(.cre-t-179-vetApprovedLink) a'); const ss = sib && getComputedStyle(sib);
      return { nav, liText: li && li.textContent, heartAfterText: hr && tr ? Math.round(hr.left - tr.r) : null, heartVsText: hr && tr ? { heartMid: Math.round(hr.top + hr.height / 2), textMid: Math.round((tr.t + tr.b) / 2) } : null, li: R(li),
        liStyle: ls && { fs: ls.fontSize, fw: ls.fontWeight, c: ls.color, ff: ls.fontFamily.slice(0, 30) }, sibStyle: ss && { fs: ss.fontSize, fw: ss.fontWeight, c: ss.color, ff: ss.fontFamily.slice(0, 30) },
        heroText: hero && hero.textContent.replace(/\s+/g, ' ').trim(), heroStyle: hs && { fs: hs.fontSize, c: hs.color, fw: hs.fontWeight }, addStyle: as && { fs: as.fontSize, c: as.color, fw: as.fontWeight },
        imgs, underline: R(ul), match: R(m), heroHeart: R(hh), hero: R(hero),
        overflowX: document.documentElement.scrollWidth - innerWidth, vw: innerWidth,
        header: R(document.querySelector('.oxy-site-navigation.header-nav ul')), logo: R(document.querySelector('.oxy-header-left img')) };
    });
    r.errs = errs; console.log(sz, arm, JSON.stringify(r));
    await page.screenshot({ path: path.join(OUT, `${sz}-${arm}-top.png`), clip: { x: 0, y: 0, width: page.viewportSize().width, height: Math.min(page.viewportSize().height, 900) } });
    await ctx.close();
  }
  await b.close();
})();

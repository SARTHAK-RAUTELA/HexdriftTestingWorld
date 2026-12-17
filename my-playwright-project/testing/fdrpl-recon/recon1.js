// Recon: does the preview param apply the variation? What does the pro-list DOM look like?
const { chromium } = require('playwright');
const fs = require('fs');
const urls = process.argv.slice(2);
(async () => {
  const b = await chromium.launch();
  for (const [vw, vh, tag] of [[1440, 900, 'desk'], [390, 844, 'mob']]) {
    const ctx = await b.newContext({ viewport: { width: vw, height: vh }, isMobile: tag === 'mob', hasTouch: tag === 'mob',
      userAgent: tag === 'mob' ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' : undefined });
    for (const u of urls) {
      const p = await ctx.newPage();
      const opt = [];
      p.on('response', r => { if (/optimizely/.test(r.url())) opt.push(r.url().slice(0, 100)); });
      await p.goto(u, { waitUntil: 'domcontentloaded', timeout: 60000 });
      try { await p.waitForSelector('h1', { timeout: 40000 }); } catch (e) { console.log('no h1'); }
      await p.waitForTimeout(6000);
      const info = await p.evaluate(() => {
        const vis = el => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.height > 0 && s.display !== 'none' && s.visibility !== 'hidden'; };
        const q = s => [...document.querySelectorAll(s)];
        const pick = s => q(s).map(e => ({ cls: (e.className && e.className.baseVal === undefined ? e.className : '').toString().slice(0, 120), id: e.id, vis: vis(e), h: Math.round(e.getBoundingClientRect().height), top: Math.round(e.getBoundingClientRect().top + scrollY), text: (e.innerText || '').slice(0, 80).replace(/\n/g, ' | ') }));
        return {
          bodyClass: document.body.className,
          h1: (document.querySelector('h1') || {}).innerText,
          proHeader: pick('#pro_list_header'),
          frontDoor: pick('[class*="pro-list-results-front-door"]').slice(0, 8),
          irHeader: pick('[class*="ir-header"]').slice(0, 6),
          withFilters: pick('[class*="proListWithFilters"]'),
          getQuotes: q('button,a').filter(e => /Get \d quotes|Get quotes/i.test(e.innerText)).map(e => ({ t: e.innerText, vis: vis(e), top: Math.round(e.getBoundingClientRect().top + scrollY) })),
          filters: pick('[class*="filter" i]').slice(0, 6),
          sections: q('main > *, main section, [class*="landing-page_"]').slice(0, 40).map(e => ({ tag: e.tagName, cls: e.className.toString().slice(0, 90), vis: vis(e), top: Math.round(e.getBoundingClientRect().top + scrollY), h: Math.round(e.getBoundingClientRect().height), text: (e.innerText || '').slice(0, 50).replace(/\n/g, ' | ') })),
          ttqa: document.cookie.split(';').filter(c => /tt_qa|optimizely/i.test(c)).join(';'),
          optVar: window.optimizely && window.optimizely.get ? JSON.stringify(window.optimizely.get('state').getVariationMap()) : null,
        };
      });
      console.log('\n=====', tag, u, '\noptimizely reqs', opt.length);
      console.log(JSON.stringify(info, null, 1));
      await p.screenshot({ path: `${tag}-${u.replace(/[^a-z0-9]+/gi, '_').slice(-60)}.png`, fullPage: false });
      await p.close();
    }
    await ctx.close();
  }
  await b.close();
})();

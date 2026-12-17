// Full-page control vs variation shots + section map below hero
const { chromium } = require('playwright');
const ORIG = '4726686791499776', V1 = '6103149855899648';
const pages = { np: 'https://www.thumbtack.com/k/house-cleaning/near-me', lp: 'https://www.thumbtack.com/ga/alpharetta/resume-writers-and-editors' };
const MUA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';
(async () => {
  const b = await chromium.launch();
  for (const [vw, tag] of [[1440, 'desk'], [390, 'mob']]) {
    const ctx = await b.newContext({ viewport: { width: vw, height: 900 }, ...(tag === 'mob' ? { isMobile: true, hasTouch: true, userAgent: MUA } : {}) });
    for (const [pk, base] of Object.entries(pages)) for (const [arm, vid] of [['ctrl', ORIG], ['v1', V1]]) {
      const p = await ctx.newPage();
      await p.goto(`${base}?TT_QA=fd_remove&optimizely_x=${vid}&optimizely_force_tracking=true`, { waitUntil: 'domcontentloaded', timeout: 60000 });
      await p.waitForSelector('h1', { state: 'attached', timeout: 40000 }).catch(() => {});
      await p.waitForTimeout(5000);
      // scroll to trigger lazy content
      await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } scrollTo(0, 0); });
      await p.waitForTimeout(1500);
      const map = await p.evaluate(() => {
        const out = [];
        const vis = el => { const r = el.getBoundingClientRect(); return r.height > 2 && getComputedStyle(el).display !== 'none'; };
        // walk down from the main column: collect top-level blocks whose height>40, depth-limited
        const root = document.querySelector('main') || document.body;
        const walk = (el, d) => { for (const c of el.children) { if (!vis(c)) continue; const r = c.getBoundingClientRect(); if (d < 4 && c.children.length === 1) { walk(c, d + 1); continue; } if (r.height > 30) out.push({ d, top: Math.round(r.top + scrollY), h: Math.round(r.height), cls: c.className.toString().slice(0, 70), t: (c.innerText || '').trim().slice(0, 60).replace(/\n/g, ' | ') }); } };
        walk(root, 0);
        return { body: document.body.className, sh: document.documentElement.scrollHeight, sw: document.documentElement.scrollWidth, map: out.slice(0, 30) };
      });
      console.log(`\n=== ${tag} ${pk} ${arm} body="${map.body}" scrollH=${map.sh} scrollW=${map.sw}`);
      map.map.forEach(m => console.log(`  [${m.d}] top=${m.top} h=${m.h} ${m.cls} :: ${m.t}`));
      await p.screenshot({ path: `shots/${tag}-${pk}-${arm}-full.png`, fullPage: true }).catch(e => console.log('shot fail', e.message));
      await p.close();
    }
    await ctx.close();
  }
  await b.close();
})();

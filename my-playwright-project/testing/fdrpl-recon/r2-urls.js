// FDRPL R2: control vs V1 (?TT_QA=fd_remove) across many NP/LP URLs + non-target pages, at 1440 / 1024 / 390.
// usage: node testing/fdrpl-recon/r2-urls.js [chrome|webkit]   -> writes r2-urls-<engine>.json + shots/r2-*.png
const { chromium, webkit } = require('playwright'); const fs = require('fs'); const path = require('path');
const ENG = process.argv[2] || 'chrome';
const URLS = [
  ['NP', 'https://www.thumbtack.com/k/handyman/near-me'],
  ['NP', 'https://www.thumbtack.com/k/plumbers/near-me'],
  ['NP', 'https://www.thumbtack.com/k/electricians/near-me'],
  ['NP', 'https://www.thumbtack.com/k/local-movers/near-me'],
  ['NP', 'https://www.thumbtack.com/k/personal-trainers/near-me'],
  ['LP', 'https://www.thumbtack.com/ca/los-angeles/plumbers'],
  ['LP', 'https://www.thumbtack.com/tx/houston/handyman'],
  ['LP', 'https://www.thumbtack.com/ny/new-york/house-cleaning'],
  ['LP', 'https://www.thumbtack.com/il/chicago/electricians'],
  ['LP', 'https://www.thumbtack.com/fl/miami/personal-trainers'],
  ['LP', 'https://www.thumbtack.com/ga/alpharetta/resume-writers-and-editors'],
  ['OUT', 'https://www.thumbtack.com/nv/las-vegas/house-cleaning/red-rock-cleaning-las-vegas/service/466810673123229701'],
  ['OUT', 'https://www.thumbtack.com/'],
];
const VPS = ENG === 'webkit' ? [['390', { width: 390, height: 844 }, true]] : [['1440', { width: 1440, height: 900 }, false], ['1024', { width: 1024, height: 768 }, false], ['390', { width: 390, height: 844 }, true]];
const SH = path.join(__dirname, 'shots'); fs.mkdirSync(SH, { recursive: true });
const v1 = u => u + (u.includes('?') ? '&' : '?') + 'TT_QA=fd_remove';

const STATE = () => {
  const vis = el => { if (!el) return false; const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.height > 0 && r.width > 0 && s.display !== 'none' && s.visibility !== 'hidden'; };
  let hero = null;
  [...document.querySelectorAll('[class*="hero-header_heroHeaderHeight"], .hero_section')].filter(vis).forEach(e => { const r = e.getBoundingClientRect(); if (!hero || r.bottom + scrollY > hero.bottom) hero = { top: Math.round(r.top + scrollY), bottom: Math.round(r.bottom + scrollY), h: Math.round(r.height) }; });
  let next = null;
  if (hero) { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) { if (!n.textContent.trim() || !vis(n.parentElement)) continue; const rg = document.createRange(); rg.selectNodeContents(n); const r = rg.getBoundingClientRect(); const top = r.top + scrollY;
      if (r.height > 0 && top >= hero.bottom - 1 && (!next || top < next.top)) next = { top: Math.round(top), text: n.textContent.trim().slice(0, 50) }; } }
  const h1 = document.querySelector('h1'); const crumbs = [...document.querySelectorAll('[class*="breadcrumbs_item"]')];
  return {
    is404: /page not found|couldn.t find/i.test(document.title + ' ' + (h1 ? h1.textContent : '')),
    cls: document.body.className.includes('FD-Remove-Pro-List'),
    proList: vis(document.querySelector('#pro_list_header')) || vis(document.querySelector('[class*="pro-list-results-front-door_root"]')) || vis(document.querySelector('[class*="cobalt-ir-landing-page_proListWithFilters"]')),
    viewProfile: [...document.querySelectorAll('button,a')].filter(e => /View profile/i.test(e.innerText) && vis(e)).length,
    get4: [...document.querySelectorAll('button,a')].some(e => /Get \d+ quotes/i.test(e.innerText) && vis(e)),
    topPros: [...document.querySelectorAll('h2')].some(h => /Top pros/i.test(h.innerText) && vis(h)),
    h1Visible: !!h1 && vis(h1), h1: h1 ? h1.textContent.trim().slice(0, 50) : null, crumbsVisible: crumbs.some(vis), crumbs: crumbs.length,
    hero, next, gap: hero && next ? next.top - hero.bottom : null,
    heads: [...document.querySelectorAll('h1,h2,h3')].filter(vis).map(h => h.tagName + ':' + h.innerText.trim().replace(/\d+/g, '#').slice(0, 45)),
    overflow: document.documentElement.scrollWidth > innerWidth + 1,
  };
};

(async () => {
  const b = ENG === 'webkit' ? await webkit.launch() : await chromium.launch({ channel: 'chrome' });
  const res = [];
  for (const [vp, size, mob] of VPS) {
    const ctx = await b.newContext({ viewport: size, isMobile: mob && ENG !== 'webkit' ? true : undefined, hasTouch: mob, deviceScaleFactor: 1 });
    for (const [type, url] of URLS) {
      const row = { type, url: url.replace('https://www.thumbtack.com', ''), vp, eng: ENG };
      for (const [arm, u] of [['c', url], ['v', v1(url)]]) {
        const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message.slice(0, 80)));
        try {
          await p.goto(u, { waitUntil: 'domcontentloaded', timeout: 90000 });
          await p.waitForSelector('h1, h2', { state: 'attached', timeout: 60000 }); await p.waitForTimeout(3500);
          await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } scrollTo(0, 0); });
          await p.waitForTimeout(800);
          row[arm] = { ...(await p.evaluate(STATE)), errs };
          if (arm === 'v' && type !== 'OUT') { const f = `r2-${ENG}-${vp}-${row.url.replace(/[^a-z0-9]+/gi, '_').slice(1, 60)}.png`; await p.screenshot({ path: path.join(SH, f) }); row.shot = f; }
        } catch (e) { row[arm] = { error: e.message.slice(0, 120) }; }
        await p.close();
      }
      const c = row.c || {}, v = row.v || {};
      // verdicts
      const chk = {};
      if (type === 'OUT') chk.notBucketed = !v.cls;
      else if (!c.error && !v.error && !c.is404) {
        chk.bucketed = v.cls; chk.controlHasList = c.proList || c.viewProfile > 0;
        chk.listGone = !v.proList && v.viewProfile === 0 && !v.get4 && !v.topPros;
        chk.h1Kept = v.h1Visible === c.h1Visible; chk.crumbsKept = v.crumbsVisible === c.crumbsVisible;
        chk.heroSame = !!(c.hero && v.hero && Math.abs(c.hero.top - v.hero.top) <= 2 && Math.abs(c.hero.h - v.hero.h) <= 2);
        chk.gapOk = v.gap != null && v.gap >= 20 && v.gap <= 120;
        const strip = hs => hs.filter(h => !/Top pros|Get quotes from your top/i.test(h));
        chk.restSame = JSON.stringify(strip(c.heads || [])) === JSON.stringify(strip(v.heads || []));
        chk.noOverflow = !v.overflow; chk.noErrs = !(v.errs || []).length;
      }
      row.chk = chk; row.pass = Object.values(chk).every(Boolean) && Object.keys(chk).length > 0;
      res.push(row);
      console.log(`${row.pass ? 'PASS' : 'FAIL'} ${ENG} ${vp} ${type} ${row.url} ${JSON.stringify(chk)} gapC=${c.gap} gapV=${v.gap} ${c.is404 ? '404' : ''}${c.error || v.error || ''}`);
    }
    await ctx.close();
  }
  fs.writeFileSync(path.join(__dirname, `r2-urls-${ENG}.json`), JSON.stringify(res, null, 1));
  await b.close();
})();

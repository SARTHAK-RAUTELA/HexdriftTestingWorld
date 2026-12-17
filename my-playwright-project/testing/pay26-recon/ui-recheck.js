// PAY26 UI recheck (2026-12-17): modal styling vs new pay.com.au visual identity + comment-thread asks
// usage: node testing/pay26-recon/ui-recheck.js [pixel|iphone]
const { chromium, webkit, devices } = require('playwright');
const fs = require('fs'); const path = require('path');
const BASE = 'https://pay.com.au/?optimizely_token=c2067cc73a557dd052f189d5d338df08f72f639a54823769691c3b1e650a1cda&optimizely_x_audiences=5173035429265408%2C5278072321081344%2C4890433231257600&optimizely_preview_layer_ids=4677274937589760&optimizely_snippet=s3-5421506776268800&optimizely_preview_mode_CAMPAIGN=4677274937589760&optimizely_embed_editor=false&optimizely_x=';
const ARMS = { control: '5602310364069888', v1: '6565418192601088', v2: '6194224033431552' };
const which = process.argv[2] || 'pixel';
const dev = which === 'iphone' ? devices['iPhone 12'] : devices['Pixel 5'];
const engine = which === 'iphone' ? webkit : chromium;
const OUT = path.join(__dirname, 'out', 'ui-recheck'); fs.mkdirSync(OUT, { recursive: true });

const styleOf = (el) => { if (!el) return null; const s = getComputedStyle(el); const r = el.getBoundingClientRect();
  return { tag: el.tagName, cls: typeof el.className === 'string' ? el.className : '', text: (el.innerText || '').trim().slice(0, 120),
    font: s.fontFamily, size: s.fontSize, weight: s.fontWeight, style: s.fontStyle, lh: s.lineHeight, ls: s.letterSpacing, color: s.color,
    bg: s.backgroundColor, radius: s.borderRadius, border: s.border, pad: s.padding, transform: s.textTransform, w: Math.round(r.width), h: Math.round(r.height) }; };

(async () => {
  const b = await engine.launch();
  const results = {};
  for (const [arm, id] of Object.entries(ARMS)) {
    const ctx = await b.newContext({ ...dev }); const p = await ctx.newPage();
    // shim only used if the arm still lacks its own delay var (R1 BUG-01)
    await p.addInitScript(() => { window.VARIATION_DELAY_SECONDS = window.VARIATION_DELAY_SECONDS || 2; });
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    const t0 = Date.now();
    await p.goto(BASE + id, { waitUntil: 'domcontentloaded', timeout: 90000 });
    let shown = true;
    try { await p.waitForSelector('.cre-t-26-modal-main.active', { state: 'attached', timeout: 80000 }); } catch { shown = false; }
    const tFire = ((Date.now() - t0) / 1000).toFixed(1);
    await p.waitForTimeout(1500);
    await p.evaluate(() => document.fonts && document.fonts.ready);
    const data = await p.evaluate((styleOfSrc) => {
      const styleOf = eval('(' + styleOfSrc + ')');
      const q = s => document.querySelector(s);
      const box = q('.cre-t-26-modal-container');
      const title = q('.cre-t-26-main-title');
      const hl = title ? title.querySelector('.cre-t-26-highlight, em, i, span') : null;
      const cta = box ? box.querySelector('a, button') : null;
      const native = {
        h1: styleOf(q('main h1, h1')), h2: styleOf(q('main h2, h2')), body: styleOf(q('main p, p')),
        primaryBtn: styleOf(q('#mob-get-started')),
        anyBtn: [...document.querySelectorAll('a,button')].filter(e => /get started|sign up|create/i.test(e.innerText || '') && e.getBoundingClientRect().width > 0 && !e.closest('.cre-t-26-modal-main')).slice(0, 3).map(styleOf),
        headingAccents: [...document.querySelectorAll('h1 em,h1 i,h2 em,h2 i,h1 span,h2 span')].slice(0, 4).map(styleOf),
        fontsLoaded: [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family + ' ' + f.weight + ' ' + f.style).filter((v, i, a) => a.indexOf(v) === i),
      };
      return {
        bodyCls: document.body.className.split(' ').filter(c => /cre-t-26/.test(c)),
        modalText: box ? box.innerText : null,
        container: styleOf(box), title: styleOf(title), titleHTML: title ? title.innerHTML : null, highlight: styleOf(hl),
        cardTitles: box ? [...box.querySelectorAll('.cre-t-26-card-title')].map(styleOf) : [],
        cardSubs: box ? [...box.querySelectorAll('.cre-t-26-card-subtitle')].map(styleOf) : [],
        cta: styleOf(cta), ctaHTML: cta ? cta.outerHTML.slice(0, 300) : null,
        icons: box ? [...box.querySelectorAll('img')].map(i => ({ src: i.src, w: i.width, h: i.height, ok: i.complete && i.naturalWidth > 0 })) : [],
        iconBoxes: box ? [...box.querySelectorAll('.cre-t-26-icon-box')].map(styleOf) : [],
        overflowX: document.documentElement.scrollWidth > innerWidth,
        containerFits: box ? (() => { const r = box.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight; })() : null,
        native,
      };
    }, styleOf.toString());
    await p.screenshot({ path: path.join(OUT, `${which}-${arm}.png`) });
    const box = await p.$('.cre-t-26-modal-container'); if (box) await box.screenshot({ path: path.join(OUT, `${which}-${arm}-modal.png`) }).catch(() => {});
    results[arm] = { shown, tFire, errs, ...data };
    console.log(`== ${which} ${arm}: shown=${shown} at ${tFire}s errs=${errs.length}`);
    await ctx.close();
  }
  const ctx = await b.newContext({ ...dev }); const p = await ctx.newPage();
  await p.goto('https://pay.com.au/', { waitUntil: 'domcontentloaded', timeout: 90000 }); await p.waitForTimeout(4000);
  await p.screenshot({ path: path.join(OUT, `${which}-site-native.png`) }); await ctx.close();
  fs.writeFileSync(path.join(OUT, `${which}.json`), JSON.stringify(results, null, 2));
  await b.close();
})();

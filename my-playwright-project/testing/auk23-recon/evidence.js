// AUK23 evidence pass (single browser, Pixel 5): screenshots + measurements for the HTML report
// node testing/auk23-recon/evidence.js [part]   part = natural | warm | control
const { chromium, devices } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const part = process.argv[2] || 'warm';
const OUT = path.join(__dirname, '..', '..', 'qa-knowledge-base', 'auk', 'auk23-screenshots');
fs.mkdirSync(OUT, { recursive: true });
const RES = path.join(OUT, 'evidence-' + part + '.json');
const URL_V = 'https://www.auk.com/?cro_mode=qa&_conv_eforce=100053232.1000258252';
const URL_C = 'https://www.auk.com/?cro_mode=qa&_conv_eforce=100053232.1000258251';
const S = {
  atc: '.main-content .bg-main-bg [data-testid="add-to-cart"]',
  price: '.main-content .bg-main-bg [data-testid="order-total"] span.text-right .whitespace-nowrap.text-green',
  strike: '.main-content .bg-main-bg [data-testid="order-total"] span.text-right s',
  swatch: '[data-testid="variant-group-Color"] label', colorGroup: '[data-testid="variant-group-Color"]',
  cta: '.cre-t-23-cta', btn: '.cre-t-23-cta button', hero: '[id*="__hero"]',
};
const out = {};
const save = () => fs.writeFileSync(RES, JSON.stringify(out, null, 1));
const st = page => page.evaluate(s => { const c = document.querySelector(s.cta); if (!c) return { exists: false, visible: false, y: Math.round(scrollY) }; const r = c.querySelector('button').getBoundingClientRect(); return { exists: true, visible: getComputedStyle(c).display !== 'none' && r.top >= 0 && r.bottom <= innerHeight + 1, y: Math.round(scrollY) }; }, S);
const to = async (page, y, w = 700) => { await page.evaluate(v => scrollTo({ top: v, behavior: 'instant' }), y); await page.waitForTimeout(w); };

async function open(browser, url) {
  const ctx = await browser.newContext({ ...devices['Pixel 5'] });
  await ctx.route(/convertexperiments\.com\/v1\/js\//, async route => {
    const res = await route.fetch();
    await route.fulfill({ response: res, body: (await res.text()).replace(/"device":\{[^}]*\}/, '"device":{"mobile":true,"tablet":false,"desktop":false}') });
  });
  await ctx.route(/\.(mp4|webm|m3u8)(\?|$)/, r => r.abort()); // keep memory down; unrelated to the variation
  const page = await ctx.newPage();
  const errs = []; page.on('pageerror', e => errs.push(e.message)); page.on('console', m => { if (/cre-t-23/.test(m.text())) errs.push('console: ' + m.text().slice(0, 150)); });
  await page.goto('https://www.auk.com/?country=US', { waitUntil: 'domcontentloaded', timeout: 120000 });
  await page.waitForTimeout(2000);
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 120000 });
  return { ctx, page, errs };
}

(async () => {
  const browser = await chromium.launch();
  try {
    if (part === 'natural') {
      const { ctx, page, errs } = await open(browser, URL_V);
      await page.waitForTimeout(20000);
      const heroBottom = await page.evaluate(s => { const h = document.querySelector(s); return h ? Math.round(h.getBoundingClientRect().bottom + scrollY) : null; }, S.hero);
      await page.screenshot({ path: path.join(OUT, 'n1-natural-top.png') });
      const steps = [];
      for (let y = 0; y <= 6000; y += 300) { await to(page, y, 350); if (y % 1500 === 0) steps.push({ ...(await st(page)), atc: await page.evaluate(s => !!document.querySelector(s), S.atc) }); }
      await page.screenshot({ path: path.join(OUT, 'n2-natural-6000px-no-cta.png') });
      await to(page, 17500, 4000);
      const nearBox = { ...(await st(page)), atc: await page.evaluate(s => !!document.querySelector(s), S.atc) };
      await to(page, 4000, 2500);
      const backUp = await st(page);
      await page.screenshot({ path: path.join(OUT, 'n3-natural-after-buybox-loaded-still-no-cta.png') });
      const bucket = await page.evaluate(() => !!window.convert.currentData.experiences['100053232']);
      out.natural = { heroBottom, bucket, steps, nearBox, backUp, errs };
      save(); await ctx.close();
    }
    if (part === 'warm') {
      const { ctx, page, errs } = await open(browser, URL_V);
      const t0 = Date.now();
      while (Date.now() - t0 < 120000) {
        if (await page.evaluate(s => !!document.querySelector(s), S.cta)) break;
        await to(page, 18000, 800); await to(page, 16000, 800);
      }
      out.warm = { built: await page.evaluate(s => !!document.querySelector(s), S.cta) };
      await to(page, 0, 1200);
      await page.evaluate(() => dispatchEvent(new Event('scroll'))); await page.waitForTimeout(500);
      const heroBottom = await page.evaluate(s => { const h = document.querySelector(s); return h ? Math.round(h.getBoundingClientRect().bottom + scrollY) : null; }, S.hero);
      out.warm.heroBottom = heroBottom;
      out.warm.atTop = await st(page);
      await page.screenshot({ path: path.join(OUT, 'w1-top-of-page-cta-over-hero.png') });
      await to(page, Math.round(heroBottom / 2));
      out.warm.midHero = await st(page);
      await to(page, heroBottom + 40);
      out.warm.pastHero = await st(page);
      await page.screenshot({ path: path.join(OUT, 'w2-just-past-hero.png') });
      const tpY = await page.evaluate(() => { const t = [...document.querySelectorAll('*')].find(e => /TrustScore/.test(e.textContent || '') && e.children.length === 0); return t ? Math.round(t.getBoundingClientRect().top + scrollY - 250) : 6000; });
      await to(page, tpY, 900);
      out.warm.reviews = await st(page);
      await page.screenshot({ path: path.join(OUT, 'w3-reviews-area-vs-wireframe.png') });
      await page.locator(S.btn).screenshot({ path: path.join(OUT, 'w4-cta-closeup.png') });
      out.warm.style = await page.evaluate(s => {
        const P = ['fontFamily', 'fontSize', 'fontWeight', 'letterSpacing', 'textTransform', 'backgroundColor', 'color', 'borderRadius', 'boxShadow'];
        const pick = el => { const c = getComputedStyle(el); const o = {}; P.forEach(p => o[p] = c[p]); const r = el.getBoundingClientRect(); o.height = +r.height.toFixed(1); o.width = Math.round(r.width); o.left = Math.round(r.left); o.rightGap = Math.round(innerWidth - r.right); o.bottomGap = Math.round(innerHeight - r.bottom); return o; };
        const b = document.querySelector(s.btn); const rg = document.createRange(); rg.selectNodeContents(b); const t = rg.getBoundingClientRect();
        return { vw: innerWidth, atc: pick(document.querySelector(s.atc)), cta: pick(b), text: b.innerText.replace(/\s+/g, ' ').trim(), overflow: b.scrollWidth > b.clientWidth, textPadL: Math.round(t.left - b.getBoundingClientRect().left), textPadR: Math.round(b.getBoundingClientRect().right - t.right),
          box: { price: (document.querySelector(s.price) || {}).textContent, strike: (document.querySelector(s.strike) || {}).textContent }, ctaPrice: document.querySelector('.cre-t-23-cta-price').textContent, ctaStrike: document.querySelector('.cre-t-23-cta-strike').textContent, count: document.querySelectorAll(s.cta).length };
      }, S);
      save();
      const sw = page.locator(S.swatch); const n = await sw.count(); const rows = [];
      for (let i = 0; i < n; i++) {
        await sw.nth(i).scrollIntoViewIfNeeded(); await sw.nth(i).click();
        await page.waitForTimeout(300);
        const early = await page.evaluate(s => ({ box: (document.querySelector(s.price) || {}).textContent, cta: document.querySelector('.cre-t-23-cta-price').textContent }), S);
        await page.waitForTimeout(2200);
        const r = await page.evaluate(s => ({ boxPrice: (document.querySelector(s.price) || {}).textContent, boxStrike: (document.querySelector(s.strike) || {}).textContent || '', ctaPrice: document.querySelector('.cre-t-23-cta-price').textContent, ctaStrike: document.querySelector('.cre-t-23-cta-strike').textContent }), S);
        rows.push({ name: (await sw.nth(i).innerText().catch(() => '')).trim() || ('swatch ' + i), early, ...r });
      }
      out.warm.swatches = rows; save();
      await to(page, heroBottom + 3000, 900);
      await page.evaluate(() => { window.__s = []; const t0 = performance.now(); (function f() { window.__s.push(Math.round(scrollY)); if (performance.now() - t0 < 2500) requestAnimationFrame(f); })(); });
      await page.locator(S.btn).click();
      await page.waitForTimeout(3000);
      out.warm.click = await page.evaluate(s => { const a = document.querySelector(s.atc).getBoundingClientRect(); const g = document.querySelector(s.colorGroup).getBoundingClientRect(); const smp = window.__s; return { start: smp[0], end: smp[smp.length - 1], frames: new Set(smp).size, atcTop: Math.round(a.top), atcBottom: Math.round(a.bottom), colorTop: Math.round(g.top), colorBottom: Math.round(g.bottom), vh: innerHeight }; }, S);
      out.warm.afterClick = await st(page);
      await page.screenshot({ path: path.join(OUT, 'w5-after-cta-click.png') });
      await to(page, heroBottom + 2000);
      out.warm.backUp = await st(page);
      await to(page, 1e6, 900);
      out.warm.footer = await st(page);
      await page.screenshot({ path: path.join(OUT, 'w6-footer.png') });
      await to(page, heroBottom + 2000);
      out.warm.topEl = await page.evaluate(s => { const b = document.querySelector(s.btn).getBoundingClientRect(); const e = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); return e && !!e.closest(s.cta); }, S);
      out.warm.errs = errs;
      save(); await ctx.close();
    }
    if (part === 'control') {
      const { ctx, page } = await open(browser, URL_C);
      for (let y = 0; y < 19000; y += 1500) await to(page, y, 500);
      await page.waitForTimeout(2500); await to(page, 6000, 1000);
      out.control = await page.evaluate(s => ({ cta: !!document.querySelector(s.cta), body: document.body.classList.contains('cre-t-23'), v: (window.convert.historicalData.experiences['100053232'] || {}).variation_id }), S);
      await page.screenshot({ path: path.join(OUT, 'c1-control-mid-page.png') });
      save(); await ctx.close();
    }
  } catch (e) { out.error = e.message; save(); console.log('ERR', e.message); }
  await browser.close();
  console.log(JSON.stringify(out, null, 1));
})();

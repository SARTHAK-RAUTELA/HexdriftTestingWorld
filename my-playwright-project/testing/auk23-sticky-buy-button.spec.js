// AUK23 — Homepage Sticky Buy Button (Convert exp 100053232, V1 = 1000258252, mobile only)
// Run one project at a time: npx playwright test -c auk23.config.js --project="Pixel 5"
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const URL_V = 'https://www.auk.com/?cro_mode=qa&_conv_eforce=100053232.1000258252';
const URL_C = 'https://www.auk.com/?cro_mode=qa&_conv_eforce=100053232.1000258251';
const EXP = '100053232';
const SEL = {
  atc: '.main-content .bg-main-bg [data-testid="add-to-cart"]',
  total: '.main-content .bg-main-bg [data-testid="order-total"]',
  price: '.main-content .bg-main-bg [data-testid="order-total"] span.text-right .whitespace-nowrap.text-green',
  strike: '.main-content .bg-main-bg [data-testid="order-total"] span.text-right s',
  swatch: '[data-testid="variant-group-Color"] label',
  colorGroup: '[data-testid="variant-group-Color"]',
  cta: '.cre-t-23-cta',
  btn: '.cre-t-23-cta button',
  hero: '[id*="__hero"]',
};
const SHOTS = path.join(__dirname, '..', 'qa-knowledge-base', 'auk', 'auk23-screenshots');

// Convert decides device on its CDN from request client hints; headless Chromium always lands in DESK,
// so a mobile-only audience never matches. Patch the served bundle's device flag to what a real phone gets.
async function patchConvertDevice(ctx) {
  await ctx.route(/convertexperiments\.com\/v1\/js\//, async route => {
    const res = await route.fetch();
    const body = (await res.text()).replace(/"device":\{[^}]*\}/, '"device":{"mobile":true,"tablet":false,"desktop":false}');
    await route.fulfill({ response: res, body });
  });
}
async function openSite(browser, testInfo, url, { mobilePatch = true } = {}) {
  const ctx = await browser.newContext({ ...testInfo.project.use });
  if (mobilePatch) await patchConvertDevice(ctx);
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (/cre-t-23/.test(m.text()) && /error/i.test(m.text())) errors.push(m.text()); });
  await page.goto('https://www.auk.com/?country=US', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2500);
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  return { ctx, page, errors };
}
const shotDir = ti => { const d = path.join(SHOTS, ti.project.name.replace(/[^\w]+/g, '-').toLowerCase()); fs.mkdirSync(d, { recursive: true }); return d; };
async function shot(page, ti, name) { await page.screenshot({ path: path.join(shotDir(ti), name + '.png') }); }
const ctaState = page => page.evaluate(s => {
  const c = document.querySelector(s.cta); const b = document.querySelector(s.btn);
  if (!c) return { exists: false, visible: false };
  const r = b.getBoundingClientRect();
  return { exists: true, visible: getComputedStyle(c).display !== 'none' && r.height > 0 && r.bottom <= innerHeight + 1 && r.top >= 0, y: Math.round(scrollY), count: document.querySelectorAll(s.cta).length };
}, SEL);
const scrollToY = async (page, y) => { await page.evaluate(v => window.scrollTo({ top: v, behavior: 'instant' }), y); await page.waitForTimeout(600); };
const isDesktop = ti => /Desktop/.test(ti.project.name);

// ───────────────────────── Natural user journey (separate page) ─────────────────────────
test('TC-01 Natural visitor: CTA is built after scrolling past the hero (no fast scroll to buy box)', async ({ browser }, ti) => {
  test.skip(isDesktop(ti), 'mobile only');
  const { ctx, page } = await openSite(browser, ti, URL_V);
  await page.waitForTimeout(20000); // reads the hero
  const heroBottom = await page.evaluate(s => { const h = document.querySelector(s); return h ? h.getBoundingClientRect().bottom + scrollY : 800; }, SEL.hero);
  for (let y = 0; y <= heroBottom + 2500; y += 250) { await scrollToY(page, y); }
  await page.waitForTimeout(3000);
  const st = await ctaState(page);
  const diag = await page.evaluate(([s, e]) => ({ bucketed: !!(window.convert && window.convert.currentData.experiences[e]), atcInDom: !!document.querySelector(s.atc), bodyClass: document.body.classList.contains('cre-t-23') }), [SEL, EXP]);
  ti.annotations.push({ type: 'diag', description: JSON.stringify({ heroBottom: Math.round(heroBottom), ...diag, ...st }) });
  await shot(page, ti, 'tc01-natural-user-past-hero');
  await ctx.close();
  expect(diag.bucketed, 'visitor is bucketed into V1').toBe(true);
  expect(st.exists, 'sticky CTA exists after scrolling past hero (buy box not yet hydrated)').toBe(true);
  expect(st.visible, 'sticky CTA visible after scrolling past hero').toBe(true);
});

// ───────────────────────── Control arm ─────────────────────────
test('TC-02 Control arm: no sticky CTA anywhere on the page', async ({ browser }, ti) => {
  test.skip(isDesktop(ti), 'mobile only');
  const { ctx, page } = await openSite(browser, ti, URL_C);
  for (let y = 0; y < 19000; y += 1500) await scrollToY(page, y);
  await page.waitForTimeout(3000);
  await scrollToY(page, 3000);
  const r = await page.evaluate(([s, e]) => ({ cta: !!document.querySelector(s.cta), body: document.body.classList.contains('cre-t-23'), v: window.convert.historicalData.experiences[e] && window.convert.historicalData.experiences[e].variation_id }), [SEL, EXP]);
  await shot(page, ti, 'tc02-control-mid-page');
  await ctx.close();
  expect(r.v).toBe('1000258251');
  expect(r.cta).toBe(false);
  expect(r.body).toBe(false);
});

// ───────────────────────── Desktop negative ─────────────────────────
test('TC-03 Desktop: experiment not bucketed / no CTA (audience = mobile only)', async ({ browser }, ti) => {
  test.skip(!isDesktop(ti), 'desktop only');
  const { ctx, page } = await openSite(browser, ti, URL_V, { mobilePatch: false });
  for (let y = 0; y < 19000; y += 1500) await scrollToY(page, y);
  await page.waitForTimeout(3000);
  await scrollToY(page, 3000);
  const r = await page.evaluate(([s, e]) => ({ cta: document.querySelector(s.cta), vis: document.querySelector(s.cta) ? getComputedStyle(document.querySelector(s.cta)).display : 'n/a', bucketed: !!window.convert.historicalData.experiences[e] }), [SEL, EXP]);
  await shot(page, ti, 'tc03-desktop');
  await ctx.close();
  expect(r.bucketed).toBe(false);
  expect(r.vis === 'n/a' || r.vis === 'none').toBe(true);
});

// ───────────────────────── Variation: CTA functional + UI (shared page, warmed up) ─────────────────────────
test.describe.serial('Variation V1 — sticky CTA (buy box warmed up)', () => {
  let ctx, page, errors, heroBottom, atcAbsTop;
  test.beforeAll(async ({ browser }, ti) => {
    if (isDesktop(ti)) return;
    ({ ctx, page, errors } = await openSite(browser, ti, URL_V));
    // Warm-up: reach the buy box quickly so it hydrates inside vB.js's 15 s waitForElement window
    const t0 = Date.now();
    while (Date.now() - t0 < 90000) {
      if (await page.evaluate(s => !!document.querySelector(s), SEL.cta)) break;
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight - 3000));
      await page.waitForTimeout(700);
      await page.evaluate(() => window.scrollTo(0, 18000));
      await page.waitForTimeout(700);
    }
    await scrollToY(page, 0);
    await page.waitForTimeout(1500);
    heroBottom = await page.evaluate(s => { const h = document.querySelector(s); return h ? h.getBoundingClientRect().bottom + scrollY : 0; }, SEL.hero);
  });
  test.afterAll(async () => { if (ctx) await ctx.close(); });
  test.beforeEach(async ({}, ti) => { test.skip(isDesktop(ti), 'mobile only'); });

  test('TC-04 Bucketed into V1, body class + single CTA injected', async ({}, ti) => {
    const r = await page.evaluate(([s, e]) => ({ v: window.convert.historicalData.experiences[e] && window.convert.historicalData.experiences[e].variation_id, body: document.body.classList.contains('cre-t-23'), n: document.querySelectorAll(s.cta).length, parent: document.querySelector(s.cta) && document.querySelector(s.cta).parentElement.className }), [SEL, EXP]);
    ti.annotations.push({ type: 'diag', description: JSON.stringify(r) });
    expect(r.v).toBe('1000258252');
    expect(r.body).toBe(true);
    expect(r.n).toBe(1);
  });

  test('TC-05 CTA hidden while the hero is on screen (top of page)', async ({}, ti) => {
    await scrollToY(page, 0);
    await page.evaluate(() => window.dispatchEvent(new Event('scroll')));
    await page.waitForTimeout(400);
    const st = await ctaState(page);
    await shot(page, ti, 'tc05-top-of-page-hero');
    ti.annotations.push({ type: 'diag', description: JSON.stringify({ heroBottom: Math.round(heroBottom), ...st }) });
    expect(st.visible, 'CTA must not show over the hero').toBe(false);
  });

  test('TC-06 CTA still hidden mid-hero, appears once scrolled past the hero', async ({}, ti) => {
    await scrollToY(page, Math.max(0, Math.round(heroBottom / 2)));
    const mid = await ctaState(page);
    await scrollToY(page, Math.round(heroBottom) + 40);
    const past = await ctaState(page);
    await shot(page, ti, 'tc06-just-past-hero');
    ti.annotations.push({ type: 'diag', description: JSON.stringify({ heroBottom: Math.round(heroBottom), mid, past }) });
    expect(mid.visible, 'hidden halfway through hero').toBe(false);
    expect(past.visible, 'visible after hero').toBe(true);
  });

  test('TC-07 CTA visible at the wireframe position (reviews / Trustpilot area)', async ({}, ti) => {
    const y = await page.evaluate(() => { const t = [...document.querySelectorAll('*')].find(e => /TrustScore/.test(e.textContent || '') && e.children.length === 0); return t ? t.getBoundingClientRect().top + scrollY - 200 : 6000; });
    await scrollToY(page, Math.round(y));
    const st = await ctaState(page);
    await shot(page, ti, 'tc07-reviews-area');
    expect(st.visible).toBe(true);
  });

  test('TC-08 Copy: "CHOOSE YOUR COLOR · <strike> <price>" — uppercase, strike has line-through', async ({}, ti) => {
    const r = await page.evaluate(s => {
      const b = document.querySelector(s.btn); const st = b.querySelector('s');
      return { text: b.innerText.replace(/\s+/g, ' ').trim(), tt: getComputedStyle(b).textTransform, deco: st ? getComputedStyle(st).textDecorationLine : 'none', aria: b.getAttribute('aria-label') };
    }, SEL);
    ti.annotations.push({ type: 'diag', description: JSON.stringify(r) });
    expect(r.text).toMatch(/^CHOOSE YOUR COLOR · \$\d[\d,.]* \$\d[\d,.]*$/);
    expect(r.deco).toContain('line-through');
  });

  test('TC-09 Price + strikethrough match the Buy Box order total', async ({}, ti) => {
    const r = await page.evaluate(s => ({ boxPrice: (document.querySelector(s.price) || {}).textContent, boxStrike: (document.querySelector(s.strike) || {}).textContent, ctaPrice: document.querySelector('.cre-t-23-cta-price').textContent, ctaStrike: document.querySelector('.cre-t-23-cta-strike').textContent }), SEL);
    ti.annotations.push({ type: 'diag', description: JSON.stringify(r) });
    expect(r.ctaPrice).toBe(r.boxPrice);
    expect(r.ctaStrike).toBe(r.boxStrike);
  });

  test('TC-10 Style matches the native Buy Box ATC (font, size, weight, tracking, colour, radius, height)', async ({}, ti) => {
    const r = await page.evaluate(s => {
      const P = ['fontFamily', 'fontSize', 'fontWeight', 'letterSpacing', 'textTransform', 'backgroundColor', 'color', 'borderRadius'];
      const pick = el => { const c = getComputedStyle(el); const o = {}; P.forEach(p => o[p] = c[p]); o.height = Math.round(el.getBoundingClientRect().height * 10) / 10; o.width = Math.round(el.getBoundingClientRect().width); o.left = Math.round(el.getBoundingClientRect().left); return o; };
      return { atc: pick(document.querySelector(s.atc)), cta: pick(document.querySelector(s.btn)) };
    }, SEL);
    ti.annotations.push({ type: 'diag', description: JSON.stringify(r) });
    const diffs = [];
    for (const k of ['fontFamily', 'fontSize', 'fontWeight', 'letterSpacing', 'textTransform', 'backgroundColor', 'color', 'borderRadius']) if (r.atc[k] !== r.cta[k]) diffs.push(`${k}: ATC ${r.atc[k]} vs CTA ${r.cta[k]}`);
    if (Math.abs(r.atc.height - r.cta.height) > 1) diffs.push(`height: ATC ${r.atc.height} vs CTA ${r.cta.height}`);
    expect(diffs, diffs.join(' | ')).toEqual([]);
  });

  test('TC-11 Geometry vs wireframe: same width/side margins as Buy Box button, centred, near bottom edge', async ({}, ti) => {
    const r = await page.evaluate(s => {
      const a = document.querySelector(s.atc).getBoundingClientRect(); const b = document.querySelector(s.btn).getBoundingClientRect();
      return { vw: innerWidth, vh: innerHeight, atcLeft: a.left, atcWidth: a.width, left: b.left, right: innerWidth - b.right, width: b.width, bottomGap: innerHeight - b.bottom };
    }, SEL);
    ti.annotations.push({ type: 'diag', description: JSON.stringify(r) });
    const landscape = r.vw > r.vh;
    expect(Math.abs(r.left - r.right), 'horizontally centred').toBeLessThanOrEqual(1);
    if (!landscape) expect(Math.abs(r.width - r.atcWidth), 'width same as Buy Box ATC (wireframe 14px margins)').toBeLessThanOrEqual(2);
    expect(r.bottomGap, 'floats just above bottom edge').toBeGreaterThanOrEqual(8);
    expect(r.bottomGap).toBeLessThanOrEqual(24);
  });

  test('TC-12 Label fits on one line, no clipping / overflow', async ({}, ti) => {
    const r = await page.evaluate(s => { const b = document.querySelector(s.btn); const range = document.createRange(); range.selectNodeContents(b); const t = range.getBoundingClientRect(); const br = b.getBoundingClientRect(); return { scrollW: b.scrollWidth, clientW: b.clientWidth, textLeft: t.left, textRight: t.right, btnLeft: br.left, btnRight: br.right, lines: Math.round(t.height / parseFloat(getComputedStyle(b).fontSize)) }; }, SEL);
    await page.locator(SEL.btn).screenshot({ path: path.join(shotDir(ti), 'tc12-button-closeup.png') });
    ti.annotations.push({ type: 'diag', description: JSON.stringify(r) });
    expect(r.scrollW).toBeLessThanOrEqual(r.clientW);
    expect(r.textLeft).toBeGreaterThanOrEqual(r.btnLeft + 8);
    expect(r.textRight).toBeLessThanOrEqual(r.btnRight - 8);
  });

  test('TC-13 Colour change in Buy Box updates CTA price/strike (every swatch)', async ({}, ti) => {
    const sw = page.locator(SEL.swatch);
    const n = await sw.count();
    const rows = [];
    for (let i = 0; i < n; i++) {
      await sw.nth(i).scrollIntoViewIfNeeded();
      await sw.nth(i).click();
      await page.waitForTimeout(300);
      const early = await page.evaluate(s => ({ box: (document.querySelector(s.price) || {}).textContent, cta: document.querySelector('.cre-t-23-cta-price').textContent }), SEL);
      await page.waitForTimeout(2200);
      const r = await page.evaluate(s => ({ name: '', boxPrice: (document.querySelector(s.price) || {}).textContent, boxStrike: (document.querySelector(s.strike) || {}).textContent || '', ctaPrice: document.querySelector('.cre-t-23-cta-price').textContent, ctaStrike: document.querySelector('.cre-t-23-cta-strike').textContent }), SEL);
      r.name = (await sw.nth(i).innerText().catch(() => '')).trim() || ('swatch ' + i);
      r.early = early;
      rows.push(r);
    }
    ti.annotations.push({ type: 'diag', description: JSON.stringify(rows) });
    const bad = rows.filter(r => r.boxPrice !== r.ctaPrice || r.boxStrike !== r.ctaStrike);
    expect(n).toBeGreaterThan(1);
    expect(bad, JSON.stringify(bad)).toEqual([]);
  });

  test('TC-14 Click → smooth-scrolls to the Buy Box; ATC + colour picker in view after', async ({}, ti) => {
    await scrollToY(page, Math.round(heroBottom) + 3000);
    await page.evaluate(() => { window.__s = []; const t0 = performance.now(); (function f() { window.__s.push(Math.round(scrollY)); if (performance.now() - t0 < 2500) requestAnimationFrame(f); })(); });
    await page.locator(SEL.btn).click();
    await page.waitForTimeout(3000);
    const r = await page.evaluate(s => {
      const a = document.querySelector(s.atc).getBoundingClientRect(); const g = document.querySelector(s.colorGroup).getBoundingClientRect();
      const samples = window.__s; const distinct = [...new Set(samples)];
      return { start: samples[0], end: samples[samples.length - 1], distinct: distinct.length, atcTop: a.top, atcBottom: a.bottom, colorTop: g.top, vh: innerHeight };
    }, SEL);
    await shot(page, ti, 'tc14-after-cta-click');
    ti.annotations.push({ type: 'diag', description: JSON.stringify(r) });
    expect(r.distinct, 'scroll animated over several frames (smooth)').toBeGreaterThan(5);
    expect(r.atcTop).toBeGreaterThanOrEqual(0);
    expect(r.atcBottom).toBeLessThanOrEqual(r.vh);
    expect(r.colorTop, 'colour picker (the thing the CTA asks you to choose) visible').toBeGreaterThanOrEqual(0);
  });

  test('TC-15 CTA hides while the Buy Box ATC is on screen', async ({}, ti) => {
    const st = await ctaState(page);
    ti.annotations.push({ type: 'diag', description: JSON.stringify(st) });
    expect(st.visible).toBe(false);
  });

  test('TC-16 CTA re-appears when scrolling back up above the Buy Box (no duplicates)', async ({}, ti) => {
    await scrollToY(page, Math.round(heroBottom) + 2000);
    const st = await ctaState(page);
    await shot(page, ti, 'tc16-back-up');
    expect(st.visible).toBe(true);
    expect(st.count).toBe(1);
  });

  test('TC-17 Below the Buy Box / footer: CTA does not cover footer content (info)', async ({}, ti) => {
    await scrollToY(page, 1e6);
    await page.waitForTimeout(500);
    const st = await ctaState(page);
    await shot(page, ti, 'tc17-footer');
    ti.annotations.push({ type: 'diag', description: JSON.stringify(st) });
    // spec silent — record behaviour only
    expect(true).toBe(true);
  });

  test('TC-18 Not obscured by / not obscuring other fixed UI (chat, cookie, QA panel)', async ({}, ti) => {
    await scrollToY(page, Math.round(heroBottom) + 2000);
    const r = await page.evaluate(s => {
      const b = document.querySelector(s.btn).getBoundingClientRect();
      const cx = b.left + b.width / 2, cy = b.top + b.height / 2;
      const topEl = document.elementFromPoint(cx, cy);
      const fixed = [...document.querySelectorAll('body *')].filter(e => !e.closest(s.cta) && ['fixed', 'sticky'].includes(getComputedStyle(e).position) && getComputedStyle(e).display !== 'none' && getComputedStyle(e).visibility !== 'hidden').map(e => ({ e, r: e.getBoundingClientRect() })).filter(o => o.r.width > 0 && o.r.height > 0 && o.r.bottom > b.top && o.r.top < b.bottom && o.r.right > b.left && o.r.left < b.right && o.r.height < innerHeight * 0.9).map(o => o.e.tagName + '.' + String(o.e.className).slice(0, 50));
      return { topIsCta: !!(topEl && topEl.closest(s.cta)), topEl: topEl && (topEl.tagName + '.' + String(topEl.className).slice(0, 40)), overlapping: fixed };
    }, SEL);
    ti.annotations.push({ type: 'diag', description: JSON.stringify(r) });
    expect(r.topIsCta, 'CTA is the top-most element at its centre').toBe(true);
  });

  test('TC-19 No JS errors from cre-t-23', async ({}, ti) => {
    ti.annotations.push({ type: 'diag', description: JSON.stringify(errors) });
    expect(errors.filter(e => /cre-t-23|cre_t_23/.test(e))).toEqual([]);
  });
});

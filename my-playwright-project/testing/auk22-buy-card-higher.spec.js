// AUK22 — Homepage: Add Buy Card Higher Up (Convert exp 100053237, C 1000258262 / V1 1000258263, all users, homepage)
// Build = client-approved option #2: ONE Buy Box instance is moved above "Grow anything that sprouts!" when the user reaches it,
// and moved back to its original bottom place as the user scrolls on (selections are shared — accepted by client).
// Run one project at a time: npx playwright test -c auk22.config.js --project="Desktop Chrome"
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const EXP = '100053237';
const URL_C = 'https://www.auk.com/?cro_mode=qa&_conv_eforce=100053237.1000258262';
const URL_V = 'https://www.auk.com/?cro_mode=qa&_conv_eforce=100053237.1000258263';
const URL_V_PLUS_AUK23 = 'https://www.auk.com/?cro_mode=qa&_conv_eforce=100053237.1000258263,100053232.1000258252';
const GOAL = { bottom: '100038580', top: '100038581', either: '100038582' };
const SEL = {
  section: '.shopify-section.ProductBlock',
  block: '#auk-mini-2',
  atTop: 'cre-t-22-auk-at-top',
  target: '.shopify-section.SeedsSlider > section',
  marker: '.cre-t-22-auk-home-marker',
  atc: '.shopify-section.ProductBlock [data-testid="add-to-cart"]',
  swatch: '.shopify-section.ProductBlock [data-testid="variant-group-Color"] label',
  total: '.shopify-section.ProductBlock [data-testid="order-total"]',
};
const SHOTS = path.join(__dirname, '..', 'qa-knowledge-base', 'auk', 'auk22-screenshots');

const isMobile = ti => !!ti.project.use.isMobile;
const shotDir = ti => { const d = path.join(SHOTS, ti.project.name.replace(/[^\w]+/g, '-').toLowerCase()); fs.mkdirSync(d, { recursive: true }); return d; };
async function shot(page, ti, name) {
  await page.evaluate(() => { [...document.querySelectorAll('body *')].filter(e => e.children.length < 40 && /^Experiment preview/.test((e.innerText || '').trim()) && getComputedStyle(e).position === 'fixed').forEach(e => { e.style.visibility = 'hidden'; }); }).catch(() => {});
  await page.screenshot({ path: path.join(shotDir(ti), name + '.png') }); }
const note = (ti, label, obj) => ti.annotations.push({ type: label, description: typeof obj === 'string' ? obj : JSON.stringify(obj) });

// Convert decides device on its CDN; headless always gets DESK. Only needed when AUK23 (mobile-only) must run too.
async function patchConvertDevice(ctx) {
  await ctx.route(/convertexperiments\.com\/v1\/js\//, async route => {
    const res = await route.fetch();
    const body = (await res.text()).replace(/"device":\{[^}]*\}/, '"device":{"mobile":true,"tablet":false,"desktop":false}');
    await route.fulfill({ response: res, body });
  });
}

// Records every move of the Buy Box section and any visible jump of on-screen content (same element, same scrollY, top changed).
function monitorScript() {
  window.__moves = []; window.__jumps = [];
  let last = null;
  const tick = () => {
    const el = document.elementFromPoint(innerWidth / 2, innerHeight / 2);
    if (el && last && el === last.el && Math.abs(scrollY - last.y) < 1 && document.body && document.body.classList.contains('cre-t-22-auk')) {
      const d = el.getBoundingClientRect().top - last.top;
      if (Math.abs(d) > 4) window.__jumps.push({ px: Math.round(d), y: Math.round(scrollY), t: Math.round(performance.now()) });
    }
    last = el ? { el, top: el.getBoundingClientRect().top, y: scrollY } : null;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  new MutationObserver(ms => {
    if (!ms.some(m => [...m.addedNodes].some(n => n.classList && n.classList.contains('ProductBlock')))) return;
    const ps = document.querySelector('.shopify-section.ProductBlock');
    if (!document.body || !document.body.classList.contains('cre-t-22-auk')) return;
    const jump = last && last.el.isConnected ? Math.round(last.el.getBoundingClientRect().top - last.top) : null;
    window.__moves.push({ to: ps.classList.contains('cre-t-22-auk-at-top') ? 'TOP' : 'HOME', yBefore: last && Math.round(last.y), yAfter: Math.round(scrollY), visibleJumpPx: jump });
  }).observe(document, { childList: true, subtree: true });
}

async function openSite(browser, ti, url, { patchDevice = false, blockVideo = true, waitHydration = true, settle = 1500 } = {}) {
  const ctx = await browser.newContext({ ...ti.project.use });
  if (blockVideo) await ctx.route(/\.mp4(\?|$)/, r => r.abort());
  if (patchDevice) await patchConvertDevice(ctx);
  await ctx.addInitScript(monitorScript);
  const page = await ctx.newPage();
  const errors = [], goals = [], cartReqs = [], debugLogs = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => {
    const t = m.text();
    if (/cre-t-22/.test(t)) { debugLogs.push(t); if (/error in Test/.test(t)) errors.push(t); }
  });
  page.on('request', r => {
    if (r.method() === 'POST' && /metrics\.convertexperiments\.com\/v1\/track/.test(r.url()))
      for (const m of (r.postData() || '').matchAll(/"goalId":"(\d+)"/g)) if (Object.values(GOAL).includes(m[1])) goals.push(m[1]);
    if (r.method() === 'POST' && /\/cart\/add/.test(r.url())) cartReqs.push(r.url());
  });
  await page.goto('https://www.auk.com/?country=US', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForTimeout(2500);
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 90000 });
  if (waitHydration) await page.waitForSelector(SEL.block, { state: 'attached', timeout: 60000 }).catch(() => {});
  await page.waitForTimeout(settle);
  return { ctx, page, errors, goals, cartReqs, debugLogs };
}

const cartDrawer = page => page.evaluate(() => { const t = document.body.innerText; return { yourCart: /Your cart/.test(t), item: /Your cart[\s\S]{0,400}Auk Mini 2/.test(t), checkout: /Go to checkout/i.test(t) }; });
const selectedColour = page => page.evaluate(() => { const b = document.querySelector('#auk-mini-2'); const m = b && b.innerText.match(/([A-Z][a-z]+ \/ [A-Z][a-z]+) - \$\d+/); return m ? m[1] : null; });
const state = page => page.evaluate(S => {
  const ps = document.querySelector(S.section);
  const tgt = document.querySelector(S.target);
  const blk = document.querySelector(S.block);
  const r = el => { if (!el) return null; const b = el.getBoundingClientRect(); return { top: Math.round(b.top), pageTop: Math.round(b.top + scrollY), bottom: Math.round(b.bottom), left: Math.round(b.left), width: Math.round(b.width), height: Math.round(b.height) }; };
  return {
    y: Math.round(scrollY), vh: innerHeight, docH: document.documentElement.scrollHeight,
    active: document.body.classList.contains('cre-t-22-auk'),
    atTop: !!(ps && ps.classList.contains(S.atTop)),
    nextIsTarget: !!(ps && tgt && ps.nextElementSibling === tgt.parentElement),
    afterMarker: !!(ps && ps.previousElementSibling && ps.previousElementSibling.matches(S.marker)),
    markers: document.querySelectorAll(S.marker).length,
    sections: document.querySelectorAll(S.section).length,
    atcCount: document.querySelectorAll('[data-testid="add-to-cart"]').length,
    block: r(blk), target: r(tgt),
    bucket: window.convert && window.convert.currentData && window.convert.currentData.experiences[S.exp] ? window.convert.currentData.experiences[S.exp].variation && window.convert.currentData.experiences[S.exp].variation.id : null,
  };
}, { ...SEL, exp: EXP });

// User-like scroll: small steps so scroll listeners and the activation observer see every position.
async function scrollStepTo(page, y, step = 200, pause = 90) {
  let cur = await page.evaluate(() => scrollY);
  const dir = y > cur ? 1 : -1;
  while ((y - cur) * dir > 0) {
    const next = dir > 0 ? Math.min(cur + step, y) : Math.max(cur - step, y);
    await page.evaluate(v => window.scrollTo({ top: v, behavior: 'instant' }), next);
    await page.waitForTimeout(pause);
    const now = await page.evaluate(() => scrollY);
    cur = Math.abs(now - next) < 2 ? next : now; // the variation may re-anchor the view when it moves the section
    if (dir > 0 && cur >= (await page.evaluate(() => document.documentElement.scrollHeight - innerHeight)) - 2) break;
  }
  await page.waitForTimeout(500);
}
const targetPageTop = page => page.evaluate(s => { const t = document.querySelector(s); return t ? Math.round(t.getBoundingClientRect().top + scrollY) : null; }, SEL.target);
// scroll until the Buy Box is brought to the top place (variation) or until the target is on screen (control)
async function scrollToTarget(page) {
  const t = await targetPageTop(page);
  await scrollStepTo(page, Math.max(0, t - 300));
  await page.waitForTimeout(800);
}
async function bringBlockIntoView(page, offset = 120) {
  await page.evaluate(([s, o]) => { const b = document.querySelector(s); window.scrollTo({ top: b.getBoundingClientRect().top + scrollY - o, behavior: 'instant' }); }, [SEL.block, offset]);
  await page.waitForTimeout(900);
}

// ───────────────────────── Activation ─────────────────────────
test('TC-01 Activation: not active at page top; activates when "Grow anything that sprouts!" is ~300px from the screen', async ({ browser }, ti) => {
  const { ctx, page, errors } = await openSite(browser, ti, URL_V);
  const atLoad = await state(page);
  const t = await targetPageTop(page);
  await scrollStepTo(page, t - atLoad.vh - 800);
  const before = await state(page);
  await scrollStepTo(page, t - atLoad.vh + 50);
  await page.waitForTimeout(1500);
  const after = await state(page);
  note(ti, 'diag', { atLoad: { active: atLoad.active, bucket: atLoad.bucket }, before: { y: before.y, active: before.active, tgtTop: before.target && before.target.top }, after: { y: after.y, active: after.active, bucket: after.bucket, atTop: after.atTop } });
  await ctx.close();
  expect(atLoad.active, 'variation not applied at page load').toBe(false);
  expect(before.active, 'not applied while target is >300px below screen').toBe(false);
  expect(after.active, 'applied when target nears the screen').toBe(true);
  expect(after.bucket, 'bucketed into V1').toBe('1000258263');
  expect(after.atTop, 'Buy Box moved to the top place').toBe(true);
  expect(errors, 'no JS errors').toEqual([]);
});

// ───────────────────────── Placement + wireframe geometry ─────────────────────────
test('TC-02 Placement: Buy Box sits right after the photo carousel and above "Grow anything that sprouts!", same size as at the bottom', async ({ browser }, ti) => {
  const { ctx, page } = await openSite(browser, ti, URL_V);
  // measure the native bottom Buy Box first (before activation)
  await bringBlockIntoView(page);
  const home = await state(page);
  await shot(page, ti, 'tc02a-bottom-buy-box-native');
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(800);
  await scrollToTarget(page);
  await bringBlockIntoView(page, 200);
  const top = await state(page);
  const geo = await page.evaluate(S => {
    const ps = document.querySelector(S.section);
    const prev = ps.previousElementSibling; // photo carousel section
    const prevBox = (prev.querySelector('section') || prev).getBoundingClientRect();
    const blk = document.querySelector(S.block).getBoundingClientRect();
    const tgt = document.querySelector(S.target).getBoundingClientRect();
    const h = document.querySelector(S.target).querySelector('h2,h3');
    return { prevClass: prev.className, gapAbove: Math.round(blk.top - prevBox.bottom), gapBelow: Math.round(tgt.top - blk.bottom), heading: h && h.textContent.trim(), docW: document.documentElement.clientWidth, overflowX: document.documentElement.scrollWidth > document.documentElement.clientWidth };
  }, SEL);
  await shot(page, ti, 'tc02b-top-buy-box-in-place');
  await page.evaluate(() => window.scrollBy({ top: -500, behavior: 'instant' })); await page.waitForTimeout(600);
  await shot(page, ti, 'tc02c-carousel-into-buy-box');
  note(ti, 'geometry', { home: home.block, top: top.block, ...geo });
  await ctx.close();
  expect(top.atTop && top.nextIsTarget, 'Buy Box directly above "Grow anything that sprouts!"').toBe(true);
  expect(geo.prevClass, 'previous section is the photo carousel (PotSlider)').toMatch(/PotSlider/);
  expect(geo.heading).toMatch(/Grow anything that sprouts/i);
  expect(Math.abs(top.block.width - home.block.width), 'same width as bottom Buy Box').toBeLessThanOrEqual(2);
  expect(Math.abs(top.block.left - home.block.left), 'same left edge as bottom Buy Box').toBeLessThanOrEqual(2);
  expect(Math.abs(top.block.height - home.block.height), 'same height as bottom Buy Box').toBeLessThanOrEqual(4);
  expect(geo.gapAbove, 'no overlap with carousel').toBeGreaterThanOrEqual(0);
  expect(geo.gapBelow, 'no overlap with Grow anything section').toBeGreaterThanOrEqual(0);
  expect(geo.overflowX, 'no horizontal scroll').toBe(false);
});

// ───────────────────────── Moving smoothly ─────────────────────────
test('TC-03 Full scroll down and back up: Buy Box moves top → bottom → top → bottom with no visible jump', async ({ browser }, ti) => {
  const { ctx, page, errors } = await openSite(browser, ti, URL_V);
  const docH = (await state(page)).docH;
  await scrollStepTo(page, docH, 250, 110);
  const atBottom = await state(page);
  await scrollStepTo(page, 0, 250, 110);
  const atTopOfPage = await state(page);
  const moves = await page.evaluate(() => window.__moves);
  const jumps = await page.evaluate(() => window.__jumps);
  note(ti, 'moves', moves);
  note(ti, 'jumps', jumps);
  await ctx.close();
  expect(moves.map(m => m.to).join('>'), 'move sequence').toMatch(/^TOP>HOME>TOP/);
  expect(moves.filter(m => Math.abs(m.visibleJumpPx || 0) > 4), 'no visible jump when the Buy Box moves').toEqual([]);
  expect(jumps.filter(j => Math.abs(j.px) > 40), 'no large layout jumps of on-screen content').toEqual([]);
  expect(atBottom.atTop, 'at page bottom the Buy Box is back in its original place').toBe(false);
  expect(atBottom.afterMarker, 'Buy Box is right after its home marker').toBe(true);
  expect(atTopOfPage.atTop, 'back at page top the Buy Box is home again (or not near view)').toBe(false);
  expect(errors).toEqual([]);
});

test('TC-04 Bottom Buy Box: still at the original place and usable at the bottom of the page', async ({ browser }, ti) => {
  const { ctx, page, goals, cartReqs } = await openSite(browser, ti, URL_V);
  await scrollToTarget(page);
  const s1 = await state(page);
  const docH = (await state(page)).docH;
  await scrollStepTo(page, docH, 300, 100);
  await page.waitForTimeout(800);
  await bringBlockIntoView(page);
  const s2 = await state(page);
  await shot(page, ti, 'tc04-bottom-buy-box-after-scrolling-on');
  await page.locator(SEL.atc).first().click();
  await page.waitForTimeout(5000);
  const cart = await cartDrawer(page);
  note(ti, 'diag', { s1: { atTop: s1.atTop }, s2: { atTop: s2.atTop, afterMarker: s2.afterMarker, blockPageTop: s2.block && s2.block.pageTop, docH: s2.docH }, goals, cart });
  await shot(page, ti, 'tc04b-after-bottom-atc');
  await ctx.close();
  expect(s1.atTop, 'precondition: Buy Box was at top').toBe(true);
  expect(s2.atTop, 'Buy Box back home').toBe(false);
  expect(s2.afterMarker, 'Buy Box right after marker (original slot)').toBe(true);
  expect(cart.item, 'cart drawer opens with Auk Mini 2').toBe(true);
  expect(goals, 'bottom goal fires').toContain(GOAL.bottom);
  expect(goals, 'either goal fires').toContain(GOAL.either);
  expect(goals, 'top goal must NOT fire from the bottom place').not.toContain(GOAL.top);
});

test('TC-05 Jump to the end of the page (End key / fast flick): Buy Box is at the bottom place when the user arrives', async ({ browser }, ti) => {
  const { ctx, page } = await openSite(browser, ti, URL_V);
  await scrollToTarget(page);
  const s1 = await state(page);
  await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
  await page.waitForTimeout(1500);
  const s2 = await state(page);
  await bringBlockIntoView(page);
  const s3 = await state(page);
  const moves = await page.evaluate(() => window.__moves);
  note(ti, 'diag', { s1: s1.atTop, s2: { y: s2.y, atTop: s2.atTop, docH: s2.docH }, s3: { atTop: s3.atTop, afterMarker: s3.afterMarker }, moves });
  await shot(page, ti, 'tc05-end-key-bottom-buy-box');
  await ctx.close();
  expect(s1.atTop).toBe(true);
  expect(s2.atTop, 'moved home after jumping to the end').toBe(false);
  expect(s3.afterMarker).toBe(true);
  const maxY = s2.docH - s2.vh;
  expect(maxY - s2.y, 'user stays at the end of the page they jumped to').toBeLessThanOrEqual(5);
  expect(moves.filter(m => Math.abs(m.visibleJumpPx || 0) > 4), 'no visible jump when moving home').toEqual([]);
});

// ───────────────────────── Top Buy Box works ─────────────────────────
test('TC-06 Top Buy Box: colour swatch changes the selection and the price/total still shows', async ({ browser }, ti) => {
  const { ctx, page, errors } = await openSite(browser, ti, URL_V);
  await scrollToTarget(page);
  await bringBlockIntoView(page, 80);
  const before = await page.evaluate(S => ({ total: (document.querySelector(S.total) || {}).innerText, checked: [...document.querySelectorAll(S.swatch)].findIndex(l => (l.querySelector('input') || {}).checked || l.getAttribute('aria-checked') === 'true' || l.classList.contains('active')) }), SEL);
  const count = await page.locator(SEL.swatch).count();
  await page.locator(SEL.swatch).nth(Math.min(2, count - 1)).click();
  await page.waitForTimeout(1500);
  const after = await page.evaluate(S => ({ total: (document.querySelector(S.total) || {}).innerText, url: location.href, txt: (document.querySelector('.shopify-section.ProductBlock [data-testid="variant-group-Color"]') || {}).innerText }), SEL);
  const st = await state(page);
  note(ti, 'diag', { count, before, after, atTop: st.atTop });
  await shot(page, ti, 'tc06-top-buy-box-swatch');
  await ctx.close();
  expect(count, 'colour swatches render in the top Buy Box').toBeGreaterThan(1);
  expect(st.atTop, 'still at top after interaction').toBe(true);
  expect(after.total, 'order total shows a $ price').toMatch(/\$\d/);
  expect(errors).toEqual([]);
});

test('TC-07 Top Buy Box: Add to Cart adds the item and fires Top + Either goals (not Bottom)', async ({ browser }, ti) => {
  const { ctx, page, goals, cartReqs, errors } = await openSite(browser, ti, URL_V);
  await scrollToTarget(page);
  await bringBlockIntoView(page, 80);
  const st = await state(page);
  await page.locator(SEL.atc).first().click();
  await page.waitForTimeout(6000);
  const cart = await cartDrawer(page);
  note(ti, 'diag', { atTop: st.atTop, goals, cart, url: page.url() });
  await shot(page, ti, 'tc07-after-top-atc');
  await ctx.close();
  expect(st.atTop).toBe(true);
  expect(cart.item, 'cart drawer opens with Auk Mini 2').toBe(true);
  expect(goals, 'Top goal 100038581').toContain(GOAL.top);
  expect(goals, 'Either goal 100038582').toContain(GOAL.either);
  expect(goals, 'Bottom goal must NOT fire from the top place').not.toContain(GOAL.bottom);
  expect(errors).toEqual([]);
});

test('TC-08 Shared selection (accepted limitation of option #2): colour picked at the top is still selected at the bottom', async ({ browser }, ti) => {
  const { ctx, page } = await openSite(browser, ti, URL_V);
  await scrollToTarget(page);
  await bringBlockIntoView(page, 80);
  const n = await page.locator(SEL.swatch).count();
  await page.locator(SEL.swatch).nth(Math.min(3, n - 1)).click();
  await page.waitForTimeout(1200);
  const topSel = await selectedColour(page);
  await scrollStepTo(page, (await state(page)).docH, 300, 100);
  await bringBlockIntoView(page);
  const st = await state(page);
  const bottomSel = await selectedColour(page);
  note(ti, 'diag', { topSel, bottomSel, atTop: st.atTop });
  await ctx.close();
  expect(st.atTop).toBe(false);
  expect(topSel, 'a colour is selected').toBeTruthy();
  expect(topSel, 'picked a non-default colour').not.toBe('Cream / Oak');
  expect(bottomSel).toBe(topSel);
});

// ───────────────────────── Edge cases ─────────────────────────
test('TC-09 Early arrival (user reaches the section before the Buy Box has rendered): top place must not be empty / pop in', async ({ browser }, ti) => {
  const { ctx, page } = await openSite(browser, ti, URL_V, { waitHydration: false, settle: 0 });
  const hydratedAtStart = await page.evaluate(s => !!document.querySelector(s), SEL.block);
  const t = await targetPageTop(page);
  await page.evaluate(v => window.scrollTo({ top: v, behavior: 'instant' }), t - 300);
  await page.waitForTimeout(400);
  await page.evaluate(() => window.scrollBy({ top: 150, behavior: 'instant' }));
  await page.waitForTimeout(900);
  const s1 = await state(page);
  const s1h = await page.evaluate(S => ({ block: !!document.querySelector(S.block), sectionKids: document.querySelector(S.section).children.length }), SEL);
  await shot(page, ti, 'tc09a-early-arrival');
  // wait for the late render and measure the push-down of what the user is looking at
  await page.waitForSelector(SEL.block, { state: 'attached', timeout: 60000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const s2 = await state(page);
  const pushDown = s1.target && s2.target ? s2.target.top - s1.target.top : null;
  await shot(page, ti, 'tc09b-after-late-render');
  note(ti, 'diag', { hydratedAtStart, atTop: s1.atTop, s1h, targetTopBefore: s1.target && s1.target.top, targetTopAfter: s2.target && s2.target.top, pushDown, sameScrollY: s1.y === s2.y });
  await ctx.close();
  test.skip(hydratedAtStart, 'Buy Box already rendered at load in this run — early-arrival case not reproduced');
  expect(s1.atTop, 'precondition: moved to top').toBe(true);
  expect(s1h.block, 'Buy Box content is present when it is placed at the top').toBe(true);
  expect(Math.abs(pushDown || 0), '"Grow anything" section not pushed down by a late-rendered Buy Box').toBeLessThanOrEqual(40);
});

test('TC-10 Reload while scrolled past the section (scroll restored): variation still applies', async ({ browser }, ti) => {
  const { ctx, page } = await openSite(browser, ti, URL_V);
  const t = await targetPageTop(page);
  await scrollStepTo(page, t + 3000, 400, 80);
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(3000);
  const y0 = await page.evaluate(() => scrollY);
  if (y0 < t) await page.evaluate(v => window.scrollTo({ top: v, behavior: 'instant' }), t + 3000); // engines that do not restore scroll
  await page.waitForTimeout(6000);
  const s = await state(page);
  note(ti, 'diag', { restoredY: y0, y: s.y, active: s.active, bucket: s.bucket });
  await ctx.close();
  expect(s.active, 'variation applied for a visitor who starts below the trigger point').toBe(true);
});

test('TC-11 Resize with Buy Box at the top: layout stays intact, no errors', async ({ browser }, ti) => {
  test.skip(isMobile(ti), 'desktop resize only');
  const { ctx, page, errors } = await openSite(browser, ti, URL_V);
  await scrollToTarget(page);
  const out = [];
  for (const w of [1024, 768, 390, 1440]) {
    await page.setViewportSize({ width: w, height: 900 });
    await page.waitForTimeout(1200);
    await bringBlockIntoView(page, 80);
    const s = await state(page);
    const ov = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    out.push({ w, atTop: s.atTop, blockW: s.block && s.block.width, overflowX: ov });
    await shot(page, ti, `tc11-resize-${w}`);
  }
  note(ti, 'diag', out);
  await ctx.close();
  expect(out.filter(o => o.overflowX), 'no horizontal overflow').toEqual([]);
  expect(errors).toEqual([]);
});

// ───────────────────────── Control ─────────────────────────
test('TC-12 Control: Buy Box never moves; Add to Cart fires Bottom + Either only', async ({ browser }, ti) => {
  const { ctx, page, goals, cartReqs } = await openSite(browser, ti, URL_C);
  await scrollToTarget(page);
  await page.waitForTimeout(1500);
  const s1 = await state(page);
  await shot(page, ti, 'tc12a-control-target-area');
  await bringBlockIntoView(page);
  await page.locator(SEL.atc).first().click();
  await page.waitForTimeout(6000);
  const cart = await cartDrawer(page);
  const s2 = await state(page);
  note(ti, 'diag', { s1: { active: s1.active, atTop: s1.atTop, bucket: s1.bucket, markers: s1.markers }, s2: { atTop: s2.atTop }, goals, cart });
  await ctx.close();
  expect(s1.bucket, 'bucketed into Control').toBe('1000258262');
  expect(s1.active || s1.atTop || s1.markers > 0, 'no variation changes in control').toBe(false);
  expect(cart.item, 'cart drawer opens with Auk Mini 2').toBe(true);
  expect(goals).toContain(GOAL.bottom);
  expect(goals).toContain(GOAL.either);
  expect(goals).not.toContain(GOAL.top);
});

test('TC-13 Console: no leftover debug logging from the AUK22 trigger / variation', async ({ browser }, ti) => {
  const { ctx, page, debugLogs } = await openSite(browser, ti, URL_V);
  await scrollToTarget(page);
  await page.waitForTimeout(1500);
  note(ti, 'logs', debugLogs);
  await ctx.close();
  expect(debugLogs, 'no cre-t-22 console logs in production').toEqual([]);
});

// ───────────────────────── With AUK23 (mobile) ─────────────────────────
test('TC-14 Mobile with AUK23 sticky CTA also running: CTA scrolls to a visible Add to Cart and both tests work together', async ({ browser }, ti) => {
  test.skip(!isMobile(ti), 'AUK23 is mobile-only');
  const { ctx, page, errors } = await openSite(browser, ti, URL_V_PLUS_AUK23, { patchDevice: true });
  await scrollToTarget(page);
  await page.waitForTimeout(2500);
  const s1 = await state(page);
  const cta = await page.evaluate(() => { const c = document.querySelector('.cre-t-23-cta'); if (!c) return null; const r = c.getBoundingClientRect(); return { display: getComputedStyle(c).display, top: Math.round(r.top), h: Math.round(r.height) }; });
  await shot(page, ti, 'tc14a-mobile-both-tests');
  let afterClick = null;
  if (cta && cta.display !== 'none' && cta.h > 0) {
    await page.locator('.cre-t-23-cta button').click();
    await page.waitForTimeout(2500);
    afterClick = await page.evaluate(S => { const a = document.querySelector(S.atc); const r = a.getBoundingClientRect(); const ps = document.querySelector(S.section); return { atcTop: Math.round(r.top), vh: innerHeight, atTop: ps.classList.contains(S.atTop) }; }, SEL);
    await shot(page, ti, 'tc14b-after-auk23-cta-click');
  }
  note(ti, 'diag', { atTop: s1.atTop, cta, afterClick });
  await ctx.close();
  expect(s1.atTop, 'AUK22 moved the Buy Box').toBe(true);
  if (afterClick) {
    expect(afterClick.atcTop, 'Add to Cart on screen after CTA click').toBeGreaterThanOrEqual(0);
    expect(afterClick.atcTop, 'Add to Cart on screen after CTA click').toBeLessThan(afterClick.vh);
  }
  expect(errors).toEqual([]);
});

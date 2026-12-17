// WIN295 — WinkBeds "Other - Targeted Offer V3 (Exit Intent)" — Convert exp 100351337
// Control 1003186529 = WIN257 winner (Cohort 1: clicked checkout, came back, eligible cart -> modal).
// Variation 1003186530 = Control + Cohort 2: desktop exit intent (cursor leaves through top) once an eligible WinkBed
// has been in cart >= MIN_ADD_AGE (10s for QA, 60s at launch per dev video), no checkout this session, not yet shown.
// Logic lives in deployments 100351338 (activation / exit listener) + 100351339 (CRE295_helpers, cookies, fetch hook).
// Code: local_testing/Local2/variation/vB.* (Control), v2.* (Variation) == live bundle 2026-12-11 (diffed).
// Dev video narration (whisper transcript): 10s is a QA value; "not interacting with buy box / cart drawer / modal"
// was waived by the client — NOT tested as a failure.
// Real carts on production winkbeds.com in fresh contexts; never purchases. Each test clears its cart at the end.
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const BASE = 'https://www.winkbeds.com';
const ARM = { control: '1003186529', variation: '1003186530' };
const forceUrl = (arm, p = '/pages/shop-winkbed') => `${BASE}${p}?utm_campaign=Cro295mode&_conv_eforce=100351337.${ARM[arm]}`;
const PLAIN_TWIN = 33210297426;      // The LUXURY FIRM WinkBed - Twin
const COOLED_TWIN = 47108603052219;  // Luxury Firm - Twin with Frost Cooling Cover
const MIN_ADD_AGE_S = 10;            // live value (spec: 60)
const DOMAIN = 'www.winkbeds.com';
const OUT = path.join(__dirname, '..', 'qa-knowledge-base', 'winkbeds', 'win295-screenshots');
const RESULTS = path.join(__dirname, '..', 'qa-knowledge-base', 'winkbeds', 'win295-results', process.env.WIN295_RESULTS || 'results.jsonl');

const isMobile = (tp) => /Mobile/.test(tp.project.name);
const isWebKit = (tp) => /Safari/.test(tp.project.name);
const desktopOnly = (tp) => test.skip(isMobile(tp), 'desktop-only case');
const mobileOnly = (tp) => test.skip(!isMobile(tp), 'mobile-only case');

async function prep(page) {
  await page.addInitScript(() => Object.defineProperty(navigator, 'webdriver', { get: () => false }));
  await page.addInitScript(() => {
    window.__qa = { conv: [], modal295At: null, modal286At: null };
    const iv = setInterval(() => {
      if (!document.body) return;
      if (!window.__qa.modal295At && document.body.classList.contains('cre-t-295-modal-open')) window.__qa.modal295At = performance.now();
      if (!window.__qa.modal286At && document.body.classList.contains('cre-t-286-modal-open')) window.__qa.modal286At = performance.now();
    }, 50);
    setTimeout(() => clearInterval(iv), 180000);
    const wrapQ = (q) => {
      if (!q || q.__qaWrapped) return q;
      let inner = q.push;
      Object.defineProperty(q, 'push', { configurable: true,
        get: () => function (...a) { try { window.__qa.conv.push(JSON.stringify(a)); } catch (e) {} return inner.apply(this, a); },
        set: (fn) => { inner = fn; } });
      Object.defineProperty(q, '__qaWrapped', { value: true });
      return q;
    };
    let q = wrapQ([]);
    Object.defineProperty(window, '_conv_q', { configurable: true, get: () => q, set: (v) => { q = wrapQ(v); } });
  });
}

async function go(page, url, tp) {
  await page.goto(url, { waitUntil: isWebKit(tp) ? 'commit' : 'domcontentloaded', timeout: 120000 });
  await page.waitForFunction(() => document.body && document.body.children.length > 3, null, { timeout: 90000 });
  // CRE295 helpers are installed by the deployment; wait for them so timings are comparable across engines.
  await page.waitForFunction(() => !!window.CRE295_helpers, null, { timeout: 60000 }).catch(() => {});
}

async function waitFor(page, fn, ms, arg) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    const v = await page.evaluate(fn, arg).catch(() => null);
    if (v) return v;
    await page.waitForTimeout(250);
  }
  return null;
}

async function state(page) {
  return page.evaluate(() => {
    const vis = (sel) => { const e = document.querySelector(sel); if (!e) return false; const r = e.getBoundingClientRect(); return getComputedStyle(e).display !== 'none' && r.width > 0 && r.height > 0; };
    return {
      modal295: vis('.cre-t-295-modal-container'),
      modal286: vis('.cre-t-286-modal-container'),
      modal295Count: document.querySelectorAll('.cre-t-295-modal-container').length,
      body: [...document.body.classList].filter((c) => /cre-t-(295|286)/.test(c)),
      cookies: document.cookie.split('; ').filter((k) => /^cre_?295/.test(k)),
      goals: (window.__qa ? window.__qa.conv : []).filter((s) => /triggerConversion|executeExperiment/.test(s)),
    };
  });
}

// Real cursor exit through the top edge (Playwright mouse) + the equivalent DOM event, so every engine gets a
// mouseout with relatedTarget=null and clientY<=0 (Firefox/WebKit clamp synthetic mouse coords to the viewport).
async function exitTop(page) {
  await page.mouse.move(700, 300).catch(() => {});
  await page.mouse.move(700, 4, { steps: 4 }).catch(() => {});
  await page.mouse.move(700, -30).catch(() => {});
  await page.evaluate(() => document.dispatchEvent(new MouseEvent('mouseout', { bubbles: true, clientX: 700, clientY: -2, relatedTarget: null })));
  await page.waitForTimeout(2500); // cart.js check inside qualifiesCohort2
}

async function clearCart(page) {
  await page.evaluate(() => fetch('/cart/clear.js', { method: 'POST' })).catch(() => {});
}

// Real Add to Cart in the Buy Box (POST /cart/update.js), then close the drawer. Returns ms timestamp of the add.
async function addMattressUI(page) {
  await clearCart(page);
  await page.waitForSelector('.order-form .order-form__add.button', { state: 'attached', timeout: 60000 });
  await page.waitForTimeout(1500);
  await page.evaluate(() => document.querySelectorAll('.cre-wb-test-28-overlay, .cre-wb-test-28-popup').forEach((e) => e.remove()));
  const t = Date.now();
  await page.evaluate(() => document.querySelector('.order-form .order-form__add.button').click());
  const stamped = await waitFor(page, () => /cre295_cart_added_ts=\d+/.test(document.cookie), 15000);
  await page.waitForTimeout(800);
  await page.evaluate(() => document.querySelector('.pop-cart__close')?.click());
  return { t, stamped: !!stamped };
}

// Cart write through fetch (same endpoint as the theme), so the deployment's fetch hook sees it.
async function setCart(page, updates) {
  await page.evaluate(async (u) => {
    await fetch('/cart/clear.js', { method: 'POST' });
    if (u) await fetch('/cart/update.js', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ updates: u }) });
  }, updates);
  await page.waitForTimeout(1500);
}

const cartSummary = (page) => page.evaluate(async () => (await (await fetch('/cart.js')).json()).items.map((i) => `${i.quantity}x ${i.title} [${i.variant_title}]`));

// Click checkout the way a user does (mousedown on the drawer's a[href="/checkout"]) without leaving the page,
// then reload = "came back from checkout".
async function checkoutClickAndReturn(page, tp) {
  await page.evaluate(() => {
    const a = document.querySelector('a[href="/checkout"]');
    a.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
  });
  await page.waitForTimeout(500);
  await page.reload({ waitUntil: isWebKit(tp) ? 'commit' : 'domcontentloaded', timeout: 120000 });
  await page.waitForFunction(() => document.body && document.body.children.length > 3, null, { timeout: 90000 });
}

const ageCookies = (names, msAgo) => names.map((n) => ({ name: n, value: String(Date.now() - msAgo), domain: DOMAIN, path: '/', expires: Math.floor(Date.now() / 1000) + 30 * 86400 }));

async function shot(page, tp, name) {
  fs.mkdirSync(OUT, { recursive: true });
  const file = `${tp.project.name.replace(/[^a-z0-9]+/gi, '_')}__${name}.png`;
  await page.screenshot({ path: path.join(OUT, file), timeout: 60000 }).catch(() => {});
  return file;
}
function record(tp, id, data) {
  fs.mkdirSync(path.dirname(RESULTS), { recursive: true });
  fs.appendFileSync(RESULTS, JSON.stringify({ project: tp.project.name, id, at: new Date().toISOString(), ...data }) + '\n');
}
const modalText = (page) => page.evaluate(() => {
  const c = document.querySelector('.cre-t-295-modal-container');
  if (!c) return null;
  const r = c.getBoundingClientRect();
  return { text: c.innerText.replace(/\s+/g, ' ').trim(), rect: [r.left, r.top, r.width, r.height].map(Math.round), vw: innerWidth, vh: innerHeight };
});

test.beforeEach(async ({ page }) => prep(page));
test.afterEach(async ({ page }) => { if (!page.isClosed() && /winkbeds/.test(page.url())) await clearCart(page); });

// ── A. Variation: exit-intent cohort ─────────────────────────────────────────
test('TC-01 V1: eligible mattress, exit through top after add-age -> modal + Modal Fires goal', async ({ page }, tp) => {
  desktopOnly(tp);
  await go(page, forceUrl('variation'), tp);
  const add = await addMattressUI(page);
  await page.waitForTimeout((MIN_ADD_AGE_S + 3) * 1000 - (Date.now() - add.t));
  await exitTop(page);
  const s = await state(page);
  await page.waitForTimeout(800);
  const file = await shot(page, tp, 'tc01-v1-exit-modal');
  const m = await modalText(page);
  const cart = await cartSummary(page);
  record(tp, 'TC-01', { ...s, stamped: add.stamped, cart, modal: m, file });
  expect(add.stamped, 'cre295_cart_added_ts stamped on Add to Cart').toBeTruthy();
  expect(s.modal295, 'modal visible after exit intent').toBeTruthy();
  expect(s.cookies.join(' '), 'cohort 2 activation').toContain('cre295_active_cohort=2');
  expect(s.goals.filter((g) => g.includes('100335258')).length, 'Modal Fires goal pushed once').toBe(1);
});

test('TC-02 V1: exit before add-age does nothing; later exit fires once', async ({ page }, tp) => {
  desktopOnly(tp);
  await go(page, forceUrl('variation'), tp);
  const add = await addMattressUI(page);
  await exitTop(page);
  const early = await state(page);
  const earlyAt = ((Date.now() - add.t) / 1000).toFixed(1);
  await page.waitForTimeout(Math.max(0, (MIN_ADD_AGE_S + 3) * 1000 - (Date.now() - add.t)));
  await exitTop(page);
  const late = await state(page);
  await exitTop(page);
  const again = await state(page);
  record(tp, 'TC-02', { earlyAt, early, late, again });
  expect(early.modal295, `no modal on exit at ${earlyAt}s`).toBeFalsy();
  expect(late.modal295, 'modal on exit after add-age').toBeTruthy();
  expect(again.modal295Count, 'single modal element').toBe(1);
  expect(again.goals.filter((g) => g.includes('100335258')).length).toBe(1);
});

test('TC-03 V1: no exit = no modal (exit intent is the only new trigger)', async ({ page }, tp) => {
  desktopOnly(tp);
  await go(page, forceUrl('variation'), tp);
  await addMattressUI(page);
  await page.mouse.move(600, 400);
  await page.waitForTimeout((MIN_ADD_AGE_S + 6) * 1000);
  await page.mouse.move(800, 500);
  const s = await state(page);
  record(tp, 'TC-03', s);
  expect(s.modal295).toBeFalsy();
});

test('TC-04 V1: dismiss (X) then exit again / reload + exit -> never re-shown in session', async ({ page }, tp) => {
  desktopOnly(tp);
  await go(page, forceUrl('variation'), tp);
  const add = await addMattressUI(page);
  await page.waitForTimeout((MIN_ADD_AGE_S + 3) * 1000 - (Date.now() - add.t));
  await exitTop(page);
  const shown = (await state(page)).modal295;
  await page.evaluate(() => document.querySelector('.cre-t-295-modal-close').click());
  await page.waitForTimeout(800);
  const afterClose = await state(page);
  await exitTop(page);
  const afterExit = await state(page);
  await page.reload({ waitUntil: isWebKit(tp) ? 'commit' : 'domcontentloaded' });
  await page.waitForTimeout(8000);
  await exitTop(page);
  const afterReload = await state(page);
  record(tp, 'TC-04', { shown, afterClose, afterExit, afterReload });
  expect(shown).toBeTruthy();
  expect(afterClose.modal295, 'X closes').toBeFalsy();
  expect(afterExit.modal295, 'not re-shown on 2nd exit').toBeFalsy();
  expect(afterReload.modal295, 'not re-shown after reload').toBeFalsy();
});

// Spec: "Ensure the additional exit-intent targeting does not ... cause the modal to be shown twice";
// client 2026-12-11: once per session for both cohorts. Exit modal seen -> checkout -> back: is it shown again?
test('TC-21 V1: exit modal closed, then checkout and back -> modal must not show a 2nd time this session', async ({ page }, tp) => {
  desktopOnly(tp);
  await go(page, forceUrl('variation'), tp);
  const add = await addMattressUI(page);
  await page.waitForTimeout((MIN_ADD_AGE_S + 3) * 1000 - (Date.now() - add.t));
  await exitTop(page);
  const first = await state(page);
  await page.evaluate(() => document.querySelector('.cre-t-295-modal-close')?.click());
  await page.waitForTimeout(800);
  await checkoutClickAndReturn(page, tp);
  const again = await waitFor(page, () => document.body.classList.contains('cre-t-295-modal-open'), 20000);
  const s = await state(page);
  const file = await shot(page, tp, 'tc21-exit-then-checkout-return');
  record(tp, 'TC-21', { first, shownAgain: !!again, ...s, file });
  expect(first.modal295, 'exit modal shown first').toBeTruthy();
  expect(!!again, 'modal must not be shown twice in one session').toBeFalsy();
});

test('TC-05 V1: overlay click closes modal, no badge/retrieval left behind', async ({ page }, tp) => {
  desktopOnly(tp);
  await go(page, forceUrl('variation'), tp);
  const add = await addMattressUI(page);
  await page.waitForTimeout((MIN_ADD_AGE_S + 3) * 1000 - (Date.now() - add.t));
  await exitTop(page);
  await page.mouse.click(40, 450);
  await page.waitForTimeout(800);
  const s = await state(page);
  const leftovers = await page.evaluate(() => [...document.querySelectorAll('body [class*="cre-t-295"]')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && getComputedStyle(e).display !== 'none'; }).map((e) => e.className));
  record(tp, 'TC-05', { ...s, leftovers });
  expect(s.modal295).toBeFalsy();
  expect(leftovers, 'nothing retrievable visible after dismissal').toEqual([]);
});

test('TC-06 V1: once per SESSION (client 2026-12-11) — new session after 1h idle may show it again', async ({ page }, tp) => {
  desktopOnly(tp);
  await go(page, forceUrl('variation'), tp);
  const add = await addMattressUI(page);
  await page.waitForTimeout((MIN_ADD_AGE_S + 3) * 1000 - (Date.now() - add.t));
  await exitTop(page);
  const first = (await state(page)).modal295;
  await page.evaluate(() => document.querySelector('.cre-t-295-modal-close').click());
  // New session = idle gap >= ONE_HOUR_MS (2 min on live code). Age every cre295 timestamp by 5 min; drop session cookies.
  await page.context().clearCookies({ name: /^(cre295_active_cohort|cre_295_checkout_visited)$/ });
  await page.context().addCookies(ageCookies(['cre295_session_start', 'cre295_last_active', 'cre295_cart_added_ts', 'cre295_activated_ts'], 5 * 60000));
  await go(page, `${BASE}/pages/shop-winkbed?utm_campaign=Cro295mode`, tp);
  // user re-adds the same mattress in the new session (cart already holds it -> qty stays 1 via update.js)
  await setCart(page, { [PLAIN_TWIN]: 1 });
  await page.waitForTimeout((MIN_ADD_AGE_S + 3) * 1000);
  await exitTop(page);
  const s = await state(page);
  const file = await shot(page, tp, 'tc06-second-session');
  record(tp, 'TC-06', { first, ...s, file });
  expect(first).toBeTruthy();
  expect(s.modal295, 'client: once per session -> a new session with a fresh add shows it again').toBeTruthy();
});

test('TC-07 V1: mattress left in cart from a previous session, no add this session -> no modal', async ({ page }, tp) => {
  desktopOnly(tp);
  await go(page, forceUrl('variation'), tp);
  await setCart(page, { [PLAIN_TWIN]: 1 });
  // Previous session ended 5 min ago (> 2-min ONE_HOUR_MS): add stamp + session cookies all old.
  await page.context().clearCookies({ name: /^(cre295_|cre_295_)/ });
  await page.context().addCookies(ageCookies(['cre295_session_start', 'cre295_last_active', 'cre295_cart_added_ts'], 5 * 60000));
  const before = (await page.context().cookies()).filter((c) => c.name === 'cre295_cart_added_ts').map((c) => c.value)[0];
  await go(page, `${BASE}/?utm_campaign=Cro295mode`, tp); // browse, no add
  await page.waitForTimeout((MIN_ADD_AGE_S + 4) * 1000);
  const after = (await page.context().cookies()).filter((c) => c.name === 'cre295_cart_added_ts').map((c) => c.value)[0];
  await exitTop(page);
  const s = await state(page);
  const file = await shot(page, tp, 'tc07-stale-cart');
  record(tp, 'TC-07', { before, after, restamped: before !== after, ...s, file });
  expect(after, 'cart_added_ts must not be re-stamped by background /cart/update.js POSTs').toBe(before);
  expect(s.modal295, 'spec: mattress must be added during the CURRENT session').toBeFalsy();
});

test('TC-08 V1: checkout clicked this session -> no exit-intent modal', async ({ page }, tp) => {
  desktopOnly(tp);
  await go(page, forceUrl('variation'), tp);
  const add = await addMattressUI(page);
  await page.evaluate(() => document.querySelector('a[href="/checkout"]').dispatchEvent(new MouseEvent('mousedown', { bubbles: true })));
  await page.waitForTimeout((MIN_ADD_AGE_S + 3) * 1000 - (Date.now() - add.t));
  await exitTop(page);
  const s = await state(page);
  record(tp, 'TC-08', s);
  expect(s.modal295).toBeFalsy();
});

for (const [id, label, updates] of [
  ['TC-09', 'mattress already WITH Frost Cooling Cover', { [COOLED_TWIN]: 1 }],
  ['TC-10', 'two WinkBeds (qty 2) — WIN257 eligibility rule', { [PLAIN_TWIN]: 2 }],
]) {
  test(`${id} V1: ${label} -> no modal`, async ({ page }, tp) => {
    desktopOnly(tp);
    await go(page, forceUrl('variation'), tp);
    await setCart(page, updates);
    await page.waitForTimeout((MIN_ADD_AGE_S + 3) * 1000);
    await exitTop(page);
    const s = await state(page);
    const cart = await cartSummary(page);
    record(tp, id, { ...s, cart });
    expect(cart.length, 'cart seeded').toBeGreaterThan(0);
    expect(s.modal295).toBeFalsy();
  });
}

test('TC-11 V1: non-mattress item only (accessory) -> no modal', async ({ page }, tp) => {
  desktopOnly(tp);
  await go(page, forceUrl('variation'), tp);
  const acc = await page.evaluate(async () => {
    const { products } = await (await fetch('/products.json?limit=250')).json();
    const p = products.find((x) => !/winkbed/i.test(x.title) && /pillow|protector|sheet/i.test(x.title) && x.variants.some((v) => v.available));
    return p && { id: p.variants.find((v) => v.available).id, title: p.title };
  });
  await setCart(page, { [acc.id]: 1 });
  await page.waitForTimeout((MIN_ADD_AGE_S + 3) * 1000);
  await exitTop(page);
  const s = await state(page);
  record(tp, 'TC-11', { acc, ...s, cart: await cartSummary(page) });
  expect(s.modal295).toBeFalsy();
});

test('TC-12 V1: mattress removed after add -> no modal', async ({ page }, tp) => {
  desktopOnly(tp);
  await go(page, forceUrl('variation'), tp);
  await addMattressUI(page);
  await clearCart(page);
  await page.waitForTimeout((MIN_ADD_AGE_S + 3) * 1000);
  await exitTop(page);
  const s = await state(page);
  record(tp, 'TC-12', s);
  expect(s.modal295).toBeFalsy();
});

test('TC-13 V1: desktop window narrower than 1024px (e.g. 1000px laptop window) -> exit intent off', async ({ page }, tp) => {
  desktopOnly(tp);
  await page.setViewportSize({ width: 1000, height: 800 });
  await go(page, forceUrl('variation'), tp);
  const add = await addMattressUI(page);
  await page.waitForTimeout((MIN_ADD_AGE_S + 3) * 1000 - (Date.now() - add.t));
  await exitTop(page);
  const s = await state(page);
  record(tp, 'TC-13', { ...s, note: 'isDesktop() = hover:hover & pointer:fine & innerWidth>=1024' });
  // Informational: spec only says "desktop". Recorded, asserted as the code's documented behaviour.
  expect(s.modal295).toBeFalsy();
});

// ── B. Cohort 1 (WIN257) both arms, interaction with exit intent ─────────────
test('TC-14 Control: WIN257 Cohort 1 (checkout click, came back) -> modal + goal', async ({ page }, tp) => {
  await go(page, forceUrl('control'), tp);
  await setCart(page, { [PLAIN_TWIN]: 1 });
  await checkoutClickAndReturn(page, tp);
  const shown = await waitFor(page, () => document.body.classList.contains('cre-t-295-modal-open'), 20000);
  await page.waitForTimeout(1000);
  const s = await state(page);
  const file = await shot(page, tp, 'tc14-control-cohort1');
  const m = await modalText(page);
  record(tp, 'TC-14', { ...s, modal: m, file });
  expect(shown, 'Control cohort 1 modal').toBeTruthy();
  expect(s.cookies.join(' ')).toContain('cre295_active_cohort=1');
  expect(s.goals.some((g) => g.includes('100335258'))).toBeTruthy();
});

test('TC-15 V1: Cohort 1 path still works and matches Control copy', async ({ page }, tp) => {
  await go(page, forceUrl('variation'), tp);
  await setCart(page, { [PLAIN_TWIN]: 1 });
  await checkoutClickAndReturn(page, tp);
  const shown = await waitFor(page, () => document.body.classList.contains('cre-t-295-modal-open'), 20000);
  await page.waitForTimeout(1000);
  const s = await state(page);
  const file = await shot(page, tp, 'tc15-v1-cohort1');
  const m = await modalText(page);
  await exitTop(page).catch(() => {});
  const afterExit = await state(page);
  record(tp, 'TC-15', { ...s, modal: m, file, afterExitCount: afterExit.modal295Count, afterExitGoals: afterExit.goals });
  expect(shown).toBeTruthy();
  expect(m.text).toContain('UPGRADE MY MATTRESS FOR FREE');
  expect(afterExit.goals.filter((g) => g.includes('100335258')).length, 'exit after cohort 1 does not re-fire').toBe(1);
});

test('TC-16 Control: exit intent must not change Control — Cohort 1 must still fire after an earlier exit', async ({ page }, tp) => {
  desktopOnly(tp);
  await go(page, forceUrl('control'), tp);
  const add = await addMattressUI(page);
  await page.waitForTimeout((MIN_ADD_AGE_S + 3) * 1000 - (Date.now() - add.t));
  await exitTop(page);
  const afterExit = await state(page);
  await checkoutClickAndReturn(page, tp);
  const shown = await waitFor(page, () => document.body.classList.contains('cre-t-295-modal-open'), 20000);
  const s = await state(page);
  const file = await shot(page, tp, 'tc16-control-after-exit');
  record(tp, 'TC-16', { afterExit, shown: !!shown, ...s, file });
  expect(afterExit.modal295, 'Control shows nothing on exit').toBeFalsy();
  expect(shown, 'Control must keep WIN257 behaviour: modal on return from checkout').toBeTruthy();
});

test('TC-17 Desktop: WIN286 excluded for Cro295mode — no WIN286 modal next to WIN295', async ({ page }, tp) => {
  desktopOnly(tp);
  await go(page, forceUrl('variation'), tp);
  await setCart(page, { [PLAIN_TWIN]: 1 });
  await checkoutClickAndReturn(page, tp);
  await waitFor(page, () => document.body.classList.contains('cre-t-295-modal-open'), 20000);
  await page.waitForTimeout(6000);
  const s = await state(page);
  const file = await shot(page, tp, 'tc17-double-modal');
  const t = await page.evaluate(() => ({ a: window.__qa.modal295At, b: window.__qa.modal286At }));
  record(tp, 'TC-17', { ...s, t, file });
  expect(s.modal295 && s.modal286, 'two offer modals at once').toBeFalsy();
  expect(s.modal286, 'WIN286 excluded for Cro295mode visitors').toBeFalsy();
  // WIN286's deployment still pushes executeExperiment 100350738; Convert rejects it on audience 10036229, so check the DOM instead.
  expect(s.body.some((c) => /cre-t-286/.test(c)), 'WIN286 variation not applied').toBeFalsy();
});

test('TC-20 Desktop: WIN286 exclusion holds after leaving the utm URL (internal pages, no utm)', async ({ page }, tp) => {
  desktopOnly(tp);
  await go(page, forceUrl('variation'), tp);
  await go(page, `${BASE}/`, tp);
  await setCart(page, { [PLAIN_TWIN]: 1 });
  await go(page, `${BASE}/pages/shop-winkbed`, tp);
  await checkoutClickAndReturn(page, tp);
  await waitFor(page, () => document.body.classList.contains('cre-t-295-modal-open') || document.body.classList.contains('cre-t-286-modal-open'), 20000);
  await page.waitForTimeout(6000);
  const s = await state(page);
  const file = await shot(page, tp, 'tc20-no-utm-internal');
  const t = await page.evaluate(() => ({ a: window.__qa.modal295At, b: window.__qa.modal286At, url: location.href }));
  record(tp, 'TC-20', { ...s, t, file });
  expect(s.modal286, 'WIN286 must stay excluded on pages without utm_campaign').toBeFalsy();
  expect(s.modal295, 'WIN295 cohort 1 still shows').toBeTruthy();
});

// ── C. Offer CTA ─────────────────────────────────────────────────────────────
test('TC-18 V1: CTA -> goal, spinner, cart upgraded to Frost cover, redirect to discount checkout', async ({ page }, tp) => {
  desktopOnly(tp);
  await go(page, forceUrl('variation'), tp);
  const add = await addMattressUI(page);
  await page.waitForTimeout((MIN_ADD_AGE_S + 3) * 1000 - (Date.now() - add.t));
  await exitTop(page);
  expect((await state(page)).modal295).toBeTruthy();
  const urls = [];
  page.on('framenavigated', (f) => { if (f === page.mainFrame()) urls.push(f.url()); });
  await page.evaluate(() => document.querySelector('.cre-t-295-cta').click());
  await page.waitForTimeout(300);
  const spinner = await page.evaluate(() => getComputedStyle(document.querySelector('.cre-t-295-spinner')).display).catch(() => 'navigated');
  const goals = await page.evaluate(() => window.__qa.conv.filter((g) => /triggerConversion/.test(g))).catch(() => []);
  await page.waitForURL(/checkout|discount/, { timeout: 60000 }).catch(() => {});
  await page.waitForTimeout(3000);
  const file = await shot(page, tp, 'tc18-after-cta');
  await go(page, `${BASE}/pages/sleep-calculator`, tp);
  const cart = await cartSummary(page);
  record(tp, 'TC-18', { spinner, goals, urls, cart, file });
  expect(goals.some((g) => g.includes('100335259')), 'CTA goal').toBeTruthy();
  expect(urls.some((u) => /discount\/FROST8UYR31|\/checkouts?\//.test(u)), 'redirect to discount checkout').toBeTruthy();
  expect(cart.join(' ')).toMatch(/Frost Cooling Cover/i);
});

// ── D. Mobile: identical across arms ─────────────────────────────────────────
for (const arm of ['control', 'variation']) {
  test(`TC-19 Mobile ${arm}: exit-like mouseout never triggers; Cohort 1 unchanged`, async ({ page }, tp) => {
    mobileOnly(tp);
    await go(page, forceUrl(arm), tp);
    await setCart(page, { [PLAIN_TWIN]: 1 });
    await page.waitForTimeout((MIN_ADD_AGE_S + 3) * 1000);
    await page.evaluate(() => document.dispatchEvent(new MouseEvent('mouseout', { bubbles: true, clientY: -2, relatedTarget: null })));
    await page.waitForTimeout(2500);
    const exitState = await state(page);
    await checkoutClickAndReturn(page, tp);
    const shown = await waitFor(page, () => document.body.classList.contains('cre-t-295-modal-open'), 25000);
    await page.waitForTimeout(1000);
    const s = await state(page);
    const file = await shot(page, tp, `tc19-${arm}-mobile-cohort1`);
    const listener = await page.evaluate(() => !!window.cre295ExitIntentAttached);
    record(tp, `TC-19-${arm}`, { exitState, shown: !!shown, listener, ...s, file });
    expect(exitState.modal295, 'no exit-intent modal on mobile').toBeFalsy();
    expect(listener, 'exit listener not attached on mobile').toBeFalsy();
    expect(shown, 'cohort 1 modal on mobile').toBeTruthy();
  });
}

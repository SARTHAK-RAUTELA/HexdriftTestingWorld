// PAY26 — pay.com.au — Sitewide — Getting Started Modal V3 (Mobile)
// Optimizely campaign 4677274937589760 / experiment 4735830843981824
// Control = PAY19 V2 @ 40s, V1 = same @ 15s, V2 = same @ 65s.
// Assertions follow the ticket, not the code: a failure here = a defect (or an open question).
const { test, expect, devices } = require('@playwright/test');

const BASE = 'https://pay.com.au/?optimizely_token=c2067cc73a557dd052f189d5d338df08f72f639a54823769691c3b1e650a1cda'
  + '&optimizely_x_audiences=5173035429265408%2C5278072321081344%2C4890433231257600'
  + '&optimizely_preview_layer_ids=4677274937589760&optimizely_snippet=s3-5421506776268800'
  + '&optimizely_preview_mode_CAMPAIGN=4677274937589760&optimizely_embed_editor=false';
const ARMS = [
  { key: 'control', name: 'Control (PAY19 V2, 40s)', id: '5602310364069888', delay: 40 },
  { key: 'v1', name: 'V1 (15s)', id: '6565418192601088', delay: 15 },
  { key: 'v2', name: 'V2 (65s)', id: '6194224033431552', delay: 65 },
];
const url = (arm) => `${BASE}&optimizely_x=${arm.id}`;
const CTA_EVENT = 'pay26_-_clicks_on__create_your_free_account__button';
const FIRE_EVENT = 'pay26_-_modal_fires';

// Records every window.optimizely.push() call (the live SDK object is swapped in by the snippet).
function spy() {
  window.__pushes = [];
  let real;
  const wrap = (o) => {
    if (o && typeof o.push === 'function' && !o.__spied) {
      const orig = o.push;
      try {
        o.push = function (x) { try { window.__pushes.push(JSON.parse(JSON.stringify(x))); } catch (e) {} return orig.apply(this, arguments); };
        o.__spied = 1;
      } catch (e) {}
    }
    return o;
  };
  Object.defineProperty(window, 'optimizely', { configurable: true, get() { return wrap(real); }, set(v) { real = v; } });
  // Record when the modal becomes active, and any other cre-t modal that opens.
  window.__shownAt = null; window.__otherModals = [];
  const start = () => new MutationObserver(() => {
    const m = document.querySelector('.cre-t-26-modal-main.active');
    if (m && window.__shownAt === null) window.__shownAt = performance.now() / 1000;
    document.querySelectorAll('[class*="cre-t-"][class*="modal-main"].active').forEach((e) => {
      if (!/cre-t-26/.test(e.className) && !window.__otherModals.includes(e.className)) window.__otherModals.push(e.className);
    });
  }).observe(document.documentElement, { subtree: true, attributes: true, childList: true, attributeFilter: ['class'] });
  if (document.documentElement) start(); else document.addEventListener('readystatechange', start, { once: true });
}
// Defines the variable the control/V2 code forgot, so the remaining behaviour can still be tested.
const shim = () => { window.VARIATION_DELAY_SECONDS = 2; };

const pushes = (page) => page.evaluate(() => window.__pushes || []);
const eventCount = async (page, name) => (await pushes(page)).filter((p) => p.type === 'event' && p.eventName === name).length;
const attrs = (page) => page.evaluate(() => { const c = (window.optimizely.get('visitor') || {}).custom || {}; const o = {}; Object.values(c).forEach((a) => { o[a.name] = a.value; }); return o; });
const isOpen = (page) => page.evaluate(() => !!document.querySelector('.cre-t-26-modal-main.active'));

async function openModal(page, arm, testInfo) {
  await page.addInitScript(spy);
  await page.addInitScript(shim);
  await page.goto(url(arm), { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.cre-t-26-modal-main.active', { state: 'attached', timeout: 45000 });
  await page.waitForTimeout(1500); // images + fonts
  if (testInfo) await testInfo.attach('modal', { body: await page.screenshot(), contentType: 'image/png' });
}

test.describe.configure({ mode: 'parallel' });

for (const arm of ARMS) {
  test.describe(`${arm.name}`, () => {
    test(`[${arm.key}] TIMING: fires at ${arm.delay}s (not before), no JS error, no other cre-t modal`, async ({ page }, testInfo) => {
      test.setTimeout((arm.delay + 60) * 1000);
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await page.addInitScript(spy);
      await page.goto(url(arm), { waitUntil: 'domcontentloaded' });
      const deadline = Date.now() + (arm.delay + 10) * 1000;
      let shownAt = null;
      while (Date.now() < deadline) {
        shownAt = await page.evaluate(() => window.__shownAt).catch(() => null);
        if (shownAt !== null) break;
        await page.waitForTimeout(500);
      }
      const others = await page.evaluate(() => window.__otherModals);
      await testInfo.attach('timing', { body: JSON.stringify({ specSeconds: arm.delay, shownAtSecondsSinceNavStart: shownAt, pageErrors: errors, otherModals: others }, null, 2), contentType: 'application/json' });
      await testInfo.attach('at-deadline', { body: await page.screenshot(), contentType: 'image/png' });
      expect.soft(errors.filter((e) => /VARIATION_DELAY_SECONDS|cre-t-26/i.test(e)), 'variation JS throws').toEqual([]);
      expect.soft(others, 'another cre-t modal opened on the same page').toEqual([]);
      expect(shownAt, `modal never opened within ${arm.delay + 10}s`).not.toBeNull();
      // shownAt counts from navigation start; Optimizely + init adds ~1–6s, so allow −1s/+8s.
      expect(shownAt).toBeGreaterThanOrEqual(arm.delay - 1);
      expect(shownAt).toBeLessThanOrEqual(arm.delay + 8);
    });

    test(`[${arm.key}] STYLE: modal renders as a styled overlay (CSS matches body class)`, async ({ page }, testInfo) => {
      await openModal(page, arm, testInfo);
      const s = await page.evaluate(() => {
        const cs = (sel) => getComputedStyle(document.querySelector(sel));
        return { bodyClass: (document.body.className.match(/cre-t-26\S*/g) || []).join(' '), overlayPos: cs('.cre-t-26-overlay').position, containerPos: cs('.cre-t-26-modal-container').position, ctaBg: cs('.cre-t-26-modal-cta').backgroundColor, subtitle: cs('.cre-t-26-sub-title').display, bodyOverflow: getComputedStyle(document.body).overflow };
      });
      await testInfo.attach('styles', { body: JSON.stringify(s, null, 2), contentType: 'application/json' });
      expect.soft(s.overlayPos).toBe('fixed');
      expect.soft(s.containerPos).toBe('fixed');
      expect.soft(s.ctaBg).toBe('rgb(0, 90, 255)');
      expect.soft(s.subtitle, 'subtitle hidden per PAY19 V2').toBe('none');
      expect(s.bodyOverflow, 'page scroll frozen while open').toBe('hidden');
    });

    test(`[${arm.key}] CONTENT: copy matches PAY19 V2`, async ({ page }, testInfo) => {
      await openModal(page, arm, testInfo);
      const t = await page.evaluate(() => ({
        title: document.querySelector('.cre-t-26-main-title').textContent.replace(/\s+/g, ' ').trim(),
        hl: document.querySelector('.cre-t-26-highlight').textContent.trim(),
        cardTitles: [...document.querySelectorAll('.cre-t-26-card-title')].map((e) => e.textContent.trim()),
        cardSubs: [...document.querySelectorAll('.cre-t-26-card-subtitle')].map((e) => e.textContent.replace(/\s+/g, ' ').trim()),
        cta: document.querySelector('.cre-t-26-modal-cta').textContent.trim(),
        imgs: [...document.querySelectorAll('.cre-t-26-modal-main img')].map((i) => i.complete && i.naturalWidth > 0),
      }));
      await testInfo.attach('copy', { body: JSON.stringify(t, null, 2), contentType: 'application/json' });
      expect.soft(t.title).toBe('See your fees, points and rewards');
      expect.soft(t.hl).toBe('your');
      expect.soft(t.cardTitles).toEqual(['Create a Free Account', 'See Your Numbers', 'Then Decide']);
      expect.soft(t.cardSubs).toEqual([
        'Get started in minutes. No credit card required.',
        "See what you'd pay and earn based on your spend, card and rewards options.",
        'If the numbers make sense, make your first payment and start earning.',
      ]);
      expect.soft(t.cta).toBe('Create your free account');
      expect(t.imgs, 'all icons load').toEqual([true, true, true, true]);
    });

    test(`[${arm.key}] DESIGN: "your" highlight colour = PAY19 V2 Figma #3066C9`, async ({ page }, testInfo) => {
      await openModal(page, arm, testInfo);
      const c = await page.evaluate(() => getComputedStyle(document.querySelector('.cre-t-26-highlight')).color);
      expect(c).toBe('rgb(48, 102, 201)');
    });

    test(`[${arm.key}] FIT: whole modal, close icon and CTA inside the viewport`, async ({ page }, testInfo) => {
      await openModal(page, arm, testInfo);
      const g = await page.evaluate(() => {
        const r = (s) => { const b = document.querySelector(s).getBoundingClientRect(); return { l: b.left, t: b.top, r: b.right, b: b.bottom }; };
        return { vw: innerWidth, vh: innerHeight, box: r('.cre-t-26-modal-container'), cta: r('.cre-t-26-modal-cta'), x: r('.cre-t-26-cross-icon') };
      });
      await testInfo.attach('geometry', { body: JSON.stringify(g, null, 2), contentType: 'application/json' });
      for (const [k, b] of Object.entries({ box: g.box, cta: g.cta, x: g.x })) {
        expect.soft(b.t, `${k} top`).toBeGreaterThanOrEqual(0);
        expect.soft(b.b, `${k} bottom`).toBeLessThanOrEqual(g.vh);
        expect.soft(b.l, `${k} left`).toBeGreaterThanOrEqual(0);
        expect.soft(b.r, `${k} right`).toBeLessThanOrEqual(g.vw);
      }
      expect(g.cta.b, 'CTA inside the white box (not clipped by overflow:hidden)').toBeLessThanOrEqual(g.box.b);
    });

    test(`[${arm.key}] GOAL: "PAY26 - Modal fires" sent exactly once`, async ({ page }, testInfo) => {
      await openModal(page, arm, testInfo);
      expect(await eventCount(page, FIRE_EVENT)).toBe(1);
    });

    test(`[${arm.key}] DISMISS (X): closes, unfreezes, sets User_Modal_Dismissed`, async ({ page }, testInfo) => {
      await openModal(page, arm, testInfo);
      await page.locator('.cre-t-26-modal-cross-icon-wrapper').click();
      await page.waitForTimeout(800);
      expect.soft(await isOpen(page)).toBe(false);
      expect.soft(await page.evaluate(() => document.body.classList.contains('cre-t-26-freeze'))).toBe(false);
      const a = await attrs(page);
      await testInfo.attach('visitor-attributes', { body: JSON.stringify(a), contentType: 'application/json' });
      expect(a.User_Modal_Dismissed).toBe('yes');
    });

    test(`[${arm.key}] DISMISS (outside click): closes and sets User_Modal_Dismissed`, async ({ page }, testInfo) => {
      await openModal(page, arm, testInfo);
      const vh = await page.evaluate(() => innerHeight);
      const box = await page.locator('.cre-t-26-modal-container').boundingBox();
      const below = box.y + box.height + 8 < vh;
      const y = below ? Math.round(box.y + box.height + (vh - box.y - box.height) / 2) : 15;
      const x = below ? 196 : 3;
      await page.mouse.click(x, y);
      await page.waitForTimeout(800);
      expect.soft(await isOpen(page)).toBe(false);
      expect((await attrs(page)).User_Modal_Dismissed).toBe('yes');
    });

    test(`[${arm.key}] CTA: sends CTA goal, sets User_Modal_CTA_Clicked, opens sign-up`, async ({ page }, testInfo) => {
      await openModal(page, arm, testInfo);
      const nav = page.waitForURL(/id\.pay\.com\.au\/register/, { timeout: 10000 }).then(() => true).catch(() => false);
      await page.locator('.cre-t-26-modal-cta').click();
      const navigated = await nav;
      const evts = await eventCount(page, CTA_EVENT).catch(() => -1);
      const a = await attrs(page).catch(() => ({}));
      await testInfo.attach('after-cta', { body: await page.screenshot(), contentType: 'image/png' });
      await testInfo.attach('result', { body: JSON.stringify({ navigated, url: page.url(), ctaEvents: evts, attributes: a }, null, 2), contentType: 'application/json' });
      expect.soft(a.User_Modal_CTA_Clicked, 'CTA attribute').toBe('yes');
      expect.soft(evts, `"${CTA_EVENT}" event pushed`).toBe(1);
      expect(navigated, 'CTA takes the user to id.pay.com.au/register').toBe(true);
    });

    test(`[${arm.key}] PERSIST: no re-show after reload; group attribute survives reload + navigation`, async ({ page }, testInfo) => {
      await openModal(page, arm, testInfo);
      await page.locator('.cre-t-26-modal-cross-icon-wrapper').click();
      await page.reload({ waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(6000);
      expect.soft(await isOpen(page), 'modal re-opened after reload').toBe(false);
      await page.goto('https://pay.com.au/pricing/', { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(4000);
      const a = await attrs(page);
      await testInfo.attach('attributes-on-2nd-page', { body: JSON.stringify(a), contentType: 'application/json' });
      expect(a.User_Modal_Dismissed).toBe('yes');
    });

    test(`[${arm.key}] EXCLUSIVE: a dismisser who returns in a new session cannot also join the CTA group`, async ({ page, context }, testInfo) => {
      await openModal(page, arm, testInfo);
      await page.locator('.cre-t-26-modal-cross-icon-wrapper').click();
      // New browser session = session cookie cre-t-26 gone; Optimizely's localStorage profile stays.
      await context.clearCookies({ name: 'cre-t-26' });
      await page.evaluate(() => sessionStorage.clear());
      await page.reload({ waitUntil: 'domcontentloaded' });
      const reopened = await page.waitForSelector('.cre-t-26-modal-main.active', { state: 'attached', timeout: 20000 }).then(() => true).catch(() => false);
      if (reopened) {
        await page.waitForTimeout(1000);
        await testInfo.attach('modal-reopened-next-session', { body: await page.screenshot(), contentType: 'image/png' });
        await page.locator('.cre-t-26-modal-cta').click();
        await page.waitForTimeout(1000);
      }
      const a = await attrs(page).catch(() => ({}));
      await testInfo.attach('result', { body: JSON.stringify({ reopened, attributes: a }, null, 2), contentType: 'application/json' });
      expect(Boolean(a.User_Modal_Dismissed && a.User_Modal_CTA_Clicked), 'user ends up in BOTH groups').toBe(false);
    });
  });
}

// ---- Audience: "Prospective Customers (Exclude Recognised Existing Customers)" + Mobile Users ----
// Preview link WITHOUT forced variation/audiences, plus ?cre=qa for the CRE_qa QA audience,
// so Optimizely evaluates the real conditions.
test.describe('Audience targeting', () => {
  const AUD_URL = 'https://pay.com.au/?cre=qa&optimizely_token=c2067cc73a557dd052f189d5d338df08f72f639a54823769691c3b1e650a1cda'
    + '&optimizely_preview_layer_ids=4677274937589760&optimizely_snippet=s3-5421506776268800'
    + '&optimizely_preview_mode_CAMPAIGN=4677274937589760&optimizely_embed_editor=false';
  const CASES = [
    { name: 'fresh mobile visitor', dev: 'Pixel 5', cookies: {}, expectIn: true },
    { name: 'mobile + ajs_user_id', dev: 'Pixel 5', cookies: { ajs_user_id: '%22u123%22' }, expectIn: false },
    { name: 'mobile + ajs_group_id', dev: 'Pixel 5', cookies: { ajs_group_id: '%22g123%22' }, expectIn: false },
    { name: 'mobile + _ga_J1TTM72DKF', dev: 'Pixel 5', cookies: { _ga_J1TTM72DKF: 'GS1.1.1700000000.1.1.1700000000.0.0.0' }, expectIn: false },
    { name: 'mobile + ajs_anonymous_id only (entered sign-up, no account)', dev: 'Pixel 5', cookies: { ajs_anonymous_id: '%22anon%22' }, expectIn: true },
    { name: 'mobile iPhone', dev: 'iPhone 12', cookies: {}, expectIn: true },
    { name: 'desktop', dev: 'Desktop Chrome', cookies: {}, expectIn: false },
    { name: 'tablet (iPad)', dev: 'iPad (gen 7)', cookies: {}, expectIn: false },
  ];
  for (const c of CASES) {
    test(`AUD: ${c.name} → ${c.expectIn ? 'IN' : 'OUT'}`, async ({ browser, browserName }, testInfo) => {
      test.skip(browserName !== 'chromium', 'audience matrix runs once (Chromium)');
      const d = { ...devices[c.dev] }; delete d.defaultBrowserType;
      const ctx = await browser.newContext(d);
      const ck = Object.entries(c.cookies).map(([name, value]) => ({ name, value, domain: '.pay.com.au', path: '/' }));
      if (ck.length) await ctx.addCookies(ck);
      const p = await ctx.newPage();
      await p.goto(AUD_URL, { waitUntil: 'load' }).catch(() => {});
      let r;
      for (let k = 0; k < 5; k++) {
        await p.waitForLoadState('load').catch(() => {});
        await p.waitForTimeout(3000);
        r = await p.evaluate(() => {
          const s = window.optimizely.get('state').getCampaignStates()['4677274937589760'] || {};
          return { active: !!s.isActive, reason: s.reason || null, matched: (s.audiences || []).map((a) => a.name) };
        }).catch((e) => ({ err: e.message }));
        if (!r.err) break;
      }
      await testInfo.attach('state', { body: JSON.stringify(r, null, 2), contentType: 'application/json' });
      await ctx.close();
      expect(r.active).toBe(c.expectIn);
    });
  }

  test('AUD: visiting the sign-up personal-details page does not set an exclusion cookie', async ({ browser, browserName }, testInfo) => {
    test.skip(browserName !== 'chromium', 'runs once (Chromium)');
    const d = { ...devices['Pixel 5'] }; delete d.defaultBrowserType;
    const ctx = await browser.newContext(d);
    const p = await ctx.newPage();
    await p.goto('https://pay.com.au/', { waitUntil: 'load' });
    await p.goto('https://id.pay.com.au/register', { waitUntil: 'load' });
    await p.waitForTimeout(6000);
    await testInfo.attach('register', { body: await p.screenshot(), contentType: 'image/png' });
    const names = (await ctx.cookies()).filter((x) => /pay\.com\.au$/.test(x.domain)).map((x) => `${x.name}@${x.domain}`);
    await testInfo.attach('cookies', { body: JSON.stringify(names, null, 2), contentType: 'application/json' });
    await ctx.close();
    expect(names.filter((n) => /^(ajs_user_id|ajs_group_id|_ga_J1TTM72DKF)@/.test(n))).toEqual([]);
  });
});

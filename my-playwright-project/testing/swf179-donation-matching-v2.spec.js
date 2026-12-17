// SWF179 (cre-t-179) — Pet Insurance Gurus — Donation Matching V2
// Experiment 100053265, 5 arms × 20%. Control = SWF167 V2 ("Donate" nav link replacing Contact + donation FAQ first).
// V1: "Donate ♥" · V2: V1 + hero ", plus match your donations" · V3: V2 + red underline under
// "match your donations" + decorative heart at end · V4: "We Give Back ♥".
// Heart goes AFTER the nav text (brief overrides wireframe). Assertions use the brief/wireframe values.
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const BASE = 'https://petinsurancegurus.com';
const EXP = '100053265';
const ARMS = {
  Control: { id: '1000258324', label: 'Donate', heart: false, hero: 'base' },
  V1: { id: '1000258325', label: 'Donate', heart: true, hero: 'base' },
  V2: { id: '1000258326', label: 'Donate', heart: true, hero: 'plus' },
  V3: { id: '1000258327', label: 'Donate', heart: true, hero: 'decor' },
  V4: { id: '1000258328', label: 'We Give Back', heart: true, hero: 'base' },
};
const PAGES = ['/', '/home/', '/comparison/', '/compare/'];
const HERO_BASE = 'We donate for every policy purchased';
const HERO_PLUS = 'We donate for every policy purchased, plus match your donations';
const QUESTION = 'We donate to animal welfare charities and match your gifts';
const ANSWER = 'We donate for every policy purchased through us, helping animals in need. Want to join us? Donate to the American Humane Society and forward your receipt to info@petinsurancegurus.com. We’ll match your donation up to $100, doubling your impact.';
const BLUE = 'rgb(2, 114, 228)';
const ITEM = '.cre-t-179-accordion_item';
const HDR = '.cre-t-179-accordion_header';
const LINK = '.cre-t-179-vetApprovedLink';
const HERO = '.hero-content-container .ct-span p.small.grey';
const G_LINK = '100038615', G_FAQ = '100038616', G_OUTBOUND = '100034508';

const SHOT_ROOT = path.join(__dirname, '..', 'qa-knowledge-base', 'pet-insurance-gurus', 'swf179-screenshots');
async function shot(page, info, id, opts = {}) {
  const d = path.join(SHOT_ROOT, info.project.name.replace(/[^\w]+/g, '-').toLowerCase());
  fs.mkdirSync(d, { recursive: true });
  await page.screenshot({ path: path.join(d, `${id}.png`), ...opts }).catch(() => {});
}
const note = (msg) => test.info().annotations.push({ type: 'note', description: msg });
const topClip = (page, h = 480) => ({ clip: { x: 0, y: 0, width: page.viewportSize().width, height: Math.min(h, page.viewportSize().height) } });

async function open(page, arm, p = '/') {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(`${BASE}${p}?utm_campaign=Cro179mode&_conv_eforce=${EXP}.${ARMS[arm].id}`, { waitUntil: 'domcontentloaded' });
  await page.waitForLoadState('load').catch(() => {});
  await page.waitForSelector(ITEM, { state: 'attached', timeout: 30000 });
  await page.waitForSelector(LINK, { state: 'attached', timeout: 30000 });
  if (ARMS[arm].hero !== 'base') await page.waitForSelector('.cre-t-179-heroCopy', { state: 'attached', timeout: 15000 });
  await page.waitForTimeout(1500);
  await page.evaluate(() => document.querySelectorAll('.cre-t-133-overlay').forEach(e => e.remove()));
  return errors;
}

const navItems = page => page.evaluate(() =>
  [...document.querySelectorAll('.oxy-site-navigation.header-nav ul > li')]
    .filter(l => l.offsetParent && l.textContent.trim()).map(l => l.textContent.replace(/\s+/g, ' ').trim()));

const faqState = page => page.evaluate(([ITEM, HDR]) => {
  const it = document.querySelector(ITEM); if (!it) return null;
  const h = it.querySelector(HDR); const r = h.getBoundingClientRect();
  return {
    active: it.classList.contains('active'), aria: h.getAttribute('aria-expanded'),
    bodyVisible: getComputedStyle(it.querySelector('.oxy-pro-accordion_body')).display !== 'none',
    hdrTop: Math.round(r.top), vh: innerHeight,
    titleColor: getComputedStyle(it.querySelector('.oxy-pro-accordion_title')).color,
    openTitles: [...document.querySelectorAll('.faq-container .oxy-pro-accordion_item.active .oxy-pro-accordion_title')].map(t => t.textContent.trim()),
  };
}, [ITEM, HDR]);

async function spyGoals(page) {
  await page.evaluate(() => {
    window.__goals = [];
    window._conv_q = window._conv_q || [];
    const orig = window._conv_q.push;
    window._conv_q.push = function () {
      [...arguments].forEach(a => { if (Array.isArray(a) && a[0] === 'triggerConversion') window.__goals.push(String(a[1])); });
      return orig.apply(this, arguments);
    };
  });
}

// Geometry of the nav link + heart + its neighbours, and the hero additions
const measure = page => page.evaluate(([LINK, HERO]) => {
  const R = e => { if (!e) return null; const x = e.getBoundingClientRect(); return { l: Math.round(x.left), r: Math.round(x.right), t: Math.round(x.top), b: Math.round(x.bottom), w: Math.round(x.width), h: Math.round(x.height) }; };
  const textRect = (el) => { const tn = el && [...el.childNodes].find(n => n.nodeType === 3 && n.textContent.trim()); if (!tn) return null; const rg = document.createRange(); rg.selectNodeContents(tn); return R(rg); };
  const li = document.querySelector(LINK);
  const heart = li && li.querySelector('img');
  const lis = [...document.querySelectorAll('.oxy-site-navigation.header-nav ul > li')].filter(l => l.offsetParent && l.textContent.trim());
  const rects = lis.map(l => l.getBoundingClientRect());
  const prices = [...document.querySelectorAll('a')].find(a => /^\s*Prices\s*$/.test(a.textContent) && a.offsetParent);
  const pr = prices && prices.getBoundingClientRect();
  const sib = lis.find(l => l !== li && l.querySelector('a')); const ss = sib && getComputedStyle(sib.querySelector('a')); const ls = li && getComputedStyle(li);
  const hero = document.querySelector(HERO);
  const add = document.querySelector('.cre-t-179-heroCopy'); const match = document.querySelector('.cre-t-179-heroCopy-match');
  const pick = s => s && { fs: s.fontSize, fw: s.fontWeight, c: s.color, ff: s.fontFamily, lh: s.lineHeight };
  return {
    navText: li && li.textContent.replace(/\s+/g, ' ').trim(), text: textRect(li), heart: R(heart),
    heartLoaded: !!(heart && heart.complete && heart.naturalWidth > 0), heartSrc: heart && heart.src,
    liStyle: pick(ls), sibStyle: pick(ss),
    rows: new Set(rects.map(r => Math.round(r.top))).size,
    overlap: pr ? rects.some(r => r.right > pr.left && r.left < pr.right && r.bottom > pr.top && r.top < pr.bottom) : false,
    navRight: Math.round(Math.max(...rects.map(r => r.right))), vw: document.documentElement.clientWidth, sw: document.documentElement.scrollWidth, innerW: innerWidth,
    heroText: hero && hero.textContent.replace(/\s+/g, ' ').trim(), heroStyle: pick(hero && getComputedStyle(hero)), addStyle: pick(add && getComputedStyle(add)),
    addInside: !!(add && hero && hero.contains(add)),
    match: R(match), matchText: match && match.textContent.trim(), matchTextRect: textRect(match),
    underline: R(document.querySelector('.cre-t-179-heroCopy-underline')),
    underlineLoaded: (i => !!(i && i.complete && i.naturalWidth > 0))(document.querySelector('.cre-t-179-heroCopy-underline')),
    heroHeart: R(document.querySelector('.cre-t-179-heroCopy-heart')),
    heroHeartLoaded: (i => !!(i && i.complete && i.naturalWidth > 0))(document.querySelector('.cre-t-179-heroCopy-heart')),
    heroHeartSrc: (i => i && i.src)(document.querySelector('.cre-t-179-heroCopy-heart')),
    underlineSrc: (i => i && i.src)(document.querySelector('.cre-t-179-heroCopy-underline')),
  };
}, [LINK, HERO]);

// Paint colours used in an image's SVG source → [{hex,r,g,b}]
const svgColours = async (page, sel) => {
  const src = await page.evaluate(sel => { const i = document.querySelector(sel); return i && i.src; }, sel);
  if (!src) return null;
  const txt = await (await page.request.get(src)).text();
  return [...new Set(txt.match(/#[0-9a-fA-F]{6}\b/g) || [])].map(h => ({ hex: h, r: parseInt(h.slice(1, 3), 16), g: parseInt(h.slice(3, 5), 16), b: parseInt(h.slice(5, 7), 16) }));
};
const isRed = cs => !!cs && cs.length > 0 && cs.every(c => c.r >= 150 && c.g <= 110 && c.b <= 120);

for (const [arm, cfg] of Object.entries(ARMS)) {
  test.describe(arm, () => {
    test(`${arm}-01 Header: Contact hidden, "${cfg.label}${cfg.heart ? ' ♥' : ''}" last nav item`, async ({ page }, info) => {
      const errors = await open(page, arm);
      const nav = await navItems(page);
      const m = await measure(page);
      note('Nav: ' + nav.join(' | ') + ' · ' + JSON.stringify({ text: m.text, heart: m.heart, liStyle: m.liStyle, sibStyle: m.sibStyle }));
      await shot(page, info, `${arm}-01-header`, topClip(page, 160));
      expect(nav).not.toContain('Contact');
      expect(nav.filter(t => t === cfg.label)).toHaveLength(1);
      expect(nav[nav.length - 1]).toBe(cfg.label);
      expect(nav.slice(-3, -1)).toEqual(['How We Rank', 'About']);
      // same typography as neighbouring nav links
      expect(m.liStyle.fs).toBe(m.sibStyle.fs);
      expect(m.liStyle.fw).toBe(m.sibStyle.fw);
      expect(m.liStyle.c).toBe(m.sibStyle.c);
      expect(m.liStyle.ff).toBe(m.sibStyle.ff);
      if (cfg.heart) {
        expect(m.heartLoaded, 'heart image failed to load').toBe(true);
        const after = m.heart.l >= m.text.r - 1;
        const gap = after ? m.heart.l - m.text.r : m.text.l - m.heart.r;
        const midDiff = Math.abs((m.heart.t + m.heart.h / 2) - (m.text.t + m.text.h / 2));
        note(`heart ${after ? 'AFTER' : 'BEFORE'} text, gap ${gap}px, vertical centre diff ${midDiff}px, size ${m.heart.w}x${m.heart.h}`);
        expect(gap, 'heart must sit next to the text').toBeGreaterThanOrEqual(2);
        expect(gap).toBeLessThanOrEqual(10);
        expect(midDiff).toBeLessThanOrEqual(3);
        expect(m.heart.w).toBeGreaterThanOrEqual(8);
        expect(m.heart.w).toBeLessThanOrEqual(18);
      } else {
        expect(m.heart, 'control must not have a heart').toBeNull();
      }
      expect(errors, errors.join('\n')).toEqual([]);
    });

    if (cfg.heart) {
      test(`${arm}-01b Heart sits AFTER the label (brief)`, async ({ page }) => {
        await open(page, arm);
        const m = await measure(page);
        const after = m.heart.l >= m.text.r - 1;
        note(`heart ${after ? 'after' : 'BEFORE'} "${cfg.label}" (heart l=${m.heart.l} r=${m.heart.r}, text l=${m.text.l} r=${m.text.r})`);
        expect(after, 'brief: heart after the label').toBe(true);
      });

      test(`${arm}-02 Decorations are red`, async ({ page }) => {
        await open(page, arm);
        const out = { nav: await svgColours(page, `${LINK} img`) };
        if (cfg.hero === 'decor') {
          out.underline = await svgColours(page, '.cre-t-179-heroCopy-underline');
          out.heroHeart = await svgColours(page, '.cre-t-179-heroCopy-heart');
        }
        note(JSON.stringify(out));
        for (const [k, v] of Object.entries(out)) expect(isRed(v), k + ' not red: ' + JSON.stringify(v)).toBe(true);
      });
    }

    test(`${arm}-03 Hero donation copy`, async ({ page }, info) => {
      await open(page, arm);
      const m = await measure(page);
      note(JSON.stringify({ heroText: m.heroText, heroStyle: m.heroStyle, addStyle: m.addStyle, match: m.match, underline: m.underline, heroHeart: m.heroHeart, matchText: m.matchTextRect }));
      const hero = page.locator(HERO);
      await hero.scrollIntoViewIfNeeded();
      const box = await hero.boundingBox();
      await shot(page, info, `${arm}-03-hero`, { clip: { x: 0, y: Math.max(0, box.y - 60), width: page.viewportSize().width, height: box.height + 160 } });
      if (cfg.hero === 'base') {
        expect(m.heroText).toBe(HERO_BASE);
        expect(m.addStyle).toBeNull();
        return;
      }
      expect(m.heroText).toBe(HERO_PLUS);
      expect(m.addInside, 'appended copy must sit inside the existing paragraph').toBe(true);
      expect(m.addStyle.fs).toBe(m.heroStyle.fs);
      expect(m.addStyle.c).toBe(m.heroStyle.c);
      expect(m.addStyle.fw).toBe(m.heroStyle.fw);
      expect(m.addStyle.ff).toBe(m.heroStyle.ff);
      if (cfg.hero === 'plus') {
        expect(m.underline).toBeNull();
        expect(m.heroHeart).toBeNull();
        return;
      }
      // V3 decorations (wireframe: red underline under "match your donations", heart at end, top-right)
      expect(m.matchText).toBe('match your donations');
      expect(m.underlineLoaded, 'underline image failed').toBe(true);
      expect(m.heroHeartLoaded, 'hero heart image failed').toBe(true);
      const t = m.matchTextRect;
      expect(Math.abs(m.underline.l - t.l), 'underline left edge vs text').toBeLessThanOrEqual(3);
      expect(Math.abs(m.underline.r - t.r), 'underline right edge vs text').toBeLessThanOrEqual(3);
      expect(m.underline.t - t.b, 'underline sits just below text').toBeGreaterThanOrEqual(-4);
      expect(m.underline.t - t.b).toBeLessThanOrEqual(6);
      expect(m.heroHeart.l - t.r, 'heart right after "donations"').toBeGreaterThanOrEqual(0);
      expect(m.heroHeart.l - t.r).toBeLessThanOrEqual(8);
      expect(m.heroHeart.t, 'heart raised (superscript) per wireframe').toBeLessThan(t.t + t.h / 2);
      expect(m.heroHeart.b, 'heart must not drop below the text').toBeLessThanOrEqual(t.b + 2);
    });

    test(`${arm}-04 Donation FAQ first, exact copy, collapsed`, async ({ page }, info) => {
      await open(page, arm);
      const titles = (await page.locator('.faq-container .oxy-pro-accordion_item .oxy-pro-accordion_title').allTextContents()).map(t => t.trim());
      note('First 3 FAQs: ' + titles.slice(0, 3).join(' | '));
      expect(await page.locator(ITEM).count()).toBe(1);
      expect(titles[0]).toBe(QUESTION);
      const ans = (await page.locator(`${ITEM} .oxy-pro-accordion_body`).textContent()).replace(/\s+/g, ' ').trim();
      expect(ans).toBe(ANSWER);
      const s = await faqState(page);
      expect([s.active, s.bodyVisible, s.aria]).toEqual([false, false, 'false']);
      await page.locator(ITEM).scrollIntoViewIfNeeded();
      await shot(page, info, `${arm}-04-faq`);
    });

    test(`${arm}-05 Nav link scrolls to + opens the FAQ; goals ${G_LINK} + ${G_FAQ}`, async ({ page }, info) => {
      await open(page, arm);
      await spyGoals(page);
      await page.evaluate(() => scrollTo(0, 0));
      await page.locator(LINK).click();
      await page.waitForTimeout(2200);
      const s = await faqState(page);
      const goals = await page.evaluate(() => window.__goals.slice());
      note(JSON.stringify(s) + ' goals=' + goals.join(','));
      await shot(page, info, `${arm}-05-after-nav-click`);
      expect(s.active).toBe(true);
      expect(s.bodyVisible).toBe(true);
      expect(s.aria).toBe('true');
      expect(s.hdrTop).toBeGreaterThanOrEqual(0);
      expect(s.hdrTop).toBeLessThan(s.vh * 0.5);
      expect(s.titleColor).toBe(BLUE);
      expect(s.openTitles).toEqual([QUESTION]);
      expect(goals).toContain(G_LINK);
      expect(goals).toContain(G_FAQ);
      expect(page.url()).not.toContain('#');
    });

    test(`${arm}-06 Manual FAQ open fires ${G_FAQ}; native FAQ closes it`, async ({ page }, info) => {
      await open(page, arm);
      await spyGoals(page);
      await page.locator(HDR).scrollIntoViewIfNeeded();
      await page.locator(HDR).click(); await page.waitForTimeout(800);
      const o = await faqState(page);
      const goals = await page.evaluate(() => window.__goals.slice());
      const native = page.locator('.faq-container .oxy-pro-accordion_item:not(.cre-t-179-accordion_item):not(.cre-t-144-accordion_item) .oxy-pro-accordion_header').first();
      await native.click(); await page.waitForTimeout(900);
      const c = await faqState(page);
      note('open ' + JSON.stringify(o) + ' goals=' + goals.join(',') + ' · after native ' + JSON.stringify(c));
      await shot(page, info, `${arm}-06-native-open`);
      expect(o.active).toBe(true);
      expect(goals).toContain(G_FAQ);
      expect(c.active).toBe(false);
      expect(c.aria).toBe('false');
      expect(c.openTitles.length).toBeLessThanOrEqual(1);
    });

    test(`${arm}-07 Header layout: one row, no overlap, no horizontal scroll`, async ({ page }, info) => {
      await open(page, arm);
      const m = await measure(page);
      note(JSON.stringify({ rows: m.rows, overlap: m.overlap, navRight: m.navRight, vw: m.vw, sw: m.sw, innerW: m.innerW }));
      await shot(page, info, `${arm}-07-header-layout`, topClip(page, 160));
      expect(m.rows).toBe(1);
      expect(m.overlap).toBe(false);
      expect(m.navRight, 'nav runs past the viewport edge').toBeLessThanOrEqual(m.vw);
      expect(m.sw, 'page scrolls horizontally').toBeLessThanOrEqual(m.vw);
    });

    // Agency mobile support floor is 360px (smaller phones are out of scope)
    test(`${arm}-08 Small phone 360px: header fits`, async ({ page }, info) => {
      test.skip(!info.project.use.isMobile, 'mobile projects only');
      await page.setViewportSize({ width: 360, height: 740 });
      await open(page, arm);
      const m = await measure(page);
      note(JSON.stringify({ rows: m.rows, navRight: m.navRight, vw: m.vw, sw: m.sw, innerW: m.innerW }));
      await shot(page, info, `${arm}-08-360`, topClip(page, 160));
      expect(m.navRight, 'nav overflows at 360px').toBeLessThanOrEqual(m.vw);
      expect(m.sw, 'horizontal scroll at 360px').toBeLessThanOrEqual(m.vw);
    });

    test(`${arm}-11 Small laptop / iPad landscape 1024 + 1080px: header fits`, async ({ page }, info) => {
      test.skip(!!info.project.use.isMobile, 'desktop projects only');
      await open(page, arm);
      const out = [];
      for (const w of [1024, 1080]) {
        await page.setViewportSize({ width: w, height: 800 }); await page.waitForTimeout(400);
        const m = await measure(page);
        out.push({ w, rows: m.rows, navRight: m.navRight, sw: m.sw, vw: m.vw });
        await shot(page, info, `${arm}-11-${w}`, topClip(page, 140));
      }
      note(JSON.stringify(out));
      for (const o of out) expect(o.sw, `horizontal scroll at ${o.w}px`).toBeLessThanOrEqual(o.vw);
    });

    test(`${arm}-09 All target URLs render the arm`, async ({ page }, info) => {
      const out = [];
      for (const p of PAGES) {
        const errors = await open(page, arm, p);
        const nav = await navItems(page);
        const m = await measure(page);
        const first = (await page.locator('.faq-container .oxy-pro-accordion_item .oxy-pro-accordion_title').first().textContent()).trim();
        out.push({ p, last: nav[nav.length - 1], heart: !!m.heart, hero: m.heroText, first, errors: errors.length, errText: errors.slice(0, 3) });
        await shot(page, info, `${arm}-09-${p.replace(/\W+/g, '') || 'root'}`, topClip(page, 480));
      }
      note(JSON.stringify(out));
      for (const o of out) {
        expect(o.last, o.p).toBe(cfg.label);
        expect(o.heart, o.p).toBe(cfg.heart);
        expect(o.hero, o.p).toBe(cfg.hero === 'base' ? HERO_BASE : HERO_PLUS);
        expect(o.first, o.p).toBe(QUESTION);
        expect(o.errors, o.p + ' ' + JSON.stringify(o.errText)).toBe(0);
      }
    });

    test(`${arm}-10 Outbound partner click fires ${G_OUTBOUND}`, async ({ page }, info) => {
      const logs = []; page.on('console', m => { if (/Outbound Partner/i.test(m.text())) logs.push(m.text()); });
      await open(page, arm);
      await spyGoals(page);
      await page.waitForSelector('.rt-aff-link', { state: 'visible', timeout: 25000 }).catch(() => {});
      const cta = page.locator('.rt-aff-link:visible').first();
      test.skip(!(await cta.count()), 'no .rt-aff-link on page');
      const href = await cta.getAttribute('href');
      await cta.scrollIntoViewIfNeeded();
      await cta.dispatchEvent('mousedown');   // goal is bound to mousedown; avoids leaving the site
      await page.waitForTimeout(1200);
      const goals = await page.evaluate(() => window.__goals.slice());
      note(`CTA ${href} → goals [${goals.join(',')}] console [${logs.join(' / ')}]`);
      expect(goals).toContain(G_OUTBOUND);
    });
  });
}

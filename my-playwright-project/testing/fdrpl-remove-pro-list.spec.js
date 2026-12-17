// Thumbtack — FD Remove Pro List (Optimizely exp 5540199902478336, V1 6103149855899648)
// Control = plain URL (not in QA audience). V1 = ?TT_QA=fd_remove (audience "QA [?TT_QA=fd_remove]").
// Spec: remove the Pro List section (heading, filters, sort, 4 pro cards + list, pull quote, "Get 4 quotes").
// Hero search unchanged; other modules only move up; no empty gaps / broken anchors on dWeb + mWeb.
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const SHOTS = path.join(__dirname, '..', 'qa-knowledge-base', 'thumbtack', 'fdrpl-screenshots');
fs.mkdirSync(SHOTS, { recursive: true });

const PAGES = [
  { key: 'np-house-cleaning', type: 'NP', url: 'https://www.thumbtack.com/k/house-cleaning/near-me' },
  { key: 'np-home-organizers', type: 'NP', url: 'https://www.thumbtack.com/k/home-organizers/near-me' },
  { key: 'lp-alpharetta-resume', type: 'LP', url: 'https://www.thumbtack.com/ga/alpharetta/resume-writers-and-editors' },
  { key: 'lp-denver-house-cleaning', type: 'LP', url: 'https://www.thumbtack.com/co/denver/house-cleaning' },
];
const SERVICE_PAGE = 'https://www.thumbtack.com/nv/las-vegas/house-cleaning/red-rock-cleaning-las-vegas/service/466810673123229701';
const v1 = u => u + (u.includes('?') ? '&' : '?') + 'TT_QA=fd_remove';
const isMobile = ti => /Mobile|iPhone|Pixel/i.test(ti.project.name);

function slug(ti, s) { return `${ti.project.name.replace(/[^a-z0-9]+/gi, '-')}-${s}`.toLowerCase(); }
async function shot(page, ti, name, full = false) {
  const file = path.join(SHOTS, slug(ti, name) + '.png');
  await Promise.race([page.screenshot({ path: file, fullPage: full }), new Promise(r => setTimeout(r, 20000))]).catch(() => {});
  if (fs.existsSync(file)) await ti.attach(name, { path: file, contentType: 'image/png' });
}
function ctxOpts(ti) { const o = { ...ti.project.use }; delete o.channel; delete o.defaultBrowserType; delete o.headless; return o; }

// WAF challenge on first hit → wait for real content, then let Optimizely + lazy modules settle.
async function open(page, url) {
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForSelector('h1', { state: 'attached', timeout: 60000 });
  await page.waitForTimeout(4000);
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 80)); }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(1200);
}

async function state(page) {
  return page.evaluate(() => {
    const vis = el => { if (!el) return false; const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.height > 0 && r.width > 0 && s.display !== 'none' && s.visibility !== 'hidden'; };
    const anyVisibleText = re => [...document.querySelectorAll('body *')].some(e => e.children.length === 0 && re.test(e.textContent || '') && vis(e));
    let hero = null;
    [...document.querySelectorAll('[class*="hero-header_heroHeaderHeight"], .hero_section')].filter(vis).forEach(e => {
      const r = e.getBoundingClientRect(); if (!hero || r.bottom + scrollY > hero.bottom) hero = { top: r.top + scrollY, bottom: r.bottom + scrollY, h: r.height };
    });
    const heroBtn = [...document.querySelectorAll('button')].some(b => /^Find a pro$/i.test(b.innerText.trim()) && vis(b));
    const heroTitle = [...document.querySelectorAll('h2')].find(vis);
    let next = null;
    if (hero) {
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
      while ((n = w.nextNode())) {
        if (!n.textContent.trim() || !vis(n.parentElement)) continue;
        const rg = document.createRange(); rg.selectNodeContents(n);
        const r = rg.getBoundingClientRect(); const top = r.top + scrollY;
        if (r.height > 0 && top >= hero.bottom - 1 && (!next || top < next.top)) next = { top, text: n.textContent.trim().slice(0, 70) };
      }
    }
    const crumbs = [...document.querySelectorAll('[class*="breadcrumbs_item"]')];
    const hrefs = [...document.querySelectorAll('a[href^="#"]')].map(a => a.getAttribute('href')).filter(h => h.length > 1);
    return {
      bodyClass: document.body.className,
      proListHeader: vis(document.querySelector('#pro_list_header')),
      frontDoor: vis(document.querySelector('[class*="pro-list-results-front-door_root"]')),
      filters: vis(document.querySelector('[class*="cobalt-ir-landing-page_proListWithFilters"]')),
      sortChips: [...document.querySelectorAll('[class*="ir-header_scrollable"], [class*="Chip_filterChip"]')].some(vis),
      get4: [...document.querySelectorAll('button,a')].some(e => /Get \d+ quotes/i.test(e.innerText) && vis(e)),
      topMatches: anyVisibleText(/Get quotes from your top \d+ matches/i),
      viewProfile: [...document.querySelectorAll('button,a')].filter(e => /View profile/i.test(e.innerText) && vis(e)).length,
      serviceLinks: [...document.querySelectorAll('a[href*="/service/"]')].filter(vis).length,
      pullQuote: anyVisibleText(/years of business experience/i),
      h1Visible: [...document.querySelectorAll('h1')].some(vis), h1Text: (document.querySelector('h1') || {}).textContent,
      crumbsVisible: crumbs.some(vis), crumbCount: crumbs.length,
      hero, heroBtn, heroTitle: heroTitle && heroTitle.innerText.trim().replace(/\d+/g, '#'), next,
      heads: [...document.querySelectorAll('h1,h2,h3')].filter(vis).map(h => h.tagName + ':' + h.innerText.trim().replace(/\d+/g, '#').slice(0, 60)),
      scrollW: document.documentElement.scrollWidth, vw: window.innerWidth,
      anchorsToHidden: hrefs.filter(h => { const t = document.getElementById(h.slice(1)); return t && !vis(t); }),
    };
  });
}

for (const pg of PAGES) {
  test.describe(`${pg.type} ${pg.key}`, () => {
    test(`${pg.key} | Control: Pro List present, no variation class`, async ({ page }, ti) => {
      await open(page, pg.url);
      const s = await state(page);
      await shot(page, ti, `${pg.key}-control-fold`);
      await shot(page, ti, `${pg.key}-control-full`, true);
      ti.annotations.push({ type: 'state', description: JSON.stringify({ body: s.bodyClass, header: s.proListHeader, frontDoor: s.frontDoor, get4: s.get4, viewProfile: s.viewProfile }) });
      expect(s.bodyClass).not.toContain('FD-Remove-Pro-List');
      expect(s.proListHeader, '"Top pros for your project" visible in control').toBe(true);
      expect(s.frontDoor, 'pro list visible in control').toBe(true);
      expect(s.get4, '"Get 4 quotes" visible in control').toBe(true);
    });

    test(`${pg.key} | V1: whole Pro List section removed`, async ({ page }, ti) => {
      await open(page, v1(pg.url));
      const s = await state(page);
      await shot(page, ti, `${pg.key}-v1-fold`);
      await shot(page, ti, `${pg.key}-v1-full`, true);
      ti.annotations.push({ type: 'state', description: JSON.stringify({ body: s.bodyClass, header: s.proListHeader, frontDoor: s.frontDoor, filters: s.filters, sort: s.sortChips, get4: s.get4, top: s.topMatches, viewProfile: s.viewProfile, svc: s.serviceLinks, quote: s.pullQuote }) });
      expect(s.bodyClass).toContain('FD-Remove-Pro-List');
      expect.soft(s.proListHeader, 'heading hidden').toBe(false);
      expect.soft(s.frontDoor, 'pro cards + long list hidden').toBe(false);
      expect.soft(s.filters, 'filters column hidden').toBe(false);
      expect.soft(s.sortChips, 'sort chips hidden').toBe(false);
      expect.soft(s.get4, '"Get 4 quotes" hidden').toBe(false);
      expect.soft(s.topMatches, '"top 4 matches" banner hidden').toBe(false);
      expect.soft(s.viewProfile, 'no "View profile"').toBe(0);
      expect.soft(s.serviceLinks, 'no visible service-page links').toBe(0);
      expect.soft(s.pullQuote, 'pull quote hidden').toBe(false);
    });

    test(`${pg.key} | V1: hero search unchanged vs control`, async ({ browser }, ti) => {
      const read = async u => { const c = await browser.newContext(ctxOpts(ti)); const p = await c.newPage(); await open(p, u); const s = await state(p); await c.close(); return s; };
      const c = await read(pg.url), v = await read(v1(pg.url));
      ti.annotations.push({ type: 'hero', description: JSON.stringify({ control: [c.heroTitle, c.hero], v1: [v.heroTitle, v.hero] }) });
      expect(v.heroBtn, '"Find a pro" visible').toBe(true);
      expect(v.heroTitle).toBe(c.heroTitle);
      expect(Math.abs(v.hero.top - c.hero.top), 'hero top unchanged').toBeLessThanOrEqual(2);
      expect(Math.abs(v.hero.h - c.hero.h), 'hero height unchanged').toBeLessThanOrEqual(2);
    });

    // R2 (2026-12-17): H1/breadcrumbs are back, so the first text under the hero is the breadcrumb in both arms.
    // The measured hero element (hero-header_heroHeaderHeight) can end above the grey band on NP pages, so judge V1 by control.
    test(`${pg.key} | V1: next module moves up with normal spacing`, async ({ page, browser }, ti) => {
      const cctx = await browser.newContext(ctxOpts(ti)); const cp = await cctx.newPage();
      await open(cp, pg.url); const c = await state(cp); await cctx.close();
      const gapC = c.next ? Math.round(c.next.top - c.hero.bottom) : null;
      await open(page, v1(pg.url));
      const s = await state(page);
      const gap = s.next ? Math.round(s.next.top - s.hero.bottom) : null;
      ti.annotations.push({ type: 'gap', description: `V1: hero bottom ${Math.round(s.hero.bottom)} → "${s.next && s.next.text}" @${s.next && Math.round(s.next.top)} = ${gap}px · control = ${gapC}px ("${c.next && c.next.text}")` });
      await page.evaluate(y => window.scrollTo(0, Math.max(0, y - 300)), s.hero.bottom);
      await page.waitForTimeout(500);
      await shot(page, ti, `${pg.key}-v1-hero-seam`);
      expect(gap).not.toBeNull();
      expect.soft(gap, 'gap ≥ 24px (not touching hero)').toBeGreaterThanOrEqual(24);
      expect.soft(Math.abs(gap - gapC), 'gap matches control (±4px)').toBeLessThanOrEqual(4);
    });

    test(`${pg.key} | V1: rest of page unchanged — same modules, same order`, async ({ browser }, ti) => {
      const read = async u => { const c = await browser.newContext(ctxOpts(ti)); const p = await c.newPage(); await open(p, u); const s = await state(p); await c.close(); return s; };
      const c = await read(pg.url), v = await read(v1(pg.url));
      const expected = c.heads.filter(h => !/Top pros for your project|Get quotes from your top/i.test(h));
      ti.annotations.push({ type: 'headings', description: JSON.stringify({ control: c.heads, v1: v.heads }) });
      expect(v.heads, 'V1 headings = control minus Pro List').toEqual(expected);
    });

    test(`${pg.key} | V1: H1 + breadcrumbs stay visible (not part of Pro List)`, async ({ page }, ti) => {
      await open(page, v1(pg.url));
      const s = await state(page);
      ti.annotations.push({ type: 'seo', description: JSON.stringify({ h1Visible: s.h1Visible, h1: s.h1Text, crumbsVisible: s.crumbsVisible, crumbCount: s.crumbCount }) });
      expect.soft(s.h1Visible, `page H1 "${s.h1Text}" visible`).toBe(true);
      expect.soft(s.crumbsVisible, 'breadcrumbs visible').toBe(true);
    });

    test(`${pg.key} | V1: no overflow, no broken anchors, no JS errors`, async ({ page }, ti) => {
      const errs = [];
      page.on('pageerror', e => { if (!/Minified React error #(418|423|425)/.test(e.message)) errs.push(e.message.slice(0, 150)); });
      await open(page, v1(pg.url));
      const s = await state(page);
      ti.annotations.push({ type: 'misc', description: JSON.stringify({ scrollW: s.scrollW, vw: s.vw, anchorsToHidden: s.anchorsToHidden, errs }) });
      expect.soft(s.scrollW, 'no horizontal overflow').toBeLessThanOrEqual(s.vw);
      expect.soft(s.anchorsToHidden, 'no anchors to hidden sections').toEqual([]);
      expect.soft(errs, 'no page errors').toEqual([]);
    });
  });
}

test.describe('Behaviour', () => {
  test('V1: no Pro List flash on load (frame sampler)', async ({ page }, ti) => {
    await page.addInitScript(() => {
      window.__fd = { first: null, classAt: null };
      const tick = () => {
        const el = document.getElementById('pro_list_header');
        if (el && !window.__fd.first && el.getBoundingClientRect().height > 0 && getComputedStyle(el).display !== 'none') window.__fd.first = Math.round(performance.now());
        if (!window.__fd.classAt && document.body && document.body.classList.contains('FD-Remove-Pro-List')) window.__fd.classAt = Math.round(performance.now());
        if (performance.now() < 20000) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    await open(page, v1(PAGES[0].url));
    const fd = await page.evaluate(() => window.__fd);
    ti.annotations.push({ type: 'flash', description: JSON.stringify(fd) });
    expect(fd.classAt, 'variation class applied').not.toBeNull();
    expect(fd.first, 'Pro List heading never painted in V1').toBeNull();
  });

  for (const pg of [PAGES[0], PAGES[2]]) {
    test(`${pg.key} | Hero "Find a pro": same destination in control and V1, destination intact`, async ({ browser }, ti) => {
      const run = async (u, arm) => {
        const c = await browser.newContext(ctxOpts(ti)); const p = await c.newPage();
        await open(p, u);
        const zip = p.locator('input[placeholder*="Zip" i], input[name*="zip" i], input[inputmode="numeric"]').filter({ visible: true }).first();
        if (await zip.count()) { await zip.fill(''); await zip.fill('30004'); }
        await p.locator('button', { hasText: /^Find a pro$/ }).filter({ visible: true }).first().click();
        await p.waitForTimeout(7000);
        const after = await p.evaluate(() => {
          const vis = el => { if (!el) return false; const r = el.getBoundingClientRect(); return r.height > 0 && getComputedStyle(el).display !== 'none'; };
          const dlg = [...document.querySelectorAll('[role="dialog"], [aria-modal="true"]')].find(vis);
          return {
            url: location.href, body: document.body.className, dialog: !!dlg, dialogText: dlg ? dlg.innerText.slice(0, 120) : null,
            irHeaderHidden: [...document.querySelectorAll('[class*="ir-header_mainHeader"]')].filter(e => !vis(e)).length,
            proCards: [...document.querySelectorAll('button,a')].filter(e => /View profile|Request estimate|Get estimate|See profile/i.test(e.innerText) && vis(e)).length,
            h1: [...document.querySelectorAll('h1')].filter(vis).map(h => h.innerText.slice(0, 80)),
          };
        });
        await shot(p, ti, `${pg.key}-${arm}-after-find-a-pro`);
        await c.close();
        return after;
      };
      const c = await run(pg.url, 'control'), v = await run(v1(pg.url), 'v1');
      ti.annotations.push({ type: 'cta', description: JSON.stringify({ control: c, v1: v }) });
      const norm = u => new URL(u).pathname;
      expect(norm(v.url), 'same destination path').toBe(norm(c.url));
      expect(v.dialog, 'same modal behaviour').toBe(c.dialog);
      expect.soft(v.proCards, 'destination shows same pro results').toBe(c.proCards);
      expect.soft(v.irHeaderHidden, 'destination not hit by variation CSS').toBe(c.irHeaderHidden);
    });
  }

  test('Targeting: pro service page not affected', async ({ page }, ti) => {
    await open(page, v1(SERVICE_PAGE));
    const s = await state(page);
    await shot(page, ti, 'service-page-v1-fold');
    ti.annotations.push({ type: 'svc', description: JSON.stringify({ body: s.bodyClass, h1Visible: s.h1Visible, heads: s.heads.slice(0, 8) }) });
    expect.soft(s.bodyClass, 'service page should not get the variation class').not.toContain('FD-Remove-Pro-List');
    expect(s.h1Visible, 'service page H1 visible').toBe(true);
  });

  test('Responsive sweep 320–1920: overflow + hero→next gap', async ({ page }, ti) => {
    test.skip(isMobile(ti), 'desktop project only');
    await open(page, v1(PAGES[0].url));
    const rows = [];
    for (const w of [320, 375, 414, 767, 768, 1023, 1024, 1280, 1440, 1920]) {
      await page.setViewportSize({ width: w, height: 900 });
      await page.waitForTimeout(700);
      const s = await state(page);
      rows.push({ w, scrollW: s.scrollW, gap: s.next && s.hero ? Math.round(s.next.top - s.hero.bottom) : null, next: s.next && s.next.text.slice(0, 30), hidden: !s.proListHeader && !s.frontDoor });
      if ([375, 767, 768, 1024].includes(w)) await shot(page, ti, `sweep-${w}`);
    }
    ti.annotations.push({ type: 'sweep', description: JSON.stringify(rows) });
    for (const r of rows) {
      expect.soft(r.scrollW, `no overflow @${r.w}`).toBeLessThanOrEqual(r.w);
      expect.soft(r.hidden, `pro list hidden @${r.w}`).toBe(true);
      expect.soft(r.gap, `hero→next gap ≥24 @${r.w}`).toBeGreaterThanOrEqual(24);
    }
  });
});

// AFP52 — Member Benefits Reposition (VWO exp 93). Records checks to JSON (AFP44 pattern).
const { test } = require('@playwright/test');
const fs = require('fs'); const path = require('path');
const SITE = 'https://www.financialprofessionals.org';
const PD = require('./afp52-recon/pd.json');
const QA = path.join(__dirname, '..', 'qa-knowledge-base', 'afp', 'afp52-qa');
const HIDE = `document.addEventListener('DOMContentLoaded',function(){var s=document.createElement('style');s.textContent='#truste-consent-track,#hubspot-messages-iframe-container,#vwo_preview_widget{display:none!important}';document.head.appendChild(s);});`;
// flicker probe: timestamps of each distinct h1 text value
const H1PROBE = `(function(){window.__h1log=[];var last=null;var t0=performance.now();var mo=new MutationObserver(function(){var h=document.querySelector('.page-title.interior-hero-heading');if(!h)return;var tx=h.textContent.trim();if(tx!==last){last=tx;window.__h1log.push([Math.round(performance.now()-t0),tx,!!document.getElementById('_vis_opt_path_hides'),document.body?getComputedStyle(document.body).opacity:'nobody',getComputedStyle(h).opacity,getComputedStyle(h).visibility]);}});mo.observe(document,{subtree:true,childList:true,characterData:true});})();`;

const EXP = {
  resources: ['Member Benefits', 'Renew Your Membership', 'Member-Only Tools', 'Member-Only Training', 'Certified Member Perks', 'AFP Collaborate', 'AFP Connection Hub'],
  explore: ['Explore AFP Membership', 'AFP Corporate Membership', 'Volunteer Opportunities'],
  ctlResources: ['Renew Your Membership', 'Member-Only Tools', 'Member-Only Training', 'Certified Member Perks', 'AFP Collaborate', 'AFP Connection Hub'],
  ctlExplore: ['Join AFP', 'All AFP Member Benefits', 'AFP Membership Brochure', 'AFP Corporate Membership', 'Volunteer Opportunities'],
  h1: 'Explore Your AFP Member Benefits',
  ctlH1: 'All AFP Member Benefits',
  intro: 'Make the most of your membership with access to professional learning, research, practical tools and a community of treasury and finance professionals.',
  ctlIntro: 'Learn, connect, and grow with AFP member benefits like courses, research, events, and tools.',
};
const results = [];
function check(id, name, pass, actual, expected) {
  results.push({ id, name, pass: !!pass, actual: typeof actual === 'string' ? actual : JSON.stringify(actual), expected: typeof expected === 'string' ? expected : JSON.stringify(expected) });
}
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
let proj, shotDir;
test.beforeAll(({}, ti) => {
  proj = ti.project.name.replace(/\W+/g, '-').replace(/-+$/, '').toLowerCase();
  shotDir = path.join(QA, proj); fs.mkdirSync(shotDir, { recursive: true });
});
test.afterAll(() => {
  const f = path.join(QA, `results-${proj}.json`);
  const prev = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : [];
  const ids = new Set(results.map(r => r.id));
  fs.writeFileSync(f, JSON.stringify(prev.filter(r => !ids.has(r.id)).concat(results).sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true })), null, 2));
});
async function open(page, p, arm, extra) {
  await page.addInitScript({ content: HIDE });
  if (extra) await page.addInitScript({ content: extra });
  await page.goto(`${SITE}${p}${p.includes('?') ? '&' : '?'}_vis_preview_data=${PD[arm]}`, { waitUntil: 'domcontentloaded', timeout: 60000 }).catch(() => {});
  await page.waitForLoadState('load', { timeout: 30000 }).catch(() => {});
  await page.waitForTimeout(6000);
}
const goalSpy = page => { const g = []; page.on('request', r => { const m = r.url().match(/name=debug_vis_opt_exp_93_goal_(\d+)/); if (m) g.push(+m[1]); }); return g; };
async function openMembership(page) {
  const mem = page.locator('.afp-nav__list > li').filter({ hasText: 'Membership' }).first();
  await mem.locator('[type="button"], button').first().click({ force: true }).catch(() => {});
  await page.waitForTimeout(900);
}
// hamburger nav is an accordion (opening one column closes the other) -> read each column right after expanding it
async function mobileCols(page) {
  const out = {};
  for (const [t, k] of [['Member Resources', 'resources'], ['Explore Membership', 'explore']]) {
    await page.locator('.afp-nav__sub-nav [type="button"], .afp-nav__sub-nav button').filter({ hasText: t }).first().click().catch(() => {});
    await page.waitForTimeout(700);
    out[k] = (await colLists(page))[k];
  }
  return out;
}
const colLists = page => page.evaluate(() => {
  const vis = el => el && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
  const col = href => { const t = document.querySelector(`.afp-nav__sub-nav [href="${href}"]`); const it = t && t.closest('.afp-nav__item'); return it ? [...it.querySelectorAll('ul a')].filter(vis).map(a => a.textContent.trim()) : null; };
  return { resources: col('/membership/member-resources'), explore: col('/membership/explore-membership') };
});
const navGeo = page => page.evaluate(() => {
  const a = h => document.querySelector(`.afp-nav__sub-nav a[href="${h}"]`);
  const r = h => { const e = a(h); if (!e) return null; const b = e.getBoundingClientRect(); const cs = getComputedStyle(e); return { x: Math.round(b.left), y: Math.round(b.top), h: Math.round(b.height), fs: cs.fontSize, fw: cs.fontWeight, ff: cs.fontFamily.split(',')[0], c: cs.color, txt: e.textContent.trim(), href: e.getAttribute('href') }; };
  const bro = a('/membership/explore-membership/afp-membership-brochure'); const li = bro && bro.closest('li');
  return { mb: r('/membership/explore-membership/benefits'), renew: r('/membership/member-resources/renew'), join: r('/membership/explore-membership/join'), corp: r('/membership/explore-membership/afp-corporate-membership'), vol: r('/membership/explore-membership/get-involved'), broLiDisp: li ? getComputedStyle(li).display : null, broADisp: bro ? getComputedStyle(bro).display : null };
});
const sty = o => o && [o.fs, o.fw, o.ff, o.c];

test.describe('desktop', () => {
  test.skip(({ isMobile }) => isMobile, 'desktop only');
  for (const arm of ['control', 'variation']) {
    test(`nav ${arm}`, async ({ page }) => {
      const V = arm === 'variation';
      await page.setViewportSize({ width: 1440, height: 900 });
      const errs = []; page.on('pageerror', e => errs.push(e.message));
      await open(page, '/', arm);
      const st = await page.evaluate(() => ({ body: document.body.classList.contains('AFP_52'), combo: String(window._vwo_exp && window._vwo_exp[93] && window._vwo_exp[93].combination_chosen) }));
      check(V ? 'TC-01' : 'TC-02', `${arm}: bucketing (body.AFP_52 ${V ? 'present' : 'absent'}, combo ${V ? 2 : 1})`, st.body === V && st.combo === (V ? '2' : '1'), st, { body: V, combo: V ? '2' : '1' });
      await openMembership(page);
      const L = await colLists(page);
      if (V) {
        check('TC-03', 'Variation: Member Resources column = wireframe ("Member Benefits" first)', eq(L.resources, EXP.resources), L.resources, EXP.resources);
        check('TC-04', 'Variation: Explore Membership column = Explore AFP Membership / AFP Corporate Membership / Volunteer Opportunities', eq(L.explore, EXP.explore), L.explore, EXP.explore);
        const g = await navGeo(page);
        check('TC-05', 'Variation: "Member Benefits" keeps href /membership/explore-membership/benefits', g.mb && g.mb.href === '/membership/explore-membership/benefits' && g.mb.txt === 'Member Benefits', g.mb && [g.mb.txt, g.mb.href], ['Member Benefits', '/membership/explore-membership/benefits']);
        check('TC-06', 'Variation: "Explore AFP Membership" keeps href /membership/explore-membership/join', g.join && g.join.href === '/membership/explore-membership/join' && g.join.txt === 'Explore AFP Membership', g.join && [g.join.txt, g.join.href], ['Explore AFP Membership', '/membership/explore-membership/join']);
        check('TC-07', 'Variation: moved "Member Benefits" styled + left-aligned like its sibling links', g.mb && g.renew && eq(sty(g.mb), sty(g.renew)) && g.mb.x === g.renew.x, { mb: sty(g.mb), mbX: g.mb && g.mb.x, renew: sty(g.renew), renewX: g.renew && g.renew.x }, 'same font/colour, same left x');
        const p1 = g.corp.y - g.join.y, p2 = g.vol.y - g.corp.y, p3 = g.renew.y - g.mb.y;
        check('TC-08', 'Variation: brochure removed with no empty gap (even row pitch in both columns)', Math.abs(p1 - p2) <= 2 && Math.abs(p3 - p2) <= 2, { exploreToCorp: p1, corpToVol: p2, benefitsToRenew: p3 }, 'equal pitch (±2px)');
        check('TC-09', 'Variation: brochure link is display:none (not focusable / not clickable)', g.broADisp === 'none' || g.broLiDisp === 'none', { a: g.broADisp, li: g.broLiDisp }, 'display:none');
      } else {
        check('TC-10', 'Control: Member Resources + Explore Membership columns unchanged', eq(L.resources, EXP.ctlResources) && eq(L.explore, EXP.ctlExplore), L, { resources: EXP.ctlResources, explore: EXP.ctlExplore });
      }
      await page.screenshot({ path: path.join(shotDir, `${arm}-menu.png`) });
      check(V ? 'TC-11' : 'TC-12', `${arm}: no page errors beyond site baseline ("Invalid or unexpected token", "License expired")`, errs.filter(e => !/Invalid or unexpected token|License expired/.test(e)).length === 0, errs, 'only site baseline errors');
    });
  }
  for (const arm of ['control', 'variation']) {
    test(`benefits page ${arm}`, async ({ page }) => {
      const V = arm === 'variation';
      await page.setViewportSize({ width: 1440, height: 900 });
      await open(page, '/membership/explore-membership/benefits', arm, H1PROBE);
      const d = await page.evaluate(() => {
        const h = document.querySelector('.page-title.interior-hero-heading'); const p = document.querySelector('.main-content>div:first-child p');
        const s = e => { const c = getComputedStyle(e); const b = e.getBoundingClientRect(); return { fs: c.fontSize, fw: c.fontWeight, ff: c.fontFamily.split(',')[0], color: c.color, lh: c.lineHeight, x: Math.round(b.left) }; };
        const sp = p && p.querySelector('span');
        const bc = document.querySelector('.breadcrumb, .breadcrumbs, nav[aria-label*=read]');
        return { h1: h && h.textContent.trim(), intro: p && p.textContent.trim(), h1s: h && s(h), ps: sp ? s(sp) : p && s(p), bc: bc ? bc.innerText.replace(/\s+/g, ' ').trim() : null, title: document.title, h1log: window.__h1log };
      });
      fs.writeFileSync(path.join(shotDir, `benefits-${arm}.json`), JSON.stringify(d, null, 2));
      if (V) {
        check('TC-13', 'Variation: benefits headline = "Explore Your AFP Member Benefits"', d.h1 === EXP.h1, d.h1, EXP.h1);
        check('TC-14', 'Variation: benefits intro copy = wireframe', d.intro === EXP.intro, d.intro, EXP.intro);
        check('TC-15', 'Variation: breadcrumb unchanged ("All AFP Member Benefits", as wireframe)', /All AFP Member Benefits$/.test(d.bc || ''), d.bc, '... / All AFP Member Benefits');
        const cf = path.join(shotDir, 'benefits-control.json');
        const ctl = fs.existsSync(cf) ? JSON.parse(fs.readFileSync(cf, 'utf8')) : {};
        const k = o => o && [o.fs, o.fw, o.ff, o.color, o.lh, o.x];
        check('TC-16', 'Variation: headline + intro keep control typography and left edge', eq(k(d.h1s), k(ctl.h1s)) && eq(k(d.ps), k(ctl.ps)), { h1: k(d.h1s), ctlH1: k(ctl.h1s), intro: k(d.ps), ctlIntro: k(ctl.ps) }, 'identical');
        // log entry: [ms, text, vwoHideStylePresent, bodyOpacity, h1Opacity, h1Visibility]
        const firstOld = (d.h1log || []).find(x => x[1] === EXP.ctlH1), firstNew = (d.h1log || []).find(x => x[1] === EXP.h1);
        const oldShown = firstOld && !firstOld[2] && firstOld[3] !== '0' && firstOld[4] !== '0' && firstOld[5] !== 'hidden';
        const flick = firstOld && firstNew ? firstNew[0] - firstOld[0] : 0;
        check('TC-17', 'Variation: old headline not visibly shown before swap (flicker ≤ 100 ms when unhidden)', !oldShown || flick <= 100, `${flick} ms between old/new text; old text visible to user: ${!!oldShown} (log ${JSON.stringify(d.h1log)})`, 'hidden by VWO anti-flicker, or ≤ 100 ms');
      } else {
        check('TC-18', 'Control: benefits headline + intro unchanged', d.h1 === EXP.ctlH1 && d.intro === EXP.ctlIntro, [d.h1, d.intro], [EXP.ctlH1, EXP.ctlIntro]);
      }
      await page.screenshot({ path: path.join(shotDir, `benefits-${arm}.png`) });
    });
  }
  test('variation inner page + url variants', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await open(page, '/membership/explore-membership/afp-corporate-membership', 'variation');
    await openMembership(page);
    const L = await colLists(page);
    check('TC-19', 'Variation: nav changes also apply on an inner page (Corporate Membership)', eq(L.resources, EXP.resources) && eq(L.explore, EXP.explore), L, { resources: EXP.resources, explore: EXP.explore });
    await open(page, '/Membership/Explore-Membership/Benefits', 'variation');
    const up = await page.evaluate(() => ({ path: location.pathname, h1: ((document.querySelector('.page-title.interior-hero-heading') || {}).textContent || '').trim() }));
    check('TC-20', 'Variation: benefits copy applies on mixed-case URL (site serves it 200, no redirect)', up.h1 === EXP.h1, up, EXP.h1);
  });
  test('1199 + 1024 widths', async ({ page }) => {
    for (const w of [1199, 1024]) {
      await page.setViewportSize({ width: w, height: 900 });
      await open(page, '/', 'variation');
      const toggle = await page.locator('.afp-nav__toggle').isVisible();
      if (toggle) { await page.locator('.afp-nav__toggle').click(); await page.waitForTimeout(600); }
      await openMembership(page);
      const L = toggle ? await mobileCols(page) : await colLists(page);
      check(w === 1199 ? 'TC-21' : 'TC-22', `Variation @${w}px (${toggle ? 'hamburger' : 'desktop'} nav): both columns match wireframe`, eq(L.resources, EXP.resources) && eq(L.explore, EXP.explore), L, { resources: EXP.resources, explore: EXP.explore });
      await page.screenshot({ path: path.join(shotDir, `variation-${w}-menu.png`) });
    }
  });
  test('click goals', async ({ browser }) => {
    const cases = [
      ['variation', '/membership/explore-membership/benefits', 13, 'TC-23'], ['control', '/membership/explore-membership/benefits', 13, 'TC-24'],
      ['variation', '/membership/explore-membership/join', 7, 'TC-25'], ['control', '/membership/explore-membership/join', 7, 'TC-26'],
      ['variation', '/membership/explore-membership/afp-corporate-membership', 9, 'TC-27'], ['control', '/membership/explore-membership/afp-membership-brochure', 8, 'TC-28'],
    ];
    for (const [arm, href, goal, id] of cases) {
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } }); const page = await ctx.newPage();
      const g = goalSpy(page);
      await open(page, '/membership/member-resources/renew', arm);
      g.length = 0;
      await openMembership(page);
      await Promise.all([page.waitForNavigation({ timeout: 30000 }).catch(() => {}), page.locator(`.afp-nav__sub-nav a[href="${href}"]`).first().click().catch(() => {})]);
      await page.waitForTimeout(5000);
      check(id, `${arm}: nav click "${href.split('/').pop()}" fires click goal ${goal}`, g.includes(goal), `goals fired: [${g}]`, `includes ${goal}`);
      await ctx.close();
    }
  });
  test('corporate page goals', async ({ browser }) => {
    for (const arm of ['control', 'variation']) {
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } }); const page = await ctx.newPage();
      const g = goalSpy(page);
      // preview mode only sends debug goal pings from the 2nd page view on -> warm up on a non-goal page first
      await open(page, '/membership/member-resources/renew', arm);
      g.length = 0;
      await open(page, '/membership/explore-membership/afp-corporate-membership', arm);
      await page.waitForTimeout(4000);
      check(arm === 'variation' ? 'TC-29' : 'TC-30', `${arm}: visiting Corporate Membership fires pageview goal 5 (and only 5)`, g.includes(5) && g.every(x => x === 5), `goals: [${g}]`, '[5]');
      const m = await page.evaluate(() => {
        const out = { talk: document.querySelectorAll('.afp-button-primary[href="mailto:corporatemembership@financialprofessionals.org"]').length, team: document.querySelectorAll('.afp-button-primary-alt[href*="https://na2.docusign.net/Member/PowerFormSigning.aspx"]').length, dlTopDoc: document.querySelectorAll('.hs-submit [type="submit"][value="Download"]').length };
        const f = document.querySelector('iframe.hs-form-iframe');
        try { out.dlInIframe = f ? f.contentDocument.querySelectorAll('.hs-submit [type="submit"][value="Download"]').length : 'no iframe'; } catch (e) { out.dlInIframe = 'cross-origin'; }
        return out;
      });
      check(arm === 'variation' ? 'TC-31' : 'TC-32', `${arm}: goal 11 (Talk to Sales) + goal 12 (Register Your Team) selectors match the buttons`, m.talk === 1 && m.team >= 1, { talk: m.talk, team: m.team }, 'talk 1, team ≥1');
      g.length = 0;
      await page.locator('#download').scrollIntoViewIfNeeded().catch(() => {});
      await page.waitForTimeout(1500);
      // empty submit: HubSpot validation blocks the actual submission
      await page.frameLocator('iframe.hs-form-iframe').locator('.hs-submit [type="submit"]').click({ timeout: 10000 }).catch(e => { m.clickErr = e.message.slice(0, 80); });
      await page.waitForTimeout(4000);
      check(arm === 'variation' ? 'TC-33' : 'TC-34', `${arm}: goal 10 (Download Brochure) fires on the HubSpot "Download" button click`, g.includes(10), { selectorMatchesInPage: m.dlTopDoc, selectorMatchesInsideHubSpotIframe: m.dlInIframe, goalsFired: g, clickErr: m.clickErr }, 'goal 10 fires');
      await page.screenshot({ path: path.join(shotDir, `corp-download-${arm}.png`) }).catch(() => {});
      await ctx.close();
    }
  });
  test('pageview goals fresh context', async ({ browser }) => {
    const pages = [['/membership/explore-membership/join', 3], ['/membership/explore-membership/afp-membership-brochure', 4], ['/membership/explore-membership/benefits', 6], ['/', null]];
    const out = {};
    for (const [p, goal] of pages) {
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } }); const page = await ctx.newPage();
      const g = goalSpy(page);
      await open(page, '/membership/member-resources/renew', 'variation'); g.length = 0;
      await open(page, p, 'variation'); await page.waitForTimeout(4000);
      out[p] = { goal, fired: [...g] }; await ctx.close();
    }
    const ok = Object.values(out).every(o => o.goal ? o.fired.includes(o.goal) && o.fired.every(x => x === o.goal) : o.fired.length === 0);
    check('TC-35', 'Variation: pageview goals 3/4/6 fire only on their own page; homepage fires none (after warm-up page)', ok, out, 'each page fires only its own goal');
  });
});

test.describe('mobile', () => {
  test.skip(({ isMobile }) => !isMobile, 'mobile only');
  for (const arm of ['control', 'variation']) {
    test(`mobile nav ${arm}`, async ({ page }) => {
      const V = arm === 'variation';
      const errs = []; page.on('pageerror', e => errs.push(e.message));
      await open(page, '/', arm);
      await page.locator('.afp-nav__toggle').click(); await page.waitForTimeout(700);
      await openMembership(page);
      const L = await mobileCols(page);
      const exp = V ? { resources: EXP.resources, explore: EXP.explore } : { resources: EXP.ctlResources, explore: EXP.ctlExplore };
      check(V ? 'TC-M01' : 'TC-M02', `${arm} mobile: Membership sub-menus (expanded) match ${V ? 'wireframe' : 'original'}`, eq(L, exp), L, exp);
      await page.screenshot({ path: path.join(shotDir, `mobile-${arm}-menu.png`) });
      if (V) {
        const gE = await navGeo(page);
        await page.locator('.afp-nav__sub-nav [type="button"], .afp-nav__sub-nav button').filter({ hasText: 'Member Resources' }).first().click().catch(() => {}); await page.waitForTimeout(700);
        await page.screenshot({ path: path.join(shotDir, 'mobile-variation-menu-resources.png') });
        const gR = await navGeo(page); const g = { mb: gR.mb, renew: gR.renew, join: gE.join, corp: gE.corp, vol: gE.vol };
        const ok = g.mb && g.renew && g.mb.x === g.renew.x && eq(sty(g.mb), sty(g.renew)) && Math.abs((g.corp.y - g.join.y) - (g.vol.y - g.corp.y)) <= 2;
        check('TC-M03', 'variation mobile: moved link aligned/styled like siblings; no gap where brochure was', ok, { mb: g.mb, renew: g.renew, pitch: [g.corp.y - g.join.y, g.vol.y - g.corp.y] }, 'same x/font/colour, even pitch');
        await open(page, '/membership/explore-membership/benefits', 'variation');
        const d = await page.evaluate(() => ({ h1: ((document.querySelector('.page-title.interior-hero-heading') || {}).textContent || '').trim(), intro: ((document.querySelector('.main-content>div:first-child p') || {}).textContent || '').trim(), sw: document.documentElement.scrollWidth, vw: innerWidth }));
        check('TC-M04', 'variation mobile: benefits headline + intro updated, no horizontal overflow', d.h1 === EXP.h1 && d.intro === EXP.intro && d.sw <= d.vw, d, { h1: EXP.h1, intro: EXP.intro, overflow: false });
        await page.screenshot({ path: path.join(shotDir, 'mobile-benefits-variation.png') });
      }
      check(V ? 'TC-M05' : 'TC-M06', `${arm} mobile: no page errors beyond site baseline`, errs.filter(e => !/Invalid or unexpected token|License expired/.test(e)).length === 0, errs, 'only site baseline');
    });
  }
});

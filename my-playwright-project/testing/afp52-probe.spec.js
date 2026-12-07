const { test } = require('@playwright/test');
const fs = require('fs'); const path = require('path');
const OUT = path.join(__dirname, 'afp52-recon');
const SITE = 'https://www.financialprofessionals.org';
const PD = require('./afp52-recon/pd.json');
const HIDE = `document.addEventListener('DOMContentLoaded',function(){var s=document.createElement('style');s.textContent='#truste-consent-track,#hubspot-messages-iframe-container{display:none!important}';document.head.appendChild(s);});`;
const log = {};
async function open(page, p, arm) {
  await page.addInitScript({ content: HIDE });
  await page.goto(`${SITE}${p}${p.includes('?') ? '&' : '?'}_vis_preview_data=${PD[arm]}`, { waitUntil: 'domcontentloaded' });
  await page.waitForLoadState('load').catch(() => {});
  await page.waitForTimeout(6000);
}
test('probe goals network + corp selectors', async ({ page }) => {
  const reqs = [];
  page.on('request', r => { const u = r.url(); if (/vwo|visualwebsiteoptimizer|ping_tpc|events\/t/.test(u) && !/\.js(\?|$)/.test(u)) reqs.push(r.method() + ' ' + u.slice(0, 300) + ' ' + (r.postData() || '').slice(0, 300)); });
  await page.setViewportSize({ width: 1440, height: 900 });
  await open(page, '/membership/explore-membership/afp-corporate-membership', 'variation');
  log.corp = await page.evaluate(() => {
    const g = window._vwo_exp[93].goals; const o = {};
    for (const k in g) if (g[k].url) o[k] = [...document.querySelectorAll(g[k].url)].map(e => (e.textContent || e.value || '').trim().slice(0, 40));
    o.body = document.body.className; o.ctas = [...document.querySelectorAll('a.afp-button-primary, a.afp-button-primary-alt, .hs-submit input, a[class*=button]')].map(a => (a.textContent || a.value).trim() + ' | ' + a.className + ' | ' + (a.getAttribute('href') || '').slice(0, 90));
    o.iframes = [...document.querySelectorAll('iframe')].map(f => f.src.slice(0, 120));
    try { o.allGoals = JSON.stringify(window.VWO._.allSettings.dataStore.campaigns[93].goals).slice(0, 4000); } catch (e) { o.allGoals = 'n/a ' + e.message; }
    return o;
  });
  log.reqsAfterLoad = reqs.splice(0);
  await page.locator('.afp-nav__list > li').filter({ hasText: 'Membership' }).first().locator('[type="button"], button').first().click({ force: true }).catch(() => {});
  await page.waitForTimeout(800);
  await Promise.all([page.waitForNavigation().catch(() => {}), page.locator('ul.afp-nav__sub-nav a[href="/membership/explore-membership/benefits"]').click()]);
  await page.waitForTimeout(6000);
  log.reqsAfterClick = reqs.splice(0);
});
test('probe url variants', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  log.variants = {};
  for (const p of ['/membership/explore-membership/benefits/', '/Membership/Explore-Membership/Benefits', '/membership/explore-membership/benefits?utm_source=x']) {
    await open(page, p, 'variation');
    log.variants[p] = await page.evaluate(() => ({ url: location.href, body: document.body.className.includes('AFP_52'), h1: (document.querySelector('h1') || {}).innerText, intro: (document.querySelector('.main-content>div:first-child p') || {}).innerText }));
  }
});
test('probe mobile nav + h1 timing', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' });
  const page = await ctx.newPage();
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await open(page, '/', 'variation');
  log.mobile = await page.evaluate(() => ({ body: document.body.className, toggles: [...document.querySelectorAll('button, [type=button]')].filter(b => b.getClientRects().length).map(b => (b.className + '|' + (b.getAttribute('aria-label') || b.textContent.trim())).slice(0, 80)).slice(0, 15), lists: document.querySelectorAll('.afp-nav__list').length }));
  await page.screenshot({ path: path.join(OUT, 'mobile-var-home.png') });
  log.mobileErrs = errs;
  await ctx.close();
});
test.afterAll(() => fs.writeFileSync(path.join(OUT, 'probe-' + test.info().project.name.replace(/\W+/g, '_') + '.json'), JSON.stringify(log, null, 2)));

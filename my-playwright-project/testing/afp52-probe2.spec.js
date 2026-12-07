const { test } = require('@playwright/test');
const fs = require('fs'); const path = require('path');
const OUT = path.join(__dirname, 'afp52-recon');
const SITE = 'https://www.financialprofessionals.org';
const PD = require('./afp52-recon/pd.json');
const HIDE = `document.addEventListener('DOMContentLoaded',function(){var s=document.createElement('style');s.textContent='#truste-consent-track,#hubspot-messages-iframe-container,#vwo_preview_widget, [id*=vwo-preview]{display:none!important}';document.head.appendChild(s);});`;
const log = {};
async function open(page, p, arm) {
  await page.addInitScript({ content: HIDE });
  await page.goto(`${SITE}${p}?_vis_preview_data=${PD[arm]}`, { waitUntil: 'domcontentloaded', timeout: 40000 }).catch(e => log.gotoErr = (log.gotoErr||[]).concat(p + ' ' + e.message.slice(0,80)));
  await page.waitForLoadState('load').catch(() => {});
  await page.waitForTimeout(6000);
}
test('corp download form', async ({ page }, testInfo) => { testInfo.setTimeout(400000);
  const reqs = []; page.on('request', r => { if (/_goal_/.test(r.url())) reqs.push(r.url().match(/name=([^&]+)/)[1]); });
  await page.setViewportSize({ width: 1440, height: 900 });
  await open(page, '/membership/explore-membership/afp-corporate-membership', 'control');
  log.pvGoalsOnCorp = reqs.splice(0);
  await page.locator('a[href*="#download"]').first().scrollIntoViewIfNeeded();
  await page.waitForTimeout(4000);
  log.form = await page.evaluate(() => ({
    hsSubmit: [...document.querySelectorAll('.hs-submit, .hs-submit *')].map(e => e.outerHTML.slice(0, 200)),
    submits: [...document.querySelectorAll('input[type=submit], button[type=submit]')].map(e => e.outerHTML.slice(0, 200)),
    hsIframes: [...document.querySelectorAll('iframe')].map(f => (f.id || '') + ' ' + (f.className || '') + ' ' + f.src.slice(0, 100)),
    dl: document.querySelector('#download') ? document.querySelector('#download').outerHTML.slice(0, 1500) : 'no #download',
    footer: [...document.querySelectorAll('footer a, .footer-nav a')].filter(a => /membership/.test(a.getAttribute('href') || '')).map(a => a.textContent.trim() + ' | ' + a.getAttribute('href') + ' | ' + a.parentElement.className + ' | inAfpNavItem=' + !!a.closest('.afp-nav__item')),
  }));
  await page.locator('#download, .hs-form').first().screenshot({ path: path.join(OUT, 'corp-download.png') }).catch(e => log.shotErr = e.message);
  fs.writeFileSync(path.join(OUT, 'probe2-' + test.info().title.replace(/W+/g,'_') + '.json'), JSON.stringify(log, null, 2));
});
test('pageview goals', async ({ page }, testInfo) => { testInfo.setTimeout(400000);
  const reqs = []; page.on('request', r => { if (/_goal_/.test(r.url())) reqs.push(r.url().match(/name=([^&]+)/)[1]); });
  await page.setViewportSize({ width: 1440, height: 900 });
  log.pv = {};
  for (const arm of ['control', 'variation']) for (const p of ['/', '/membership/explore-membership/join', '/membership/explore-membership/afp-membership-brochure', '/membership/explore-membership/afp-corporate-membership', '/membership/explore-membership/benefits', '/membership/member-resources/renew']) {
    await open(page, p, arm); log.pv[arm + ' ' + p] = reqs.splice(0);
  }
  fs.writeFileSync(path.join(OUT, 'probe2-' + test.info().title.replace(/W+/g,'_') + '.json'), JSON.stringify(log, null, 2));
});
test('mobile menu', async ({ browser }, testInfo) => { testInfo.setTimeout(400000);
  for (const arm of ['control', 'variation']) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    const page = await ctx.newPage();
    await open(page, '/', arm);
    await page.locator('.afp-nav__toggle').click();
    await page.waitForTimeout(800);
    const mem = page.locator('.afp-nav__list > li').filter({ hasText: 'Membership' }).first();
    await mem.locator('[type="button"], button').first().click().catch(e => log['mobclickerr' + arm] = e.message);
    await page.waitForTimeout(800);
    log['mob_' + arm] = await page.evaluate(() => [...document.querySelectorAll('ul.afp-nav__sub-nav a')].filter(a => a.getClientRects().length && /membership/.test(a.getAttribute('href'))).map(a => a.textContent.trim()));
    await page.screenshot({ path: path.join(OUT, `mobile-${arm}-menu.png`) });
    await ctx.close();
  }
  fs.writeFileSync(path.join(OUT, 'probe2-' + test.info().title.replace(/W+/g,'_') + '.json'), JSON.stringify(log, null, 2));
});


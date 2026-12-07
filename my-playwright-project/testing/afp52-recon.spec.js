// AFP52 recon: deployed VWO code/goals + nav DOM + benefits page, control vs variation.
const { test } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const OUT = path.join(__dirname, 'afp52-recon');
const SITE = 'https://www.financialprofessionals.org';
const PD = {
  control: 'eyJhIjoiMDg0ODI1ODRmOWUxYzM5MjliMjg1NDlhYzRkMWMwYTYiLCJlIjp7IjkzIjp7InYiOiIxIiwiZCI6MCwicyI6MCwidGciOjAsInQiOjAsInRkIjowLCJsIjowLCJhbGgiOjAsImlwbGUiOjAsImlobyI6MCwicGFoaSI6bnVsbCwic2FiZXIiOm51bGwsIm5ld1F1ZXJ5Qm94IjpudWxsLCJkYXRhUmVnaW9uIjpudWxsLCJtYXRjaFR5cGUiOm51bGwsImNuIjoidW5kZWZpbmVkIiwidXJsIjoiaHR0cHMlMjUzQSUyNTJGJTI1MkZ3d3cuZmluYW5jaWFscHJvZmVzc2lvbmFscy5vcmclMjUyRiIsImFwcCI6ImFwcCIsInRzIjoxNzk1Nzg2OTk2NzEyfX19',
  variation: 'eyJhIjoiMDg0ODI1ODRmOWUxYzM5MjliMjg1NDlhYzRkMWMwYTYiLCJlIjp7IjkzIjp7InYiOiIyIiwiZCI6MCwicyI6MCwidGciOjAsInQiOjAsInRkIjowLCJsIjowLCJhbGgiOjAsImlwbGUiOjAsImlobyI6MCwicGFoaSI6bnVsbCwic2FiZXIiOm51bGwsIm5ld1F1ZXJ5Qm94IjpudWxsLCJkYXRhUmVnaW9uIjpudWxsLCJtYXRjaFR5cGUiOm51bGwsImNuIjoidW5kZWZpbmVkIiwidXJsIjoiaHR0cHMlMjUzQSUyNTJGJTI1MkZ3d3cuZmluYW5jaWFscHJvZmVzc2lvbmFscy5vcmclMjUyRiIsImFwcCI6ImFwcCIsInRzIjoxNzk1Nzg2OTYwMTY1fX19',
};
const HIDE = `document.addEventListener('DOMContentLoaded',function(){var s=document.createElement('style');s.textContent='#truste-consent-track,#hubspot-messages-iframe-container{display:none!important}';document.head.appendChild(s);});`;

async function dump(page) {
  return page.evaluate(() => {
    const e = window._vwo_exp && window._vwo_exp[93];
    const vis = el => !!el && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
    const navs = [...document.querySelectorAll('.afp-nav__list')].map(list => {
      const top = [...list.children].find(li => /Membership/.test(li.textContent));
      return top ? top.outerHTML.slice(0, 6000) : null;
    });
    const subLinks = [...document.querySelectorAll('ul.afp-nav__sub-nav a')].filter(a => /membership/i.test(a.getAttribute('href') || '')).map(a => ({ t: a.textContent.trim(), h: a.getAttribute('href'), vis: vis(a), liVis: vis(a.closest('li')) }));
    return {
      url: location.href,
      exp: e ? { name: e.name, type: e.type, combo: e.combination_chosen, status: e.status, urlRegex: e.urlRegex, segment: e.segment_code, sections: e.sections, goals: e.goals } : null,
      bodyClass: document.body.className,
      navCount: navs.length,
      navs,
      subLinks,
      h1: (document.querySelector('.page-title.interior-hero-heading') || {}).innerText,
      intro: (document.querySelector('.main-content>div:first-child') || {}).innerHTML ? document.querySelector('.main-content>div:first-child').innerHTML.slice(0, 1500) : null,
      breadcrumb: (document.querySelector('.breadcrumb, nav[aria-label*=read], .breadcrumbs') || {}).innerText,
      title: document.title,
      joinLinksAnywhere: [...document.querySelectorAll('a[href*="explore-membership/join"], a[href*="/benefits"], a[href*="brochure"], a[href*="corporate"]')].map(a => ({ t: a.textContent.trim().slice(0, 60), h: a.getAttribute('href'), vis: vis(a), inSub: !!a.closest('.afp-nav__sub-nav') })),
    };
  });
}

for (const arm of ['control', 'variation']) {
  for (const [key, p] of [['home', '/'], ['benefits', '/membership/explore-membership/benefits']]) {
    test(`recon ${arm} ${key}`, async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.addInitScript({ content: HIDE });
      await page.goto(`${SITE}${p}?_vis_preview_data=${PD[arm]}`, { waitUntil: 'domcontentloaded' });
      await page.waitForLoadState('load').catch(() => {});
      await page.waitForTimeout(7000);
      fs.writeFileSync(path.join(OUT, `${arm}-${key}.json`), JSON.stringify(await dump(page), null, 2));
      await page.screenshot({ path: path.join(OUT, `${arm}-${key}.png`) });
      const mem = page.locator('.afp-nav__list > li').filter({ hasText: 'Membership' }).first();
      await mem.locator('[type="button"], button, a').first().click({ force: true }).catch(() => {});
      await page.waitForTimeout(1000);
      await page.screenshot({ path: path.join(OUT, `${arm}-${key}-menu.png`) });
    });
  }
}

// AFP43 round 3 (2026-11-20): forum homepage = no logo/dates in nav, control hero logo/dates restored;
// other forum pages keep logo/dates in nav; hero / Daniel Pink separator kept.
const { chromium, webkit } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const BASE = 'https://www.financialprofessionals.org';
const HOME = '/afp-fp-a--forum';
const PD = {
  control: 'eyJhIjoiMDg0ODI1ODRmOWUxYzM5MjliMjg1NDlhYzRkMWMwYTYiLCJlIjp7Ijg4Ijp7InYiOiIxIiwiZCI6MCwicyI6MCwidGciOjAsInQiOjAsInRkIjowLCJsIjowLCJhbGgiOjAsImlwbGUiOjAsImlobyI6MCwicGFoaSI6bnVsbCwic2FiZXIiOm51bGwsIm5ld1F1ZXJ5Qm94IjpudWxsLCJkYXRhUmVnaW9uIjpudWxsLCJtYXRjaFR5cGUiOm51bGwsImNuIjoidW5kZWZpbmVkIiwidXJsIjoiaHR0cHMlMjUzQSUyNTJGJTI1MkZ3d3cuZmluYW5jaWFscHJvZmVzc2lvbmFscy5vcmclMjUyRmFmcC1mcC1hLS1mb3J1bSIsImFwcCI6ImFwcCIsInRzIjoxNzk0NDYxOTc1NDA3fX19',
  variation: 'eyJhIjoiMDg0ODI1ODRmOWUxYzM5MjliMjg1NDlhYzRkMWMwYTYiLCJlIjp7Ijg4Ijp7InYiOiIyIiwiZCI6MCwicyI6MCwidGciOjAsInQiOjAsInRkIjowLCJsIjowLCJhbGgiOjAsImlwbGUiOjAsImlobyI6MCwicGFoaSI6bnVsbCwic2FiZXIiOm51bGwsIm5ld1F1ZXJ5Qm94IjpudWxsLCJkYXRhUmVnaW9uIjpudWxsLCJtYXRjaFR5cGUiOm51bGwsImNuIjoidW5kZWZpbmVkIiwidXJsIjoiaHR0cHMlMjUzQSUyNTJGJTI1MkZ3d3cuZmluYW5jaWFscHJvZmVzc2lvbmFscy5vcmclMjUyRmFmcC1mcC1hLS1mb3J1bSIsImFwcCI6ImFwcCIsInRzIjoxNzk0NDYxOTMyMTI2fX19',
};
const url = (p, arm) => `${BASE}${p}?_vis_preview_data=${PD[arm]}`;
const SUBPAGES = ['/program/schedule-at-a-glance', '/pricing', '/hotel/book-your-hotel', '/sponsors/our-sponsors'];
const OUT = path.join(__dirname, '..', '..', 'qa-knowledge-base', 'afp', 'afp43-qa', 'r3');
fs.mkdirSync(OUT, { recursive: true });

const PREP = `
  window.__errors = [];
  window.addEventListener('error', function (e) { window.__errors.push(String(e.message)); });
  document.addEventListener('DOMContentLoaded', function () {
    var st = document.createElement('style');
    st.textContent = '#truste-consent-track,#hubspot-messages-iframe-container,#hs-web-interactives-top-anchor{display:none!important}';
    document.head.appendChild(st);
  });
  setInterval(function () {
    document.querySelectorAll('body > div, body > iframe').forEach(function (el) {
      if (el.__chk) return;
      if ((el.id || '').toLowerCase().indexOf('vwo') > -1 || /Preview Mode/.test(el.textContent || '')) { el.style.setProperty('display', 'none', 'important'); el.__chk = 1; }
    });
  }, 200);
`;

const STATE = () => {
  const vis = el => !!(el && el.getClientRects().length && getComputedStyle(el).display !== 'none' && getComputedStyle(el).visibility !== 'hidden' && el.getBoundingClientRect().height > 0 && getComputedStyle(el).opacity !== '0');
  const box = el => { if (!el) return null; const r = el.getBoundingClientRect(); return { x: Math.round(r.left), y: Math.round(r.top + scrollY), w: Math.round(r.width), h: Math.round(r.height) }; };
  const banner = document.querySelector('.banner_site-logo');
  const navLogo = document.querySelector('.sub-header .sub-header__logo');
  const navBar = document.querySelector('.sub-header');
  return {
    applied: !!document.querySelector('[class*="cre-t-43"]'),
    bodyClass: [...document.body.classList].filter(c => /cre/.test(c)).join(' '),
    banner: { visible: vis(banner), box: box(banner), text: banner && banner.innerText.replace(/\s+/g, ' ').trim(), imgs: banner ? [...banner.querySelectorAll('img')].map(i => (i.getAttribute('src') || '').split('/').pop() + ' ' + Math.round(i.getBoundingClientRect().width) + 'x' + Math.round(i.getBoundingClientRect().height)) : [], font: banner && getComputedStyle(banner).fontSize, html: banner && banner.outerHTML.length },
    navLogo: { visible: vis(navLogo), box: box(navLogo), text: navLogo && navLogo.innerText.replace(/\s+/g, ' ').trim(), imgs: navLogo ? [...navLogo.querySelectorAll('img')].filter(vis).length : 0 },
    navBar: box(navBar),
    navText: navBar && navBar.innerText.replace(/\s+/g, ' ').trim().slice(0, 200),
    navHasDates: !!(navBar && /20\d\d|March|New Orleans/i.test([...navBar.querySelectorAll('*')].filter(e => vis(e) && e.children.length === 0).map(e => e.textContent).join(' '))),
    sepCandidates: [...document.querySelectorAll('[class*="cre-t-43"]')].map(e => e.className).filter(c => /sep|divid|line|break|space/i.test(c)).slice(0, 5),
    errors: window.__errors,
  };
};

(async () => {
  const log = {};
  for (const [bn, bt] of [['chromium', chromium], ['webkit', webkit]]) {
    const browser = await bt.launch();
    for (const w of [1440, 1920, 1199]) {
      for (const arm of ['control', 'variation']) {
        if (w === 1199 && arm === 'control') continue;
        const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
        await ctx.addInitScript({ content: PREP });
        const page = await ctx.newPage();
        await page.goto(url(HOME, arm), { waitUntil: 'domcontentloaded', timeout: 60000 });
        await page.waitForTimeout(6000);
        const k = `${bn}-${w}-${arm}-home`;
        log[k] = await page.evaluate(STATE);
        await page.screenshot({ path: path.join(OUT, `${k}.png`) });
        if (w === 1440) await page.screenshot({ path: path.join(OUT, `${k}-full.png`), fullPage: true });
        if (w === 1440) {
          for (const sp of SUBPAGES) {
            await page.goto(BASE + HOME + sp, { waitUntil: 'domcontentloaded', timeout: 60000 });
            await page.waitForTimeout(5000);
            const ks = `${bn}-${w}-${arm}${sp.replace(/\//g, '_')}`;
            log[ks] = await page.evaluate(STATE);
            await page.screenshot({ path: path.join(OUT, `${ks}.png`) });
          }
        }
        await ctx.close();
      }
    }
    await browser.close();
  }
  fs.writeFileSync(path.join(OUT, 'r3.json'), JSON.stringify(log, null, 2));
  for (const [k, v] of Object.entries(log)) {
    console.log(k.padEnd(58), 'applied', v.applied, '| banner', v.banner.visible, JSON.stringify(v.banner.box), (v.banner.text || '').slice(0, 50), '| navLogo', v.navLogo.visible, (v.navLogo.text || '').slice(0, 40), '| navDates', v.navHasDates, '| bar', JSON.stringify(v.navBar), v.errors.length ? 'ERR ' + v.errors.join(';').slice(0, 80) : '');
  }
})();

// AFP44 recon: dump deployed VWO code + control/variation state.
const { test } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const OUT = __dirname;
const BASE = 'https://www.financialprofessionals.org/afp-fp-a--forum/pricing';
const PD = {
  control: 'eyJhIjoiMDg0ODI1ODRmOWUxYzM5MjliMjg1NDlhYzRkMWMwYTYiLCJlIjp7IjkwIjp7InYiOiIxIiwiZCI6MCwicyI6MCwidGciOjAsInQiOjAsInRkIjowLCJsIjowLCJhbGgiOjAsImlwbGUiOjAsImlobyI6MCwicGFoaSI6bnVsbCwic2FiZXIiOm51bGwsIm5ld1F1ZXJ5Qm94IjpudWxsLCJkYXRhUmVnaW9uIjpudWxsLCJtYXRjaFR5cGUiOm51bGwsImNuIjoidW5kZWZpbmVkIiwidXJsIjoiaHR0cHMlMjUzQSUyNTJGJTI1MkZ3d3cuZmluYW5jaWFscHJvZmVzc2lvbmFscy5vcmclMjUyRmFmcC1mcC1hLS1mb3J1bSUyNTJGcHJpY2luZyIsImFwcCI6ImFwcCIsInRzIjoxNzk0NDg0NDczNzkzfX19',
  variation: 'eyJhIjoiMDg0ODI1ODRmOWUxYzM5MjliMjg1NDlhYzRkMWMwYTYiLCJlIjp7IjkwIjp7InYiOiIyIiwiZCI6MCwicyI6MCwidGciOjAsInQiOjAsInRkIjowLCJsIjowLCJhbGgiOjAsImlwbGUiOjAsImlobyI6MCwicGFoaSI6bnVsbCwic2FiZXIiOm51bGwsIm5ld1F1ZXJ5Qm94IjpudWxsLCJkYXRhUmVnaW9uIjpudWxsLCJtYXRjaFR5cGUiOm51bGwsImNuIjoidW5kZWZpbmVkIiwidXJsIjoiaHR0cHMlMjUzQSUyNTJGJTI1MkZ3d3cuZmluYW5jaWFscHJvZmVzc2lvbmFscy5vcmclMjUyRmFmcC1mcC1hLS1mb3J1bSUyNTJGcHJpY2luZyIsImFwcCI6ImFwcCIsInRzIjoxNzk0NDg0NDk5OTExfX19',
};
const HIDE = `document.addEventListener('DOMContentLoaded',function(){var s=document.createElement('style');s.textContent='#truste-consent-track,#hubspot-messages-iframe-container{display:none!important}';document.head.appendChild(s);});`;

for (const arm of ['control', 'variation']) {
  test(`recon ${arm}`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.addInitScript({ content: HIDE });
    await page.goto(`${BASE}?_vis_preview_data=${PD[arm]}`, { waitUntil: 'domcontentloaded' });
    await page.waitForLoadState('load').catch(() => {});
    await page.waitForTimeout(7000);
    const data = await page.evaluate(() => {
      const e = window._vwo_exp && window._vwo_exp[90];
      const vis = el => el && el.getBoundingClientRect().height > 0 && getComputedStyle(el).display !== 'none';
      const content = [...document.querySelectorAll('.sfContentBlock')].filter(vis).map(b => b.innerText.trim().slice(0, 400));
      const links = [...document.querySelectorAll('main a, .main-content a')].filter(vis).map(a => ({ t: a.innerText.trim(), h: a.getAttribute('href') })).filter(l => l.t);
      return {
        exp: e ? { name: e.name, type: e.type, combo: e.combination_chosen, status: e.status, segment: e.segment_code, sections: e.sections, goals: e.goals } : null,
        bodyClass: document.body.className,
        section: document.querySelector('.cre-t-44-pricing') ? document.querySelector('.cre-t-44-pricing').innerText : null,
        visibleBlocks: content,
        links,
      };
    });
    fs.writeFileSync(path.join(OUT, `${arm}.json`), JSON.stringify(data, null, 2));
    await page.screenshot({ path: path.join(OUT, `${arm}-full.png`), fullPage: true });
  });
}

// AFP38 diag: does the variation apply reliably on the cart? Records VWO combo, cre-t-38 class, and timing.
const { test } = require('@playwright/test');
const fs = require('fs'); const path = require('path');
const R = require('./afp38-shared');
const TIMING = `
  window.__t = { start: performance.now() };
  new MutationObserver(function () {
    if (!window.__t.checkout && document.querySelector('[value="Check-Out"]')) window.__t.checkout = Math.round(performance.now());
    if (!window.__t.cre && document.querySelector('.cre-t-38-cart')) window.__t.cre = Math.round(performance.now());
    if (!window.__t.vwo && window._vwo_exp && window._vwo_exp[87] && window._vwo_exp[87].combination_chosen) window.__t.vwo = Math.round(performance.now());
  }).observe(document, { childList: true, subtree: true });
  document.addEventListener('DOMContentLoaded', function () { window.__t.dcl = Math.round(performance.now()); });
  window.addEventListener('load', function () { window.__t.load = Math.round(performance.now()); });
`;
test('diag', async ({ page }) => {
  test.setTimeout(900000);
  const rows = [];
  await page.setViewportSize({ width: 1440, height: 900 });
  await R.login(page, 'variation');
  await R.addWebinar(page);
  await page.addInitScript({ content: TIMING });
  for (let i = 0; i < 6; i++) {
    await page.goto(R.EWEB + 'DynamicPage.aspx?webcode=afpcoe&site=afp', { waitUntil: 'load', timeout: 90000 }).catch(() => {});
    await page.waitForTimeout(20000);
    rows.push(await page.evaluate(() => ({ combo: window._vwo_exp && window._vwo_exp[87] && window._vwo_exp[87].combination_chosen, cls: document.body.classList.contains('cre-t-38'), cre: !!document.querySelector('.cre-t-38-cart'), rows: document.querySelectorAll('#gridSubmitAppCart tr').length, t: window.__t })));
  }
  fs.writeFileSync(path.join(__dirname, 'diag.json'), JSON.stringify(rows, null, 1));
});

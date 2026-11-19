// AFP38 iOS diag: is VWO / exp 87 present on the cart in Mobile Safari?
const { test } = require('@playwright/test');
const fs = require('fs'); const path = require('path');
const R = require('./afp38-shared');
test('ios', async ({ page }) => {
  test.setTimeout(600000);
  const reqs = [];
  page.on('requestfailed', r => { if (/vwo|visualwebsiteoptimizer/.test(r.url())) reqs.push('FAIL ' + r.url().slice(0, 100) + ' ' + (r.failure() || {}).errorText); });
  page.on('response', r => { if (/visualwebsiteoptimizer/.test(r.url())) reqs.push(r.status() + ' ' + r.url().slice(0, 100)); });
  const snap = async (n) => ({ n, url: page.url().slice(0, 90), d: await page.evaluate(() => ({ vwo: typeof window.VWO, exps: window._vwo_exp ? Object.keys(window._vwo_exp) : null, c87: window._vwo_exp && window._vwo_exp[87] && { combo: window._vwo_exp[87].combination_chosen, ready: window._vwo_exp[87].ready, status: window._vwo_exp[87].status }, cookies: document.cookie.split(';').map(c => c.trim().split('=')[0]).filter(k => /vis|vwo|_vis_opt/.test(k)) })) });
  const out = [];
  await R.login(page, 'variation');
  out.push(await snap('after-login'));
  await R.addWebinar(page).catch(e => out.push({ addErr: e.message, url: page.url().slice(0, 120) }));
  out.push(await snap('cart'));
  await page.goto(R.EWEB + '?_vis_preview_data=' + R.PD.variation, { waitUntil: 'load' }); await page.waitForTimeout(5000);
  out.push(await snap('preview-again'));
  await page.goto(R.EWEB + 'DynamicPage.aspx?webcode=afpcoe&site=afp', { waitUntil: 'load', timeout: 120000 }); await page.waitForTimeout(8000);
  out.push(await snap('cart-again'));
  out.push({ reqs: reqs.slice(0, 30) });
  fs.writeFileSync(path.join(__dirname, 'ios.json'), JSON.stringify(out, null, 1));
});

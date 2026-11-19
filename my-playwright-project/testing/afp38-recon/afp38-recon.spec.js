// AFP38 recon: log in (creds from env AFP38_EMAIL / AFP38_PASS, never stored), open the eWeb cart in one arm.
// SAFETY: never clicks Check-Out / Continue to checkout / any payment submit.
const { test } = require('@playwright/test');
const fs = require('fs'); const path = require('path');
const PD = {
  control: 'eyJhIjoiMDg0ODI1ODRmOWUxYzM5MjliMjg1NDlhYzRkMWMwYTYiLCJlIjp7Ijg3Ijp7InYiOiIxIiwiZCI6MCwicyI6MCwidGciOjAsInQiOjAsInRkIjowLCJsIjowLCJhbGgiOjAsImlwbGUiOjAsImlobyI6MCwicGFoaSI6bnVsbCwic2FiZXIiOm51bGwsIm5ld1F1ZXJ5Qm94IjpudWxsLCJkYXRhUmVnaW9uIjpudWxsLCJtYXRjaFR5cGUiOm51bGwsImNuIjoidW5kZWZpbmVkIiwidXJsIjoiaHR0cHMlMjUzQSUyNTJGJTI1MkZld2ViLmFmcG9ubGluZS5vcmclMjUyRmV3ZWIiLCJhcHAiOiJhcHAiLCJ0cyI6MTc5NDM5MTA3MjgzMH19fQ==',
  variation: 'eyJhIjoiMDg0ODI1ODRmOWUxYzM5MjliMjg1NDlhYzRkMWMwYTYiLCJlIjp7Ijg3Ijp7InYiOiIyIiwiZCI6MCwicyI6MCwidGciOjAsInQiOjAsInRkIjowLCJsIjowLCJhbGgiOjAsImlwbGUiOjAsImlobyI6MCwicGFoaSI6bnVsbCwic2FiZXIiOm51bGwsIm5ld1F1ZXJ5Qm94IjpudWxsLCJkYXRhUmVnaW9uIjpudWxsLCJtYXRjaFR5cGUiOm51bGwsImNuIjoidW5kZWZpbmVkIiwidXJsIjoiaHR0cHMlMjUzQSUyNTJGJTI1MkZld2ViLmFmcG9ubGluZS5vcmclMjUyRmV3ZWIiLCJhcHAiOiJhcHAiLCJ0cyI6MTc5NDM5MTEwODUwMH19fQ==',
};
const OUT = __dirname;
const arm = process.env.AFP38_ARM || 'variation';
test('recon', async ({ page }) => {
  test.setTimeout(300000);
  const log = [];
  const snap = async (n) => { await page.screenshot({ path: path.join(OUT, `${arm}-${n}.png`), fullPage: true }).catch(() => {}); log.push([n, page.url()]); };
  page.on('dialog', d => d.dismiss().catch(() => {}));
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('https://eweb.afponline.org/eweb/?_vis_preview_data=' + PD[arm], { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(4000); await snap('01-home');
  await page.goto('https://eweb.afponline.org/eweb/DynamicPage.aspx?webcode=LoginRequired&Site=afp', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(3000); await snap('02-login');
  const html = await page.evaluate(() => [...document.querySelectorAll('input,button,a')].filter(e => e.offsetParent).slice(0, 60).map(e => `${e.tagName}#${e.id}[${e.type || ''}] ${(e.value || e.textContent || '').trim().slice(0, 30)}`));
  log.push(['login-controls', html]);
  fs.writeFileSync(path.join(OUT, `${arm}-log.json`), JSON.stringify(log, null, 1));
});

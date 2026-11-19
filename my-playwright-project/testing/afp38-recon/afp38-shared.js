// Shared helpers for AFP38 recon/spec. Credentials come ONLY from env (AFP38_EMAIL, AFP38_PASS).
const PD = {
  control: 'eyJhIjoiMDg0ODI1ODRmOWUxYzM5MjliMjg1NDlhYzRkMWMwYTYiLCJlIjp7Ijg3Ijp7InYiOiIxIiwiZCI6MCwicyI6MCwidGciOjAsInQiOjAsInRkIjowLCJsIjowLCJhbGgiOjAsImlwbGUiOjAsImlobyI6MCwicGFoaSI6bnVsbCwic2FiZXIiOm51bGwsIm5ld1F1ZXJ5Qm94IjpudWxsLCJkYXRhUmVnaW9uIjpudWxsLCJtYXRjaFR5cGUiOm51bGwsImNuIjoidW5kZWZpbmVkIiwidXJsIjoiaHR0cHMlMjUzQSUyNTJGJTI1MkZld2ViLmFmcG9ubGluZS5vcmclMjUyRmV3ZWIiLCJhcHAiOiJhcHAiLCJ0cyI6MTc5NDM5MTA3MjgzMH19fQ==',
  variation: 'eyJhIjoiMDg0ODI1ODRmOWUxYzM5MjliMjg1NDlhYzRkMWMwYTYiLCJlIjp7Ijg3Ijp7InYiOiIyIiwiZCI6MCwicyI6MCwidGciOjAsInQiOjAsInRkIjowLCJsIjowLCJhbGgiOjAsImlwbGUiOjAsImlobyI6MCwicGFoaSI6bnVsbCwic2FiZXIiOm51bGwsIm5ld1F1ZXJ5Qm94IjpudWxsLCJkYXRhUmVnaW9uIjpudWxsLCJtYXRjaFR5cGUiOm51bGwsImNuIjoidW5kZWZpbmVkIiwidXJsIjoiaHR0cHMlMjUzQSUyNTJGJTI1MkZld2ViLmFmcG9ubGluZS5vcmclMjUyRmV3ZWIiLCJhcHAiOiJhcHAiLCJ0cyI6MTc5NDM5MTEwODUwMH19fQ==',
};
const EWEB = 'https://eweb.afponline.org/eweb/';
// Any click on these would start payment — the harness refuses them.
const FORBIDDEN = /check-?out|continue to checkout|place order|submit order|pay now|complete (order|purchase)|purchase/i;
async function login(page, arm) {
  if (!process.env.AFP38_EMAIL || !process.env.AFP38_PASS) throw new Error('Set AFP38_EMAIL / AFP38_PASS');
  page.on('dialog', d => d.dismiss().catch(() => {}));
  for (let i = 0; i < 5; i++) { // WebKit on Windows intermittently fails DNS ("Could not resolve hostname")
    const ok = await page.goto(EWEB + '?_vis_preview_data=' + PD[arm], { waitUntil: 'domcontentloaded' }).then(() => true).catch(() => false);
    if (ok) break; await page.waitForTimeout(5000);
  }
  await page.waitForTimeout(2500);
  for (let i = 0; i < 5; i++) {
    const ok = await page.goto(EWEB + 'DynamicPage.aspx?webcode=LoginRequired&Site=afp', { waitUntil: 'domcontentloaded' }).then(() => true).catch(() => false);
    if (ok) break; await page.waitForTimeout(5000);
  }
  await page.locator('input[id$="_txtEmail"]').fill(process.env.AFP38_EMAIL);
  await page.locator('#rbAccountYes').check().catch(() => {});
  await page.locator('input[id$="_txtPassword"]').fill(process.env.AFP38_PASS);
  // On phones the VWO preview iframe (#vwo-debugger) and #LoginButtonContainer overlap Continue — click it via the DOM.
  await page.addStyleTag({ content: '#vwo-debugger{display:none!important}' }).catch(() => {});
  await Promise.all([page.waitForLoadState('domcontentloaded'), page.locator('#btnContinue').evaluate(b => b.click())]);
  await page.waitForTimeout(5000);
  // Mobile Safari drops the VWO preview cookie across the login redirect — re-open the preview link once logged in.
  for (let i = 0; i < 3; i++) { if (await page.goto(EWEB + '?_vis_preview_data=' + PD[arm], { waitUntil: 'load', timeout: 90000 }).then(() => true).catch(() => false)) break; }
  await page.waitForTimeout(3000);
}
module.exports = { PD, EWEB, FORBIDDEN, login };
// Adds the $50 AFP Learn webinar (Optimizing DPO, event 49f7d1b3…) to the session cart and lands on Shopping Cart.
const EVT = 'DynamicPage.aspx?Reg_evt_key=49f7d1b3-854f-4419-a760-9122ddce59b5&WebCode=EvtRedirector&courseId=5297190';
async function addWebinar(page) {
  for (let i = 0; i < 3; i++) {
    await page.goto(EWEB + EVT, { waitUntil: 'load', timeout: 90000 }).catch(() => {});
    if (await page.locator('[id^="CB_1"]').first().waitFor({ state: 'attached', timeout: 45000 }).then(() => true).catch(() => false)) break;
  }
  await page.locator('[id^="CB_1"]').first().check({ force: true });
  await page.waitForTimeout(2500);
  const btn = page.locator('input#Bottom_2[value="Add to Cart"]');
  for (let i = 0; i < 3; i++) {
    const ok = await Promise.all([page.waitForURL(/AFPCOE/i, { timeout: 45000 }).then(() => true).catch(() => false), btn.click().catch(() => {})]).then(r => r[0]);
    if (ok) break;
    // WebKit: eWeb's client validator sometimes flags a pre-filled field as Required — retype it and retry.
    const city = page.locator('#reg_adr_city');
    if (await city.count()) { const v = await city.inputValue(); await city.fill(''); await city.type(v || 'Rockville'); await city.press('Tab'); }
    await page.waitForTimeout(2000);
  }
  if (!/AFPCOE/i.test(page.url())) throw new Error('Add to Cart did not reach the cart');
  await page.waitForLoadState('load', { timeout: 90000 }).catch(() => {});
  await page.waitForTimeout(4000);
}
module.exports.addWebinar = addWebinar;
module.exports.EVT = EVT;

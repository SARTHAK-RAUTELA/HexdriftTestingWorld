// AFP38 member check (variation): does a logged-in AFP member still see the "Not an AFP member" alert?
// Creds from env AFP38_EMAIL / AFP38_PASS (member account). Adds the webinar, reads state, removes it. No checkout.
const { test } = require('@playwright/test');
const fs = require('fs'); const path = require('path');
const R = require('./afp38-shared');
const OUT = path.join(__dirname, '..', '..', 'qa-knowledge-base', 'afp', 'afp38-qa');
test('member alert', async ({ page }) => {
  test.setTimeout(600000);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.addInitScript({ content: "setInterval(function(){document.querySelectorAll('body > div').forEach(function(e){if(/Preview Mode/.test(e.textContent||''))e.style.setProperty('display','none','important')})},300)" });
  await R.login(page, 'variation');
  const loggedIn = !/LoginRequired/i.test(page.url());
  await R.addWebinar(page);
  const s = await page.evaluate(() => ({
    combo: window._vwo_exp && window._vwo_exp[87] && window._vwo_exp[87].combination_chosen,
    applied: !!document.querySelector('.cre-t-38-cart'),
    grid: [...document.querySelectorAll('#gridSubmitAppCart tr')].slice(1).map(tr => tr.textContent.replace(/\s+/g, ' ').trim()),
    rows: [...document.querySelectorAll('.cre-t-38-row')].map(r => r.textContent.replace(/\s+/g, ' ').trim()),
    alertVisible: (() => { const a = document.querySelector('.cre-t-38-alert'); return !!a && !a.hidden && a.getBoundingClientRect().height > 0; })(),
  }));
  fs.mkdirSync(path.join(OUT, 'member'), { recursive: true });
  await page.screenshot({ path: path.join(OUT, 'member', 'v-member-cart.png'), fullPage: true });
  fs.writeFileSync(path.join(OUT, 'results-member.json'), JSON.stringify([{ id: 'TC-23', title: 'Logged-in AFP member (member pricing in cart) does not see the "Not an AFP member" alert', pass: s.applied && !s.alertVisible, detail: JSON.stringify({ loggedIn, ...s }), shots: ['member/v-member-cart.png'] }], null, 2));
  const rm = page.locator('.cre-t-38-remove').first();
  if (await rm.count()) { await rm.click().catch(() => {}); await page.waitForLoadState('load', { timeout: 120000 }).catch(() => {}); }
});

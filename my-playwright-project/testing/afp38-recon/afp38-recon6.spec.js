// AFP38 recon 6: My Account dropdown open behaviour (both arms) + Add-membership result (variation). No checkout.
const { test } = require('@playwright/test');
const fs = require('fs'); const path = require('path');
const R = require('./afp38-shared');
const HIDE = "setInterval(function(){document.querySelectorAll('body > div').forEach(function(e){if(/Preview Mode/.test(e.textContent||''))e.style.setProperty('display','none','important')})},300)";
const menuState = (page) => page.evaluate(() => {
  const vis = e => { const b = e.getBoundingClientRect(); return b.width > 0 && b.height > 0 && getComputedStyle(e).visibility !== 'hidden' && getComputedStyle(e).display !== 'none'; };
  return [...document.querySelectorAll('.dropdown-menu')].filter(vis).map(m => [...m.querySelectorAll('a')].filter(vis).map(a => a.textContent.trim()).join(' | '));
});
for (const arm of ['control', 'variation']) {
  test(`recon6 ${arm}`, async ({ page }) => {
    test.setTimeout(600000);
    const out = { arm };
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.addInitScript({ content: HIDE });
    await R.login(page, arm);
    await R.addWebinar(page);
    out.applied = await page.evaluate(() => !!document.querySelector('.cre-t-38-cart'));
    const sel = arm === 'variation' ? '.more-nav.desktopHide .dropdown > .dropdown-toggle' : 'button:has-text("My Account")';
    const tb = await page.locator(sel).first().boundingBox();
    out.box = tb;
    out.hit = await page.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return e && (e.tagName + '.' + e.className); }, [tb.x + tb.width / 2, tb.y + tb.height / 2]);
    await page.mouse.move(tb.x + tb.width / 2, tb.y + tb.height / 2); await page.waitForTimeout(800);
    out.onHover = await menuState(page);
    await page.mouse.click(tb.x + tb.width / 2, tb.y + tb.height / 2); await page.waitForTimeout(1000);
    out.onClick = await menuState(page);
    await page.screenshot({ path: path.join(__dirname, `${arm}-myaccount-click.png`) });
    await page.mouse.click(700, 600); await page.waitForTimeout(500);
    await page.locator(sel).first().click({ force: true }); await page.waitForTimeout(1000);
    out.onForceClick = await menuState(page);
    await page.mouse.click(700, 600); await page.waitForTimeout(500);
    await page.locator(sel).first().focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(1000);
    out.onEnter = await menuState(page);
    await page.screenshot({ path: path.join(__dirname, `${arm}-myaccount-enter.png`) });
    if (arm === 'variation') {
      await page.mouse.click(700, 600);
      await page.locator('.cre-t-38-add-membership').click();
      await page.waitForLoadState('load', { timeout: 120000 }).catch(() => {});
      await page.waitForTimeout(15000);
      out.afterMembership = await page.evaluate(() => ({ url: location.href, title: document.title, rows: [...document.querySelectorAll('.cre-t-38-row')].map(r => r.textContent.replace(/\s+/g, ' ').trim()), grid: [...document.querySelectorAll('#gridSubmitAppCart tr')].map(tr => tr.textContent.replace(/\s+/g, ' ').trim()), alertHidden: document.querySelector('.cre-t-38-alert') ? document.querySelector('.cre-t-38-alert').hidden : 'n/a', total: (document.querySelector('.cre-t-38-totals') || {}).textContent }));
      await page.screenshot({ path: path.join(__dirname, 'variation-after-membership.png'), fullPage: true });
    }
    fs.writeFileSync(path.join(__dirname, `recon6-${arm}.json`), JSON.stringify(out, null, 1));
  });
}

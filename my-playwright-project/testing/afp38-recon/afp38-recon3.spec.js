// AFP38 recon 3: login → add webinar → dump cart DOM in one arm. Never clicks Check-Out.
const { test } = require('@playwright/test');
const fs = require('fs'); const path = require('path');
const R = require('./afp38-shared');
test('recon3', async ({ page }) => {
  test.setTimeout(400000);
  const arm = process.env.AFP38_ARM || 'variation';
  await page.setViewportSize({ width: 1440, height: 900 });
  await R.login(page, arm);
  await R.addWebinar(page);
  await page.screenshot({ path: path.join(__dirname, `${arm}-05-cart-item.png`), fullPage: true });
  const d = await page.evaluate(() => {
    const t = s => { const e = document.querySelector(s); return e ? e.textContent.replace(/\s+/g, ' ').trim().slice(0, 300) : null; };
    return { url: location.href, combo: window._vwo_exp && window._vwo_exp[87] && window._vwo_exp[87].combination_chosen, body: document.body.className,
      grid: [...document.querySelectorAll('#gridSubmitAppCart tr')].map(tr => [...tr.children].map(c => c.textContent.replace(/\s+/g, ' ').trim()).join(' | ')),
      gridLinks: [...document.querySelectorAll('#gridSubmitAppCart a, #RemoveAllBtn')].map(a => a.id + ' .' + a.className + ' title=' + a.title + ' href=' + (a.getAttribute('href') || '').slice(0, 90)),
      inv: ['#inv_total', '#inv_discount', '#inv_tax', '#inv_shipping', '#inv_nettotal'].map(s => s + '=' + t(s)),
      text0: t('#TEXT_0'), legend: t('#LEGEND_0'), legend1: t('#LEGEND_1'), text1: t('#TEXT_1'),
      creRows: [...document.querySelectorAll('.cre-t-38-row')].map(r => r.textContent.replace(/\s+/g, ' ').trim()),
      creTotals: t('.cre-t-38-totals'), alertHidden: document.querySelector('.cre-t-38-alert') ? document.querySelector('.cre-t-38-alert').hidden : null,
      removeBtns: [...document.querySelectorAll('.cre-t-38-remove')].map(b => b.getAttribute('data-cre-t-38-remove-id')),
      titleFont: (() => { const h = document.querySelector('.cre-t-38-title'); if (!h) return null; const s = getComputedStyle(h); return [s.fontFamily, s.fontSize, s.fontWeight, s.color, s.textTransform]; })(),
      acctToggle: (() => { const h = document.querySelector('.more-nav.desktopHide .dropdown > .dropdown-toggle'); if (!h) return null; const s = getComputedStyle(h); return [h.textContent.trim(), s.textTransform, s.fontFamily]; })(),
      bodyFont: getComputedStyle(document.body).fontFamily,
      errors: [...document.querySelectorAll('.DataFormLabelErrorMessage')].map(e => e.id + ':' + e.textContent.trim()) };
  });
  fs.writeFileSync(path.join(__dirname, `${arm}-cart-item.json`), JSON.stringify(d, null, 1));
});

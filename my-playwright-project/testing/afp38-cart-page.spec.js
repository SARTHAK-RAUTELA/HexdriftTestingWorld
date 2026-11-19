// AFP38 — Funnel: Cart Page redesign (VWO exp 87), eWeb, 2026-11-13.
// Variation (cre-t-38): "Your cart" table (Item / Quantity / Amount + bin icon), Total (USD), blue membership
// alert (hidden when membership is in the cart), "Have a discount code?" toggle, "Continue to checkout",
// simplified header (My Account drop-down + cart icon) and "Need help?" footer. Expected values = wireframe.
//
// SAFETY — the user asked for NO purchase:
//  * "Continue to checkout" is only checked through a capture-phase spy that preventDefaults the click on
//    #Bottom_4, so eWeb never leaves the cart. Nothing in this file clicks a payment control.
//  * Cart contents: a $50 AFP Learn webinar and (TC-14) the AFP Membership Package — added and removed again.
//  * Credentials come only from env AFP38_EMAIL / AFP38_PASS (non-member test account).
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const R = require('./afp38-recon/afp38-shared');

const CART = R.EWEB + 'DynamicPage.aspx?webcode=afpcoe&site=afp';
const MY_INFO = R.EWEB + 'DynamicPage.aspx?Site=afp&WebKey=715b0ceb-9961-4be7-bd07-c272e8420a7e';
const OUT = path.join(__dirname, '..', 'qa-knowledge-base', 'afp', 'afp38-qa');
const results = [];
let project = '';

const PREP = `
  window.__errs = [];
  window.addEventListener('error', function (e) { window.__errs.push(String(e.message)); });
  window.__t = {};
  new MutationObserver(function () {
    if (!window.__t.vwo && window._vwo_exp && window._vwo_exp[87] && window._vwo_exp[87].combination_chosen) window.__t.vwo = Math.round(performance.now());
    if (!window.__t.checkout && document.querySelector('[value="Check-Out"]')) window.__t.checkout = Math.round(performance.now());
    if (!window.__t.cre && document.querySelector('.cre-t-38-cart')) window.__t.cre = Math.round(performance.now());
  }).observe(document, { childList: true, subtree: true });
  setInterval(function () { document.querySelectorAll('body > div').forEach(function (e) { if (/Preview Mode/.test(e.textContent || '')) e.style.setProperty('display', 'none', 'important'); }); }, 300);
  window.__spy = 1;
  // Checkout spy: record clicks on the real Check-Out button and cancel them so no checkout ever starts.
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest && e.target.closest('#Bottom_4, [value="Check-Out"]');
    if (b) { window.__checkoutClicks = (window.__checkoutClicks || 0) + 1; e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);
`;

function slug(s) { return s.replace(/[^a-z0-9]+/gi, '-').toLowerCase(); }
async function shot(page, name, full = false) {
  const dir = path.join(OUT, slug(project));
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, `${name}.png`);
  await page.screenshot({ path: file, fullPage: full }).catch(() => {});
  return path.relative(OUT, file).replace(/\\/g, '/');
}
function record(id, title, pass, detail, shots = []) { results.push({ id, title, pass, detail: String(detail), shots }); }
const isMobile = () => /pixel|iphone|mobile/i.test(project);

async function state(page) {
  return page.evaluate(() => {
    const t = (s) => { const e = document.querySelector(s); return e ? e.textContent.replace(/\s+/g, ' ').trim() : null; };
    const vis = (e) => !!e && e.getBoundingClientRect().height > 0 && getComputedStyle(e).display !== 'none' && getComputedStyle(e).visibility !== 'hidden';
    const q = (s) => document.querySelector(s);
    return {
      combo: window._vwo_exp && window._vwo_exp[87] && window._vwo_exp[87].combination_chosen,
      applied: !!q('.cre-t-38-cart'), t: window.__t, errs: window.__errs,
      grid: [...document.querySelectorAll('#gridSubmitAppCart tr')].slice(1).map(tr => { const c = [...tr.children].map(x => x.textContent.replace(/\s+/g, ' ').trim()); return { net: c[1], item: c[2], disc: c[3], ship: c[4], tax: c[5], qty: c[6] }; }),
      inv: { total: t('#inv_total'), net: t('#inv_nettotal'), disc: t('#inv_discount'), tax: t('#inv_tax'), ship: t('#inv_shipping') },
      heads: [...document.querySelectorAll('.cre-t-38-th')].filter(e => !e.querySelector('.cre-t-38-sr')).map(e => e.textContent.trim()).filter(Boolean),
      rows: [...document.querySelectorAll('.cre-t-38-row')].map(r => [...r.children].map(c => c.textContent.trim())),
      total: t('.cre-t-38-total-main'), totalLines: [...document.querySelectorAll('.cre-t-38-total-line')].map(e => e.textContent.trim()),
      alertVisible: vis(q('.cre-t-38-alert')), alertText: t('.cre-t-38-alert'),
      emptyVisible: vis(q('.cre-t-38-empty-text')), checkoutVisible: vis(q('.cre-t-38-checkout')),
      oldVisible: { header: vis(q('#afp-cart-header')), grid: vis(q('#gridSubmitAppCart')), cartTotal: vis(q('#LEGEND_0')), discounts: vis(q('#LEGEND_1')), cancel: vis(q('#Bottom_0')), checkout: vis(q('#Bottom_4')), footer: vis(q('.footer-content')), tabs: vis(q('#eWebTopPaneTableRowBottom')), more: vis(q('.more-nav.mobileHide')) },
      help: t('.cre-t-38-help'), mail: [...document.querySelectorAll('.cre-t-38-help a')].map(a => a.getAttribute('href')),
      title: (() => { const h = q('.cre-t-38-title'); if (!h) return null; const s = getComputedStyle(h); return { text: h.textContent.trim(), family: s.fontFamily.split(',')[0], size: s.fontSize, weight: s.fontWeight, color: s.color }; })(),
      acct: (() => { const h = q('.more-nav.desktopHide .dropdown > .dropdown-toggle'); if (!h) return null; return { text: h.innerText.trim(), visible: vis(h) }; })(),
      cartIcon: (() => { const a = q('a[href*="afpcoe"]'); return a ? { visible: vis(a), img: (a.querySelector('img') || {}).src } : null; })(),
      overflowX: document.documentElement.scrollWidth - innerWidth,
      body: document.body.className,
    };
  });
}

async function openCart(page) {
  await page.goto(CART, { waitUntil: 'load', timeout: 120000 }).catch(() => {});
  await page.waitForSelector('.cre-t-38-cart, #gridSubmitAppCart, #TEXT_0', { timeout: 60000 }).catch(() => {});
  await page.waitForTimeout(2500);
}
async function postbackSettle(page) {
  await page.waitForLoadState('load', { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(6000);
}

test.describe.configure({ mode: 'serial' });
test.beforeAll(async ({}, info) => { project = info.project.name; });
test.afterAll(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, `results-${slug(project)}.json`), JSON.stringify(results, null, 2));
});

test('Variation — full cart session', async ({ page }) => {
  test.setTimeout(1200000);
  page.on('dialog', d => d.dismiss().catch(() => {}));
  if (!isMobile()) await page.setViewportSize({ width: 1440, height: 900 });
  await page.addInitScript({ content: PREP });
  await R.login(page, 'variation');
  await R.addWebinar(page);
  let s = await state(page);
  const sh1 = await shot(page, 'v-cart', true);

  // TC-01 applied + timing (code gives up 15s after VWO runs it)
  const gap = s.t && s.t.checkout && s.t.vwo ? s.t.checkout - s.t.vwo : null;
  record('TC-01', 'Variation applies on the cart (Check-Out button found inside the code\'s 15s wait)', s.combo === '2' && s.applied,
    `combo=${s.combo}, applied=${s.applied}, VWO ran at ${s.t && s.t.vwo}ms, Check-Out appeared ${gap}ms later (limit 15000ms)`, [sh1]);

  // TC-02 heading
  const titleOk = s.title && s.title.text === 'Your cart' && parseInt(s.title.weight, 10) >= 600 && s.title.color === 'rgb(0, 43, 73)' && s.title.size === (isMobile() ? '24px' : '32px');
  record('TC-02', '"Your cart" heading: bold navy #002B49 sans, 32px (24px mobile) per wireframe/v6.css', !!titleOk, JSON.stringify(s.title));

  // TC-03 table rows vs eWeb grid
  const g = s.grid[0] || {};
  const tableOk = JSON.stringify(s.heads) === JSON.stringify(['Item', 'Quantity', 'Amount']) && s.rows.length === s.grid.length &&
    s.rows[0] && s.rows[0][0] === g.item && s.rows[0][1] === '1' && s.rows[0][2] === '$50' && /Total \(USD\)\s*\$50$/.test(s.total) && s.inv.net === '50.00';
  record('TC-03', 'Table = Item · Quantity · Amount, rows/amount/total match eWeb ($50, qty 1, Total (USD) $50)', tableOk,
    `heads=${JSON.stringify(s.heads)} rows=${JSON.stringify(s.rows)} total=${s.total} grid=${JSON.stringify(s.grid)} inv=${JSON.stringify(s.inv)}`);

  // TC-04 zero discount/tax/shipping not shown
  record('TC-04', 'Zero Discount / Shipping / Tax are not shown', s.totalLines.length === 0, `extra total lines=${JSON.stringify(s.totalLines)}`);

  // TC-05 old UI hidden, Cancel removed, footer simplified
  const o = s.oldVisible;
  const hidOk = !o.header && !o.grid && !o.cartTotal && !o.discounts && !o.cancel && !o.checkout && !o.footer && !o.tabs && !o.more && s.checkoutVisible;
  record('TC-05', 'Original cart grid, Cart Total, Discounts, Cancel, Check-Out, tab row, MORE and footer hidden; new CTA shown', hidOk, JSON.stringify(o));

  // TC-06 help footer copy + email
  const helpOk = /Need help\?/.test(s.help || '') && /\+1 301-907-2862/.test(s.help || '') && /Monday.Thursday: 8:30 a\.m\. to 5:00 p\.m\./.test(s.help || '') && s.mail.includes('mailto:customerservice@financialprofessionals.org');
  record('TC-06', '"Need help?" footer: copy per wireframe, email goes to AFP\'s real customerservice@financialprofessionals.org', helpOk, `links=${JSON.stringify(s.mail)} | ${s.help}`);

  // TC-07 header: My Account (title case per wireframe) + cart icon
  const hdrOk = s.acct && s.acct.visible && s.acct.text === 'My Account' && s.cartIcon && s.cartIcon.visible;
  const shHdr = await shot(page, 'v-header');
  record('TC-07', 'Header shows "My Account ⌄" + cart icon (wireframe title case), MORE removed', !!hdrOk, `acct=${JSON.stringify(s.acct)} cart=${JSON.stringify(s.cartIcon)}`, [shHdr]);

  // TC-08 account dropdown contents + click behaviour (desktop)
  if (!isMobile()) {
    const tog = page.locator('.more-nav.desktopHide .dropdown > .dropdown-toggle').first();
    const b = await tog.boundingBox();
    const menu = () => page.evaluate(() => { const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden' && getComputedStyle(e).display !== 'none'; }; return [...document.querySelectorAll('.more-nav.desktopHide .dropdown-menu a')].filter(vis).map(a => a.textContent.trim()); });
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await page.waitForTimeout(800);
    const hover = await menu();
    const shDd = await shot(page, 'v-account-dropdown');
    const want = ['My profile', 'My purchases', 'Email preferences', 'Sign out'];
    record('TC-08', 'My Account drop-down = My profile · My purchases · Email preferences · Sign out (wireframe)', JSON.stringify(hover) === JSON.stringify(want), `shown: ${JSON.stringify(hover)}`, [shDd]);
    await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2); await page.waitForTimeout(1000);
    const afterClick = await menu();
    const shDd2 = await shot(page, 'v-account-after-click');
    record('TC-09', 'Clicking "My Account" (mouse already on it) keeps the drop-down open, as control does', afterClick.length > 0, `open after hover=${hover.length > 0}, open after click=${afterClick.length > 0}`, [shDd2]);
    await page.mouse.click(700, 700); await page.mouse.move(700, 800); await page.waitForTimeout(600);
  }

  if (isMobile()) {
    const tog = page.locator('.more-nav.desktopHide .dropdown > .dropdown-toggle').first();
    const b = await tog.boundingBox();
    await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2); await page.waitForTimeout(1200);
    const items = await page.evaluate(() => { const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden' && getComputedStyle(e).display !== 'none'; }; return [...document.querySelectorAll('.more-nav.desktopHide .dropdown-menu a')].filter(vis).map(a => a.textContent.trim()); });
    const shT = await shot(page, 'v-account-tap');
    record('TC-24', 'Mobile: tapping "My Account" opens the account menu', items.length > 0, 'shown: ' + JSON.stringify(items), [shT]);
    await page.mouse.click(20, 600); await page.waitForTimeout(600);
  }

  // TC-10 alert for non-member + benefits link
  const ben = await page.$eval('.cre-t-38-benefits', a => ({ href: a.href, target: a.target, rel: a.rel, text: a.textContent.trim() })).catch(() => null);
  const alertOk = s.alertVisible && /Not an AFP member or need to renew\?/.test(s.alertText) && /12 months of benefits for \$545/.test(s.alertText) && /Add AFP membership · \$545/.test(s.alertText) &&
    ben && ben.href.split('?')[0] === 'https://www.financialprofessionals.org/membership/explore-membership/join' && ben.target === '_blank';
  const shAl = await page.locator('.cre-t-38-alert').screenshot({ path: path.join(OUT, slug(project), 'v-alert.png') }).then(() => `${slug(project)}/v-alert.png`).catch(() => null);
  record('TC-10', 'Non-member sees the blue alert (copy per wireframe); "View membership benefits" opens /membership/explore-membership/join in a new tab', !!alertOk, `${s.alertText} | ${JSON.stringify(ben)}`, shAl ? [shAl] : []);

  // TC-11 discount toggle
  const fieldHiddenBefore = await page.$eval('.cre-t-38-discount-field', e => e.hidden);
  await page.click('.cre-t-38-discount-toggle');
  await page.waitForTimeout(400);
  const dt = await page.evaluate(() => ({ hidden: document.querySelector('.cre-t-38-discount-field').hidden, expanded: document.querySelector('.cre-t-38-discount-toggle').getAttribute('aria-expanded'), focused: document.activeElement === document.querySelector('.cre-t-38-code-input') }));
  const shDc = await shot(page, 'v-discount-open');
  record('TC-11', '"Have a discount code?" hides the field until clicked; click reveals it and focuses the input', fieldHiddenBefore && !dt.hidden && dt.expanded === 'true' && dt.focused, `before hidden=${fieldHiddenBefore}, after=${JSON.stringify(dt)}`, [shDc]);

  // TC-12 invalid code → error shown in the new UI
  await page.fill('.cre-t-38-code-input', 'QATEST-INVALID-38');
  await page.click('.cre-t-38-apply');
  await postbackSettle(page);
  const dmsg = await page.evaluate(() => ({ text: (document.querySelector('.cre-t-38-message') || {}).textContent, error: !!document.querySelector('.cre-t-38-message-error'), color: document.querySelector('.cre-t-38-message') && getComputedStyle(document.querySelector('.cre-t-38-message')).color, fieldOpen: document.querySelector('.cre-t-38-discount-field') && !document.querySelector('.cre-t-38-discount-field').hidden, siteErr: [...document.querySelectorAll('.DataFormLabelErrorMessage')].map(e => e.id + ':' + e.textContent.trim() + ':' + (e.getBoundingClientRect().height > 0)) }));
  const shErr = await shot(page, 'v-discount-invalid', true);
  record('TC-12', 'Invalid discount code: eWeb error shown under the field in red, field stays open', !!dmsg.text && dmsg.error && dmsg.fieldOpen, JSON.stringify(dmsg), [shErr]);

  // TC-13 continue to checkout → triggers the real Check-Out (spy cancels it)
  if (!(await page.evaluate(() => window.__spy === 1))) throw new Error('checkout spy missing — refusing to click checkout');
  await page.evaluate(() => { window.__checkoutClicks = 0; });
  await page.click('.cre-t-38-checkout');
  await page.waitForTimeout(1500);
  const clicks = await page.evaluate(() => window.__checkoutClicks);
  record('TC-13', '"Continue to checkout" fires the original Check-Out button (spied + cancelled, no checkout started)', clicks === 1 && /AFPCOE|afpcoe/.test(page.url()), `Check-Out clicks seen=${clicks}, still on ${page.url().split('?')[1]}`);

  // TC-14 Add AFP membership → membership in cart, alert hidden
  await page.click('.cre-t-38-add-membership');
  await postbackSettle(page);
  await page.waitForSelector('.cre-t-38-cart', { timeout: 60000 }).catch(() => {});
  s = await state(page);
  const shMem = await shot(page, 'v-after-add-membership', true);
  const memRow = s.rows.find(r => /Membership/i.test(r[0]));
  record('TC-14', '"Add AFP membership · $545" adds the membership (same as control\'s Membership link); alert then hides', !!memRow && !s.alertVisible,
    `rows=${JSON.stringify(s.rows)} total=${s.total} alertVisible=${s.alertVisible}`, [shMem]);

  // TC-15 remove via bin icon (membership first, then webinar) → empty state
  const removeRow = async (re) => {
    const id = await page.evaluate((src) => { const r = [...document.querySelectorAll('.cre-t-38-row')].find(x => new RegExp(src, 'i').test(x.textContent)); const b = r && r.querySelector('.cre-t-38-remove'); return b ? b.getAttribute('data-cre-t-38-remove-id') : null; }, re);
    if (!id) return false;
    await page.locator(`.cre-t-38-remove[data-cre-t-38-remove-id="${id}"]`).click();
    await postbackSettle(page);
    await page.waitForSelector('.cre-t-38-cart', { timeout: 60000 }).catch(() => {});
    return true;
  };
  const r1 = await removeRow('Membership');
  const sA = await state(page);
  const shRm1 = await shot(page, 'v-after-remove-membership', true);
  record('TC-15', 'Bin icon removes that line (membership); webinar back to $50 and the alert returns', r1 && sA.rows.length === 1 && /\$50/.test(sA.total || '') && sA.alertVisible,
    `rows=${JSON.stringify(sA.rows)} total=${sA.total} alert=${sA.alertVisible}`, [shRm1]);
  const r2 = await removeRow('Webinar');
  const sB = await state(page);
  const shEmpty = await shot(page, 'v-empty', true);
  record('TC-16', 'Removing the last item shows "Your shopping cart is empty." with table, alert, discount and CTA hidden', r2 && sB.applied && sB.emptyVisible && !sB.alertVisible && !sB.checkoutVisible,
    `applied=${sB.applied} empty=${sB.emptyVisible} alert=${sB.alertVisible} cta=${sB.checkoutVisible} rows=${sB.rows.length}`, [shEmpty]);

  // TC-17 mobile layout
  if (isMobile()) {
    record('TC-17', 'Mobile: no horizontal overflow on the cart', s.overflowX <= 0, `scrollWidth - innerWidth = ${s.overflowX}px`, [sh1]);
  }

  // TC-18 not applied on other eWeb pages
  const other = [];
  for (const [name, u] of [['My Info', MY_INFO], ['Event Registration', R.EWEB + R.EVT]]) {
    await page.goto(u, { waitUntil: 'load', timeout: 120000 }).catch(() => {});
    await page.waitForTimeout(18000);
    const o2 = await page.evaluate(() => ({ cls: document.body.classList.contains('cre-t-38'), cart: !!document.querySelector('.cre-t-38-cart'), help: !!document.querySelector('.cre-t-38-help'), acct: (document.querySelector('.more-nav.desktopHide .dropdown > .dropdown-toggle') || {}).innerText }));
    other.push({ name, ...o2, shot: await shot(page, `v-other-${slug(name)}`) });
  }
  record('TC-18', 'Variation does not touch other eWeb pages (My Info, Event Registration)', other.every(o => !o.cls && !o.cart && !o.help),
    other.map(o => `${o.name}: class=${o.cls} cart=${o.cart} help=${o.help} acct="${(o.acct || '').trim()}"`).join(' ; '), other.map(o => o.shot));

  // TC-19 JS errors
  const errs = (s.errs || []).filter(e => /cre-t-38|crocdn/i.test(e));
  record('TC-19', 'No JS errors from cre-t-38', errs.length === 0, `all page errors: ${JSON.stringify((s.errs || []).slice(0, 5))}`);

  // Goals defined on the experiment (informational)
  await openCart(page);
  const goals = await page.evaluate(() => { const e = window._vwo_exp && window._vwo_exp[87]; const others = Object.keys(window._vwo_exp || {}).filter(k => k !== '87').map(k => k + '=' + (window._vwo_exp[k].name || '') + ' combo=' + window._vwo_exp[k].combination_chosen); return { goals: e ? Object.entries(e.goals || {}).map(([k, g]) => `${k}:${g.type}:${g.url || g.urlRegex || ''}`) : [], others }; });
  record('INFO-GOALS', 'VWO goals defined on exp 87', true, JSON.stringify(goals));
});

test('Control — cart unchanged', async ({ page }) => {
  test.setTimeout(600000);
  page.on('dialog', d => d.dismiss().catch(() => {}));
  if (!isMobile()) await page.setViewportSize({ width: 1440, height: 900 });
  await page.addInitScript({ content: PREP });
  await R.login(page, 'control');
  await R.addWebinar(page);
  const s = await state(page);
  const sh = await shot(page, 'c-cart', true);
  const o = s.oldVisible;
  record('TC-20', 'Control: original cart (grid, Cart Total, Discounts, Cancel + Check-Out, tab row, footer), no cre-t-38 markup', s.combo === '1' && !s.applied && o.grid && o.cancel && o.checkout && o.footer,
    `combo=${s.combo} applied=${s.applied} old=${JSON.stringify(o)}`, [sh]);
  const href = await page.$eval('a[title="Logged in Membership"]', a => a.getAttribute('href')).catch(() => null);
  record('TC-21', 'Control "Membership" link (what the variation button replicates) exists', !!href, `href=${href}`);
  if (!(await page.evaluate(() => window.__spy === 1))) throw new Error('checkout spy missing — refusing to click checkout');
  await page.evaluate(() => { window.__checkoutClicks = 0; });
  await page.click('#Bottom_4', { force: true }).catch(() => {});
  await page.waitForTimeout(800);
  record('TC-22', 'Checkout spy sanity: control Check-Out click is captured and cancelled', (await page.evaluate(() => window.__checkoutClicks)) === 1 && /AFPCOE|afpcoe/.test(page.url()), page.url().split('?')[1]);
  // clean up the session cart
  const rm = page.locator('#gridSubmitAppCart a.iconpro-remove').first();
  if (await rm.count()) { await rm.click().catch(() => {}); await page.waitForLoadState('load', { timeout: 120000 }).catch(() => {}); }
});

// SWF178 cross-browser core checks. Usage: node testing/swf178-recon/xb.js <chromium|firefox|webkit|msedge>
const pw = require('@playwright/test');
const fs = require('fs');
const OUT = 'qa-knowledge-base/travel-insurance-gurus/swf178-recon/';
const B = process.argv[2] || 'chromium';
const EXP = '100053199';
const arms = { control: '1000258187', v1: '1000258188' };
const Q = 'dest=France&dep=2027-01-03&ret=2027-01-16&state=CA&cost=15000&type=FLIGHT&paid=2026-11-25&dob=1991-01-01%2C1993-01-01';
const url = id => `https://www.travelfullyinsured.com/quote?step=select&${Q}&cro_mode=qa&_conv_eforce=${EXP}.${id}`;
const G2 = '[data-unique*="-Listing-Only"]:first-child:not([data-unique="outbound-partner-clicks-Faye-Listing-Only"]) [data-unique="outbound-partner-see-plans-button"]';
const devices = {
  desktop: { viewport: { width: 1440, height: 900 } },
  mobile: B === 'webkit' ? pw.devices['iPhone 12'] : B === 'firefox' ? { viewport: { width: 390, height: 844 } } : pw.devices['Pixel 5'],
};
const state = (page) => page.evaluate((G2) => {
  const items = [...document.querySelectorAll('[data-unique*="Listing-Only"]')].filter(e => e.offsetParent);
  const f = items[0];
  const t = document.querySelector('.cre-t-178-faye-first');
  return {
    first: f && f.getAttribute('data-unique').replace(/outbound-partner-clicks-|-Listing-Only/g, '') + ' ' + f.innerText.match(/\$[\d,]+\.\d\d/)?.[0],
    second: items[1] && items[1].getAttribute('data-unique').replace(/outbound-partner-clicks-|-Listing-Only/g, '') + ' ' + items[1].innerText.match(/\$[\d,]+\.\d\d/)?.[0],
    tagged: !!t, tagOnFirst: t === f,
    border: t ? getComputedStyle(t).borderTopWidth + ' ' + getComputedStyle(t).borderTopColor : null,
    before: t ? getComputedStyle(t, '::before').content : null,
    beforeTransform: t ? getComputedStyle(t, '::before').textTransform : null,
    g2: document.querySelectorAll(G2).length,
  };
}, G2);

(async () => {
  const launcher = B === 'msedge' ? pw.chromium : pw[B];
  const browser = await launcher.launch(B === 'msedge' ? { channel: 'msedge' } : {});
  const res = [];
  const check = (arm, dev, name, ok, actual) => res.push({ browser: B, arm, dev, name, pass: !!ok, actual });
  for (const [arm, id] of Object.entries(arms)) {
    for (const [dev, opts] of Object.entries(devices)) {
      const ctx = await browser.newContext({ ...opts });
      const page = await ctx.newPage();
      const errs = []; page.on('pageerror', e => errs.push(e.message.slice(0, 120)));
      try {
        await page.goto(url(id), { waitUntil: 'domcontentloaded', timeout: 60000 });
        await page.waitForSelector('[data-unique*="Listing-Only"]', { timeout: 30000 });
        await page.waitForTimeout(5000);
        let s = await state(page);
        if (arm === 'v1') {
          check(arm, dev, 'Lowest-priced Faye ($563.20) is #1', /^Faye \$563\.20/.test(s.first), s.first);
          check(arm, dev, 'Original #1 (AXA $131.08) is now #2', /^AXA \$131\.08/.test(s.second || ''), s.second);
          check(arm, dev, 'Tag + outline on #1 card only', s.tagged && s.tagOnFirst, s.tagged);
          check(arm, dev, 'Outline 2px rgb(255,139,0)', s.border === '2px rgb(255, 139, 0)', s.border);
          check(arm, dev, 'Tag text "Highest-Rated Provider" uppercase', s.before === '"Highest-Rated Provider"' && s.beforeTransform === 'uppercase', s.before + ' ' + s.beforeTransform);
          check(arm, dev, 'Goal 100038508 selector matches the #1 non-Faye listing', s.g2 > 0, 'matches=' + s.g2);
        } else {
          check(arm, dev, 'Control unchanged: AXA $131.08 #1, no tag', /^AXA \$131\.08/.test(s.first) && !s.tagged, s.first + ' tagged=' + s.tagged);
          check(arm, dev, 'Goal 100038508 selector matches #1 listing', s.g2 > 0, 'matches=' + s.g2);
          check(arm, dev, 'Goal 100038507 selector exists for Faye listing', s.tagged, 'cre-t-178-faye-first count=' + (s.tagged ? 1 : 0));
        }
        await page.screenshot({ path: OUT + `xb-${B}-${arm}-${dev}.png` });
        if (arm === 'v1') {
          const trig = page.locator('button[data-slot="select-trigger"]:visible').first();
          await trig.click(); await page.waitForTimeout(700);
          await page.locator('[role="option"]').filter({ hasText: /High to Low|Highest/ }).first().click();
          await page.waitForTimeout(3000);
          s = await state(page);
          check(arm, dev, 'High to Low sort: tag/outline removed', !s.tagged, s.first + ' tagged=' + s.tagged);
          await trig.click(); await page.waitForTimeout(700);
          await page.locator('[role="option"]').filter({ hasText: /Low to High|Lowest Price/ }).first().click();
          await page.waitForTimeout(3000);
          s = await state(page);
          check(arm, dev, 'Back to Low to High: Faye re-elevated + tagged', /^Faye \$563\.20/.test(s.first) && s.tagOnFirst, s.first);
        }
        check(arm, dev, 'No JS page errors', errs.length === 0, errs.join(' | ') || 'none');
      } catch (e) { check(arm, dev, 'run', false, e.message.slice(0, 150)); }
      await ctx.close();
    }
  }
  await browser.close();
  fs.writeFileSync(OUT + `xb-${B}.json`, JSON.stringify(res, null, 2));
  for (const r of res) console.log((r.pass ? 'PASS ' : 'FAIL ') + `${r.arm}/${r.dev} ${r.name} -> ${r.actual}`);
  console.log(`${B}: ${res.filter(r => r.pass).length}/${res.length}`);
})();

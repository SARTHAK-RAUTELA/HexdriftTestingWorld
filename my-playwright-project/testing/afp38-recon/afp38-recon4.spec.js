// AFP38 recon 4: walk the webinar registration flow step by step, dumping visible controls. Clicks only non-payment steps
// named in AFP38_STEPS (comma list of exact button/link texts). Refuses anything matching FORBIDDEN.
const { test } = require('@playwright/test');
const fs = require('fs'); const path = require('path');
const R = require('./afp38-shared');
const EVT = 'DynamicPage.aspx?Reg_evt_key=49f7d1b3-854f-4419-a760-9122ddce59b5&WebCode=EvtRedirector&courseId=5297190';
const dump = (page) => page.evaluate(() => [...document.querySelectorAll('input:not([type=hidden]),button,a,select')].filter(e => e.offsetParent && !e.closest('footer,.footer-content')).map(e => `${e.tagName}#${e.id}[${e.type || ''}] ${(e.value || e.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 50)}${e.checked ? ' (checked)' : ''}`).slice(0, 80));
test('recon4', async ({ page }) => {
  test.setTimeout(400000);
  await page.setViewportSize({ width: 1440, height: 900 });
  await R.login(page, 'control');
  await page.goto(R.EWEB + EVT, { waitUntil: 'load', timeout: 90000 }); await page.waitForTimeout(8000);
  const log = [];
  const steps = (process.env.AFP38_STEPS || '').split(',').filter(Boolean);
  for (let i = 0; i <= steps.length; i++) {
    await page.screenshot({ path: path.join(__dirname, `flow-${i}.png`), fullPage: true });
    log.push({ i, url: page.url(), title: await page.title(), controls: await dump(page) });
    if (i === steps.length) break;
    const s = steps[i];
    if (R.FORBIDDEN.test(s)) throw new Error('refusing forbidden step ' + s);
    if (s.startsWith('check:')) { await page.locator(s.slice(6)).first().check({ force: true }); await page.waitForTimeout(3000); continue; }
    const el = page.locator(`input[value="${s}"], button:text-is("${s}"), a:text-is("${s}")`).first();
    await Promise.all([page.waitForLoadState('domcontentloaded').catch(() => {}), el.click()]); await page.waitForLoadState('load', { timeout: 90000 }).catch(() => {});
    await page.waitForTimeout(6000);
  }
  fs.writeFileSync(path.join(__dirname, 'flow.json'), JSON.stringify(log, null, 1));
});

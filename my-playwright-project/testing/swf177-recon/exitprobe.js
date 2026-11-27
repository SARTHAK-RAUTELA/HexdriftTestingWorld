// SWF177: trigger exit intent, list newly visible overlays.
const { chromium } = require('playwright');
const path = require('path');
const ARMS = { control: '1000258160', v1: '1000258161', v2: '1000258162', v3: '1000258163' };
const p = process.env.P || '/';
(async () => {
  const b = await chromium.launch();
  for (const arm of (process.env.ARMS || 'control,v1,v2,v3').split(',')) {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(`https://petinsurancegurus.com${p}?cro_mode=qa&_conv_eforce=100053185.${ARMS[arm]}`, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(12000);
    const snap = () => page.evaluate(() => [...document.querySelectorAll('body *')].filter(e => {
      const s = getComputedStyle(e); return (s.position === 'fixed') && s.display !== 'none' && s.visibility !== 'hidden' && +s.opacity > 0 && e.getBoundingClientRect().width > 200 && e.getBoundingClientRect().height > 150;
    }).map(e => `${e.tagName}#${e.id}.${String(e.className).slice(0, 80)}`));
    const before = await snap();
    await page.mouse.move(700, 400); await page.mouse.move(700, 100, { steps: 5 }); await page.mouse.move(700, 2, { steps: 3 });
    await page.evaluate(() => { const ev = new MouseEvent('mouseout', { bubbles: true, clientY: -5, relatedTarget: null }); document.dispatchEvent(ev); document.documentElement.dispatchEvent(ev);
      document.dispatchEvent(new MouseEvent('mouseleave', { bubbles: false, clientY: -5 })); });
    await page.waitForTimeout(2500);
    const after = await snap();
    const modalNodes = await page.evaluate(() => [...document.querySelectorAll('[class*="exit" i],[id*="exit" i],[class*="modal" i],[id*="modal" i],[class*="popup" i]')].map(e => `${e.tagName}#${e.id}.${String(e.className).slice(0, 60)} disp=${getComputedStyle(e).display}`).slice(0, 25));
    console.log(`== ${arm} ${p}\n before: ${JSON.stringify(before)}\n after: ${JSON.stringify(after)}\n modal-ish: ${JSON.stringify(modalNodes)}`);
    await page.screenshot({ path: path.join(__dirname, 'out', `exit-${arm}.png`) });
    await ctx.close();
  }
  await b.close();
})();

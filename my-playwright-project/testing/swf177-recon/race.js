// SWF177 race probe: N loads per arm on one page; timeline of card-1 state + node replacement.
const { chromium, webkit, devices } = require('playwright');
const BASE = 'https://petinsurancegurus.com';
const ARMS = { v1: '1000258161', v2: '1000258162', v3: '1000258163' };
const [, , arm = 'v1', p = '/', n = '4', eng = 'chromium', dev = ''] = process.argv;

(async () => {
  const browser = await (eng === 'webkit' ? webkit : chromium).launch();
  for (let i = 0; i < +n; i++) {
    const ctx = await browser.newContext(dev ? devices[dev] : { viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(`${BASE}${p}?cro_mode=qa&_conv_eforce=100053185.${ARMS[arm]}&r=${Date.now()}`, { waitUntil: 'domcontentloaded', timeout: 60000 });
    const t0 = Date.now();
    const line = [];
    await page.evaluate(() => { window.__replaced = 0; });
    for (const t of [3, 6, 10, 15, 22, 30]) {
      await page.waitForTimeout(Math.max(0, t * 1000 - (Date.now() - t0)));
      const s = await page.evaluate(() => {
        const c = document.querySelector('.plan-repeater[data-unique="comparison-table"] > [data-unique^="outbound-partner-clicks-"]:not(.best-overall-container)');
        if (!c) return 'none';
        const fresh = !c.__tag; if (fresh) { if (window.__seen) window.__replaced++; c.__tag = 1; window.__seen = 1; }
        const du = (c.getAttribute('data-unique') || '').replace(/outbound-partner-clicks-|-Listing-Only/g, '');
        return `${du}${c.querySelector('.cre-t-177-score-desktop') ? '+clone' : ''}${fresh ? '*' : ''}[${(c.querySelector('.plan-number') || {}).textContent}] cls:${document.body.classList.contains('cre-t-177') ? 'Y' : 'n'} 143:${!!c.querySelector('.cre-t-143-discounted-price')} 173:${document.body.classList.contains('SWF173')}`;
      });
      line.push(`${t}s ${s}`);
    }
    const rep = await page.evaluate(() => window.__replaced);
    console.log(`#${i} replaced=${rep} | ` + line.join(' | '));
    await ctx.close();
  }
  await browser.close();
})();

// SWF177: 100ms timeline from page start; print only state changes. Stops after first failing load.
const { chromium } = require('playwright');
const [, , arm = '1000258162', p = '/', n = '8'] = process.argv;
(async () => {
  const b = await chromium.launch();
  for (let i = 0; i < +n; i++) {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
    await ctx.addInitScript(() => {
      window.__tl = []; let last = ''; let id = 0; const t0 = performance.now();
      const iv = setInterval(() => {
        const rep = document.querySelector('.plan-repeater[data-unique="comparison-table"]');
        const slots = rep ? [...rep.children].filter(n => (n.getAttribute('data-unique') || '').startsWith('outbound-partner-clicks-') && !n.querySelector('.best-overall-bubble')) : [];
        const c = slots[0];
        if (rep && !rep.__id) rep.__id = ++id;
        if (c && !c.__id) c.__id = ++id;
        const s = `rep#${rep ? rep.__id : '-'} n=${slots.length} c1#${c ? c.__id : '-'}:${c ? (c.getAttribute('data-unique') || '').replace(/outbound-partner-clicks-|-Listing-Only/g, '') : ''} clone=${!!document.querySelector('.cre-t-177-score-desktop')} sm=${(document.querySelector('.oxy-read-more-link') || {}).textContent || '-'} cls=${!!(document.body && document.body.classList.contains('cre-t-177'))} L=${!!window.cre_177_listenerAdded}`;
        if (s !== last) { window.__tl.push(Math.round(performance.now() - t0) + 'ms ' + s); last = s; }
      }, 100);
      setTimeout(() => clearInterval(iv), 25000);
    });
    const page = await ctx.newPage();
    await page.goto(`https://petinsurancegurus.com${p}?cro_mode=qa&_conv_eforce=100053185.${arm}&r=${Date.now()}`, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(24000);
    const tl = await page.evaluate(() => window.__tl);
    const fail = !tl[tl.length - 1].includes('clone=true');
    console.log(`#${i} ${fail ? 'FAIL' : 'OK'}\n  ` + tl.join('\n  '));
    await ctx.close();
    if (fail) break;
  }
  await b.close();
})();

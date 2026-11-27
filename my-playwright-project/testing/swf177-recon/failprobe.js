// SWF177: repeat loads until card 1 is not swapped, then dump diagnostics.
const { chromium } = require('playwright');
const [, , arm = '1000258161', p = '/', n = '8'] = process.argv;
(async () => {
  const b = await chromium.launch();
  for (let i = 0; i < +n; i++) {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    const logs = [];
    page.on('pageerror', e => logs.push('ERR ' + e.message));
    page.on('console', m => { if (/177|error/i.test(m.text())) logs.push(m.type() + ' ' + m.text().slice(0, 200)); });
    const t0 = Date.now(); let tRep = null, tCls = null;
    await page.exposeFunction('__mark', (k) => { if (k === 'rep' && tRep === null) tRep = Date.now() - t0; if (k === 'cls' && tCls === null) tCls = Date.now() - t0; });
    await page.addInitScript(() => {
      const iv = setInterval(() => {
        if (document.querySelector('.plan-repeater[data-unique="comparison-table"]')) window.__mark('rep');
        if (document.body && document.body.classList.contains('cre-t-177')) { window.__mark('cls'); }
      }, 20);
      setTimeout(() => clearInterval(iv), 30000);
    });
    await page.goto(`https://petinsurancegurus.com${p}?cro_mode=qa&_conv_eforce=100053185.${arm}&r=${Date.now()}`, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(20000);
    const d = await page.evaluate(() => {
      const reps = [...document.querySelectorAll('.plan-repeater[data-unique="comparison-table"]')];
      const slots = reps.flatMap(r => [...r.children].filter(n => (n.getAttribute('data-unique') || '').startsWith('outbound-partner-clicks-')));
      return {
        reps: reps.length, listener: !!window.cre_177_listenerAdded,
        order: slots.map(s => (s.getAttribute('data-unique') || '').replace(/outbound-partner-clicks-|-Listing-Only/g, '') + ':' + ((s.querySelector('.plan-number') || {}).textContent || '')).join(' '),
        clone: !!document.querySelector('.cre-t-177-score-desktop'),
        showMore: (document.querySelector('.oxy-read-more-link') || {}).textContent,
        body: document.body.className,
      };
    });
    const ok = /^Spot|^Lemonade/.test(d.order) && (arm === '1000258162' ? d.clone : d.order.startsWith('Spot'));
    console.log(`#${i} ${ok ? 'OK ' : 'FAIL'} repAt=${tRep} clsAt=${tCls} ${JSON.stringify(d)} ${logs.join(' || ')}`);
    await ctx.close();
  }
  await b.close();
})();

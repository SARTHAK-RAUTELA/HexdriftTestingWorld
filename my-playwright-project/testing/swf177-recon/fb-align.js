// SWF177 feedback: score badge vs VIEW PLANS centre, widths, vertical centring per card (V2)
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  for (const w of [1280, 1366, 1536, 1920]) {
    const page = await b.newPage({ viewport: { width: w, height: 900 } });
    await page.goto('https://petinsurancegurus.com/?cro_mode=qa&_conv_eforce=100053185.1000258162', { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForSelector('.plan-box', { state: 'attached', timeout: 60000 }); await page.waitForTimeout(12000);
    const g = await page.evaluate(() => {
      const vis = e => e && e.offsetWidth > 0 && e.offsetHeight > 0;
      const cards = [...document.querySelectorAll('.plan-repeater[data-unique="comparison-table"] > [data-unique^="outbound-partner-clicks-"]')].filter(vis).slice(0, 3);
      return cards.map(c => {
        const btn = [...c.querySelectorAll('.see-plans-button')].find(vis);
        const lbl = [...c.querySelectorAll('*')].filter(e => vis(e) && /^Pet Insurance Gurus Score$/i.test(e.textContent.trim())).pop();
        const sc = lbl && lbl.parentElement; const S = sc.getBoundingClientRect(), T = btn.getBoundingClientRect();
        const guar = [...c.querySelectorAll('*')].filter(e => vis(e) && /Money-Back Guarantee/i.test(e.textContent)).pop().getBoundingClientRect();
        const box = (c.querySelector('.plan-box') || c).getBoundingClientRect();
        const bar = [...c.querySelectorAll('*')].find(e => vis(e) && /people ranked|Visa/i.test(e.textContent) && e.getBoundingClientRect().height < 70);
        const bottom = bar ? bar.getBoundingClientRect().top : box.bottom;
        const desc = c.querySelector('.plan-description-container').getBoundingClientRect();
        return { card: Math.round(box.width), descW: Math.round(desc.width), btnW: Math.round(T.width),
          scoreCx_minus_btnCx: Math.round((S.left + S.width / 2) - (T.left + T.width / 2)),
          spaceAbove: Math.round(S.top - box.top), spaceBelow: Math.round(bottom - guar.bottom) };
      });
    });
    console.log(w, JSON.stringify(g));
    await page.close();
  }
  await b.close();
})();

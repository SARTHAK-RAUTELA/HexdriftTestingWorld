// SWF177: card-1 column geometry per arm (desktop 1440 + 1024 + 820).
const { chromium } = require('playwright');
const ARMS = { control: '1000258160', v2: '1000258162', v3: '1000258163' };
(async () => {
  const b = await chromium.launch();
  for (const w of [1440, 1024]) for (const arm of Object.keys(ARMS)) {
    const ctx = await b.newContext({ viewport: { width: w, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(`https://petinsurancegurus.com/?cro_mode=qa&_conv_eforce=100053185.${ARMS[arm]}`, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForSelector('.plan-box', { state: 'attached', timeout: 60000 }); await page.waitForTimeout(17000);
    const g = await page.evaluate(() => {
      const c = document.querySelector('.plan-repeater[data-unique="comparison-table"] > [data-unique^="outbound-partner-clicks-"]');
      const box = c.querySelector('.plan-box') || c;
      const r = e => { if (!e) return null; const q = e.getBoundingClientRect(); return { x: Math.round(q.left), w: Math.round(q.width), top: Math.round(q.top), h: Math.round(q.height) }; };
      const btn = c.querySelector('.see-plans-button');
      const right = btn && btn.closest('.plan-col-2 > *, .ct-div-block');
      const score = [...c.querySelectorAll('.cre-t-177-score-desktop, .score, .scorecard')].find(e => getComputedStyle(e).display !== 'none');
      const col2 = c.querySelector('.plan-col-2');
      const gb = c.querySelector('.plan-button-container') || btn.parentElement;
      // vertical centre of [score..guarantee] group vs card content area
      const grp = [score, btn, c.querySelector('.plan-button-container .ct-text-block, .money-back, .guarantee')].filter(Boolean).map(e => e.getBoundingClientRect());
      const gTop = Math.min(...grp.map(q => q.top)), gBot = Math.max(...grp.map(q => q.bottom));
      const cr = (c.querySelector('.plan-columns') || col2 && col2.parentElement || box).getBoundingClientRect();
      return {
        card: r(box), col1: r(c.querySelector('.plan-col-1')), col2: r(col2), desc: r(c.querySelector('.plan-description-container')),
        logo: r(c.querySelector('.provider-logo')), score: r(score), scoreCls: score && score.className, btn: r(btn), btnWrap: r(gb),
        groupCentreOff: Math.round(((gTop + gBot) / 2) - ((cr.top + cr.bottom) / 2)),
        descText: getComputedStyle(c.querySelector('.plan-description-container li') || c).fontSize,
      };
    });
    console.log(w, arm, JSON.stringify(g));
    await page.locator('.plan-repeater[data-unique="comparison-table"] > [data-unique^="outbound-partner-clicks-"]').first().screenshot({ path: `testing/swf177-recon/out/layout-${arm}-${w}.png` });
    await ctx.close();
  }
  await b.close();
})();

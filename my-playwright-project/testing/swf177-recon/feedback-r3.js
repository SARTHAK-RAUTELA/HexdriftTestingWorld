// SWF177 client feedback check (2026-12-01): gap above #1, card white space,
// score/button alignment + button width, vertical centring, mobile logo→copy margin.
const { chromium } = require('playwright');
const ARMS = { control: '1000258160', v2: '1000258162', v3: '1000258163' };
const VIEWS = [{ n: 'desk1440', w: 1440, h: 900 }, { n: 'desk1024', w: 1024, h: 900 }, { n: 'mob390', w: 390, h: 844, mobile: true }];
(async () => {
  const b = await chromium.launch();
  for (const v of VIEWS) for (const arm of Object.keys(ARMS)) {
    const ctx = await b.newContext({ viewport: { width: v.w, height: v.h }, isMobile: !!v.mobile, hasTouch: !!v.mobile, deviceScaleFactor: v.mobile ? 2 : 1 });
    const page = await ctx.newPage();
    await page.goto(`https://petinsurancegurus.com/?cro_mode=qa&_conv_eforce=100053185.${ARMS[arm]}`, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForSelector('.plan-box', { state: 'attached', timeout: 60000 }); await page.waitForTimeout(12000);
    const g = await page.evaluate(() => {
      const vis = e => e && e.offsetWidth > 0 && e.offsetHeight > 0 && getComputedStyle(e).visibility !== 'hidden';
      const r = e => { if (!vis(e)) return null; const q = e.getBoundingClientRect(); return { x: Math.round(q.left), y: Math.round(q.top + scrollY), w: Math.round(q.width), h: Math.round(q.height), cx: Math.round(q.left + q.width / 2), b: Math.round(q.bottom + scrollY) }; };
      const rep = document.querySelector('.plan-repeater[data-unique="comparison-table"]');
      const cards = [...rep.querySelectorAll(':scope > [data-unique^="outbound-partner-clicks-"]')].filter(vis).slice(0, 3);
      const firstCardTop = cards[0].getBoundingClientRect().top + scrollY;
      const quote = [...document.querySelectorAll('blockquote, [class*=quote], [class*=testimonial]')].filter(vis)
        .map(e => ({ e, bt: e.getBoundingClientRect().bottom + scrollY })).filter(o => o.bt <= firstCardTop).sort((a, z) => z.bt - a.bt)[0];
      return {
        gapQuoteToCard1: quote ? Math.round(firstCardTop - quote.bt) : null, quoteCls: quote && quote.e.className.toString().slice(0, 60),
        cards: cards.map(c => {
          const box = c.querySelector('.plan-box') || c;
          const btn = [...c.querySelectorAll('.see-plans-button')].find(vis);
          const score = [...c.querySelectorAll('.cre-t-177-score-desktop, .cre-t-177-score, .score, .scorecard, [class*=score]')].find(e => vis(e) && /Score/i.test(e.textContent) && e.textContent.length < 90);
          const guar = [...c.querySelectorAll('*')].find(e => vis(e) && /Money-Back Guarantee/i.test(e.textContent) && e.children.length <= 2);
          const desc = [...c.querySelectorAll('.plan-description-container, ul, .cre-t-177-mobile-copy, [class*=mobile-copy]')].find(vis);
          const logo = [...c.querySelectorAll('.provider-logo, img')].find(vis);
          const B = box.getBoundingClientRect();
          const grp = [score, btn, guar].filter(vis).map(e => e.getBoundingClientRect());
          const gTop = Math.min(...grp.map(q => q.top)), gBot = Math.max(...grp.map(q => q.bottom));
          const L = logo && logo.getBoundingClientRect(), D = desc && desc.getBoundingClientRect();
          const S = score && score.getBoundingClientRect(), T = btn && btn.getBoundingClientRect();
          return {
            card: r(box), logo: r(logo), desc: r(desc), score: r(score), btn: r(btn),
            scoreVsBtnCx: S && T ? Math.round((S.left + S.width / 2) - (T.left + T.width / 2)) : null,
            groupTopPad: Math.round(gTop - B.top), groupBotPad: Math.round(B.bottom - gBot),
            logoRightToDesc: L && D ? Math.round(D.left - L.right) : null,
            logoBottomToDesc: L && D ? Math.round(D.top - L.bottom) : null,
          };
        }),
      };
    });
    console.log(v.n, arm, JSON.stringify(g));
    await page.locator('.plan-repeater[data-unique="comparison-table"] > [data-unique^="outbound-partner-clicks-"]').first().screenshot({ path: `swf177-recon/out/fb-${arm}-${v.n}.png` }).catch(() => {});
    await ctx.close();
  }
  await b.close();
})();

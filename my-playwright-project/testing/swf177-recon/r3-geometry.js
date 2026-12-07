// SWF177 R3 (2026-12-01): client feedback geometry vs wireframe, control/V2/V3, desktop widths + mobile
const { chromium } = require('playwright');
const fs = require('fs');
const ARMS = { control: '1000258160', v2: '1000258162', v3: '1000258163' };
const VIEWS = [[1920, 0], [1536, 0], [1440, 0], [1280, 0], [1024, 0], [390, 1]];
(async () => {
  const b = await chromium.launch(); const out = {};
  for (const [w, mob] of VIEWS) for (const [arm, id] of Object.entries(ARMS)) {
    const ctx = await b.newContext({ viewport: { width: w, height: 900 }, isMobile: !!mob, hasTouch: !!mob, deviceScaleFactor: mob ? 2 : 1 });
    const page = await ctx.newPage();
    const resp = await page.goto(`https://petinsurancegurus.com/?cro_mode=qa&_conv_eforce=100053185.${id}`, { waitUntil: 'domcontentloaded', timeout: 60000 });
    if (resp.status() === 403) { console.log('CLOUDFLARE 403 — stop'); process.exit(2); }
    await page.waitForSelector('.plan-box', { state: 'attached', timeout: 60000 }); await page.waitForTimeout(9000);
    const g = await page.evaluate(() => {
      const vis = e => e && e.offsetWidth > 0 && e.offsetHeight > 0 && getComputedStyle(e).visibility !== 'hidden';
      const R = e => e.getBoundingClientRect();
      const cards = [...document.querySelectorAll('.plan-repeater[data-unique="comparison-table"] > [data-unique^="outbound-partner-clicks-"]')].filter(vis).slice(0, 3);
      const quote = [...document.querySelectorAll('.quote-container')].find(vis);
      return {
        gap: quote ? Math.round(R(cards[0]).top - R(quote).bottom) : null,
        cards: cards.map(c => {
          const box = R(c.querySelector('.plan-box') || c);
          const btn = [...c.querySelectorAll('.see-plans-button')].find(vis);
          const lbl = [...c.querySelectorAll('*')].filter(e => vis(e) && /^Pet Insurance Gurus Score$/i.test(e.textContent.trim())).pop();
          const sc = lbl && lbl.parentElement;
          const guar = [...c.querySelectorAll('*')].filter(e => vis(e) && /Money-Back Guarantee/i.test(e.textContent) && e.children.length <= 3).pop();
          const bar = [...c.querySelectorAll('*')].find(e => vis(e) && /people ranked|Visa|rated/i.test(e.textContent) && R(e).height < 80 && R(e).width > box.width * 0.8);
          const contentBottom = bar ? R(bar).top : box.bottom;
          const desc = [...c.querySelectorAll('.plan-description-container')].find(vis);
          const logo = [...c.querySelectorAll('.provider-logo, .plan-col-1 img')].find(vis);
          const copy = [...c.querySelectorAll('[class*="cre-t-177"]')].find(e => vis(e) && /first|bullet|copy|mobile/i.test(e.className) && e.textContent.trim().length > 20);
          const S = sc && R(sc), T = btn && R(btn), G = guar && R(guar), D = desc && R(desc), L = logo && R(logo);
          return {
            W: Math.round(box.width),
            logoColRightToDesc: L && D ? Math.round(D.left - L.right) : null,
            descPct: D ? Math.round(D.width / box.width * 100) : null, descW: D ? Math.round(D.width) : null,
            btnW: T ? Math.round(T.width) : null, btnPct: T ? Math.round(T.width / box.width * 100) : null,
            scoreVsBtn: S && T ? Math.round((S.left + S.width / 2) - (T.left + T.width / 2)) : null,
            above: S ? Math.round(S.top - box.top) : null, below: G ? Math.round(contentBottom - G.bottom) : null,
            mobLogoToCopy: copy && sc ? Math.round(R(copy).top - Math.max(R(sc).bottom, L ? L.bottom : 0)) : null,
          };
        }),
      };
    });
    out[`${w}/${arm}`] = g;
    console.log(w, arm.padEnd(7), 'gap', g.gap, g.cards.map(c => JSON.stringify(c)).join(' '));
    const first = page.locator('.plan-repeater[data-unique="comparison-table"] > [data-unique^="outbound-partner-clicks-"]').first();
    await first.scrollIntoViewIfNeeded().catch(() => {});
    if (arm !== 'control') {
      const bb = await page.locator('.quote-container').first().boundingBox();
      const sy = await page.evaluate(() => scrollY);
      await page.screenshot({ path: `swf177-recon/out/r3/${arm}-${w}.png`, clip: { x: 0, y: Math.max(0, bb.y + sy - 20), width: w, height: mob ? 1500 : 1100 }, fullPage: true, timeout: 60000 }).catch(e => console.log('shot', e.message.slice(0, 60)));
    }
    await ctx.close();
  }
  fs.writeFileSync('swf177-recon/out/r3/geometry.json', JSON.stringify(out, null, 1));
  await b.close();
})();

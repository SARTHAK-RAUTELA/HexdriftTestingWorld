// AUK22 recon: node testing/auk22-recon/recon.js [variation|control] [width] [height]
// Saves the Convert bundle, logs the section order, and tracks where the Buy Box sits while scrolling down and back up.
const { chromium } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const arm = process.argv[2] || 'variation';
const W = +(process.argv[3] || 1440), H = +(process.argv[4] || 900);
const URLS = {
  control: 'https://www.auk.com/?cro_mode=qa&_conv_eforce=100053237.1000258262',
  variation: 'https://www.auk.com/?cro_mode=qa&_conv_eforce=100053237.1000258263',
};
const OUT = __dirname;
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: W, height: H } });
  await ctx.route(/\.mp4(\?|$)/, r => r.abort());
  let bundleSaved = false;
  ctx.on('response', async res => {
    if (!bundleSaved && /convertexperiments\.com\/v1\/js\//.test(res.url())) {
      bundleSaved = true;
      try { fs.writeFileSync(path.join(OUT, 'convert-bundle.js'), await res.text()); } catch (e) {}
    }
  });
  await ctx.addInitScript(() => {
    window.__moves = []; let last = null;
    const tick = () => { const el = document.elementFromPoint(innerWidth / 2, innerHeight / 2); last = el ? { el, top: el.getBoundingClientRect().top, y: scrollY } : null; requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
    new MutationObserver(ms => {
      const moved = ms.some(m => [...m.addedNodes].some(n => n.classList && n.classList.contains('ProductBlock')));
      if (!moved) return;
      const ps = document.querySelector('.shopify-section.ProductBlock');
      const jump = last && last.el.isConnected ? Math.round(last.el.getBoundingClientRect().top - last.top) : null;
      window.__moves.push({ to: ps.classList.contains('cre-t-22-auk-at-top') ? 'TOP' : 'HOME', yBefore: last && Math.round(last.y), yAfter: Math.round(scrollY), visibleJumpPx: jump, centerEl: last && last.el.className && String(last.el.className).slice(0, 40) });
    }).observe(document, { childList: true, subtree: true });
  });
  const page = await ctx.newPage();
  const logs = [];
  page.on('pageerror', e => logs.push('PAGEERROR: ' + e.message));
  await page.goto('https://www.auk.com/?country=US', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForTimeout(3000);
  await page.goto(URLS[arm], { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForTimeout(8000);
  const state = () => page.evaluate(() => {
    const ps = document.querySelector('.shopify-section.ProductBlock');
    const tgt = document.querySelector('.shopify-section.SeedsSlider');
    const tc = document.querySelector('.shopify-section.SeedsSlider > section');
    const blk = document.querySelector('#auk-mini-2');
    const pr = blk ? blk.getBoundingClientRect() : null;
    return {
      y: Math.round(scrollY), docH: document.documentElement.scrollHeight,
      atTop: !!(ps && tgt && ps.nextElementSibling === tgt), cls: ps && ps.className,
      tgtTop: tc ? Math.round(tc.getBoundingClientRect().top) : null,
      blockTop: pr ? Math.round(pr.top) : null, blockH: pr ? Math.round(pr.height) : null,
      body22: document.body.classList.contains('cre-t-22-auk'),
      markers: document.querySelectorAll('.cre-t-22-auk-home-marker').length,
    };
  });
  console.log('INIT', JSON.stringify(await state()));
  console.log('SECTIONS', JSON.stringify(await page.evaluate(() => [...document.querySelectorAll('.shopify-section, .cre-t-22-auk-home-marker')].map(s => (s.className || '').replace('shopify-section', '').trim() + ':' + Math.round(s.getBoundingClientRect().top + scrollY)))));
  console.log('CONVERT', JSON.stringify(await page.evaluate(() => ({ hist: window.convert && window.convert.historicalData && window.convert.historicalData.experiences && window.convert.historicalData.experiences['100053237'], cur: window.convert && window.convert.currentData && Object.keys(window.convert.currentData.experiences || {}) }))));
  await page.screenshot({ path: path.join(OUT, `${arm}_${W}_top.png`) });
  const track = [];
  const docH = (await state()).docH;
  for (let y = 0; y < docH; y += 300) {
    await page.evaluate(v => window.scrollTo({ top: v, behavior: 'instant' }), y);
    await page.waitForTimeout(200);
    const s = await state();
    track.push(`${y}->${s.y} top=${s.atTop ? 1 : 0} tgt=${s.tgtTop} blk=${s.blockTop}`);
  }
  for (let y = docH; y >= 0; y -= 300) {
    await page.evaluate(v => window.scrollTo({ top: v, behavior: 'instant' }), y);
    await page.waitForTimeout(200);
    const s = await state();
    track.push(`UP ${y}->${s.y} top=${s.atTop ? 1 : 0} tgt=${s.tgtTop} blk=${s.blockTop}`);
  }
  fs.writeFileSync(path.join(OUT, `${arm}_${W}_track.txt`), track.join('\n'));
  console.log('TRACK lines', track.length);
  console.log('MOVES', JSON.stringify(await page.evaluate(() => window.__moves)));
  console.log('LOGS', logs.join('\n'));
  await browser.close();
})();

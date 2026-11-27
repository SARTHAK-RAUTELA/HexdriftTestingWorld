// SWF177: click #1 + Best Overall CTA/logo; capture outbound URL, _conv_q, dataLayer, gtag/ga beacons.
const { chromium } = require('playwright');
const ARMS = { control: '1000258160', v1: '1000258161', v2: '1000258162', v3: '1000258163' };
const p = process.env.P || '/';
(async () => {
  const b = await chromium.launch();
  for (const arm of (process.env.ARMS || 'control,v1,v3').split(',')) for (const target of ['first-cta', 'first-logo', 'best-cta']) {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
    const out = []; const beacons = [];
    await ctx.route(/go\.petinsurancegurus\.com/, r => { out.push(r.request().url()); r.fulfill({ status: 200, body: 'stub' }); });
    const page = await ctx.newPage();
    page.on('request', r => { const u = r.url(); if (/collect|convertexperiments|metrics\.|\/g\/collect|analytics/i.test(u) && r.method() !== 'OPTIONS') beacons.push(u.replace(/^https?:\/\//, '').slice(0, 160)); });
    ctx.on('page', np => np.on('request', r => { if (/go\.petinsurancegurus/.test(r.url())) out.push('newtab:' + r.url()); }));
    await page.goto(`https://petinsurancegurus.com${p}?cro_mode=qa&_conv_eforce=100053185.${ARMS[arm]}`, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForSelector('.plan-box', { state: 'attached', timeout: 60000 }); await page.waitForTimeout(18000);
    const info = await page.evaluate((target) => {
      window._conv_q = window._conv_q || []; window.__cq0 = window._conv_q.length; window.__dl0 = (window.dataLayer || []).length;
      const first = document.querySelector('.plan-repeater[data-unique="comparison-table"] > [data-unique^="outbound-partner-clicks-"]:not(.best-overall-container)');
      const best = document.querySelector('[data-unique="best-overall"] > [data-unique^="outbound-partner-clicks-"]') || document.querySelector('.plan-repeater[data-unique="comparison-table"] > [data-unique^="outbound-partner-clicks-"]:has(.best-overall-bubble)');
      const card = target.startsWith('best') ? best : first;
      const el = target.endsWith('logo') ? card.querySelector('.provider-link') : card.querySelector('.see-plans-button');
      el.setAttribute('data-swf177-target', '1');
      return { du: card.getAttribute('data-unique'), href: el.getAttribute('href'), tgt: el.getAttribute('target'), onclick: !!el.onclick, cls: el.className };
    }, target);
    beacons.length = 0;
    await page.locator('[data-swf177-target]').scrollIntoViewIfNeeded();
    await page.locator('[data-swf177-target]').click({ timeout: 10000 }).catch(e => out.push('clickErr ' + e.message.split('\n')[0]));
    await page.waitForTimeout(3000);
    const ev = await page.evaluate(() => ({
      conv: (window._conv_q || []).slice(window.__cq0 || 0).map(x => JSON.stringify(x).slice(0, 150)),
      dl: (window.dataLayer || []).slice(window.__dl0 || 0).map(x => JSON.stringify(x).slice(0, 200)),
    })).catch(() => ({ conv: ['(page navigated)'], dl: [] }));
    console.log(`== ${arm} ${p} ${target} du=${info.du} href=${info.href} target=${info.tgt}\n   outbound: ${JSON.stringify(out)}\n   conv_q: ${JSON.stringify(ev.conv)}\n   dataLayer: ${JSON.stringify(ev.dl)}\n   beacons: ${JSON.stringify(beacons.slice(0, 6))}`);
    await ctx.close();
  }
  await b.close();
})();

// SWF177 live (2026-12-04): why does Spot flash at #1 on /comparison/ then get replaced by Lemonade, even with convert_optout?
// For each mode: server HTML order, 100ms timeline of slot #1, stack of whatever moves the Lemonade card, Convert state.
const { chromium } = require('playwright');
const fs = require('fs');
const path = process.argv[2] || '/comparison/';
const modes = (process.argv[3] || 'plain,optq,optcookie,randq').split(',');
const BASE = 'https://petinsurancegurus.com';
(async () => {
  const b = await chromium.launch();
  const out = {};
  for (const mode of modes) {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
    if (mode === 'optcookie') await ctx.addCookies([{ name: 'convert_optout', value: '1', domain: '.petinsurancegurus.com', path: '/' }]);
    await ctx.addInitScript(() => {
      window.__tl = []; window.__moves = []; let last = ''; const t0 = performance.now();
      const name = n => (n && n.getAttribute && (n.getAttribute('data-unique') || '')).replace(/outbound-partner-clicks-|-Listing-Only/g, '');
      const wrap = (proto, fn) => { const o = proto[fn]; proto[fn] = function (...a) {
        try { const nodes = a.filter(x => x && x.nodeType === 1); for (const n of nodes) { const nm = name(n) || (n.querySelector && name(n.querySelector('[data-unique^="outbound-partner-clicks-"]'))); if (nm && /lemonade|spot/i.test(nm)) window.__moves.push({ t: Math.round(performance.now() - t0), fn, nm, stack: (new Error().stack || '').split('\n').slice(2, 7).join(' | ') }); } } catch (e) {}
        return o.apply(this, a); }; };
      ['insertBefore', 'appendChild', 'replaceChild'].forEach(f => wrap(Node.prototype, f));
      ['prepend', 'append', 'before', 'after', 'replaceWith', 'insertAdjacentElement'].forEach(f => wrap(Element.prototype, f));
      const iv = setInterval(() => {
        const rep = document.querySelector('.plan-repeater[data-unique="comparison-table"]') || document.querySelector('.plan-repeater');
        const slots = rep ? [...rep.querySelectorAll('[data-unique^="outbound-partner-clicks-"]')].filter(n => !n.closest('.best-overall-bubble') && !n.querySelector('.best-overall-bubble')) : [];
        const top3 = slots.slice(0, 3).map(name).join(',');
        const conv = window.convert && window.convert.currentData ? JSON.stringify(Object.fromEntries(Object.entries(window.convert.currentData.experiments || {}).map(([k, v]) => [k, v.variation_id || v.variation_name || v]))) : '-';
        const s = `top3=${top3} bodycls=${document.body ? [...document.body.classList].filter(c => /cre|swf/i.test(c)).join(' ') : ''} conv=${conv}`;
        if (s !== last) { window.__tl.push(Math.round(performance.now() - t0) + 'ms ' + s); last = s; }
      }, 100);
      setTimeout(() => clearInterval(iv), 15000);
    });
    const page = await ctx.newPage();
    const scripts = [];
    page.on('response', r => { const u = r.url(); if (r.request().resourceType() === 'script') scripts.push(u.slice(0, 140)); });
    const q = mode === 'optq' ? '?convert_optout=1' : mode === 'randq' ? `?r=${Date.now()}` : '';
    const resp = await page.goto(BASE + path + q, { waitUntil: 'domcontentloaded', timeout: 60000 });
    const html = await resp.text();
    const serverOrder = [...html.matchAll(/data-unique="outbound-partner-clicks-([^"]+)"/g)].map(m => m[1].replace(/-Listing-Only/, '')).slice(0, 14);
    await page.waitForTimeout(15000);
    const res = await page.evaluate(() => ({
      tl: window.__tl, moves: window.__moves.slice(0, 15),
      convV: (document.cookie.match(/_conv_v=([^;]+)/) || [])[1],
      optout: (document.cookie.match(/convert_optout=([^;]+)/) || [])[1],
      spot: [...document.querySelectorAll('a[href*="548B3D"]')].map(a => ({ href: a.href, vis: !!a.offsetParent, txt: a.textContent.trim().slice(0, 25) })).slice(0, 6),
    }));
    out[mode] = { status: resp.status(), cache: resp.headers()['cf-cache-status'], wpr: /wpr-usedcss/.test(html), serverOrder, scripts: [...new Set(scripts)].filter(s => /convert|cro|cre/i.test(s)), ...res };
    await page.screenshot({ path: `testing/swf177-recon/out/spot-${mode}.png` });
    console.log(`\n=== ${mode} ${path}${q} status=${resp.status()} cf=${out[mode].cache}\nserver: ${serverOrder.join(',')}\n  ` + res.tl.join('\n  ') + '\nmoves:\n  ' + res.moves.map(m => `${m.t}ms ${m.fn} ${m.nm} :: ${m.stack}`).join('\n  ') + `\nconvV=${decodeURIComponent(res.convV || '')}\noptout=${res.optout}\nspot links=${JSON.stringify(res.spot)}\nscripts=${out[mode].scripts.join(' ')}`);
    await ctx.close();
  }
  fs.writeFileSync(`testing/swf177-recon/out/spotprobe-${path.replace(/\W/g, '') || 'home'}.json`, JSON.stringify(out, null, 1));
  await b.close();
})();

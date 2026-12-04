// SWF177 live 2026-12-04: final listing order per page/arm, is Spot present at all, and what data the insurance-finder React plugin loads.
const { chromium } = require('playwright');
const fs = require('fs');
const pages = (process.argv[2] || '/comparison/,/,/compare/,/home/').split(',');
const arms = (process.argv[3] || 'opt,1000258160,1000258161,1000258162,1000258163').split(',');
(async () => {
  const b = await chromium.launch();
  const out = [];
  for (const p of pages) for (const arm of arms) {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    const xhr = [];
    page.on('response', async r => { const t = r.request().resourceType(); if (t === 'fetch' || t === 'xhr') { const u = r.url(); if (!/convertexperiments|google|facebook|clarity|hotjar|doubleclick|bing|tiktok/.test(u)) { let body = ''; try { body = (await r.text()).slice(0, 400000); } catch (e) {} xhr.push({ u: u.slice(0, 200), st: r.status(), spot: /spot/i.test(body), lemonade: /lemonade/i.test(body), len: body.length, body }); } } });
    const q = arm === 'opt' ? '?convert_optout=1' : `?cro_mode=qa&_conv_eforce=100053185.${arm}`;
    await page.goto('https://petinsurancegurus.com' + p + q, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(12000);
    const r = await page.evaluate(() => {
      const nm = n => (n.getAttribute('data-unique') || '').replace(/outbound-partner-clicks-|-Listing-Only/g, '');
      const all = [...document.querySelectorAll('[data-unique^="outbound-partner-clicks-"]')].map(nm).filter(x => x !== 'all-partner-logos');
      const spotLinks = [...document.querySelectorAll('a[href*="548B3D"], a[href*="spot" i]')].filter(a => a.offsetParent).map(a => a.href.slice(0, 120));
      const bo = document.querySelector('.best-overall-bubble'); const boCard = bo && (bo.closest('[data-unique^="outbound-partner-clicks-"]') || bo.parentElement);
      return { order: all.join(','), spotLinks: [...new Set(spotLinks)], bestOverall: boCard ? (boCard.innerText || '').slice(0, 60).replace(/\s+/g, ' ') : '-', reactRoots: [...document.querySelectorAll('[id*="root" i], [id*="finder" i]')].map(e => e.id).slice(0, 5) };
    });
    const row = { page: p, arm, ...r, xhr: xhr.map(({ body, ...x }) => x) };
    out.push(row);
    console.log(`${p} ${arm}: order=${r.order}\n   spotLinks=${r.spotLinks.join(' ')} | BO=${r.bestOverall} | roots=${r.reactRoots}\n   xhr=${xhr.map(x => `${x.st} ${x.u} spot=${x.spot} lem=${x.lemonade}`).join('\n       ')}`);
    if (p === '/comparison/' && arm === 'opt') xhr.filter(x => x.lemonade).forEach((x, i) => fs.writeFileSync(`testing/swf177-recon/out/plugin-data-${i}.txt`, x.u + '\n' + x.body));
    await ctx.close();
  }
  fs.writeFileSync('testing/swf177-recon/out/spotprobe2.json', JSON.stringify(out, null, 1));
  await b.close();
})();

// Pull the Optimizely bundle on the preview page: experiment 5540199902478336 config + variation code
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  const bodies = [];
  p.on('response', async r => { if (/optimizely/.test(r.url())) { try { bodies.push([r.url(), await r.text()]); } catch (e) {} } });
  await p.goto('https://www.thumbtack.com/k/house-cleaning/near-me?TT_QA=fd_remove', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await p.waitForSelector('h1', { timeout: 40000 }).catch(() => {}); await p.waitForTimeout(5000);
  const all = bodies.map(x => x[1]).join('\n/*=====*/\n');
  fs.writeFileSync(__dirname + '/live-bundle.js', all);
  console.log(bodies.map(x => x[0].slice(0, 110) + ' ' + x[1].length));
  const info = await p.evaluate(() => {
    const d = window.optimizely.get('data');
    const e = d.experiments['5540199902478336'];
    const camp = Object.values(d.campaigns).find(c => c.experiments.some(x => x.id === '5540199902478336'));
    return { name: e && e.name, variations: e && e.variations.map(v => ({ id: v.id, name: v.name, actions: JSON.stringify(v.actions).slice(0, 2500) })), audience: e && JSON.stringify(e.audienceIds), campaign: camp && { id: camp.id, name: camp.name, pages: JSON.stringify(camp.pageIds), allocs: JSON.stringify(camp.experiments.map(x => x.id)) },
      pages: camp && camp.pageIds.map(id => JSON.stringify(d.pages[id])).join('\n'),
      audiences: e && (e.audienceIds || []).filter(a => typeof a === 'string' && /^\d+$/.test(a)).map(a => JSON.stringify(d.audiences[a])).join('\n') };
  }).catch(e => 'ERR ' + e.message);
  console.log(typeof info === 'string' ? info : JSON.stringify(info, null, 1));
  await b.close();
})();

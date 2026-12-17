const { chromium, devices } = require('playwright');
const BASE = 'https://pay.com.au/?optimizely_token=c2067cc73a557dd052f189d5d338df08f72f639a54823769691c3b1e650a1cda&optimizely_x_audiences=5173035429265408%2C5278072321081344%2C4890433231257600&optimizely_preview_layer_ids=4677274937589760&optimizely_snippet=s3-5421506776268800&optimizely_preview_mode_CAMPAIGN=4677274937589760&optimizely_embed_editor=false&optimizely_x=5602310364069888';
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ ...devices['Pixel 5'] }); const p = await ctx.newPage();
  await p.goto(BASE, { waitUntil: 'load', timeout: 60000 }); await p.waitForTimeout(6000);
  const r = await p.evaluate(() => {
    const dd = window.optimizely.get('data'); const out = { keys: Object.keys(dd) };
    const camp = dd.campaigns['4677274937589760']; out.campKeys = Object.keys(camp); out.metrics = camp.metrics; out.expMetrics = (camp.experiments[0] || {}).metrics;
    out.dims = dd.dimensions || dd.attributes || dd.customAttributes; out.attrKeys = Object.keys(dd).filter(k => /attr|dimen/i.test(k));
    out.attrsAll = {}; for (const k of out.attrKeys) out.attrsAll[k] = dd[k];
    out.links = [...document.querySelectorAll('a,button')].filter(a => /get started|create.*account|sign ?up/i.test(a.textContent)).map(a => ({ tag: a.tagName, id: a.id, cls: a.className, txt: a.textContent.trim().slice(0, 40), href: a.href, parent: a.parentElement && a.parentElement.className, vis: !!a.offsetParent })).slice(0, 20);
    out.sticky = [...document.querySelectorAll('[class*=sticky]')].map(e => e.className).slice(0, 10);
    out.mob = !!document.getElementById('mob-get-started');
    return out;
  });
  console.log(JSON.stringify(r, null, 1));
  const ids = (r.expMetrics || r.metrics || []).map(m => m.event_id || m.eventId);
  const ev = await p.evaluate((ids) => { const e = window.optimizely.get('data').events; return ids.map(id => e[id] ? (e[id].name || e[id].apiName) : id); }, ids);
  console.log('METRIC NAMES', ev);
  await p.screenshot({ path: 'out/control-page-mobile.png' });
  const r2 = await (await ctx.newPage()).goto('https://www.pay.com.au/', { timeout: 60000 }).then(x => x.url()).catch(e => 'ERR ' + e.message);
  console.log('www ->', r2);
  await b.close();
})();

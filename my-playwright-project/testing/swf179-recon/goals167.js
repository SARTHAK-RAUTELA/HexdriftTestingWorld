const { chromium } = require('@playwright/test');
(async () => { const b = await chromium.launch(); const p = await (await b.newContext()).newPage();
  await p.goto('https://petinsurancegurus.com/?utm_campaign=Cro179mode', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(5000);
  console.log(JSON.stringify(await p.evaluate(() => { const cd = window.convert.data; const arr = o => Array.isArray(o) ? o : Object.values(o || {});
    const s = JSON.stringify(cd);
    const users = id => arr(cd.experiences).filter(e => (e.goals || []).map(String).includes(id)).map(e => e.id + ':' + e.status);
    const codeRefs = id => { const r = []; let i = -1; while ((i = s.indexOf(id, i + 1)) !== -1) r.push(i); return r.length; };
    const e167 = arr(cd.experiences).find(x => String(x.id) === '100052999');
    return { e167: e167 && { status: e167.status, goals: e167.goals, vars: e167.variations.map(v => v.id + ' ' + v.traffic_allocation) },
      g: Object.fromEntries(['100038337', '100038615', '100038616', '100034508'].map(id => [id, { attachedTo: users(id), refs: codeRefs(id) }])) }; }), null, 1));
  await b.close(); })();

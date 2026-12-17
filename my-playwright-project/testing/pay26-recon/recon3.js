// Audience-logic probe: preview WITHOUT forced audiences, +cre=qa, vary cookies/device.
const { chromium, devices } = require('playwright');
const URL = 'https://pay.com.au/?cre=qa&optimizely_token=c2067cc73a557dd052f189d5d338df08f72f639a54823769691c3b1e650a1cda&optimizely_preview_layer_ids=4677274937589760&optimizely_snippet=s3-5421506776268800&optimizely_preview_mode_CAMPAIGN=4677274937589760&optimizely_embed_editor=false';
const cases = [
  ['fresh mobile', devices['Pixel 5'], []],
  ['ajs_user_id', devices['Pixel 5'], [['ajs_user_id', '%22abc123%22']]],
  ['ajs_group_id', devices['Pixel 5'], [['ajs_group_id', '%22g1%22']]],
  ['_ga_J1TTM72DKF', devices['Pixel 5'], [['_ga_J1TTM72DKF', 'GS1.1.1700000000.1.1.1700000000.0.0.0']]],
  ['ajs_anonymous_id only', devices['Pixel 5'], [['ajs_anonymous_id', '%22anon%22']]],
  ['desktop', devices['Desktop Chrome'], []],
  ['iPad', devices['iPad (gen 7)'], []],
];
(async () => {
  const b = await chromium.launch();
  for (const [name, dev, cookies] of cases) {
    const ctx = await b.newContext({ ...dev });
    if (cookies.length) await ctx.addCookies(cookies.map(([n, v]) => ({ name: n, value: v, domain: '.pay.com.au', path: '/' })));
    const p = await ctx.newPage();
    await p.goto(URL, { waitUntil: 'load', timeout: 90000 }).catch(() => {});
    await p.waitForTimeout(5000);
    const r = await p.evaluate(() => {
      const st = window.optimizely.get('state').getCampaignStates({ isActive: true })['4677274937589760'];
      const all = window.optimizely.get('state').getCampaignStates()['4677274937589760'];
      return { active: !!st, reason: all && all.reason, audiences: all && (all.audiences || []).map(a => a.name), modal: !!document.querySelector('.cre-t-26-modal-main.active'), bodyCls: (document.body.className.match(/cre-t-26\S*/g) || []).join(' ') };
    }).catch(e => ({ err: e.message }));
    console.log(name.padEnd(24), JSON.stringify(r));
    await ctx.close();
  }
  await b.close();
})();

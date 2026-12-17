// PAY26 recon: load each preview URL on Pixel 5, dump Optimizely data, cookies, modal timing.
const { chromium, devices } = require('playwright');
const fs = require('fs'); const path = require('path');
const OUT = path.join(__dirname, 'out'); fs.mkdirSync(OUT, { recursive: true });
const BASE = 'https://pay.com.au/?optimizely_token=c2067cc73a557dd052f189d5d338df08f72f639a54823769691c3b1e650a1cda&optimizely_x_audiences=5173035429265408%2C5278072321081344%2C4890433231257600&optimizely_preview_layer_ids=4677274937589760&optimizely_snippet=s3-5421506776268800&optimizely_preview_mode_CAMPAIGN=4677274937589760&optimizely_embed_editor=false&optimizely_x=';
const ARMS = { control: '5602310364069888', v1: '6565418192601088', v2: '6194224033431552' };
const which = process.argv[2] || 'control'; const maxS = +(process.argv[3] || 80);
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ ...devices['Pixel 5'] });
  const page = await ctx.newPage();
  const log = []; const t0 = Date.now(); const ts = () => ((Date.now() - t0) / 1000).toFixed(1);
  page.on('console', m => { const t = m.text(); if (/cre-t|optimizely|error/i.test(t)) log.push(`[${ts()}] console.${m.type()}: ${t.slice(0, 300)}`); });
  page.on('pageerror', e => log.push(`[${ts()}] PAGEERROR: ${e.message}`));
  page.on('request', r => { const u = r.url(); if (/logx\.optimizely/.test(u)) log.push(`[${ts()}] LOGX ${r.method()} ${(r.postData() || '').slice(0, 1500)}`); });
  await page.goto(BASE + ARMS[which], { waitUntil: 'domcontentloaded', timeout: 60000 });
  const tLoad = ts();
  let shownAt = null, classAt = null;
  for (let i = 0; i < maxS * 2; i++) {
    const s = await page.evaluate(() => ({ cls: document.body.className, act: !!document.querySelector('.cre-t-26-modal-main.active') })).catch(() => null);
    if (s && !classAt && /cre-t-26/.test(s.cls)) { classAt = ts(); log.push(`[${classAt}] body class: ${s.cls.match(/cre-t-26\S*/g)}`); }
    if (s && s.act) { shownAt = ts(); break; }
    await page.waitForTimeout(500);
  }
  log.push(`[${ts()}] domcontentloaded@${tLoad} modalShownAt=${shownAt}`);
  if (shownAt) { await page.waitForTimeout(1500); await page.screenshot({ path: path.join(OUT, `${which}-modal.png`) }); }
  const data = await page.evaluate(() => {
    const o = window.optimizely; let d = {};
    try {
      const dd = o.get('data');
      d.pages = Object.values(dd.pages || {}).map(p => ({ id: p.id, name: p.name, activationType: p.activationType, activationCode: p.activationCode ? String(p.activationCode) : null, conditions: p.conditions, urls: p.urlConditions || p.staticConditions }));
      d.audiences = Object.values(dd.audiences || {}).map(a => ({ id: a.id, name: a.name, conditions: a.conditions }));
      d.attributes = dd.attributes; d.events = Object.values(dd.events || {}).map(e => ({ id: e.id, name: e.name, apiName: e.apiName, category: e.category, eventType: e.eventType, config: e.config, pageId: e.pageId }));
      d.campaigns = Object.values(dd.campaigns || {}).filter(c => /4677274937589760/.test(c.id) || /26|PAY/i.test(c.name || '')).map(c => ({ id: c.id, name: c.name, audienceIds: c.audienceIds, pageIds: c.pageIds, experiments: (c.experiments || []).map(x => ({ id: x.id, name: x.name, audienceIds: x.audienceIds, variations: (x.variations || []).map(v => ({ id: v.id, name: v.name, actions: (v.actions || []).map(a => ({ pageId: a.pageId, changes: (a.changes || []).map(ch => ({ type: ch.type, value: typeof ch.value === 'string' ? ch.value.slice(0, 20000) : ch.value, src: ch.src })) })) })) })) }));
    } catch (e) { d.err = String(e); }
    try { d.state = o.get('state').getCampaignStates({ isActive: true }); } catch (e) { d.stateErr = String(e); }
    try { d.visitor = o.get('visitor'); } catch (e) {}
    d.cookies = document.cookie.split(';').map(s => s.trim().split('=')[0]);
    d.mobBtn = !!document.querySelector('.sticky-get-started a#mob-get-started');
    d.mobBtnHref = (document.querySelector('.sticky-get-started a#mob-get-started') || {}).href;
    d.styleRules = [...document.styleSheets].flatMap(s => { try { return [...s.cssRules].map(r => r.selectorText || '').filter(x => /cre-t-26/.test(x)); } catch { return []; } }).slice(0, 8);
    d.ss = Object.keys(sessionStorage);
    return d;
  });
  fs.writeFileSync(path.join(OUT, `${which}-data.json`), JSON.stringify(data, null, 2));
  fs.writeFileSync(path.join(OUT, `${which}-log.txt`), log.join('\n'));
  console.log(log.filter(l => !/LOGX/.test(l)).join('\n'));
  console.log('LOGX count', log.filter(l => /LOGX/.test(l)).length);
  console.log('cookies', data.cookies.join(','));
  console.log('mobBtn', data.mobBtn, data.mobBtnHref, 'rules', data.styleRules, 'ss', data.ss);
  await browser.close();
})();

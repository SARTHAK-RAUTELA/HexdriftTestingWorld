const { webkit, chromium, devices } = require('playwright');
const URL = 'https://pay.com.au/?optimizely_token=c2067cc73a557dd052f189d5d338df08f72f639a54823769691c3b1e650a1cda&optimizely_x_audiences=5173035429265408%2C5278072321081344%2C4890433231257600&optimizely_preview_layer_ids=4677274937589760&optimizely_snippet=s3-5421506776268800&optimizely_preview_mode_CAMPAIGN=4677274937589760&optimizely_embed_editor=false&optimizely_x=6565418192601088';
(async () => { for (const [eng, d] of [[webkit,'iPhone 12'],[chromium,'Pixel 5']]) {
  const b = await eng.launch(); const p = await (await b.newContext({ ...devices[d] })).newPage();
  await p.goto(URL, { waitUntil: 'domcontentloaded', timeout: 90000 }); await p.waitForSelector('.cre-t-26-modal-main.active', { state: 'attached', timeout: 60000 }); await p.waitForTimeout(2000);
  console.log(d, JSON.stringify(await p.evaluate(() => { const g = s => { const e = document.querySelector(s); const c = getComputedStyle(e); return [c.fontFamily, c.fontWeight, c.fontSynthesis, c.webkitFontSmoothing].join(' / '); };
    const faces = [...document.fonts].filter(f => /Satoshi/.test(f.family)).map(f => f.weight + ' ' + f.style + ' ' + f.status);
    const rules = []; for (const ss of document.styleSheets) { try { for (const r of ss.cssRules) if (r.cssText.includes('cre-t-26-card-subtitle')) rules.push(r.cssText.slice(0, 250)); } catch (e) {} }
    return { sub: g('.cre-t-26-card-subtitle'), title: g('.cre-t-26-main-title'), faces, rules }; }), null, 1));
  await b.close(); } })();

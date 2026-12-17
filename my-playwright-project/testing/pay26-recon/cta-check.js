// PAY26: per arm, does the CTA push the goal + attribute and navigate to sign-up? Does close set Dismissed? node cta-check.js
const { chromium, devices } = require('playwright');
const BASE = 'https://pay.com.au/?optimizely_token=c2067cc73a557dd052f189d5d338df08f72f639a54823769691c3b1e650a1cda&optimizely_x_audiences=5173035429265408%2C5278072321081344%2C4890433231257600&optimizely_preview_layer_ids=4677274937589760&optimizely_snippet=s3-5421506776268800&optimizely_preview_mode_CAMPAIGN=4677274937589760&optimizely_embed_editor=false&optimizely_x=';
const ARMS = { control: '5602310364069888', v1: '6565418192601088', v2: '6194224033431552' };
(async () => { const b = await chromium.launch();
  for (const [arm, id] of Object.entries(ARMS)) { const ctx = await b.newContext({ ...devices['Pixel 5'] }); const p = await ctx.newPage();
    await p.addInitScript(() => { window.VARIATION_DELAY_SECONDS = 2; window.__pushes = []; let real; Object.defineProperty(window, 'optimizely', { configurable: true, get() { return real; }, set(v) { real = v; if (v && v.push && !v.__w) { const o = v.push.bind(v); v.push = (x) => { try { window.__pushes.push(JSON.stringify(x)); } catch (e) {} return o(x); }; v.__w = 1; } } }); });
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(BASE + id, { waitUntil: 'domcontentloaded', timeout: 90000 });
    try { await p.waitForSelector('.cre-t-26-modal-main.active', { state: 'attached', timeout: 60000 }); } catch { console.log(arm, 'NO MODAL', errs); await ctx.close(); continue; }
    await p.waitForTimeout(1200);
    const nav = p.waitForTimeout(8000).then(() => p.url());
    const pre = await p.evaluate(() => window.__pushes.slice()); await p.evaluate(() => { document.querySelector('.cre-t-26-modal-cta').addEventListener('click', () => { window.__snap = window.__pushes.slice(); }, true); document.addEventListener('click', () => { sessionStorage.setItem('__pp', JSON.stringify(window.__pushes)); }, false); document.querySelector('.cre-t-26-modal-cta').click(); });
    const pushes = pre.filter(x => /pay26|User_Modal/.test(x)).concat(['--click--']);
    console.log(arm, '| pushes:', pushes.map(x => x.replace(/"tags".*$/, '').slice(0, 110)).join(' ;; '), '| after CTA ->', await nav, '| errs', errs.length);
    await ctx.close(); }
  await b.close(); })();

// PAY26 R2 recheck (2026-12-17): deployed code, V2 delay, group exclusivity (BUG-06), CTA. node r2-recheck.js
const { chromium, devices } = require('playwright');
const fs = require('fs');
const BASE = 'https://pay.com.au/?optimizely_token=c2067cc73a557dd052f189d5d338df08f72f639a54823769691c3b1e650a1cda&optimizely_x_audiences=5173035429265408%2C5278072321081344%2C4890433231257600&optimizely_preview_layer_ids=4677274937589760&optimizely_snippet=s3-5421506776268800&optimizely_preview_mode_CAMPAIGN=4677274937589760&optimizely_embed_editor=false&optimizely_x=';
const ARMS = { control: ['5602310364069888', 25], v1: ['6565418192601088', 0], v2: ['6194224033431552', 50] };
const OUT = __dirname + '/out/r2';
fs.mkdirSync(OUT, { recursive: true });
const spy = () => { window.__pushes = []; let real; Object.defineProperty(window, 'optimizely', { configurable: true, get() { return real; }, set(v) { real = v; if (v && v.push && !v.__w) { const o = v.push.bind(v); v.push = (x) => { try { window.__pushes.push(JSON.stringify(x)); console.log('PUSH ' + JSON.stringify(x)); } catch (e) {} return o(x); }; v.__w = 1; } } }); };
const rel = (arr) => arr.filter(x => /pay26|User_Modal/.test(x)).map(x => x.replace(/,"tags".*$/, '').slice(0, 120));

async function waitModal(p, ms) { const t0 = Date.now(); try { await p.waitForSelector('.cre-t-26-modal-main.active', { state: 'attached', timeout: ms }); return ((Date.now() - t0) / 1000).toFixed(1); } catch { return null; } }

async function run(b, arm, [id, extra], path) {
  const ctx = await b.newContext({ ...devices['Pixel 5'] }); const p = await ctx.newPage();
  await p.addInitScript(spy);
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  const con = []; p.on('console', m => { const t = m.text(); if (t.startsWith('PUSH ')) con.push(t.slice(5)); });
  p.on('response', async r => { if (/4677274937589760/.test(r.url()) && /\.js/.test(r.url())) { try { fs.writeFileSync(`${OUT}/layer-${arm}.js`, await r.text()); } catch {} } });
  const r = { arm, path, expectExtra: extra };
  await p.goto(BASE + id, { waitUntil: 'domcontentloaded', timeout: 90000 });
  r.firedAfter = await waitModal(p, (extra + 20) * 1000);
  if (!r.firedAfter) { r.errs = errs; await ctx.close(); return r; }
  await p.waitForTimeout(1500);
  await p.screenshot({ path: `${OUT}/${arm}-${path}.png` });
  r.bodyClass = await p.evaluate(() => document.body.className.split(' ').filter(c => /cre-t-26/.test(c)).join(' '));
  if (path === 'dismiss') {
    await p.click('.cre-t-26-modal-cross-icon-wrapper');
    await p.waitForTimeout(800);
    r.pushes1 = rel(await p.evaluate(() => window.__pushes));
    r.group1 = await p.evaluate(() => localStorage.getItem('cre-t-26-group'));
    // simulate new session: drop session cookie + sessionStorage, keep localStorage
    await ctx.clearCookies({ name: 'cre-t-26' });
    await p.evaluate(() => sessionStorage.clear());
    await p.goto(BASE + id, { waitUntil: 'domcontentloaded', timeout: 90000 });
    r.session2Fired = await waitModal(p, (extra + 15) * 1000);
    r.pushes2 = rel(await p.evaluate(() => window.__pushes));
    r.custom = await p.evaluate(() => { try { return window.optimizely.get('visitor').custom; } catch (e) { return String(e); } });
  } else {
    const nav = p.waitForURL(/id\.pay\.com\.au/, { timeout: 15000 }).then(() => true, () => false);
    await p.click('.cre-t-26-modal-cta');
    r.navigatedToId = await nav; r.urlAfter = p.url(); await p.waitForTimeout(500);
    r.pushes1 = rel(con);
  }
  r.errs = errs.filter(e => /cre|26|VARIATION/i.test(e));
  await ctx.close(); return r;
}

(async () => {
  const b = await chromium.launch();
  const jobs = [];
  for (const [arm, cfg] of Object.entries(ARMS)) { jobs.push(run(b, arm, cfg, 'dismiss')); jobs.push(run(b, arm, cfg, 'cta')); }
  const res = await Promise.all(jobs);
  fs.writeFileSync(`${OUT}/results.json`, JSON.stringify(res, null, 2));
  console.log(JSON.stringify(res, null, 2));
  await b.close();
})();

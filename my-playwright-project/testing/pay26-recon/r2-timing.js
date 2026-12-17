// PAY26 R2: fire time from navigation start (performance.now) per arm, preview activates instantly so expect ~extra s. node r2-timing.js
const { chromium, devices } = require('playwright');
const BASE = require('fs').readFileSync(__dirname + '/r2-recheck.js', 'utf8').match(/const BASE = '([^']+)'/)[1];
const ARMS = { control: ['5602310364069888', 25], v1: ['6565418192601088', 0], v2: ['6194224033431552', 50] };
(async () => { const b = await chromium.launch();
  await Promise.all(Object.entries(ARMS).map(async ([arm, [id, extra]]) => {
    const ctx = await b.newContext({ ...devices['Pixel 5'] }); const p = await ctx.newPage();
    await p.goto(BASE + id, { waitUntil: 'domcontentloaded', timeout: 90000 });
    await p.waitForSelector('.cre-t-26-modal-main.active', { state: 'attached', timeout: (extra + 30) * 1000 });
    const t = await p.evaluate(() => { const target = +sessionStorage.getItem('cre-t-26-variation-time'); const nav = performance.timeOrigin; return { fromNav: (performance.now() / 1000).toFixed(1), timerSetAt: target ? ((target - nav) / 1000 - 0).toFixed(1) : null }; });
    console.log(arm, 'expect extra', extra, '| fired at', t.fromNav, 's after nav | timer target (s after nav)', t.timerSetAt);
    await ctx.close(); }));
  await b.close(); })();

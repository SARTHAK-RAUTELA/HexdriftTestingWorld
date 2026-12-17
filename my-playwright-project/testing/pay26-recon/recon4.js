// Funnel-cookie probe + interaction probe on V1 (fires immediately).
const { chromium, devices } = require('playwright');
const P = 'https://pay.com.au/?cre=qa&optimizely_token=c2067cc73a557dd052f189d5d338df08f72f639a54823769691c3b1e650a1cda&optimizely_x_audiences=5173035429265408%2C5278072321081344%2C4890433231257600&optimizely_preview_layer_ids=4677274937589760&optimizely_snippet=s3-5421506776268800&optimizely_preview_mode_CAMPAIGN=4677274937589760&optimizely_embed_editor=false&optimizely_x=6565418192601088';
const SPY = () => {
  window.__pushes = [];
  let real;
  const wrap = (o) => { if (o && typeof o.push === 'function' && !o.__spied) { const orig = o.push; try { o.push = function (x) { try { window.__pushes.push(JSON.parse(JSON.stringify(x))); } catch (e) {} return orig.apply(this, arguments); }; o.__spied = 1; } catch (e) {} } return o; };
  Object.defineProperty(window, 'optimizely', { configurable: true, get() { return wrap(real); }, set(v) { real = v; } });
};
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ ...devices['Pixel 5'] });
  const names = async () => (await ctx.cookies()).filter(c => /ajs_|_ga_|cre-t-26/.test(c.name)).map(c => `${c.name}@${c.domain}${c.expires > 0 ? '' : '(session)'}`);
  // Funnel probe
  const f = await ctx.newPage();
  await f.goto('https://pay.com.au/', { waitUntil: 'load', timeout: 90000 }); await f.waitForTimeout(4000);
  console.log('after homepage:', await names());
  await f.goto('https://pay.com.au/pricing/', { waitUntil: 'load', timeout: 90000 }).catch(() => {}); await f.waitForTimeout(3000);
  console.log('after 2nd page:', await names());
  await f.goto('https://id.pay.com.au/register', { waitUntil: 'load', timeout: 90000 }).catch(e => console.log('reg err', e.message)); await f.waitForTimeout(6000);
  console.log('register url:', f.url(), '\nafter register page:', await names());
  await f.screenshot({ path: 'out/register-step1.png' });
  const inputs = await f.evaluate(() => [...document.querySelectorAll('input,button')].map(e => (e.name || e.id || e.type) + ':' + (e.placeholder || e.textContent || '').trim().slice(0, 30)).slice(0, 20));
  console.log('register fields:', inputs);
  await f.close(); await ctx.clearCookies();
  // Interaction probe
  const p = await ctx.newPage(); await p.addInitScript(SPY);
  p.on('pageerror', e => console.log('PAGEERROR', e.message));
  await p.goto(P, { waitUntil: 'load', timeout: 90000 });
  await p.waitForSelector('.cre-t-26-modal-main.active', { state: 'attached', timeout: 30000 });
  await p.waitForTimeout(1500);
  const geo = await p.evaluate(() => { const r = s => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.top), Math.round(b.right), Math.round(b.bottom)]; }; return { vw: innerWidth, vh: innerHeight, container: r('.cre-t-26-modal-container'), cta: r('.cre-t-26-modal-cta'), cross: r('.cre-t-26-cross-icon'), title: r('.cre-t-26-main-title'), hl: getComputedStyle(document.querySelector('.cre-t-26-highlight')).color, hlStyle: getComputedStyle(document.querySelector('.cre-t-26-highlight')).fontStyle, font: getComputedStyle(document.querySelector('.cre-t-26-main-title')).fontFamily, fontsOk: document.fonts.check('700 32px Satoshi') }; });
  console.log('GEO', JSON.stringify(geo));
  await p.screenshot({ path: 'out/v1-modal-pixel5.png' });
  console.log('pushes after fire:', JSON.stringify(await p.evaluate(() => window.__pushes)));
  // CTA
  const nav = p.waitForURL(u => !/^https:\/\/pay\.com\.au\/\?/.test(String(u)), { timeout: 8000 }).then(() => 'NAV ' + p.url()).catch(() => 'no navigation');
  await p.click('.cre-t-26-modal-cta');
  console.log('after CTA:', await nav);
  console.log('pushes after CTA:', JSON.stringify(await p.evaluate(() => window.__pushes).catch(() => 'ctx gone')));
  const vis = await p.evaluate(() => ({ attrs: (window.optimizely.get('visitor') || {}).custom, modal: !!document.querySelector('.cre-t-26-modal-main.active') })).catch(e => e.message);
  console.log('visitor custom:', JSON.stringify(vis));
  console.log('cookies:', await names());
  await b.close();
})();

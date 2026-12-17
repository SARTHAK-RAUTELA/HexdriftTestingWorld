// PAY26: simulate the global.js 15s callback trigger on live pay.com.au (mock activate). node r2-trigger-sim.js
const { chromium, devices } = require('playwright');
const fs = require('fs');
const G = fs.readFileSync('C:/Users/Sarthak Rautela/Downloads/pay-26/pay-26/global.js', 'utf8');
const inject = `if (window.top === window) {\n` + G + `\nwindow.__t0 = window.__t0 || +sessionStorage.getItem('__t0') || Date.now(); sessionStorage.setItem('__t0', window.__t0);\ntrigger(function(){ console.log('ACTIVATED ' + ((Date.now() - window.__t0)/1000).toFixed(1)); });\n}`;
(async () => { const b = await chromium.launch();
  const run = async (label, ctxOpts, fn) => { const ctx = await b.newContext(ctxOpts); const p = await ctx.newPage(); const log = []; p.on('console', m => { if (/ACTIVATED|Trigger/.test(m.text())) log.push(m.text()); });
    await p.addInitScript(inject); await fn(p); console.log(label, '→', log.join(' | ') || 'no activation'); await ctx.close(); };
  await run('A mobile, stay on page', devices['Pixel 5'], async p => { await p.goto('https://pay.com.au/', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(20000); });
  await run('B mobile, change page at 8s', devices['Pixel 5'], async p => { await p.goto('https://pay.com.au/', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(8000); await p.goto('https://pay.com.au/pricing/', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(14000); });
  await run('C mobile, modal-shown cookie', devices['Pixel 5'], async p => { await p.context().addCookies([{ name: 'cre-t-26', value: 'modal-shown', url: 'https://pay.com.au' }]); await p.goto('https://pay.com.au/', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(20000); });
  await run('D desktop 1280', { viewport: { width: 1280, height: 800 } }, async p => { await p.goto('https://pay.com.au/', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(20000); });
  await b.close(); })();

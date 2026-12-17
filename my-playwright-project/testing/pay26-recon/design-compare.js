// PAY26: compare the approved design PNG (390 wide, from client) with the preview modal at 390px DPR1.
// usage: node testing/pay26-recon/design-compare.js "<approved.png>"
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const URL = 'https://pay.com.au/?optimizely_token=c2067cc73a557dd052f189d5d338df08f72f639a54823769691c3b1e650a1cda&optimizely_x_audiences=5173035429265408%2C5278072321081344%2C4890433231257600&optimizely_preview_layer_ids=4677274937589760&optimizely_snippet=s3-5421506776268800&optimizely_preview_mode_CAMPAIGN=4677274937589760&optimizely_embed_editor=false&optimizely_x=6565418192601088';
const OUT = path.join(__dirname, 'out', 'ui-recheck');
const design = process.argv[2];
(async () => {
  const b = await chromium.launch();
  // 1) sample the design: text rows + dominant dark colour per row
  const dp = await b.newPage();
  const b64 = fs.readFileSync(design).toString('base64');
  await dp.setContent(`<canvas id=c></canvas><script>window.ready=new Promise(r=>{const i=new Image();i.onload=()=>{const c=document.getElementById('c');c.width=i.width;c.height=i.height;c.getContext('2d').drawImage(i,0,0);r([i.width,i.height])};i.src='data:image/png;base64,${b64}'})</script>`);
  const dsg = await dp.evaluate(async () => {
    const [W, H] = await window.ready; const ctx = document.getElementById('c').getContext('2d'); const d = ctx.getImageData(0, 0, W, H).data;
    const px = (x, y) => { const i = (y * W + x) * 4; return [d[i], d[i + 1], d[i + 2]]; };
    // modal card bounds: white rows
    const rows = []; let cur = null;
    for (let y = 0; y < H; y++) {
      let dark = 0, minL = 255, col = null, xs = [];
      for (let x = 20; x < W - 20; x++) { const [r, g, bb] = px(x, y); const L = (r + g + bb) / 3; const blue = bb > 200 && r < 60;
        if (L < 140 && !blue) { dark++; xs.push(x); if (L < minL) { minL = L; col = [r, g, bb]; } } }
      if (dark > 2) { if (!cur) cur = { y0: y, y1: y, col, minL, x0: Math.min(...xs), x1: Math.max(...xs) }; else { cur.y1 = y; if (minL < cur.minL) { cur.minL = minL; cur.col = col; } cur.x0 = Math.min(cur.x0, ...xs); cur.x1 = Math.max(cur.x1, ...xs); } }
      else if (cur) { rows.push(cur); cur = null; }
    }
    // CTA button blue box
    let bx0 = 1e9, bx1 = 0, by0 = 1e9, by1 = 0; for (let y = 650; y < H; y++) for (let x = 0; x < W; x++) { const [r, g, bb] = px(x, y); if (r < 20 && g > 70 && g < 110 && bb > 240) { bx0 = Math.min(bx0, x); bx1 = Math.max(bx1, x); by0 = Math.min(by0, y); by1 = Math.max(by1, y); } }
    // icon tile
    let tx0 = 1e9, tx1 = 0, ty0 = 1e9, ty1 = 0; for (let y = 170; y < 260; y++) for (let x = 0; x < W; x++) { const [r, g, bb] = px(x, y); if (Math.abs(r - 235) < 8 && Math.abs(g - 242) < 8 && bb > 248) { tx0 = Math.min(tx0, x); tx1 = Math.max(tx1, x); ty0 = Math.min(ty0, y); ty1 = Math.max(ty1, y); } }
    return { W, H, rows: rows.map(r => ({ y: r.y0, h: r.y1 - r.y0 + 1, x0: r.x0, x1: r.x1, col: 'rgb(' + r.col.join(',') + ')' })), cta: { w: bx1 - bx0 + 1, h: by1 - by0 + 1, x0: bx0, y0: by0, col: 'rgb(' + px(bx0 + 3, by0 + 3).join(',') + ')' }, tile: { w: tx1 - tx0 + 1, h: ty1 - ty0 + 1 }, overlay: 'rgb(' + px(5, 840).join(',') + ')', closeCol: 'rgb(' + px(356, 58).join(',') + ')' };
  });
  // 2) preview at 390 DPR1
  const ctx = await b.newContext({ viewport: { width: 390, height: 856 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' });
  const p = await ctx.newPage();
  await p.goto(URL, { waitUntil: 'domcontentloaded', timeout: 90000 });
  await p.waitForSelector('.cre-t-26-modal-main.active', { state: 'attached', timeout: 60000 }); await p.waitForTimeout(2500);
  await p.addStyleTag({ content: '[id*=optimizely],[class*=optimizely],iframe[src*=optimizely]{display:none!important}' });
  await p.evaluate(() => [...document.body.children].forEach(e => { if (+getComputedStyle(e).zIndex > 100000 && !String(e.className).includes('cre-t-26')) e.style.display = 'none'; }));
  await p.waitForTimeout(400);
  await p.screenshot({ path: path.join(OUT, 'preview-390.png') });
  const prev = await p.evaluate(() => { const st = s => { const e = document.querySelector(s); const c = getComputedStyle(e); const r = e.getBoundingClientRect(); return { size: c.fontSize, weight: c.fontWeight, color: c.color, lh: c.lineHeight, x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height), radius: c.borderRadius, bg: c.backgroundColor, pad: c.padding }; };
    return { container: st('.cre-t-26-modal-container'), title: st('.cre-t-26-main-title'), cardTitle: st('.cre-t-26-card-title'), cardSub: st('.cre-t-26-card-subtitle'), tile: st('.cre-t-26-icon-box'), cta: st('.cre-t-26-modal-cta'), close: st('.cre-t-26-modal-cross-icon-wrapper'), overlay: getComputedStyle(document.querySelector('.cre-t-26-overlay')).backdropFilter + ' ' + getComputedStyle(document.querySelector('.cre-t-26-overlay')).backgroundColor }; });
  // 3) side-by-side composite
  const a = fs.readFileSync(design).toString('base64'), c = fs.readFileSync(path.join(OUT, 'preview-390.png')).toString('base64');
  const cp = await b.newPage({ viewport: { width: 820, height: 900 } });
  await cp.setContent(`<body style="margin:0;font:600 14px system-ui;display:flex;gap:20px;padding:10px;background:#fff"><div><div>APPROVED DESIGN</div><img src="data:image/png;base64,${a}" width=390></div><div><div>PREVIEW (V1, 390px)</div><img src="data:image/png;base64,${c}" width=390></div></body>`);
  await cp.waitForTimeout(500); await cp.screenshot({ path: path.join(OUT, 'design-vs-preview.png'), fullPage: true });
  fs.writeFileSync(path.join(OUT, 'design-compare.json'), JSON.stringify({ dsg, prev }, null, 1));
  console.log(JSON.stringify({ dsg, prev }, null, 1));
  await b.close();
})();

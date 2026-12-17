// print dark text rows (y,h,x-extent,colour) of a 390px screenshot. node rows.js file.png
const { chromium } = require('playwright'); const fs = require('fs');
(async () => { const b = await chromium.launch(); const p = await b.newPage(); const b64 = fs.readFileSync(process.argv[2]).toString('base64');
  await p.setContent(`<canvas id=c></canvas><script>window.ready=new Promise(r=>{const i=new Image();i.onload=()=>{const c=document.getElementById('c');c.width=i.width;c.height=i.height;c.getContext('2d').drawImage(i,0,0);r([i.width,i.height])};i.src='data:image/png;base64,${b64}'})</script>`);
  console.log(JSON.stringify(await p.evaluate(async () => { const [W, H] = await window.ready; const d = document.getElementById('c').getContext('2d').getImageData(0, 0, W, H).data;
    const rows = []; let cur = null; for (let y = 0; y < H; y++) { let xs = [], best = 999, col; for (let x = 20; x < W - 20; x++) { const i = (y * W + x) * 4, r = d[i], g = d[i + 1], bb = d[i + 2], L = (r + g + bb) / 3; if (L < 140 && !(bb > 200 && r < 60)) { xs.push(x); if (L < best) { best = L; col = [r, g, bb]; } } }
      if (xs.length > 2) { if (!cur) cur = { y, h: 1, x0: xs[0], x1: xs[xs.length - 1], col }; else { cur.h++; cur.x0 = Math.min(cur.x0, xs[0]); cur.x1 = Math.max(cur.x1, xs[xs.length - 1]); } } else if (cur) { rows.push(cur.y + ' h' + cur.h + ' w' + (cur.x1 - cur.x0) + ' rgb(' + cur.col + ')'); cur = null; } }
    return rows; }), null, 0)); await b.close(); })();

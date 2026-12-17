// SWF179: build the self-contained HTML QA report from the Playwright JSON results + screenshots.
// usage: node testing/swf179-recon/build-report.js
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const KB = path.join(__dirname, '..', '..', 'qa-knowledge-base', 'pet-insurance-gurus');
const RES = path.join(KB, 'swf179-results');
const SHOTS = path.join(KB, 'swf179-screenshots');
const OUT = path.join(KB, 'swf179-donation-matching-v2-qa-report.html');
const WIRE = 'C:/Users/Sarthak Rautela/Downloads/Group 2.png';
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const strip = (s) => String(s || '').replace(/\x1b\[[0-9;]*m/g, '');

// main run + targeted reruns (overlay). rerun:true marks a status that came from a rerun.
const PROJECTS = [
  { name: 'Chrome Desktop', short: 'Chrome desktop', files: [['r2-chrome-desktop.json']], dir: 'chrome-desktop' },
  { name: 'Safari Desktop', short: 'Safari desktop', files: [['r2-safari-desktop.json'], ['r2-safari-rerun.json', 'rerun']], dir: 'safari-desktop' },
  { name: 'Mobile Chrome (Pixel 5)', short: 'Pixel 5', files: [['r2-pixel5.json'], ['r2-pixel5-360.json']], dir: 'mobile-chrome-pixel-5-' },
  { name: 'Mobile Safari (iPhone 12)', short: 'iPhone 12', files: [['r2-iphone12.json'], ['r2-iphone12-rerun.json', 'rerun'], ['r2-iphone12-360.json']], dir: 'mobile-safari-iphone-12-' },
];
const FIX_CSS = `/* Add to ALL 5 arms (same header in every arm). Selectors out-rank the current
   "html body.cre-t-179 .oxy-site-navigation.header-nav ul li" rules. */
@media screen and (max-width:430px){
  html body.cre-t-179 .oxy-header-right .oxy-site-navigation.header-nav ul li{margin-right:5px !important}
  html body.cre-t-179 .oxy-header-right .oxy-site-navigation.header-nav ul li,
  html body.cre-t-179 .oxy-header-right .oxy-site-navigation.header-nav ul li a{font-size:13px !important}
}
@media screen and (max-width:370px){
  html body.cre-t-179 .oxy-header-right .oxy-site-navigation.header-nav ul li{margin-right:4px !important}
  html body.cre-t-179 .oxy-header-right .oxy-site-navigation.header-nav ul li,
  html body.cre-t-179 .oxy-header-right .oxy-site-navigation.header-nav ul li a{font-size:11px !important}
  html body .cre-t-179-navHeart{width:10px !important;height:9px;margin-right:3px}
}
@media screen and (min-width:992px) and (max-width:1149px){
  html body .oxy-header-left img{width:330px !important}
  html body.cre-t-179 .oxy-header-right .oxy-site-navigation.header-nav ul li{margin-left:12px !important}
}`;

const results = {}; const order = [];
for (const p of PROJECTS) for (const [fname, kind] of p.files) {
  const file = path.join(RES, fname); if (!fs.existsSync(file)) continue;
  const walk = (s) => {
    (s.suites || []).forEach(walk);
    for (const sp of s.specs || []) for (const t of sp.tests) {
      const rs = t.results; if (!rs.length || /320px/.test(sp.title)) continue; // 320px is below the 360px support floor
      const r = rs.find(x => x.status !== 'passed') || rs[rs.length - 1];
      if (!results[sp.title]) { results[sp.title] = {}; order.push(sp.title); }
      const prev = results[sp.title][p.name];
      let status = r.status === 'passed' ? 'P' : r.status === 'skipped' ? 'S' : 'F';
      if (kind === 'rerun' && prev && (prev.status === 'F' || prev.status === 'S') && status === 'P') status = 'R';
      results[sp.title][p.name] = {
        status,
        error: [kind === 'harness' && prev && prev.status === 'F' ? 'first run failed on a harness CORS fetch; re-run after harness fix' : '', status === 'R' ? 'first run: ' + prev.error : '', strip(r.error?.message).split('\n').filter(Boolean).slice(0, 6).join('\n')].filter(Boolean).join('\n'),
        notes: (r.annotations || t.annotations || []).map((a) => a.description).filter(Boolean),
      };
    }
  };
  JSON.parse(fs.readFileSync(file, 'utf8')).suites.forEach(walk);
}

const { BUGS, RETEST, PASSES, NOTES } = require('./r2-content');
BUGS[0].fix = BUGS[0].fix.replace('__FIX__', esc(FIX_CSS));

const ICON = { P: '<span class="st p">Pass</span>', R: '<span class="st r">Pass (rerun)</span>', F: '<span class="st f">Fail</span>', S: '<span class="st s">n/a</span>' };
const bugFor = (title) => { const id = title.split(' ')[0]; return BUGS.filter((b) => b.tests.split(/[\s,]+/).includes(id)).map((b) => b.id).join(', '); };

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const jpg = async (file, maxW = 900) => {
    if (!fs.existsSync(file)) return null;
    await page.setContent(`<style>body{margin:0}img{display:block;max-width:${maxW}px;height:auto}</style><img src="data:image/png;base64,${fs.readFileSync(file).toString('base64')}">`);
    await page.waitForFunction(() => document.images[0].complete);
    const box = await page.locator('img').boundingBox();
    await page.setViewportSize({ width: Math.ceil(box.width), height: Math.min(Math.ceil(box.height), 16000) });
    return (await page.locator('img').screenshot({ type: 'jpeg', quality: 75 })).toString('base64');
  };
  const fig = async (file, cap, maxW) => { const b = await jpg(file, maxW); return b ? `<figure><img src="data:image/jpeg;base64,${b}" alt="${esc(cap)}" loading="lazy"><figcaption>${esc(cap)}</figcaption></figure>` : ''; };

  const ran = PROJECTS.filter((p) => order.some((o) => results[o][p.name]));
  const tot = ran.map((p) => { const t = { P: 0, F: 0, S: 0 }; order.forEach((o) => { const r = results[o][p.name]; if (r) t[r.status === 'R' ? 'P' : r.status]++; }); return t; });
  const all = tot.reduce((a, t) => ({ P: a.P + t.P, F: a.F + t.F, S: a.S + t.S }), { P: 0, F: 0, S: 0 });

  const matrix = order.map((title) => {
    const cells = ran.map((p) => { const r = results[title][p.name]; return `<td>${r ? ICON[r.status] : '<span class="st s">not run</span>'}</td>`; }).join('');
    const notes = [...new Set(ran.flatMap((p) => { const r = results[title][p.name]; return r ? [...r.notes.map((n) => p.short + ': ' + n), r.error ? p.short + (r.status === 'F' ? ' FAIL: ' : ': ') + r.error : ''] : []; }).filter(Boolean))];
    return `<tr><td>${esc(title)}</td>${cells}<td class="bug">${bugFor(title)}</td></tr>` +
      (notes.length ? `<tr class="detail"><td colspan="${ran.length + 2}"><details><summary>Details</summary><pre>${esc(notes.join('\n'))}</pre></details></td></tr>` : '');
  }).join('');

  const S = (dir, f) => path.join(SHOTS, dir, f + '.png');
  const PR = path.join(__dirname, 'out', 'probe');
  const R2 = (f) => path.join(SHOTS, f + '.png');
  const evidence = {
    'BUG-01': [
      await fig(S('mobile-safari-iphone-12-', 'V4-07-header-layout'), 'R2 · iPhone 12 (390px): "We Give Back" clipped, page 399px wide', 390),
      await fig(R2('r2-V4-375'), 'R2 · 375px: V4 runs 24px past the edge', 375),
      await fig(R2('r2-fix-V4-390'), 'With R2 fix CSS: V4 at 390px', 390),
      await fig(S('mobile-chrome-pixel-5-', 'V4-08-360'), 'R2 · 360px: V4 fits (dev CSS)', 360)],
    'BUG-03': [await fig(R2('r2-b03-V4-1080-crop'), 'R2 · 1080px: V4 pushes "Prices" off the right edge (+38px)', 660), await fig(R2('r2-b03-fix-1080-crop'), 'With R2 fix CSS: V4 at 1080px fits', 660)],
    'Q-02': [await fig(R2('r2-q02-R1-V1'), 'R1 · V1: "Donate ♥" (brief)', 560), await fig(R2('r2-q02-R2-V1'), 'R2 · V1: "♥ Donate"', 560), await fig(R2('r2-q02-R2-V4'), 'R2 · V4: "♥ We Give Back"', 560)],
  };

  const wire = await fig(WIRE, 'Wireframe (Group 2.png): control vs example', 1200);
  const side = [
    await fig(S('chrome-desktop', 'Control-03-hero'), 'Live control: hero + nav', 900),
    await fig(S('chrome-desktop', 'V3-03-hero'), 'Live V3: underline + heart on hero copy', 900),
    await fig(path.join(PR, 'desk-V3-top.png'), 'Live V3 desktop, top of page (1440px)', 900),
    await fig(S('mobile-safari-iphone-12-', 'V3-03-hero'), 'Live V3 on iPhone 12', 390),
  ].join('');

  const gallery = [];
  for (const p of ran) {
    const d = path.join(SHOTS, p.dir); const mob = /Mobile/.test(p.name); const w = mob ? 390 : 900;
    const items = [];
    for (const arm of ['Control', 'V1', 'V2', 'V3', 'V4']) items.push(await fig(path.join(d, `${arm}-01-header.png`), `${arm}: header`, w));
    for (const arm of ['V2', 'V3']) items.push(await fig(path.join(d, `${arm}-03-hero.png`), `${arm}: hero copy`, w));
    items.push(await fig(path.join(d, 'V1-05-after-nav-click.png'), 'V1: after nav click (FAQ open)', w));
    items.push(await fig(path.join(d, 'V4-05-after-nav-click.png'), 'V4: after nav click (FAQ open)', w));
    gallery.push(`<h3>${esc(p.short)}</h3><div class="grid ${mob ? 'mob' : ''}">${items.join('')}</div>`);
  }
  await browser.close();

  const bugCards = BUGS.map((b) => `<article class="bug-card sev-${b.sev.toLowerCase()}"><header><span class="id">${b.id}</span><span class="sev">${b.sev}</span><span class="status ${/open|New/.test(b.status) && !/Question|Info/.test(b.sev) ? '' : 'ok'}">${b.status}</span><span class="meta">${b.where} · tests: ${b.tests}</span></header><h4>${b.title}</h4><p>${b.body}</p><div class="fix"><strong>Fix:</strong> ${b.fix}</div>${(evidence[b.id] || []).length ? `<div class="grid ${['BUG-03', 'Q-02'].includes(b.id) ? '' : 'mob'}">${evidence[b.id].join('')}</div>` : ''}</article>`).join('');

  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>SWF179 Donation Matching V2 QA</title>
<style>
:root{--bg:#f6f6f4;--card:#fff;--ink:#18181b;--mute:#6b6b70;--line:#e4e4e7;--pass:#15803d;--passbg:#dcfce7;--fail:#b91c1c;--failbg:#fee2e2;--warn:#a16207;--warnbg:#fef3c7;--q:#1d4ed8}
@media (prefers-color-scheme:dark){:root{--bg:#121214;--card:#1c1c1f;--ink:#ececee;--mute:#a1a1aa;--line:#2e2e33;--passbg:#14301f;--failbg:#3b1717;--warnbg:#3a2d0d;--pass:#4ade80;--fail:#f87171;--warn:#fbbf24;--q:#93c5fd}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.55 system-ui,-apple-system,"Segoe UI",sans-serif}
main{max-width:1200px;margin:0 auto;padding:32px 16px 80px}h1{font-size:28px;margin:0 0 4px}h2{font-size:20px;margin:40px 0 12px;padding-top:8px;border-top:1px solid var(--line)}h3{font-size:16px;margin:28px 0 10px}
.sub{color:var(--mute);margin:0 0 20px}.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px;margin:20px 0}
.kpi{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:14px}.kpi b{display:block;font-size:24px;font-variant-numeric:tabular-nums}.kpi span{color:var(--mute);font-size:13px}
.verdict{background:var(--warnbg);border-left:4px solid var(--warn);padding:14px 16px;border-radius:8px}
table{width:100%;border-collapse:collapse;background:var(--card);border:1px solid var(--line);font-size:14px}
th,td{padding:8px 10px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}th{background:var(--bg);font-weight:600}
.tablewrap{overflow-x:auto}.st{display:inline-block;padding:1px 8px;border-radius:999px;font-size:12px;font-weight:600;white-space:nowrap}.st.p{background:var(--passbg);color:var(--pass)}.st.r{background:var(--passbg);color:var(--pass);outline:1px dashed var(--pass)}.st.f{background:var(--failbg);color:var(--fail)}.st.s{background:var(--bg);color:var(--mute)}
tr.detail td{padding:0 10px 8px}details summary{cursor:pointer;color:var(--mute);font-size:13px}pre{white-space:pre-wrap;word-break:break-word;font-size:12px;background:var(--bg);padding:8px;border-radius:6px}
td.bug{font-weight:600;color:var(--fail);white-space:nowrap}
.bug-card{background:var(--card);border:1px solid var(--line);border-left:5px solid var(--warn);border-radius:10px;padding:14px 16px;margin:12px 0}
.bug-card.sev-high{border-left-color:var(--fail)}.bug-card.sev-medium{border-left-color:#ea580c}.bug-card.sev-low{border-left-color:#ca8a04}.bug-card.sev-question,.bug-card.sev-info{border-left-color:var(--q)}
.bug-card header{display:flex;gap:10px;flex-wrap:wrap;align-items:center;font-size:13px}.bug-card .id{font-weight:700}.bug-card .status{padding:1px 8px;border-radius:999px;background:var(--failbg);color:var(--fail);font-weight:600}.bug-card .status.ok{background:var(--bg);color:var(--mute)}.bug-card .sev{padding:1px 8px;border-radius:999px;background:var(--bg)}.bug-card .meta{color:var(--mute)}
.bug-card h4{margin:8px 0 6px;font-size:16px}.bug-card p{margin:6px 0}.fix{color:var(--mute);margin:6px 0}code{font-size:13px;background:var(--bg);padding:0 4px;border-radius:4px;word-break:break-word}
.bug-card .grid{margin-top:10px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(360px,1fr));gap:14px}.grid.mob{grid-template-columns:repeat(auto-fill,minmax(220px,1fr))}
figure{margin:0;background:var(--card);border:1px solid var(--line);border-radius:8px;padding:8px}figure img{width:100%;height:auto;display:block;border-radius:4px}figcaption{font-size:12px;color:var(--mute);margin-top:6px}
ul{padding-left:20px}li{margin:4px 0}@media (max-width:640px){.grid,.grid.mob{grid-template-columns:1fr}}
</style></head><body><main>
<h1>The Swiftest — SWF179 — Pet Insurance — Donation Matching V2</h1>
<p class="sub">Pet Insurance Gurus · Convert exp 100053265 (<code>cre-t-179</code>) · Control 1000258324 · V1 …325 · V2 …326 · V3 …327 · V4 …328 · Pages: /, /home/, /comparison/, /compare/ · <strong>Round 2 retest 2026-12-16</strong> · Chrome + Safari, desktop + mobile · <a href="swf179-donation-matching-v2-qa-report-r1.html">R1 report</a></p>
<div class="kpis">
<div class="kpi"><b>${all.P}/${all.P + all.F}</b><span>checks passed across ${ran.length} browsers/devices${all.S ? ` (${all.S} n/a)` : ''}</span></div>
${ran.map((p, i) => `<div class="kpi"><b>${tot[i].P}/${tot[i].P + tot[i].F}</b><span>${esc(p.short)}</span></div>`).join('')}
</div>
<p class="verdict"><strong>Verdict (Round 2): still not ready.</strong> The fix round only partly solved the header overflow. <strong>BUG-01</strong>: V4 still overflows on the most common iPhone widths, 371–399px (390px +9, 375px +24). It fits at 360–370px. <strong>BUG-03</strong> (new): V4 also overflows the desktop header at 992–1149px. The CSS below is verified in all 5 arms from 360 to 1200px and fixes both. R1's BUG-02 (320px) is closed: 320px is below the 360px mobile support floor. Also new: the heart now sits <em>before</em> the label in V1–V4 (Q-02). Please confirm whether the client asked for this, since the brief says after. Copy, hero, V3 decorations, FAQ and all 3 goals still pass everywhere. Before launch, switch the audience to All users.</p>
<h2>Retest of R1 feedback</h2>
<div class="tablewrap"><table><thead><tr><th>R1 item</th><th>Round 2 result</th></tr></thead><tbody>${RETEST.map(([a, b, k]) => `<tr><td>${a}</td><td><span class="st ${k === 'f' ? 'f' : k === 'p' ? 'p' : 's'}">${k === 'f' ? 'Open' : k === 'p' ? 'OK' : k === 'q' ? 'Question' : 'Info'}</span> ${b}</td></tr>`).join('')}</tbody></table></div>

<h2>Findings</h2>${bugCards}

<h2>Wireframe vs live</h2>
<p class="sub">The brief overrides the wireframe on heart placement: after the label, not before it. In R2 the heart is before the label (Q-02). The wireframe nav omits "Vet Approved" (SWF144, live site-wide).</p>
${wire}<div class="grid" style="margin-top:14px">${side}</div>

<h2>What passes</h2><ul>${PASSES.map((n) => `<li>${n}</li>`).join('')}</ul>

<h2>Notes</h2><ul>${NOTES.map((n) => `<li>${n}</li>`).join('')}</ul>

<h2>Test matrix</h2>
<p class="sub">Expected values come from the brief and wireframe, not from the code. "n/a" = the 360px small-phone test (-08) runs on mobile projects only, and the 1024/1080px test (-11) on desktop only. -01b = heart placement per brief (Q-02). "Pass (rerun)" = an intermittent site error (SITE-01) on the first run. "Details" holds the measurements, goal IDs and failure messages.</p>
<div class="tablewrap"><table><thead><tr><th>Test</th>${ran.map((p) => `<th>${esc(p.short)}</th>`).join('')}<th>Finding</th></tr></thead><tbody>${matrix}</tbody></table></div>

<h2>Scope and method</h2>
<ul>
<li>Order followed: R1 findings → deployed Convert code (extracted from <code>window.convert.data</code> and diffed against R1) → live force URLs → Playwright spec <code>my-playwright-project/testing/swf179-donation-matching-v2.spec.js</code> (config <code>swf179.config.js</code>) → this report.</li>
<li>Projects: Chrome desktop (1440×900), Safari/WebKit desktop (1440×900), Pixel 5 (393px), iPhone 12 WebKit (390px), plus a 360px check on both mobiles (mobile support floor is 360px). Extra header width sweeps at 360–1200px (<code>sweep-r2.js</code>, <code>sweep-desk.js</code>) and fix verification (<code>fix-r2.js</code>) in <code>testing/swf179-recon/</code>.</li>
<li>Covered: nav label/heart per arm (text, order, typography, heart gap/centring/size/colour), hero copy and styling, V3 underline/heart geometry, FAQ injection and behaviour, scroll-to-FAQ, coexistence with native FAQs, header layout/overflow, all 4 URLs, goal firing (<code>_conv_q.push</code> spy) for 100038615/100038616/100034508, page JS errors, control unchanged.</li>
</ul>

<h2>Screenshots</h2>${gallery.join('')}
</main></body></html>`;
  fs.writeFileSync(OUT, html);
  console.log('wrote', OUT, (fs.statSync(OUT).size / 1e6).toFixed(1) + ' MB', JSON.stringify(tot), JSON.stringify(all));
})();

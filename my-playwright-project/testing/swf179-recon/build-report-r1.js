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
  { name: 'Chrome Desktop', short: 'Chrome desktop', files: [['chrome-desktop.json'], ['chrome-desktop-red.json', 'harness']], dir: 'chrome-desktop' },
  { name: 'Safari Desktop', short: 'Safari desktop', files: [['safari-desktop.json'], ['safari-v209.json', 'rerun']], dir: 'safari-desktop' },
  { name: 'Mobile Chrome (Pixel 5)', short: 'Pixel 5', files: [['pixel5.json']], dir: 'mobile-chrome-pixel-5-' },
  { name: 'Mobile Safari (iPhone 12)', short: 'iPhone 12', files: [['iphone12.json'], ['iphone12-outbound.json', 'harness']], dir: 'mobile-safari-iphone-12-' },
];

const results = {}; const order = [];
for (const p of PROJECTS) for (const [fname, kind] of p.files) {
  const file = path.join(RES, fname); if (!fs.existsSync(file)) continue;
  const walk = (s) => {
    (s.suites || []).forEach(walk);
    for (const sp of s.specs || []) for (const t of sp.tests) {
      const rs = t.results; if (!rs.length) continue;
      const r = rs.find(x => x.status !== 'passed') || rs[rs.length - 1];
      if (!results[sp.title]) { results[sp.title] = {}; order.push(sp.title); }
      const prev = results[sp.title][p.name];
      let status = r.status === 'passed' ? 'P' : r.status === 'skipped' ? 'S' : 'F';
      if (kind === 'rerun' && prev && prev.status === 'F' && status === 'P') status = 'R';
      results[sp.title][p.name] = {
        status,
        error: [kind === 'harness' && prev && prev.status === 'F' ? 'first run failed on a harness CORS fetch; re-run after harness fix' : '', status === 'R' ? 'first run: ' + prev.error : '', strip(r.error?.message).split('\n').filter(Boolean).slice(0, 6).join('\n')].filter(Boolean).join('\n'),
        notes: (r.annotations || t.annotations || []).map((a) => a.description).filter(Boolean),
      };
    }
  };
  JSON.parse(fs.readFileSync(file, 'utf8')).suites.forEach(walk);
}

const BUGS = [
  { id: 'BUG-01', sev: 'High', where: 'V4 · mobile 320–413px (iPhone 12/13/14, iPhone SE 375, Pixel 5, Galaxy S)', tests: 'V4-07 V4-08',
    title: 'V4 "We Give Back ♥" doesn\'t fit the mobile header: the heart is pushed off-screen and the page scrolls sideways',
    body: '"We Give Back" plus the heart is about 45px wider than "Donate". The mobile nav row (Vet Approved · How We Rank · About · We Give Back ♥) is a single line with no room left, so the last item runs past the right edge. Measured page overflow (Chromium, Pixel 5 UA): <strong>320px +43</strong>, 340px +23, 360px +3, <strong>375px +36</strong>, <strong>390px +21</strong>, 393px +18. It fits from 414px up. The 371–413px band is the worst because the site\'s own 12px-font rule only starts at ≤370px. On iPhone 12 the heart is cut off at the screen edge and the whole page can be dragged sideways (screenshot). Pixel 5 and iPhone 12 both fail V4-07. Control and V1–V3 fit at 390/393.',
    fix: 'Add to the variation CSS. Keep the same rules in <strong>all 5 arms</strong> so the header differs only by label. Verified in Chromium at 320/340/360/375/390/393/414/430px, all arms, no overflow:<pre>@media (max-width:430px){\n  html body .oxy-header-right nav li{margin-right:5px !important}\n  html body .oxy-header-right nav li a,\n  html body .cre-t-179-vetApprovedLink{font-size:13px !important}\n  html body .cre-t-179-navHeart{margin-left:3px}\n}\n@media (max-width:370px){\n  html body .oxy-header-right nav li{margin-right:4px !important}\n  html body .oxy-header-right nav li a,\n  html body .cre-t-179-vetApprovedLink{font-size:11px !important}\n  html body .cre-t-179-navHeart{width:10px !important;height:9px}\n}</pre>Alternatively, if the client prefers not to shrink the nav, let the nav row wrap or scroll horizontally on mobile. That needs a design decision.' },
  { id: 'BUG-02', sev: 'Medium', where: 'V1, V2, V3 · mobile ≤ ~335px', tests: 'V1-08 V2-08 V3-08',
    title: 'V1–V3 "Donate ♥": 5px horizontal scroll at 320px (control fits)',
    body: 'The 12px heart + 5px gap adds 17px to the last nav item. At 320px (iPhone SE 1st gen, small Androids) the page becomes 325px wide and scrolls sideways by 5px. The control "Donate" (no heart) measures 308px and fits. Fine from 340px up. Fails on Pixel 5 and iPhone 12 emulation at 320px.',
    fix: 'The same CSS as BUG-01 fixes this (verified).' },
  { id: 'SITE-01', sev: 'Info', where: 'Site · all arms incl. control · WebKit mostly', tests: 'V2-09 V4-09 (Safari / iPhone 12)',
    title: 'Intermittent JS error from the site\'s breed selector: "i.tippy is not a function" (not caused by SWF179)',
    body: 'The site\'s React breed-select bundle sometimes calls <code>tippy()</code> before the tippy library has loaded. It caused the 3 "target URLs" failures (Safari V2 on <code>/</code>, iPhone 12 V2 <code>/</code> and V4 <code>/comparison/</code>). The cause is not in SWF179\'s code, which never touches tippy or the breed select. Repro on iPhone 12 WebKit, 8 loads per arm: Control 1/8 + 1/8, V4 5/8 + 1/8, V1 1/8. It happens in the control too, so it is a site load-order race. Safari desktop V2-09 passed 2/2 on rerun.',
    fix: 'Optional, site side: guard the tooltip init (<code>if (typeof tippy === "function")</code>) or load tippy before the breed-select bundle. Not a launch blocker for SWF179.' },
  { id: 'Q-01', sev: 'Question', where: 'Convert goals', tests: 'all -05/-06/-10',
    title: 'Custom goals: confirm 100038615 / 100038616 are the "same as SWF167" goals',
    body: 'All three goals attached to exp 100053265 fire correctly in every arm, on all 4 browsers/devices: nav-link click → <strong>100038615</strong>, FAQ open (via the nav link or manually) → <strong>100038616</strong>, outbound partner click (<code>.rt-aff-link</code> mousedown) → <strong>100034508</strong>. In the original SWF167 QA (2026-10-26) the SWF167 custom goal was <code>100038337</code>. That goal is no longer attached to any experiment, and SWF167 (100052999) is no longer in the bundle. 615/616 come from the SWF167 V2 code that is now this test\'s control, so they are most likely the intended pair.',
    fix: 'Client to confirm that 100038615 = "Clicks on Donate link" and 100038616 = "Donations FAQ opens". Nothing to change if so.' },
  { id: 'NOTE-01', sev: 'Low', where: 'All arms (incl. control)', tests: 'code review',
    title: 'Minor, equal across arms: FAQ-open goal also fires on the click that closes the FAQ; nav item is not keyboard-focusable',
    body: 'Goal 100038616 is pushed on <code>mousedown</code> of the FAQ button, so closing the FAQ also fires it. Convert counts a goal once per visitor, so the impact is negligible. The nav item is a bare <code>&lt;li&gt;</code> with no <code>&lt;a&gt;</code>, <code>tabindex</code> or <code>role</code>, so keyboard users can\'t reach it. Both are inherited from SWF167 V2 and identical in all 5 arms, so they don\'t bias the test.',
    fix: 'Optional: fire 100038616 only when the item becomes <code>active</code>. Render the nav item as <code>&lt;a href="#" role="button"&gt;</code>.' },
];
const PASSES = [
  '<strong>Header label + heart</strong> match the brief in every arm on all 4 browsers/devices. Control: "Donate" (no heart). V1/V2/V3: "Donate ♥". V4: "We Give Back ♥". Contact is hidden. The item is last, after How We Rank and About. Font, size, weight and colour match the neighbouring links (-01).',
  'Heart sits <strong>after</strong> the text as the brief asks (not before, as in the wireframe): 5px gap, vertically centred within 1px, 12×11px. The SVG and V3\'s underline/heart are red <code>#D44352</code> (-02).',
  '<strong>Hero copy</strong>: Control/V1/V4 unchanged ("We donate for every policy purchased"). V2/V3 read "We donate for every policy purchased<strong>, plus match your donations</strong>". The addition sits inside the existing paragraph with the same 14px / 400 / rgba(0,0,0,.5) Montserrat (-03).',
  '<strong>V3 decorations</strong> match the wireframe. The red hand-drawn underline spans exactly "match your donations" (left/right edges within 3px, just below the baseline). The heart-with-rays sits right after "donations", raised. On mobile, "match your donations" wraps as one unit to the second line with the underline intact (-03).',
  'Donation FAQ is first in every arm, with the exact copy, collapsed on load (-04). The nav link smooth-scrolls to it and opens it: blue title, no URL hash, question in the upper half of the viewport (-05). Opening a native FAQ closes it and resets aria-expanded (-06).',
  'Nav, hero and FAQ render the same on all 4 target URLs: <code>/</code>, <code>/home/</code>, <code>/comparison/</code>, <code>/compare/</code> (-09). Desktop header fits on one row with no overlap at 1440px in all arms (-07).',
  '<strong>Goals</strong>: 100038615 (nav click), 100038616 (FAQ open) and 100034508 (outbound partner click) fire in every arm (-05, -06, -10).',
];
const NOTES = [
  '<strong>Deployed = local.</strong> The code in Convert (exp version 12) is identical to <code>local_testing/Local2/variation/</code> v5 (control), vB (V1), v2 (V2), va3 (V3) and v4 (V4) .js/.css, apart from Convert\'s wrapper function.',
  '<strong>Convert setup:</strong> 5 arms × 20% (control 1000258324, V1 …325, V2 …326, V3 …327, V4 …328). The location matches SWF167\'s 4 URLs plus their no-trailing-slash forms, which is fine. <strong>The audience is still QA-only</strong> (<code>utm_campaign</code> contains <code>Cro179mode</code>). Switch it to <strong>All users</strong> at launch, as the ticket says.',
  '"Vet Approved" in the live nav comes from the SWF144 test, which is live in all arms. The wireframe leaves it out, which is expected.',
  'Chrome desktop "-02 Decorations are red" first failed on a harness CORS fetch. The SVG is now fetched from the test runner and the test passes in all arms. This was a test-tool issue, not a defect.',
  'iPhone 12 Control-10/V2-10 first skipped because the partner listings had not rendered yet. The test now waits for <code>.rt-aff-link</code>, and both pass on rerun.',
  'Not covered: real iOS/macOS hardware (Playwright WebKit used), Edge/Firefox (not requested this round), and Convert reporting dashboards.',
];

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
  const evidence = {
    'BUG-01': [
      await fig(S('mobile-safari-iphone-12-', 'V4-07-header-layout'), 'iPhone 12 (390px): V4 heart cut off at the right edge, page scrolls sideways', 390),
      await fig(path.join(PR, 'm390-V4-top.png'), 'iPhone 12 (390px), V4 top of page', 390),
      await fig(S('mobile-chrome-pixel-5-', 'V4-08-320'), '320px: V4 runs 33px past the edge', 320),
      await fig(path.join(SHOTS, 'fix-390-V4.png'), 'With suggested CSS: V4 at 390px', 390),
      await fig(path.join(SHOTS, 'fix-320-V4.png'), 'With suggested CSS: V4 at 320px', 320)],
    'BUG-02': [await fig(S('mobile-chrome-pixel-5-', 'V1-08-320'), '320px: V1 "Donate ♥", 5px overflow', 320), await fig(S('mobile-chrome-pixel-5-', 'Control-08-320'), '320px: control fits', 320)],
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

  const bugCards = BUGS.map((b) => `<article class="bug-card sev-${b.sev.toLowerCase()}"><header><span class="id">${b.id}</span><span class="sev">${b.sev}</span><span class="meta">${b.where} · tests: ${b.tests}</span></header><h4>${b.title}</h4><p>${b.body}</p><div class="fix"><strong>Fix:</strong> ${b.fix}</div>${(evidence[b.id] || []).length ? `<div class="grid mob">${evidence[b.id].join('')}</div>` : ''}</article>`).join('');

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
.bug-card header{display:flex;gap:10px;flex-wrap:wrap;align-items:center;font-size:13px}.bug-card .id{font-weight:700}.bug-card .sev{padding:1px 8px;border-radius:999px;background:var(--bg)}.bug-card .meta{color:var(--mute)}
.bug-card h4{margin:8px 0 6px;font-size:16px}.bug-card p{margin:6px 0}.fix{color:var(--mute);margin:6px 0}code{font-size:13px;background:var(--bg);padding:0 4px;border-radius:4px;word-break:break-word}
.bug-card .grid{margin-top:10px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(360px,1fr));gap:14px}.grid.mob{grid-template-columns:repeat(auto-fill,minmax(220px,1fr))}
figure{margin:0;background:var(--card);border:1px solid var(--line);border-radius:8px;padding:8px}figure img{width:100%;height:auto;display:block;border-radius:4px}figcaption{font-size:12px;color:var(--mute);margin-top:6px}
ul{padding-left:20px}li{margin:4px 0}@media (max-width:640px){.grid,.grid.mob{grid-template-columns:1fr}}
</style></head><body><main>
<h1>The Swiftest — SWF179 — Pet Insurance — Donation Matching V2</h1>
<p class="sub">Pet Insurance Gurus · Convert exp 100053265 (<code>cre-t-179</code>) · Control 1000258324 · V1 …325 · V2 …326 · V3 …327 · V4 …328 · Pages: /, /home/, /comparison/, /compare/ · QA 2026-12-16 · Chrome + Safari, desktop + mobile</p>
<div class="kpis">
<div class="kpi"><b>${all.P}/${all.P + all.F}</b><span>checks passed across ${ran.length} browsers/devices${all.S ? ` (${all.S} n/a)` : ''}</span></div>
${ran.map((p, i) => `<div class="kpi"><b>${tot[i].P}/${tot[i].P + tot[i].F}</b><span>${esc(p.short)}</span></div>`).join('')}
</div>
<p class="verdict"><strong>Verdict: not ready. One mobile fix is needed, then ready.</strong> Desktop Chrome and Safari pass in all 5 arms. Copy, heart placement, V3 underline/heart, FAQ behaviour and all 3 goals match the brief and wireframe on every device. <strong>Blocking:</strong> V4 "We Give Back ♥" overflows the mobile header on the most common phone widths, 375–393px (BUG-01). V1–V3 also overflow by 5px at 320px (BUG-02). A CSS fix verified for all arms is included. Before launch, switch the audience from QA-only to All users.</p>

<h2>Findings</h2>${bugCards}

<h2>Wireframe vs live</h2>
<p class="sub">The brief overrides the wireframe on heart placement: after the label, not before it. The wireframe nav omits "Vet Approved" (SWF144, live site-wide).</p>
${wire}<div class="grid" style="margin-top:14px">${side}</div>

<h2>What passes</h2><ul>${PASSES.map((n) => `<li>${n}</li>`).join('')}</ul>

<h2>Notes</h2><ul>${NOTES.map((n) => `<li>${n}</li>`).join('')}</ul>

<h2>Test matrix</h2>
<p class="sub">Expected values come from the brief and wireframe, not from the code. "n/a" = the 320px test runs on mobile projects only. "Pass (rerun)" = an intermittent site error (SITE-01) on the first run. "Details" holds the measurements, goal IDs and failure messages.</p>
<div class="tablewrap"><table><thead><tr><th>Test</th>${ran.map((p) => `<th>${esc(p.short)}</th>`).join('')}<th>Finding</th></tr></thead><tbody>${matrix}</tbody></table></div>

<h2>Scope and method</h2>
<ul>
<li>Order followed: wireframe → local code (v5/vB/v2/va3/v4) → deployed Convert code (extracted from <code>window.convert.data</code>, identical) → live force URLs → Playwright spec <code>my-playwright-project/testing/swf179-donation-matching-v2.spec.js</code> (config <code>swf179.config.js</code>) → this report.</li>
<li>Projects: Chrome desktop (1440×900), Safari/WebKit desktop (1440×900), Pixel 5 (393px), iPhone 12 WebKit (390px), plus a 320px check on both mobiles. Extra header sweep at 320–430px and fix verification in <code>testing/swf179-recon/sweep.js</code>.</li>
<li>Covered: nav label/heart per arm (text, order, typography, heart gap/centring/size/colour), hero copy and styling, V3 underline/heart geometry, FAQ injection and behaviour, scroll-to-FAQ, coexistence with native FAQs, header layout/overflow, all 4 URLs, goal firing (<code>_conv_q.push</code> spy) for 100038615/100038616/100034508, page JS errors, control unchanged.</li>
</ul>

<h2>Screenshots</h2>${gallery.join('')}
</main></body></html>`;
  fs.writeFileSync(OUT, html);
  console.log('wrote', OUT, (fs.statSync(OUT).size / 1e6).toFixed(1) + ' MB', JSON.stringify(tot), JSON.stringify(all));
})();

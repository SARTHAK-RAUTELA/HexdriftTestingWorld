// Builds qa-knowledge-base/auk/auk22-qa-report.html from the Playwright JSON results + screenshots (base64-embedded)
const fs = require('fs');
const path = require('path');
const KB = path.join(__dirname, '..', '..', 'qa-knowledge-base', 'auk');
const RES = path.join(KB, 'auk22-results');
const SH = path.join(KB, 'auk22-screenshots');
const WF = 'C:/Users/Sarthak Rautela/Downloads/CRE Wireframes/Screenshot 2026-12-10 130317.png';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const img = (f, cap, w = 640) => {
  const p = path.isAbsolute(f) ? f : path.join(SH, f);
  if (!fs.existsSync(p)) return `<em>missing ${esc(f)}</em>`;
  return `<figure><img style="max-width:${w}px" src="data:image/png;base64,${fs.readFileSync(p).toString('base64')}"><figcaption>${cap}</figcaption></figure>`;
};

// collect results: later files override earlier ones for the same test
function collect(files) {
  const out = {};
  for (const f of files) {
    const p = path.join(RES, f); if (!fs.existsSync(p)) continue;
    const walk = s => { for (const sp of s.specs || []) for (const t of sp.tests) for (const r of t.results) {
      const id = sp.title.slice(0, 5);
      const diag = t.annotations.filter(a => a.type !== 'skip').map(a => a.type + ': ' + a.description);
      out[id] = { title: sp.title, status: r.status, err: r.error ? r.error.message.replace(/\x1b\[[0-9;]*m/g, '').split('\n')[0] : '', diag: [...new Set(diag)].join('\n') };
    } (s.suites || []).forEach(walk); };
    JSON.parse(fs.readFileSync(p, 'utf8')).suites.forEach(walk);
  }
  return out;
}
const B = {
  'Desktop Chrome 1440': collect(['desktop-chrome-full.json', 'desktop-chrome-rerun.json']),
  'Desktop Edge 1440': collect(['desktop-edge-a.json', 'desktop-edge-b.json']),
};
const ids = [...new Set(Object.values(B).flatMap(o => Object.keys(o)))].sort();
const titleOf = id => (Object.values(B).find(o => o[id]) || {})[id].title;
const badge = s => ({ passed: '<span class="b pass">PASS</span>', failed: '<span class="b fail">FAIL</span>', skipped: '<span class="b skip">N/A</span>' }[s] || '<span class="b skip">—</span>');
const BUGMAP = { 'TC-05': 'BUG-02', 'TC-09': 'BUG-01', 'TC-10': 'BUG-03', 'TC-13': 'BUG-04' };
let pass = 0, fail = 0, skip = 0;
for (const o of Object.values(B)) for (const r of Object.values(o)) r.status === 'passed' ? pass++ : r.status === 'failed' ? fail++ : skip++;

const matrix = ids.map(id => `<tr><td><b>${id}</b></td><td>${esc(titleOf(id).slice(6))}</td>${Object.values(B).map(o => {
  const r = o[id]; if (!r) return '<td>—</td>';
  return `<td>${badge(r.status)}${r.status === 'failed' && BUGMAP[id] ? ` <a href="#${BUGMAP[id]}">${BUGMAP[id]}</a>` : ''}<details><summary>evidence</summary><pre>${esc((r.err ? 'ERROR: ' + r.err + '\n' : '') + r.diag).slice(0, 1500)}</pre></details></td>`;
}).join('')}</tr>`).join('');

const BUGS = [
  ['BUG-01', 'Medium', 'Early arrival: an empty Buy Box section is moved to the top, then the 752px block pops in and pushes "Grow anything that sprouts!" off screen',
    `The site renders the Buy Box late (the section first holds only a <code>&lt;script&gt;</code>; the content is added after load — seen at ~1 s, ~5 s, ~9 s and &gt;10 s across runs). The variation moves the section as soon as the trigger fires, whether or not it has content. Until it renders it is 0px tall (no top Buy Box). When it renders, everything below it is pushed down by ~752px while the user is reading that area.`,
    `Desktop Edge TC-09: section moved with 1 child (script only), no <code>#auk-mini-2</code>; screenshots below. Also reproduced in 2 of 4 recon runs on Chrome (fast scroll / jump to the section in the first seconds). The Chrome spec run happened to render in time.`,
    `In <code>placeSectionNow()</code>/<code>checkPosition()</code>, only move when <code>#auk-mini-2</code> exists. Watch for it (MutationObserver) and do the first move then, while the target is still off screen. Alternatively wait for <code>#auk-mini-2</code> in the initial <code>waitForElement</code> instead of the bare section wrapper.`,
    ['desktop-edge/tc09a-early-arrival.png', 'Edge — user arrives at the section: no Buy Box above "Grow anything that sprouts!"'],
    ['desktop-edge/tc09b-after-late-render.png', 'Edge — seconds later, same scroll position: Buy Box renders and pushes the section the user was reading off screen']],
  ['BUG-02', 'Medium', 'Jumping to the end of the page (End key, fast flick, footer link) while the Buy Box is at the top: the page jumps 840px and the user lands above the end',
    `<code>checkPosition()</code> runs after scrolling stops and moves the box home with <code>moveKeepingView(moveSectionHome, true)</code>. That keeps the <i>target</i> still and scrolls by −840px, but the home slot is near the bottom, so the content the user was looking at (footer area) moves by 840px. The user pressed End and ends up 840px above the end of the page.`,
    `Chrome + Edge TC-05: before = scrollY 20,651 (end of page); after = 19,811; visible jump of on-screen content 840px. Normal continuous scrolling (TC-03) is fine: the box moves home ~3,100px after the target and nothing visibly jumps.`,
    `When moving home, anchor on the content the user is looking at rather than on the target. Compensate only for the part of the page above the viewport: if the home slot is above the viewport, scroll by the block height; if it is below, don't scroll. Or skip the move when the home slot is on screen, and do it once the user scrolls away.`],
  ['BUG-03', 'Medium', 'Visitor who loads the page already below the trigger point (reload, Back from a product/cart page) is never put into the test on that view',
    `The AUK22 trigger in the Convert project JS only activates on <code>entry.isIntersecting</code>. If the page opens with "Grow anything that sprouts!" already above the screen, the observer's first callback is not intersecting and nothing fires until the user scrolls back up to it. The AUK23 trigger handles this (<code>isIntersecting || boundingClientRect.top &lt; 0</code>); AUK22's does not.`,
    `Chrome + Edge TC-10: reload at scrollY 10,649 (scroll restored): body class missing, Convert bucket null after 9 s.`,
    `Use the same condition as AUK23: <code>if (entry.isIntersecting || entry.boundingClientRect.top &lt; 0)</code>.`],
  ['BUG-04', 'Low', 'Debug logging left on in the production trigger',
    `AUK22 trigger in Convert project JS has <code>var debug = 1; /* set to 0 before going live */</code>.`,
    `Chrome + Edge TC-13: console shows "cre-t-22-auk scroll trigger ready" (×2) and "cre-t-22-auk activated for 100053237" for every visitor. vB.js itself has debug = 0.`,
    `Set <code>debug = 0</code> in the trigger.`],
];
const bugHtml = BUGS.map(b => `<div class="bug" id="${b[0]}"><h3>${b[0]} <span class="sev ${b[1]}">${b[1]}</span> ${b[2]}</h3>
<p><b>What happens:</b> ${b[3]}</p><p><b>Evidence:</b> ${b[4]}</p><p><b>Suggested fix:</b> ${b[5]}</p>${b.slice(6).map(s => img(s[0], s[1], 560)).join('')}</div>`).join('');

const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>AUK22 — Add Buy Card Higher Up — QA Report</title>
<style>
body{font:14px/1.5 -apple-system,Segoe UI,Roboto,sans-serif;color:#1f2a22;max-width:1180px;margin:0 auto;padding:24px;background:#fbfaf6}
h1{margin:0 0 4px;font-size:24px}h2{margin-top:36px;border-bottom:2px solid #2e7d4f;padding-bottom:4px}h3{font-size:16px;margin:0 0 8px}
table{border-collapse:collapse;width:100%;background:#fff}td,th{border:1px solid #dfe3dc;padding:6px 8px;vertical-align:top;text-align:left}th{background:#eef3ec}
.b{display:inline-block;padding:1px 8px;border-radius:10px;font-weight:600;font-size:12px}.pass{background:#d7f0dc;color:#1b6b35}.fail{background:#fbd9d6;color:#a3261b}.skip{background:#eee;color:#666}
.verdict{background:#fff4e0;border-left:5px solid #e08a00;padding:12px 16px;margin:16px 0}.cards{display:flex;gap:12px;flex-wrap:wrap}.card{background:#fff;border:1px solid #dfe3dc;border-radius:8px;padding:10px 16px;min-width:120px}.card b{font-size:22px;display:block}
.bug{background:#fff;border:1px solid #dfe3dc;border-left:5px solid #c0392b;border-radius:6px;padding:14px 18px;margin:14px 0}
.sev{font-size:12px;padding:1px 8px;border-radius:10px;color:#fff}.High{background:#c0392b}.Medium{background:#e08a00}.Low{background:#7f8c8d}
figure{display:inline-block;margin:8px 12px 8px 0;vertical-align:top}figure img{border:1px solid #ccc;border-radius:4px;display:block}figcaption{font-size:12px;color:#555;max-width:560px}
pre{white-space:pre-wrap;font-size:11px;background:#f4f4f0;padding:6px;margin:4px 0;max-height:260px;overflow:auto}code{background:#f0f0ea;padding:0 3px;border-radius:3px}
details summary{cursor:pointer;font-size:11px;color:#2e7d4f}
</style></head><body>
<h1>AUK22 — Homepage — Add Buy Card Higher Up</h1>
<div>auk.com · Convert exp <b>100053237</b> · Control 1000258262 / V1 1000258263 · Audience: all users (<code>cro_mode=qa</code> during QA) · Homepage · Code: <code>cre-t-22-auk</code> (Local2 vB.js/vB.css = deployed v12) · QA date 2026-12-10 · Round 1</div>

<div class="verdict"><b>Verdict: NOT READY.</b> The core build works as agreed for client option #2. One Buy Box moves above "Grow anything that sprouts!" while the user scrolls and returns to the bottom afterwards, with <b>0px visible jump</b> during normal scrolling. Add to Cart works in both places and all three goals separate Top / Bottom / Either correctly. Three Medium issues affect real visitors, though: an empty slot followed by a 752px pop-in for early arrivals, an 840px jump on End-key/fast jumps, and no activation for visitors who load below the trigger. There is also one Low debug-logging issue. Coverage so far: desktop Chrome and Edge only (see "Not run").</div>

<div class="cards"><div class="card"><b>${pass}</b>passed</div><div class="card"><b>${fail}</b>failed</div><div class="card"><b>${skip}</b>n/a</div><div class="card"><b>4</b>bugs (3 Medium, 1 Low)</div><div class="card"><b>2 / 7</b>projects run</div></div>

<h2>Build under test (client-approved option #2)</h2>
<p>A clone of the Buy Box was not feasible, so the client approved option #2: <i>"dynamically reposition the existing section"</i>. There is a single instance, so selections are shared between the top and bottom places. This is expected and not a bug. How it works:</p>
<ul>
<li><b>Trigger</b> (Convert project JS): an IntersectionObserver on <code>.SeedsSlider &gt; section</code> with a 300px bottom margin sets <code>window.test_AUK22_Experiment = 1</code> and runs <code>executeExperiment</code>. Location condition = that flag.</li>
<li><b>Variation</b> (vB.js): a hidden home marker is left in the original place. The ProductBlock section is moved before the SeedsSlider section (class <code>cre-t-22-auk-at-top</code>). A debounced scroll/resize handler moves it home when the target is &gt;2.5 screens above or &gt;3.5 screens below, and back again when the target is just off screen. When the place being changed is above the viewport, it scrolls the page by the same amount.</li>
<li><b>Goals:</b> 100038580 Bottom = <code>.ProductBlock:not(.cre-t-22-auk-at-top) [data-testid="add-to-cart"]</code> · 100038581 Top = <code>.ProductBlock.cre-t-22-auk-at-top …</code> · 100038582 Either = <code>.ProductBlock …</code></li>
</ul>

<h2>Wireframe vs live</h2>
${img(WF, 'Wireframe: Buy Box inserted after the photo carousel, above "Grow anything that sprouts!"', 520)}
${img('desktop-edge/tc02c-carousel-into-buy-box.png', 'Live V1 (Edge 1440): photo carousel → Buy Box. Same block as the bottom one: 1440×752, 28px gap above, 60px gap to "Grow anything" below', 560)}
${img('desktop-chrome/tc02a-bottom-buy-box-native.png', 'Native bottom Buy Box (reference): identical layout and size', 560)}

<h2>Bugs</h2>${bugHtml}

<h2>Test matrix</h2>
<table><tr><th>ID</th><th>Test</th>${Object.keys(B).map(k => `<th>${k}</th>`).join('')}</tr>${matrix}</table>
<p style="font-size:12px;color:#666">TC-14 (AUK22 + AUK23 together) is mobile-only, so it is N/A on desktop. Chrome results are the first full run with the fixed tests re-run (cart check, jump detector and early-arrival method were corrected after run 1).</p>

<h2>Key evidence</h2>
${img('desktop-chrome/tc07-after-top-atc.png', 'Top Buy Box → Add to Cart: cart drawer opens with Auk Mini 2 (Cream / Oak, $229). Goals sent: 100038581 Top + 100038582 Either; Bottom not sent', 560)}
${img('desktop-edge/tc04-bottom-buy-box-after-scrolling-on.png', 'After scrolling on: Buy Box back in its original bottom slot. Add to Cart there sends 100038580 Bottom + 100038582 Either; Top not sent', 560)}
${img('desktop-edge/tc06-top-buy-box-swatch.png', 'Top Buy Box: colour swatch works ($229 → $249 for Espresso / Walnut), and the box stays in place', 560)}
${img('desktop-edge/tc11-resize-390.png', 'Resize to 390px with box at top: full width, no horizontal overflow', 300)}
${img('desktop-edge/tc12a-control-target-area.png', 'Control: carousel goes straight to "Grow anything that sprouts!", no Buy Box moved', 560)}
<p><b>Move log, full scroll down and back up (Chrome TC-03):</b> TOP at y 7,500 (0px jump) → HOME at y 12,500 (view re-anchored to 11,660, 0px visible jump) → TOP on the way up at y 10,651 (re-anchored, 0px) → HOME at y 5,241 (0px).</p>

<h2>Questions for the client</h2>
<ul>
<li><b>Q-01</b> The site's "Experiment preview" panel also lists <b>"Add Homepage Sections"</b>. Does it run alongside AUK22? If it adds or reorders sections around the carousel or SeedsSlider, it changes where the Buy Box lands.</li>
<li><b>Q-02</b> AUK23 (sticky "Choose your color" CTA, mobile) scrolls to the Buy Box Add to Cart. With AUK22, that is the top Buy Box when it is in place. Is a click from the AUK23 CTA expected to count as the "Top" goal? Not yet verified on mobile (see below).</li>
<li><b>Q-03</b> The sticky header has a "Shop Mini 2" button. If it scrolls to the Buy Box on the homepage, should it go to the top or the bottom place? Not tested.</li>
</ul>

<h2>Not run / coverage gaps</h2>
<ul>
<li><b>Desktop Firefox, Desktop Safari (WebKit), Tablet 1024, Pixel 5, iPhone 12</b>: the suite is written for these (<code>auk22.config.js</code>), but the Firefox run was stopped by low system memory and the rest were not started. Mobile matters most for BUG-01/02, because touch flicks scroll far before stopping.</li>
<li><b>TC-14</b> AUK22 + AUK23 together on mobile: not run.</li>
<li>Header "Shop Mini 2" button behaviour with the box at the top: not tested.</li>
</ul>
<p style="font-size:12px;color:#666">Spec: <code>testing/auk22-buy-card-higher.spec.js</code> · Config: <code>auk22.config.js</code> · Recon: <code>testing/auk22-recon/</code> · Videos (.mp4) blocked during runs to save memory. Visitors first opened <code>?country=US</code> to get US pricing.</p>
</body></html>`;
const out = path.join(KB, 'auk22-qa-report.html');
fs.writeFileSync(out, html);
console.log(out, (fs.statSync(out).size / 1024 / 1024).toFixed(1) + ' MB', { pass, fail, skip });

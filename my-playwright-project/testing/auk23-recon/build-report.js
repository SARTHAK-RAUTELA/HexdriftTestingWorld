// Builds qa-knowledge-base/auk/auk23-qa-report.html from evidence JSON + screenshots (base64-embedded)
const fs = require('fs');
const path = require('path');
const KB = path.join(__dirname, '..', '..', 'qa-knowledge-base', 'auk');
const SH = path.join(KB, 'auk23-screenshots');
const img = (p, alt, w = 300) => { const f = path.isAbsolute(p) ? p : path.join(SH, p); if (!fs.existsSync(f)) return '<em>missing ' + alt + '</em>'; return `<figure><img style="width:${w}px" src="data:image/png;base64,${fs.readFileSync(f).toString('base64')}" alt="${alt}"><figcaption>${alt}</figcaption></figure>`; };
const ev = JSON.parse(fs.readFileSync(path.join(SH, 'evidence-warm.json'), 'utf8')).warm;
const st = ev.style;

const TCS = [
  ['TC-01', 'Bucketed into V1 (1000258252), body.cre-t-23 added, exactly one CTA injected', 'PASS', 'variation_id 1000258252, 1 × .cre-t-23-cta'],
  ['TC-02', 'Control arm (1000258251): no CTA, no body class', 'PASS', 'cta:false, body:false'],
  ['TC-03', 'Desktop visitor not bucketed (audience = mobile only)', 'PASS', 'Desktop → Convert devices DESK, 100053232 never in _conv_v'],
  ['TC-04', 'CTA hidden while the hero is on screen (top of page)', 'FAIL', 'Visible at scrollY 0 over the hero — BUG-02'],
  ['TC-05', 'CTA visible after the hero / in the reviews + Trustpilot area (wireframe position)', 'PASS', 'visible from y=40 to y=6000'],
  ['TC-06', 'Copy "CHOOSE YOUR COLOR · &lt;strike&gt; &lt;price&gt;", uppercase, strike has line-through', 'PASS', st.text],
  ['TC-07', 'Price + strikethrough match the Buy Box order total (default variant)', 'PASS', `Box ${st.box.strike} / ${st.box.price} = CTA ${st.ctaStrike} / ${st.ctaPrice}`],
  ['TC-08', 'Colour change updates CTA price/strike — all 5 swatches', 'PASS', ev.swatches.map(s => `${s.name}: ${s.ctaStrike}→${s.ctaPrice}`).join('; ') + ' (already in sync at 300 ms)'],
  ['TC-09', 'Click smooth-scrolls to the Buy Box (animated)', 'PASS', `${ev.click.start}px → ${ev.click.end}px over ${ev.click.frames} distinct frames`],
  ['TC-10', 'After click: colour picker + ATC fully in viewport', 'PASS', `Colour group ${ev.click.colorTop}–${ev.click.colorBottom}px, ATC ${ev.click.atcTop}–${ev.click.atcBottom}px of ${ev.click.vh}px`],
  ['TC-11', 'CTA hides while the Buy Box ATC is on screen', 'PASS', 'visible:false at y=' + ev.afterClick.y],
  ['TC-12', 'CTA re-appears when scrolling back above the Buy Box, no duplicates', 'PASS', 'visible at y=' + ev.backUp.y + ', count 1'],
  ['TC-13', 'Style matches native Buy Box ATC (font size, colour)', 'FAIL', `font-size ${st.cta.fontSize} vs ${st.atc.fontSize}; bg ${st.cta.backgroundColor} vs ${st.atc.backgroundColor} — BUG-03`],
  ['TC-14', 'Geometry vs wireframe: width / side margins / height / bottom gap', 'FAIL', `width ${st.cta.width} vs ${st.atc.width}; margins ${st.cta.left}/${st.cta.rightGap} vs 14/14 — BUG-03; height ${st.cta.height} vs ${st.atc.height} ✓; bottom gap ${st.cta.bottomGap}px ✓ (wireframe ≈13)`],
  ['TC-15', 'Label fits on one line, no overflow (393 px)', 'PASS', `overflow:${st.overflow}, ${st.textPadL}px / ${st.textPadR}px inner space`],
  ['TC-16', 'CTA not covered by other fixed UI', 'PASS', 'CTA is the top-most element at its centre'],
  ['TC-17', 'CTA is built reliably when the page loads slowly (no fast scroll to Buy Box)', 'FAIL', '3/3 runs with normal video loading: Convert ran V1, CTA never built — BUG-01'],
  ['TC-18', 'No JS errors from cre-t-23', 'PASS', 'none (debug logs only — BUG-04)'],
  ['TC-19', 'Below the Buy Box / footer behaviour', 'INFO', 'CTA re-appears over the footer (y=' + ev.footer.y + ') — Q-01'],
  ['TC-20', 'iPhone 12 (WebKit), Galaxy S8 360 px, iPhone SE 375 px, landscape', 'NOT RUN', 'Suite written (auk23-sticky-buy-button.spec.js); run stopped by low system memory'],
];
const pass = TCS.filter(t => t[2] === 'PASS').length, fail = TCS.filter(t => t[2] === 'FAIL').length, other = TCS.length - pass - fail;

const BUGS = [
  ['BUG-01', 'High', 'CTA never appears when the Buy Box loads more than 15 s after the variation runs',
    `vB.js starts with <code>waitForElement('…[data-testid="add-to-cart"]', init, 50, 15000)</code>. The Buy Box (~18,500 px down) is rendered late by the site — after the page's heavy assets (hero/section videos) finish, or when the user scrolls near it. In every run with videos loading normally (3/3), Convert executed 100053232 but the ATC appeared after the 15 s window, so <code>init()</code> never ran: no body class, no CTA — the visitor silently sees the control while being counted as V1. With videos blocked the Buy Box loaded in time and the CTA worked, confirming a timing race that will hit slower phones / connections most.`,
    `Pixel 5, normal load: slow scroll 0 → 6,150 px over ~1 min: ATC false, CTA false. Jump to the Buy Box: ATC true, CTA <b>still</b> false. Back up to 3,386 px: CTA false.`,
    `Drop the hard 15 s timeout (the included <code>observeSelector</code> helper is unused); inject the CTA right away, then fill price + scroll target once the Buy Box appears.`],
  ['BUG-02', 'High', 'CTA shows over the hero on page load — spec: "appear once the user scrolls past the hero section"',
    `Visibility is only toggled against the ATC position, never against the hero, and only on scroll events. Result: CTA visible at scrollY 0 over the hero (screenshot).`,
    `scrollY 0 → visible; mid-hero → visible.`,
    `Hide while the hero is in view (<code>hero.getBoundingClientRect().bottom &gt; 0</code>) and run the check once on init.`],
  ['BUG-03', 'Medium', 'Button style does not match the native Buy Box button / wireframe',
    `<table class="mini"><tr><th>Property</th><th>Native ATC</th><th>Wireframe</th><th>Sticky CTA</th></tr>
     <tr><td>font-size</td><td>${st.atc.fontSize}</td><td>≈13 px</td><td class="bad">${st.cta.fontSize}</td></tr>
     <tr><td>background</td><td>${st.atc.backgroundColor}</td><td>rgb(52, 137, 81)</td><td class="bad">${st.cta.backgroundColor} (#2e8b4e)</td></tr>
     <tr><td>width / side margins</td><td>${st.atc.width}px / 14px</td><td>365px / 14px</td><td class="bad">${st.cta.width}px / 16px</td></tr>
     <tr><td>height</td><td>${st.atc.height}px</td><td>≈47px</td><td>${st.cta.height}px ✓</td></tr>
     <tr><td>font / weight / tracking</td><td colspan="2">Arizona Sans 700, 1.5px, uppercase</td><td>same ✓</td></tr>
     <tr><td>shadow</td><td>none</td><td>soft shadow</td><td>0 4px 14px rgba(0,0,0,.25) ✓</td></tr></table>`,
    '', `In vB.css: <code>font-size:13px; background:#338951;</code> and wrapper side padding 14px.`],
  ['BUG-04', 'Low', 'Debug logging left on; variation re-initialises on every colour change',
    `<code>debug=1</code> logs "cre-t-23 initialized" in production. Changing colour updates <code>?variant=</code> in the URL, Convert re-runs the experience and <code>init()</code> runs again (5 logs after 5 colour clicks). Guards stop a duplicate CTA, so nothing visible.`, '', 'Set <code>debug=0</code>.'],
];
const QS = [
  ['Q-01', 'Below the Buy Box the CTA re-appears over the footer (it is only hidden while the ATC itself is on screen). Keep it visible after the Buy Box, or hide once the user has passed it?'],
  ['Q-02', 'No click goal fires for the sticky CTA (the experiment has 13 goals, none specific to this button). Is a "sticky CTA click" goal needed?'],
  ['Q-03', 'Other homepage tests run at the same time: "Add Buy Card Higher Up" (in the site QA panel) and 100053237 (cre-t-22-auk). If the Buy Card moves, the sticky CTA hide/scroll logic interacts with it — confirm the tests are mutually exclusive.'],
];

const badge = s => `<span class="b ${s.replace(' ', '').toLowerCase()}">${s}</span>`;
const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>AUK23 — Homepage Sticky Buy Button — QA Report</title>
<style>
body{font-family:Segoe UI,Arial,sans-serif;margin:0;background:#f5f6f4;color:#1d2b22}
header{background:#1f4d33;color:#fff;padding:28px 40px}header h1{margin:0 0 6px;font-size:26px}header p{margin:2px 0;opacity:.9}
main{max-width:1180px;margin:0 auto;padding:24px 40px}section{background:#fff;border-radius:10px;padding:20px 24px;margin:18px 0;box-shadow:0 1px 3px rgba(0,0,0,.08)}
h2{margin-top:0;color:#1f4d33}.kpis{display:flex;gap:14px}.kpi{flex:1;background:#fff;border-radius:10px;padding:16px;text-align:center;box-shadow:0 1px 3px rgba(0,0,0,.08)}
.kpi b{display:block;font-size:34px}.kpi.p b{color:#2e7d32}.kpi.f b{color:#c62828}.kpi.o b{color:#8a6d00}
table{border-collapse:collapse;width:100%;font-size:14px}th,td{border-bottom:1px solid #e3e6e1;padding:8px;text-align:left;vertical-align:top}th{background:#eef2ec}
.b{display:inline-block;padding:2px 8px;border-radius:10px;font-size:12px;font-weight:700;color:#fff}.pass{background:#2e7d32}.fail{background:#c62828}.info{background:#5c6bc0}.notrun{background:#8a8a8a}
.sev-High{background:#c62828}.sev-Medium{background:#ef6c00}.sev-Low{background:#8a8a8a}
.bug{border-left:5px solid #c62828;padding:6px 16px;margin:16px 0;background:#fdf7f7}.bug.Medium{border-color:#ef6c00;background:#fffaf3}.bug.Low{border-color:#8a8a8a;background:#fafafa}
.verdict{font-size:20px;font-weight:700;color:#c62828}figure{display:inline-block;margin:8px 12px 8px 0;vertical-align:top}figure img{border:1px solid #ccc;border-radius:6px}figcaption{font-size:12px;color:#555;max-width:300px}
.mini{width:auto}.mini td,.mini th{padding:4px 10px}.bad{color:#c62828;font-weight:700}code{background:#eef2ec;padding:1px 4px;border-radius:3px}
footer{text-align:center;color:#777;font-size:12px;padding:24px}
</style></head><body>
<header><h1>AUK23 — Homepage — Sticky Buy Button</h1>
<p>Client: Auk (auk.com) · Platform: Convert · Experiment 100053232 · Control 1000258251 / Variation 1 1000258252</p>
<p>QA date: 2026-12-08 · Tester: Sarthak (Brillmark QA) · Targeting: Homepage, mobile only</p></header>
<main>
<section><h2>Verdict</h2><p class="verdict">NOT READY — 2 High, 1 Medium, 1 Low</p>
<p>Once the CTA exists, the core behaviour works: copy, live price + strikethrough for all 5 colours, smooth scroll to the Buy Box, and hiding while the Buy Box button is on screen all pass. Blockers: (1) the CTA is never created when the Buy Box loads after the hard 15 s wait, and (2) it shows over the hero instead of after it. Style is close but uses a bigger font, a slightly different green and wider side margins than the native button and wireframe.</p></section>

<div class="kpis"><div class="kpi"><b>${TCS.length}</b>Test cases</div><div class="kpi p"><b>${pass}</b>Passed</div><div class="kpi f"><b>${fail}</b>Failed</div><div class="kpi o"><b>${other}</b>Info / Not run</div></div>

<section><h2>Contents</h2><ol><li><a href="#env">Environment</a></li><li><a href="#tc">Test cases</a></li><li><a href="#bugs">Bugs</a></li><li><a href="#q">Questions</a></li><li><a href="#design">Wireframe vs live</a></li><li><a href="#notes">Harness notes</a></li></ol></section>

<section id="env"><h2>Test environment</h2><table>
<tr><th>Item</th><th>Value</th></tr>
<tr><td>Control URL</td><td>https://www.auk.com/?cro_mode=qa&amp;_conv_eforce=100053232.1000258251</td></tr>
<tr><td>Variation URL</td><td>https://www.auk.com/?cro_mode=qa&amp;_conv_eforce=100053232.1000258252</td></tr>
<tr><td>Device run</td><td>Mobile Chrome — Pixel 5 emulation (393×727, Chromium 147, Playwright), country = US (USD)</td></tr>
<tr><td>Desktop check</td><td>Desktop Chromium (audience negative)</td></tr>
<tr><td>Not run</td><td>iPhone 12 (WebKit), Galaxy S8 360 px, iPhone SE 375 px, Pixel 5 landscape — the full suite was stopped by low system memory</td></tr>
<tr><td>Code</td><td>Deployed Convert change 1000154281 is identical to local vB.js / vB.css</td></tr></table></section>

<section id="tc"><h2>Test cases — Pixel 5</h2><table><tr><th>ID</th><th>Check</th><th>Result</th><th>Evidence</th></tr>
${TCS.map(t => `<tr><td>${t[0]}</td><td>${t[1]}</td><td>${badge(t[2])}</td><td>${t[3]}</td></tr>`).join('')}</table></section>

<section id="bugs"><h2>Bugs</h2>
${BUGS.map(b => `<div class="bug ${b[1]}"><h3>${b[0]} <span class="b sev-${b[1]}">${b[1]}</span> ${b[2]}</h3><p>${b[3]}</p>${b[4] ? `<p><b>Evidence:</b> ${b[4]}</p>` : ''}<p><b>Suggested fix:</b> ${b[5]}</p>
${b[0] === 'BUG-02' ? img('w1-top-of-page-cta-over-hero.png', 'BUG-02: CTA visible over the hero at scrollY 0') : ''}
${b[0] === 'BUG-03' ? img('w4-cta-closeup.png', 'Sticky CTA close-up (15 px text, #2e8b4e)', 420) : ''}</div>`).join('')}
</section>

<section id="q"><h2>Questions for client / dev</h2><table>${QS.map(q => `<tr><td><b>${q[0]}</b></td><td>${q[1]}</td></tr>`).join('')}</table></section>

<section id="design"><h2>Wireframe vs live</h2>
${img('C:/Users/Sarthak Rautela/Downloads/Group 3.png', 'Wireframe (Control / Variation 1)', 520)}
${img('w3-reviews-area-vs-wireframe.png', 'Live V1 — reviews / Trustpilot area (same spot as the wireframe)')}
${img('w2-just-past-hero.png', 'Live V1 — near the top of the page')}
${img('w5-after-cta-click.png', 'After CTA click — colour picker + Buy Box in view, CTA hidden')}
${img('w6-footer.png', 'Footer — CTA visible again (Q-01)')}
${img('c1-control-mid-page.png', 'Control — no sticky CTA')}
<p style="font-size:13px;color:#555">The "Experiment preview" panel in the screenshots is the site's own <code>cro_mode=qa</code> tool, not part of the variation.</p></section>

<section id="notes"><h2>Harness notes</h2><ul>
<li><b>Convert device detection:</b> Convert decides the device on its CDN; headless Chromium is always classed DESK, so the mobile-only audience never matched. The served Convert bundle's <code>device</code> flag was rewritten to <code>{"mobile":true}</code> (what a real phone receives — checked with curl and a mobile UA). Audience: <code>cro_mode=qa</code> AND <code>is_mobile</code>; location: homepage.</li>
<li><b>Country:</b> from outside the US the site opens a country picker and prices in EUR; <code>?country=US</code> was set first. Prices seen: $239 → $229 (4 colours), $259 → $249 (Espresso / Walnut).</li>
<li><b>Video files</b> were blocked in the evidence pass to keep memory down; this is also what let the Buy Box load in time (see BUG-01).</li>
<li>Automation: <code>my-playwright-project/testing/auk23-sticky-buy-button.spec.js</code> + <code>auk23.config.js</code> (6 device projects); evidence script <code>testing/auk23-recon/evidence.js</code>.</li></ul></section>
</main><footer>AUK23 QA · Brillmark · 2026-12-08 · Playwright</footer></body></html>`;
fs.writeFileSync(path.join(KB, 'auk23-qa-report.html'), html);
console.log('written', path.join(KB, 'auk23-qa-report.html'), (html.length / 1024).toFixed(0) + ' KB', { pass, fail, other });

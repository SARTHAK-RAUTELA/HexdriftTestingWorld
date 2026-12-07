// SWF178 QA report builder: reads swf178-recon/xb-*.json + PNGs, writes the HTML report into the KB.
const fs = require('fs'), path = require('path');
const KB = path.join(__dirname, '..', '..', 'qa-knowledge-base', 'travel-insurance-gurus');
const R = path.join(KB, 'swf178-recon');
const OUT = path.join(KB, 'swf178-elevate-faye-qa-report.html');
const img = n => 'data:image/png;base64,' + fs.readFileSync(path.join(R, n)).toString('base64');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const BROWSERS = [['chromium', 'Chrome'], ['msedge', 'Edge'], ['firefox', 'Firefox'], ['webkit', 'Safari (WebKit)']];
const data = Object.fromEntries(BROWSERS.map(([b]) => [b, JSON.parse(fs.readFileSync(path.join(R, `xb-${b}.json`), 'utf8'))]));
const rows = [...new Map(data.chromium.map(r => [`${r.arm}|${r.dev}|${r.name}`, r])).values()];
const tag = r => /100038508/.test(r.name) && r.arm === 'v1' ? 'BUG-01' : /100038507/.test(r.name) ? 'BUG-02' : '';
let pass = 0, total = 0;
const matrix = rows.map(r => {
  const cells = BROWSERS.map(([b]) => {
    const x = data[b].find(y => y.arm === r.arm && y.dev === r.dev && y.name === r.name);
    total++; if (x && x.pass) pass++;
    return x ? `<td class="${x.pass ? 'ok' : 'bad'}" title="${esc(x.actual)}">${x.pass ? 'Pass' : 'Fail'}${!x.pass && tag(r) ? `<small>${tag(r)}</small>` : ''}</td>` : '<td>–</td>';
  }).join('');
  return `<tr><td><span class="arm ${r.arm}">${r.arm === 'v1' ? 'V1' : 'Control'}</span> ${r.dev}</td><td>${esc(r.name)}</td>${cells}</tr>`;
}).join('\n');

const shot = (file, cap) => `<figure><img src="${img(file)}" alt="${esc(cap)}" loading="lazy"><figcaption>${esc(cap)}</figcaption></figure>`;

const html = `<title>SWF178 Elevate Faye QA</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;700&family=JetBrains+Mono:wght@400;500&display=swap">
<style>
/* Layout: single reading column, verdict first, evidence after; tables scroll inside their own box */
:root{
  --bg:#f7f6f3; --surface:#ffffff; --fg:#1d1c1a; --muted:#6a655c; --line:#e3ded4;
  --accent:#e07800; --accent-soft:#fff1df;
  --ok:#1f7a4a; --ok-bg:#e5f4ec; --bad:#b3261e; --bad-bg:#fbe7e5; --warn:#8a5a00; --warn-bg:#fdf1d8;
  --f-display:"Space Grotesk",system-ui,sans-serif; --f-body:"Inter",system-ui,sans-serif; --f-mono:"JetBrains Mono",ui-monospace,monospace;
}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){
  --bg:#161513; --surface:#201f1c; --fg:#ece8e1; --muted:#a59f94; --line:#36332e;
  --accent:#ff9d2e; --accent-soft:#3a2a14;
  --ok:#6fd39c; --ok-bg:#16301f; --bad:#ff8a80; --bad-bg:#3a1a18; --warn:#f2c35b; --warn-bg:#352a12; color-scheme:dark}}
:root[data-theme="dark"]{
  --bg:#161513; --surface:#201f1c; --fg:#ece8e1; --muted:#a59f94; --line:#36332e;
  --accent:#ff9d2e; --accent-soft:#3a2a14;
  --ok:#6fd39c; --ok-bg:#16301f; --bad:#ff8a80; --bad-bg:#3a1a18; --warn:#f2c35b; --warn-bg:#352a12; color-scheme:dark}
body{background:var(--bg);color:var(--fg);font:15px/1.6 var(--f-body)}
.wrap{max-width:1040px;margin:0 auto;padding-block:40px 80px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));display:flex;flex-direction:column;gap:40px}
h1,h2,h3{font-family:var(--f-display);text-wrap:balance;line-height:1.2;margin:0}
h1{font-size:2rem} h2{font-size:1.35rem} h3{font-size:1.05rem}
p{margin:0;max-width:68ch}
section{display:flex;flex-direction:column;gap:16px}
.eyebrow{font:500 .75rem var(--f-mono);letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
header{display:flex;flex-direction:column;gap:12px}
.verdict{display:flex;flex-wrap:wrap;gap:12px;align-items:center}
.pill{font:600 .8rem var(--f-body);padding:4px 10px;border-radius:999px;letter-spacing:.03em}
.pill.bad{background:var(--bad-bg);color:var(--bad)} .pill.ok{background:var(--ok-bg);color:var(--ok)} .pill.warn{background:var(--warn-bg);color:var(--warn)}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px}
.stat{background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:14px 16px}
.stat b{display:block;font:700 1.5rem var(--f-display);font-variant-numeric:tabular-nums}
.stat span{color:var(--muted);font-size:.85rem}
.bug{background:var(--surface);border:1px solid var(--line);border-left:4px solid var(--bad);border-radius:6px;padding:18px 20px;display:flex;flex-direction:column;gap:10px}
.bug.low{border-left-color:var(--warn)}
.bug h3{display:flex;gap:10px;flex-wrap:wrap;align-items:baseline}
.bug dl{display:grid;grid-template-columns:130px 1fr;gap:6px 14px;margin:0}
.bug dt{color:var(--muted);font-size:.85rem} .bug dd{margin:0;min-width:0}
code{font:.85em var(--f-mono);background:var(--accent-soft);padding:1px 5px;border-radius:4px;overflow-wrap:anywhere}
pre{font:.8rem/1.5 var(--f-mono);background:var(--surface);border:1px solid var(--line);border-radius:6px;padding:12px;overflow-x:auto;margin:0}
.scroll{overflow-x:auto;border:1px solid var(--line);border-radius:8px;background:var(--surface)}
table{border-collapse:collapse;width:100%;font-size:.88rem}
th,td{padding:8px 12px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}
th{font-weight:600;background:var(--bg);white-space:nowrap}
td.ok{color:var(--ok);font-weight:600} td.bad{color:var(--bad);font-weight:600;background:var(--bad-bg)}
td small{display:block;font-weight:500;font-size:.72rem}
.arm{font:600 .72rem var(--f-mono);padding:2px 6px;border-radius:4px;background:var(--line)}
.arm.v1{background:var(--accent-soft);color:var(--accent)}
ul.checks{margin:0;padding-left:20px;display:flex;flex-direction:column;gap:6px}
.gallery{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px}
figure{margin:0;background:var(--surface);border:1px solid var(--line);border-radius:8px;overflow:hidden;display:flex;flex-direction:column}
figure img{display:block;width:100%;height:auto}
figcaption{padding:8px 12px;font-size:.82rem;color:var(--muted)}
@media (max-width:560px){.bug dl{grid-template-columns:1fr}}
</style>
<div class="wrap">
<header>
  <div class="eyebrow">The Swiftest · Travel Insurance Gurus · Convert exp 100053199 · R1 · 2026-11-30</div>
  <h1>SWF178 · Elevate Faye Listing</h1>
  <div class="verdict"><span class="pill bad">NOT READY: goal tracking</span><span class="pill ok">Visual change: pass</span></div>
  <p>The variation itself works in all four browsers. The cheapest Faye plan moves to #1, gets the orange "Highest-Rated Provider" tag and the always-on orange outline, and goes back to normal on other sort orders. Both custom goals are broken, so the test cannot measure what the brief asks for. In V1, Goal 2 never fires. In control, Goal 1 has nothing to track.</p>
</header>

<section>
  <div class="stats">
    <div class="stat"><b>${pass}/${total}</b><span>checks passed across 4 browsers</span></div>
    <div class="stat"><b>2</b><span>goal bugs (all 16 failures)</span></div>
    <div class="stat"><b>0</b><span>visual or layout defects</span></div>
    <div class="stat"><b>0</b><span>JS page errors</span></div>
  </div>
</section>

<section>
  <h2>Bugs</h2>
  <div class="bug">
    <h3><span class="pill bad">Critical</span> BUG-01 · Goal 100038508 (#1 listing) never fires in V1</h3>
    <dl>
      <dt>Selector</dt><dd><code>[data-unique*="-Listing-Only"]:first-child:not([data-unique="outbound-partner-clicks-Faye-Listing-Only"]) [data-unique="outbound-partner-see-plans-button"]</code></dd>
      <dt>Problem</dt><dd>V1 moves Faye into the first-child slot. The listing the brief wants tracked (the old #1, now under Faye) is the 2nd child, so <code>:first-child</code> never matches it. The same thing happens in control whenever Faye is naturally the cheapest (for example with "Cancel For Any Reason" ticked).</dd>
      <dt>Evidence</dt><dd>Clicking "Select plan" on AXA $131.08 (France, 2 travelers). Control fires <code>100038508</code>. V1 sends <code>100036168, 100038391, 100038392, 100038414</code> and no 100038508. The selector has 0 matches in V1 on Chrome, Edge, Firefox and Safari, desktop and mobile.</dd>
      <dt>Suggested fix</dt><dd>Mark the #1 non-Faye listing with a class from JS in both arms (for example <code>cre-t-178-top-listing</code>) and point the goal at it. Another option is <code>[data-unique*="-Listing-Only"]:nth-child(1 of :not([data-unique*="Faye"]))</code> (Safari 9+, Chrome 111+, Firefox 113+).</dd>
    </dl>
  </div>
  <div class="bug">
    <h3><span class="pill bad">High</span> BUG-02 · Goal 100038507 (Faye clicks) cannot fire in control</h3>
    <dl>
      <dt>Selector</dt><dd><code>.cre-t-178-faye-first</code></dd>
      <dt>Problem</dt><dd>The class is added only by the V1 JavaScript. Control has no code, so the element doesn't exist there and Faye clicks in control are never counted. There is no baseline to compare V1 against.</dd>
      <dt>Evidence</dt><dd>Control: 0 matches in all browsers. Clicking the Faye listing in control fires no 100038507. V1: fires correctly.</dd>
      <dt>Suggested fix</dt><dd>Use <code>[data-unique="outbound-partner-clicks-Faye-Listing-Only"]</code>, which counts all Faye listings in both arms (the brief allows this). Another option is to add the class to the first Faye listing in control code as well.</dd>
    </dl>
  </div>
  <div class="bug low">
    <h3><span class="pill warn">Low</span> NOTE-01 · The two goals measure different click areas</h3>
    <p>Goal 1 counts a click anywhere on the Faye card: clicking the Faye logo alone fired 100038507. Goal 2 counts only the "Select plan" button. Faye will look stronger just because its goal has a bigger click target. Use the same element type for both, either the card or the Select-plan button.</p>
  </div>
  <div class="bug low">
    <h3><span class="pill warn">Info</span> NOTE-02 · Tested the deployed Convert code, no local files</h3>
    <p>No SWF178 code exists in <code>local_testing/</code>: the Local2 files are still SWF177. All checks ran against the live bundle (exp version 12). The page heading in the wireframe ("Compare the best travel insurance policies…") differs from the live site's heading ("Compare travel insurance for France") in both arms. That's site copy and not part of this test.</p>
  </div>
</section>

<section>
  <h2>Spec checks that pass</h2>
  <ul class="checks">
    <li>The lowest-priced Faye listing (Further Plan, $563.20) moves to #1. The original #1 (AXA $131.08) drops to #2 and the rest of the order is kept.</li>
    <li>The "HIGHEST-RATED PROVIDER" tag is uppercase, white on orange, in the top-left corner and aligned to the card's 6px radius.</li>
    <li>The outline is 2px <code>rgb(255,139,0)</code>, the same colour as the 1px hover border on other cards, and always visible.</li>
    <li>Price: High to Low, Best Rated and Lowest Rated all remove the tag and outline. Switching back to Price: Low to High brings Faye back to #1 with the tag.</li>
    <li>The hidden mobile sort ("Lowest Price") stays in sync with the desktop sort, and the code's check handles both labels.</li>
    <li>Turning the "Cancel For Any Reason" filter on and off keeps Faye at #1 with the tag.</li>
    <li>A second search (Mexico, 1 senior traveler, TX) also elevates the cheapest Faye ($338.54) above AXA $76.87.</li>
    <li>Control is unchanged and has no tag. No JS page errors in either arm.</li>
  </ul>
</section>

<section>
  <h2>Cross-browser matrix</h2>
  <p>France, Jan 3–16, $15,000, 2 travelers. Desktop is 1440×900. Mobile is Pixel 5 (Chrome/Edge), iPhone 12 (Safari), and 390px (Firefox). Hover a cell to see the measured value.</p>
  <div class="scroll"><table><thead><tr><th>Arm · device</th><th>Check</th>${BROWSERS.map(([, n]) => `<th>${n}</th>`).join('')}</tr></thead><tbody>
${matrix}
  </tbody></table></div>
</section>

<section>
  <h2>Screenshots</h2>
  <div class="gallery">
    ${shot('recon1-control-desktop.png', 'Control desktop (Chrome): AXA $131.08 at #1, Faye at #3')}
    ${shot('recon1-v1-desktop.png', 'V1 desktop (Chrome): Faye $563.20 elevated with tag + outline')}
    ${shot('r2-v1-sort-Price_High_to_Low.png', 'V1 after Price: High to Low: tag and outline removed')}
    ${shot('r2-v1-sort-Best_Rated.png', 'V1 after Best Rated: Faye ranks first by the native sort, no tag')}
    ${shot('r3-v1-cfar-on.png', 'V1 with Cancel For Any Reason on: Faye still tagged at #1')}
    ${shot('r3-v1-mexicoSenior.png', 'V1 second search (Mexico, senior): Faye $338.54 elevated')}
    ${shot('r2-v1-tablet820.png', 'V1 tablet 820px')}
    ${shot('r2-v1-mobile390.png', 'V1 mobile 390px (Chrome)')}
    ${shot('xb-webkit-v1-mobile.png', 'V1 iPhone 12 (Safari / WebKit)')}
    ${shot('xb-firefox-v1-desktop.png', 'V1 desktop (Firefox)')}
  </div>
</section>

<section>
  <h2>Test setup</h2>
  <pre>Control  https://www.travelfullyinsured.com/quote?cro_mode=qa&amp;_conv_eforce=100053199.1000258187
V1       https://www.travelfullyinsured.com/quote?cro_mode=qa&amp;_conv_eforce=100053199.1000258188
Results  /quote?step=select&amp;dest=France&amp;dep=2027-01-03&amp;ret=2027-01-16&amp;state=CA&amp;cost=15000&amp;type=FLIGHT&amp;paid=2026-11-25&amp;dob=1991-01-01,1993-01-01
Audience 10008294 (cookie or query cro_mode=qa) · Location 100012175 (URL contains /quote)
Goals    100038507 clicks .cre-t-178-faye-first · 100038508 clicks #1 non-Faye "Select plan"</pre>
  <p>Scripts: <code>my-playwright-project/testing/swf178-recon/</code> (recon1–3, xb.js, build-report.js).</p>
</section>
</div>
`;
fs.writeFileSync(OUT, html);
console.log('wrote', OUT, (html.length / 1e6).toFixed(2) + ' MB', `${pass}/${total}`);

// SWF177 QA report builder: reads swf177-results/*.json + ev/*.jpg, writes the HTML report into the KB.
const fs = require('fs'), path = require('path');
const KB = path.join(__dirname, '..', '..', 'qa-knowledge-base', 'pet-insurance-gurus');
const RES = path.join(KB, 'swf177-results');
const OUT = path.join(KB, 'swf177-remove-pricing-qa-report.html');
const img = n => 'data:image/jpeg;base64,' + fs.readFileSync(path.join(__dirname, 'ev', n)).toString('base64');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const PROJECTS = [
  ['chrome-desktop', 'Chrome desktop'], ['safari-desktop', 'Safari desktop'], ['tablet-ipad-gen-7', 'iPad (Chrome)'],
  ['mobile-chrome-pixel-5', 'Pixel 5 (Chrome)'], ['mobile-safari-iphone-12', 'iPhone 12 (Safari)'],
];
const walk = s => [...(s.specs || []).flatMap(sp => sp.tests.map(t => ({ title: sp.title, r: t.results[0] }))), ...(s.suites || []).flatMap(walk)];
const results = {};
for (const [k] of PROJECTS) {
  const f = path.join(RES, `${k}.json`);
  if (!fs.existsSync(f)) continue;
  const j = JSON.parse(fs.readFileSync(f, 'utf8'));
  // a re-run of timed-out tests (<k>-rerun.json) replaces those tests by title
  const rf = path.join(RES, `${k}-rerun.json`);
  const rerun = fs.existsSync(rf) ? Object.fromEntries(JSON.parse(fs.readFileSync(rf, 'utf8')).suites.flatMap(walk).map(t => [t.title, t])) : {};
  results[k] = j.suites.flatMap(walk).map(t => rerun[t.title] || t).map(t => {
    const key = t.title.replace(/ — order.*/, '').replace(/ — Show More.*/, ' Show More');
    const fails = [...new Set((t.r.errors || []).map(e => (e.message || '').replace(/\x1b\[[0-9;]*m/g, '')).map(m => {
      const l = m.split('\n'); const lab = (l[0].match(/Error: (.*)/) || [])[1] || l[0];
      const rec = (l.find(x => /Received/.test(x)) || '').replace(/Received( string)?:\s*/, '').replace(/\s+/g, ' ').trim();
      return `${lab.slice(0, 80)}${rec ? ' → ' + rec.slice(0, 110) : ''}`;
    }))];
    const timeout = (t.r.errors || []).some(e => /Timeout|timed out/i.test(e.message || ''));
    return { key, status: t.r.status, fails, timeout, note: (t.r.annotations || []).map(a => a.description).join(' ') };
  });
}
const ran = PROJECTS.filter(([k]) => results[k]);
const tally = k => { const r = results[k]; const p = r.filter(x => x.status === 'passed').length; return [p, r.length]; };
// passed / conclusive variation checks (timeouts and the tablet collapsed-card artifact excluded)
const variationTally = k => { const r = results[k].filter(x => !x.key.startsWith('control')).map(x => cls(k, x.key)[1]).filter(c => c !== 'na'); return [r.filter(c => c === 'ok').length, r.length]; };
const keys = results[ran[0][0]].map(x => x.key);

// classify a failed cell to the bug it shows
const cls = (k, key) => {
  const t = results[k].find(x => x.key === key);
  if (!t) return ['–', 'na', ''];
  if (t.status === 'passed') return ['Pass', 'ok', ''];
  if (t.timeout) return ['Timeout', 'na', 'page did not load in 60s'];
  // #8–#10 hidden inside the collapsed Show More area at tablet width (same in control) = test artifact
  const real = t.fails.filter(x => !/^#(8|9|10) [\w-]+ rating → ""$/.test(x));
  if (!real.length) return ['n/a', 'na', 'test artifact: #8–10 collapsed'];
  const f = real.join(' | ');
  const tags = [];
  if (key.startsWith('control')) tags.push('BUG-04');
  else {
    if (/#1 partner/.test(f) || /#[1-7] [\w-]+ rating → ""/.test(f) || /visible score → 0/.test(f)) tags.push('BUG-03');
    if (/plan cost|annual benefit/.test(f) && !/#1 partner/.test(f)) tags.push('BUG-01');
    if (/Show More/.test(key) && /#(8|9) .*rating/.test(f) && !/#1 partner/.test(f)) tags.push('BUG-06');
  }
  return ['Fail', 'bad', tags.join(' ') || 'see detail'];
};

const matrix = `<div class="scroll"><table class="matrix"><thead><tr><th>Arm · page</th>${ran.map(([, n]) => `<th>${n}</th>`).join('')}</tr></thead><tbody>
${keys.map(key => `<tr><td><code>${esc(key)}</code></td>${ran.map(([k]) => { const [s, c, tag] = cls(k, key); return `<td class="${c}">${s}${tag ? `<small>${tag}</small>` : ''}</td>`; }).join('')}</tr>`).join('\n')}
</tbody></table></div>`;

const detail = ran.map(([k, n]) => `<details><summary>${n}: ${tally(k)[0]} / ${tally(k)[1]} passed</summary><ul class="fails">${results[k].filter(x => x.status !== 'passed').map(x => `<li><code>${esc(x.key)}</code><ul>${x.fails.slice(0, 10).map(f => `<li>${esc(f)}</li>`).join('')}</ul></li>`).join('')}</ul></details>`).join('\n');

const totalVar = ran.reduce((a, [k]) => { const [p, n] = variationTally(k); return [a[0] + p, a[1] + n]; }, [0, 0]);

const html = `<title>SWF177 Remove Pricing QA</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700&family=Source+Sans+3:wght@400;600&family=JetBrains+Mono:wght@400&display=swap">
<style>
/* Layout: single reading column; verdict tiles, bug cards with evidence, then the coverage matrix (same system as the SWF173 report) */
:root{
  --bg:#f6f7fb; --surface:#ffffff; --ink:#15182a; --muted:#5d6178; --line:#dfe2ee;
  --accent:#0272e4; --high:#c2272d; --high-bg:#fdecec; --med:#a85c00; --med-bg:#fff3e0; --low:#4a5a7a; --low-bg:#eceff6; --ok:#1d7a46; --ok-bg:#e6f5ec;
  --display:"Montserrat",Arial,sans-serif; --body:"Source Sans 3","Segoe UI",sans-serif; --mono:"JetBrains Mono",Consolas,monospace;
}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#11131d;--surface:#1a1d2b;--ink:#e8eaf4;--muted:#a0a5bd;--line:#2c3045;--accent:#5aa6ff;--high:#ff7a7f;--high-bg:#3a1c20;--med:#ffb760;--med-bg:#36280f;--low:#b3bfdc;--low-bg:#242a3c;--ok:#5fd394;--ok-bg:#16301f;color-scheme:dark}}
:root[data-theme="dark"]{--bg:#11131d;--surface:#1a1d2b;--ink:#e8eaf4;--muted:#a0a5bd;--line:#2c3045;--accent:#5aa6ff;--high:#ff7a7f;--high-bg:#3a1c20;--med:#ffb760;--med-bg:#36280f;--low:#b3bfdc;--low-bg:#242a3c;--ok:#5fd394;--ok-bg:#16301f;color-scheme:dark}
body{background:var(--bg);color:var(--ink);font:17px/1.55 var(--body)}
.wrap{max-width:980px;margin:0 auto;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));padding-block:40px 64px;display:grid;gap:32px}
h1,h2,h3{font-family:var(--display);text-wrap:balance;margin:0}
h1{font-size:1.9rem;font-weight:700;letter-spacing:-.01em}
h2{font-size:1.25rem;font-weight:700}
h3{font-size:1.05rem;font-weight:600}
section{display:grid;gap:16px;min-width:0}
.eyebrow{font:600 .75rem/1 var(--display);letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
header{display:grid;gap:10px}
.meta{display:flex;flex-wrap:wrap;gap:6px 20px;color:var(--muted);font-size:.95rem}
code{font:.85em var(--mono);background:var(--low-bg);padding:1px 5px;border-radius:4px;overflow-wrap:anywhere}
.verdict{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px}
.tile{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:14px 16px;display:grid;gap:4px}
.tile b{font:700 1.6rem/1 var(--display);font-variant-numeric:tabular-nums}
.tile span{color:var(--muted);font-size:.9rem}
.summary{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:18px 20px;display:grid;gap:10px}
.summary p{margin:0;max-width:72ch}
.bugs{display:grid;gap:20px}
.bug{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:20px;display:grid;gap:10px;min-width:0}
.bug p{margin:0;max-width:75ch}
.bug-head{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px}
.pill{font:700 .72rem/1 var(--display);letter-spacing:.06em;text-transform:uppercase;padding:5px 8px;border-radius:999px}
.pill.high{color:var(--high);background:var(--high-bg)} .pill.med{color:var(--med);background:var(--med-bg)} .pill.low{color:var(--low);background:var(--low-bg)} .pill.q{color:var(--accent);background:var(--low-bg)}
.id{font:600 .85rem var(--mono);color:var(--muted)}
.where{color:var(--muted);font-size:.92rem}
.fix{border-left:3px solid var(--accent);padding-left:12px;color:var(--ink)}
.figs{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px}
figure{margin:0;display:grid;gap:6px;min-width:0}
figure img{width:100%;border:1px solid var(--line);border-radius:6px;background:#fff}
figcaption{font-size:.85rem;color:var(--muted)}
.scroll{overflow-x:auto;border:1px solid var(--line);border-radius:10px;background:var(--surface)}
table{border-collapse:collapse;width:100%;font-size:.92rem}
th,td{padding:8px 10px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}
th{font:600 .78rem var(--display);letter-spacing:.04em;text-transform:uppercase;color:var(--muted);white-space:nowrap}
td.ok{color:var(--ok);background:var(--ok-bg);font-weight:600}
td.bad{color:var(--high);background:var(--high-bg);font-weight:600}
td.na{color:var(--muted)}
td small{display:block;font:500 .72rem var(--mono);color:var(--muted)}
.matrix td:first-child{white-space:nowrap}
ul{margin:0;padding-left:1.2em} li{margin:2px 0}
details{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:12px 16px}
details summary{cursor:pointer;font-weight:600}
.fails{font-size:.88rem;margin-top:8px;overflow-wrap:anywhere}
a{color:var(--accent)}
:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
</style>
<div class="wrap">
<header>
  <span class="eyebrow">Pet Insurance Gurus · Convert 100053185 · QA round 1</span>
  <h1>SWF177: Remove Pricing</h1>
  <div class="meta"><span>27 Nov 2026</span><span>Control / V1 Spot #1 / V2 no pricing / V3 Spot #1 + no pricing</span><span><code>/</code> <code>/home/</code> <code>/comparison/</code> <code>/compare/</code></span><span>${ran.map(([, n]) => n).join(' · ')}</span></div>
</header>

<div class="verdict">
  <div class="tile"><b style="color:var(--high)">Not ready</b><span>4 high bugs, 2 medium</span></div>
  <div class="tile"><b>${totalVar[0]} / ${totalVar[1]}</b><span>conclusive variation checks passed, all devices</span></div>
  ${ran.map(([k, n]) => { const [p, t] = variationTally(k); return `<div class="tile"><b>${p} / ${t}</b><span>${n} (V1–V3)</span></div>`; }).join('\n  ')}
</div>

<div class="summary">
  <p><strong>What works.</strong> When the code applies, the order and ratings match the sheet in all three variations, on all four pages, on every device, including #8–#10 after Show More in V2 and V3. Spot's logo, copy, link and Visa bar match the native Spot listing on /comparison/. Best Overall follows the #1 listing. Filters are hidden. V2 and V3 remove every cost field, and the mobile layout (logo + score, first bullet as copy, then VIEW PLANS) matches the wireframe. Affiliate attribution on the Spot link works: the site's click handler adds <code>sub3/sub4</code> with this experiment and variation.</p>
  <p><strong>What blocks launch.</strong> V1 shows Spot with Lemonade's price and annual benefit. Spot clicks have no partner goal in Convert. The whole variation intermittently fails to apply, because Show More rebuilds the listing after the code has finished. V1 also loses the new ratings for #8 and #9 after a user's Show More.</p>
</div>

<section>
<h2>Bugs</h2>
<div class="bugs">

<article class="bug">
  <div class="bug-head"><span class="pill high">high</span><span class="id">BUG-01</span><h3>V1: Spot shows Lemonade's price and annual benefit</h3></div>
  <p class="where">V1 · <code>/</code> <code>/home/</code> <code>/compare/</code> · #1 card and Best Overall · every device</p>
  <p>On these pages the Spot card shows <strong>Annual Benefit $20,000</strong> on every load, and on most loads <strong>Average Plan Cost $20.28/mo</strong>. Those are Lemonade's numbers. The native Spot listing on /comparison/ (the copy source in the ticket) shows <strong>$24.90/mo</strong> (CRE-T-143 discount of $28.79) and <strong>$10,000</strong>. On mobile the wrong figures are the largest text on the card. /comparison/ is correct because Spot is native there.</p>
  <p>Cause: <code>applySpotOverride()</code> writes the CRE-T-143 price spans once, then returns early on every later pass (<code>if (map["spot"]) return</code>). When CRE-T-143 rewrites its spans afterwards, Lemonade's price comes back. The Annual Benefit column is never written.</p>
  <p class="fix">Fix: set the price, the annual benefit and the SWF173 copied price on every pass, not just the first one. Also add <code>$10,000</code> to the Spot data.</p>
  <div class="figs"><figure><img src="${img('bug01-mobile-control-vs-v1.jpg')}" alt="Pixel 5: control Lemonade card and V1 Spot card side by side, both showing $20.28/mo and $20,000" loading="lazy"><figcaption>Pixel 5, <code>/</code>. Left: control Lemonade. Right: V1 Spot showing the same $20.28/mo and $20,000.</figcaption></figure></div>
</article>

<article class="bug">
  <div class="bug-head"><span class="pill high">high</span><span class="id">BUG-02</span><h3>No Convert goal fires for Spot clicks (V1, V3)</h3></div>
  <p class="where">V1, V3 · #1 listing and Best Overall · all pages</p>
  <p>Convert has partner goals for Lemonade and ASPCA but none for Spot. The ticket asks that goals for the #1 and Best Overall listings work when Spot is swapped in. Goal IDs were read from the Convert tracking request after each click (Chrome, <code>/</code> and <code>/comparison/</code>):</p>
  <div class="scroll"><table><thead><tr><th>Click</th><th>Control / V2 (Lemonade)</th><th>V1 / V3 (Spot)</th></tr></thead><tbody>
    <tr><td>#1 VIEW PLANS</td><td>100034508, 509, <strong>512, 513</strong></td><td>100034508, 509</td></tr>
    <tr><td>#1 logo</td><td>100034508, 510, <strong>512, 513</strong></td><td>100034508, 510</td></tr>
    <tr><td>Best Overall VIEW PLANS</td><td>100034508, 509, <strong>512, 513</strong> (514 on /comparison/)</td><td>100034508, 509</td></tr>
    <tr><td>#2 ASPCA (reference)</td><td>100034508, 509, 516</td><td>100034508, 509, 516</td></tr>
  </tbody></table></div>
  <p>Native Spot on the control /comparison/ page also fires only the generic goals, so a Spot goal doesn't exist in the project at all. Clicks on the #1 listing therefore can't be compared between arms. Affiliate tracking itself is fine: the Spot link goes out as <code>9W598/548B3D/?sub1=%2F&amp;sub5=null&amp;sub3=…,100053185&amp;sub4=…,1000258161</code>, the same pattern as Lemonade.</p>
  <p class="fix">Fix (Convert setup): add a Spot click goal, or a goal for the #1 / Best Overall position that doesn't depend on the partner, and attach it to this experiment. Check whether 513/514 are meant to be position goals.</p>
</article>

<article class="bug">
  <div class="bug-head"><span class="pill high">high</span><span class="id">BUG-03</span><h3>The variation sometimes doesn't apply at all</h3></div>
  <p class="where">V1, V2, V3 · all collapsed-list pages · desktop and mobile · roughly 1 load in 5</p>
  <p>On a failed load, V1 and V3 keep Lemonade at #1 with the old ratings and Lemonade's link, so the visitor sees the control. In V2 the native score is hidden by CSS but the new score is missing, so <strong>no card shows a score at all</strong> (V3 has the same symptom when it fails). Repeat loads of <code>/</code> in Chrome: V1 1 of 12, V2 4 of 19, V3 2 of 14. In the spec it hit V3 <code>/home/</code> on Chrome and V1 and V3 <code>/</code> on Pixel 5.</p>
  <p>Cause (100ms timeline of the page): the code auto-clicks Show More to load all 10 cards. That click makes the site <strong>rebuild the whole listing</strong> with new elements. The code re-applies only inside its 15s start-up loop and three checks at 0.4s, 1s and 1.8s after a click. When the rebuild lands outside those windows, everything is lost and nothing puts it back. No MutationObserver watches the list.</p>
  <p class="fix">Fix: watch <code>.plan-repeater[data-unique="comparison-table"]</code>'s parent with a MutationObserver (debounced) and re-run the full pass whenever cards are replaced. Then drop the auto Show More / Show Less clicks, so the visitor's own list state isn't touched.</p>
  <div class="figs">
    <figure><img src="${img('bug03-v2-noscore.jpg')}" alt="V2 desktop failed load: listing cards with no score anywhere" loading="lazy"><figcaption>V2 <code>/</code>, failed load: no score on any card.</figcaption></figure>
    <figure><img src="${img('bug03-v2-ok.jpg')}" alt="V2 desktop working load: score above the VIEW PLANS button" loading="lazy"><figcaption>V2 <code>/</code>, working load: score above VIEW PLANS.</figcaption></figure>
  </div>
</article>

<article class="bug">
  <div class="bug-head"><span class="pill high">high</span><span class="id">BUG-06</span><h3>V1: #8 and #9 keep their old ratings after Show More</h3></div>
  <p class="where">V1 · <code>/</code> · after the visitor clicks Show More · Chrome 2 of 7 tries, also on Pixel 5 and Safari desktop</p>
  <p>#8 Liberty Mutual shows <strong>6.4 Good</strong> and #9 Odie <strong>5.9 Average</strong>. The sheet says 5.1 Average and 4.8 Average. The visitor's click rebuilds the list with native ratings, and V1's repair check (<code>isEverythingCorrect</code>) only looks at order, the Spot card, plan numbers and Best Overall. It doesn't check rating text, so it decides nothing needs fixing. V2 and V3 get this right only because the missing score clones force a full pass.</p>
  <p class="fix">Fix: include the rating text in the check, or always run the full pass on a list change (the BUG-03 observer covers this).</p>
</article>

<article class="bug">
  <div class="bug-head"><span class="pill med">medium</span><span class="id">BUG-04</span><h3>The control arm doesn't match the sheet's "Control (currently hardcoded)" column</h3></div>
  <p class="where">Control · all pages · every device</p>
  <p>The control has no code, so it shows the site as it is today: <strong>Fetch 8.5, Embrace 8.4, Trupanion 6.8</strong> (sheet: 8.4 / 8.5 / 6.9), and after Show More <strong>Liberty Mutual 6.4 Good, Odie 5.9</strong> (sheet: 5.1 / 4.8). On <code>/comparison/</code> the control has <strong>Spot at #1</strong> and Pumpkin #4 / Embrace #5, so there the control looks the same as V1 at the top. Control and variations therefore differ in more than pricing and the #1 partner.</p>
  <p class="fix">Needs a decision: either apply the sheet's ratings and order (and Lemonade #1 on /comparison/) to the control too, or confirm the native ratings are intended for the control.</p>
  <div class="figs"><figure><img src="${img('bug04-control-comparison.jpg')}" alt="Control on /comparison/ with Spot ranked #1" loading="lazy"><figcaption>Control <code>/comparison/</code>: Spot #1 natively.</figcaption></figure></div>
</article>

<article class="bug">
  <div class="bug-head"><span class="pill med">medium</span><span class="id">BUG-05</span><h3>V2/V3 desktop: the bullet column isn't wider</h3></div>
  <p class="where">V2, V3 · desktop and iPad</p>
  <p>The wireframe note says "Make bullet copy element wider". Live, the bullet column is <strong>372px at 1440</strong> (275px at 1024), the same as the control. The left column stays 476px wide with only the 240px logo in it, which leaves a ~230px blank gap. The score, button and microcopy are in the right place and centred.</p>
  <p class="fix">Fix: narrow the logo column now that the cost block is gone and let the description column take the space, as in the wireframe.</p>
  <div class="figs">
    <figure><img src="${img('bug05-wireframe.jpg')}" alt="Wireframe: V2/V3 desktop card with a wide bullet column" loading="lazy"><figcaption>Wireframe: bullets start just past the logo and run wide.</figcaption></figure>
    <figure><img src="${img('bug05-v3-live.jpg')}" alt="Live V3 desktop card: bullet column the same width as the control, gap beside the logo" loading="lazy"><figcaption>Live V3 at 1440: same 372px column, gap beside the logo.</figcaption></figure>
  </div>
</article>

<article class="bug">
  <div class="bug-head"><span class="pill q">question</span><span class="id">Q-01</span><h3>Which exit modal should be disabled?</h3></div>
  <p>No exit modal appears on any arm or page after an exit-intent trigger (mouse to the top of the window), and the CSS rule <code>.exit-modal { display:none }</code> doesn't match any element on the site. The requirement can't be verified until we know which modal is meant, for example its selector or the Convert/plugin test that shows it.</p>
</article>

<article class="bug">
  <div class="bug-head"><span class="pill low">low</span><span class="id">LOW-01</span><h3>CSS files carry leftover code from other tickets</h3></div>
  <p>All three CSS files have a duplicated header and about 500 lines of cre-t-164 rules. V1's CSS also includes the V2/V3-only score and first-bullet rules. None of it changes the page today (it's guarded by <code>body.cre-t-164-default</code>), but it should be removed before launch.</p>
</article>

</div>
</section>

<section>
<h2>Mobile and tablet layout (V3, when it applies)</h2>
<div class="figs"><figure><img src="${img('v3-mobile-tablet.jpg')}" alt="V3 on Pixel 5 (logo and score, first bullet, VIEW PLANS, Visa bar) and on iPad (desktop layout)" loading="lazy"><figcaption>Left: Pixel 5 matches the mobile wireframe. Right: iPad (810px) uses the desktop layout. Logo above bullets is the site's own tablet layout.</figcaption></figure></div>
</section>

<section>
<h2>Spec results by device</h2>
<p class="where" style="margin:0">Each cell is one page load at the force URL, checked against the ticket sheet and the wireframe. Control fails by design (BUG-04). Tags show which bug a failure belongs to.</p>
${matrix}
${detail}
</section>

<section>
<h2>Not covered / notes</h2>
<ul>
  <li>The dev's self-QA video has an audio track but no transcript, so only what's on screen was checked (V3 desktop on <code>/</code>). Anything said only in the narration isn't covered.</li>
  <li>Pre-existing, not caused by SWF177: on control <code>/comparison/</code>, Spot shows $24.90 at #1 but $28.79 in Best Overall (CRE-T-143 doesn't discount that card).</li>
  <li>Spec: <code>testing/swf177-remove-pricing.spec.js</code>. Probes for the race, goals and layout are in <code>testing/swf177-recon/</code>.</li>
</ul>
</section>
</div>
`;
fs.writeFileSync(OUT, html);
console.log('wrote', OUT, (html.length / 1024).toFixed(0) + 'KB', 'projects:', ran.map(([k]) => k).join(','));

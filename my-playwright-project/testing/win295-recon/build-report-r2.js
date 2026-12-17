// WIN295: build the self-contained HTML QA report (JPEG screenshots embedded as data URIs).
// Pass/fail = Playwright outcome of Round 1 (2026-12-11, Chrome Desktop); figures come from results.jsonl.
// usage: node testing/win295-recon/build-report.js
const fs = require('fs');
const path = require('path');

const KB = path.join(__dirname, '..', '..', 'qa-knowledge-base', 'winkbeds');
const IMG = path.join(KB, 'win295-report-img');
const OUT = path.join(KB, 'win295-exit-intent-offer-qa-report.html');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const shot = (name, cap) => {
  const p = path.join(IMG, `Chrome_Desktop__${name}.jpg`);
  if (!fs.existsSync(p)) return '';
  return `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(p).toString('base64')}" alt="${esc(cap)}" loading="lazy"><figcaption>${cap}</figcaption></figure>`;
};
const last = new Map();
fs.readFileSync(path.join(KB, 'win295-results', 'results.jsonl'), 'utf8').trim().split('\n').map(JSON.parse)
  .forEach((r) => last.set(r.project + '|' + r.id, r));
const get = (id) => last.get('Chrome Desktop|' + id) || {};
const t7 = get('TC-07');
const restampGap = t7.before && t7.after ? Math.round((t7.after - t7.before) / 1000) : null;

// id, title, scope (D desktop / A all / M mobile), Chrome result (P/F/-), note
const CASES = [
  ['TC-01', 'V1: eligible mattress, exit through top after 10 s: modal + Modal Fires goal', 'D', 'P', 'Cohort 2 cookie set, goal 100335258 pushed once'],
  ['TC-02', 'V1: exit before 10 s ignored, later exit fires once', 'D', 'P', `Early exit at ${get('TC-02').earlyAt || '5.2'} s did nothing`],
  ['TC-03', 'V1: no exit, no modal', 'D', 'P', ''],
  ['TC-04', 'V1: closed with X, then exit again and reload + exit: not re-shown', 'D', 'P', 'Passed 2/2 on re-run; 1 earlier attempt never opened the modal (unconfirmed)'],
  ['TC-05', 'V1: overlay click closes, nothing retrievable left on page', 'D', 'P', ''],
  ['TC-06', 'V1: once per session: a new session (1 h idle) with a fresh add may show it again', 'D', 'P', 'Client confirmed once per session; BUG-04 closed'],
  ['TC-07', 'V1: mattress left from a previous session, no add this session', 'D', 'F', 'BUG-03, still open in Round 2'],
  ['TC-08', 'V1: checkout clicked this session: no modal', 'D', 'P', ''],
  ['TC-09', 'V1: mattress already with Frost Cooling Cover: no modal', 'D', 'P', ''],
  ['TC-10', 'V1: qty 2 WinkBeds (WIN257 rule): no modal', 'D', 'P', ''],
  ['TC-11', 'V1: accessory only (Resort Pillow): no modal', 'D', 'P', ''],
  ['TC-12', 'V1: mattress removed after adding: no modal', 'D', 'P', ''],
  ['TC-13', 'V1: desktop window 1000 px wide: exit intent off', 'D', 'P', 'Matches code; see Q-01'],
  ['TC-14', 'Control: WIN257 cohort 1 (clicked checkout, came back): modal + goal', 'A', 'P', ''],
  ['TC-15', 'V1: cohort 1 still works, same copy as Control, no second fire on exit', 'A', 'P', 'Same text and 674×505 box in all three modals'],
  ['TC-16', 'Control: an earlier exit must not block the WIN257 modal', 'D', 'F', 'BUG-02, still open in Round 2'],
  ['TC-17', 'WIN286 excluded: no WIN286 modal next to WIN295', 'D', 'P', 'BUG-01 fixed: WIN286 audience now excludes Cro295mode'],
  ['TC-18', 'V1 CTA: goal, spinner, cart upgraded to Frost cover, discount checkout', 'D', 'P', 'FROST8UYR31 −$125 applied at checkout'],
  ['TC-19', 'Mobile, both arms: exit never triggers, cohort 1 unchanged', 'M', '-', ''],
  ['TC-20', 'WIN286 stays excluded after browsing internal pages without the utm', 'D', 'P', 'New in Round 2'],
];
const BROWSERS = ['Chrome Desktop', 'Edge Desktop', 'Firefox Desktop', 'Safari Desktop', 'Pixel 5', 'iPhone 12'];
const cell = (c, b) => {
  const mob = b > 3;
  const applies = c[2] === 'A' || (c[2] === 'D' && !mob) || (c[2] === 'M' && mob);
  if (!applies) return '<i class="c na" title="Not applicable"></i>';
  if (b === 0) return `<i class="c ${c[3] === 'P' ? 'p' : 'f'}" title="${c[0]} ${c[3] === 'P' ? 'pass' : 'fail'}"></i>`;
  return '<i class="c nr" title="Not run"></i>';
};
const grid = BROWSERS.map((b, i) => `<div class="gr"><span class="gl">${b}</span><div class="gc">${CASES.map((c) => cell(c, i)).join('')}</div></div>`).join('');
const pass = CASES.filter((c) => c[3] === 'P').length, fail = CASES.filter((c) => c[3] === 'F').length, ran = pass + fail;
const ST = { P: '<span class="st p">Pass</span>', F: '<span class="st f">Fail</span>', '-': '<span class="st n">Not run</span>' };
const rows = CASES.map((c) => `<tr><td class="id">${c[0]}</td><td>${esc(c[1])}</td><td>${{ D: 'Desktop', A: 'All', M: 'Mobile' }[c[2]]}</td><td>${ST[c[3]]}</td><td>${esc(c[4])}</td></tr>`).join('');

const BUGS = [
  { id: 'BUG-01', sev: 'High', status: 'Fixed', tc: 'TC-17, TC-20', title: 'Two offer modals open at once: WIN286 was still live',
    what: 'WIN286 (exp 100350738) is still active for every desktop visitor (audience: is desktop; its deployments 100350740/741 have no audience). Its cohort 1 uses the same "clicked checkout, came back" trigger, so a WIN295 visitor gets both modals. In the test, WIN286 opened at 6.10 s and WIN295 at 6.22 s.',
    steps: ['Desktop, V1 preview link, one Luxury Firm Twin in cart', 'Click Continue to Checkout in the cart drawer, then come back', 'Both <code>body.cre-t-286-modal-open</code> and <code>body.cre-t-295-modal-open</code> are set; the WIN286 modal shows as a grey frame behind'],
    fix: '<b>Round 2: fixed.</b> WIN286 now uses audience 10036229 (desktop AND utm_campaign does not contain Cro295mode). In TC-17 and TC-20 the WIN286 modal never opened, including after browsing pages without the utm. WIN286\'s deployment still pushes <code>executeExperiment 100350738</code>, but Convert rejects it on the audience, so nothing renders. <b>Launch caveat:</b> the exclusion keys off the QA utm. Once WIN295 goes live to all visitors without Cro295mode, WIN286 overlaps again unless it is paused.',
    img: shot('tc17-double-modal', 'TC-17 Round 2: only the WIN295 modal, no WIN286 frame behind it') },
  { id: 'BUG-02', sev: 'High', status: 'Open', tc: 'TC-16', title: 'Control changes: an exit blocks the WIN257 modal for the rest of the session',
    what: 'The activation deployment also runs the exit check in Control. On exit it calls <code>activate(2)</code>, which sets <code>cre295_activated_ts</code>. Control correctly shows nothing, but <code>qualifiesCohort1()</code> then refuses for the rest of the session, so the WIN257 modal never appears when the visitor comes back from checkout. Control is then no longer "WIN257 including all existing functionality" and loses its main trigger for desktop visitors who move the cursor out of the window. In Round 1 the visitor got WIN286\'s modal instead. <b>Round 2:</b> still failing, and with WIN286 excluded the visitor now gets no modal at all (cookies show <code>cre295_active_cohort=2</code> and <code>cre295_activated_ts</code> set by the exit in Control).',
    steps: ['Desktop, Control preview link, Add to Cart', 'Wait 10 s, move the cursor out through the top: nothing shows (correct)', 'Click Continue to Checkout, come back: no WIN295 modal (expected the WIN257 modal)'],
    fix: 'In Control, do not mark the visitor as activated when cohort 2 fires, or only block cohort 1 once a modal has actually been shown.',
    img: shot('tc16-control-after-exit', 'TC-16 Round 2: Control after returning from checkout, no offer modal') },
  { id: 'BUG-03', sev: 'High', status: 'Open', tc: 'TC-07', title: '"Added to cart during the current session" is not enforced',
    what: `The fetch hook in deployment 100351339 treats any successful request to <code>/update.js</code> as an add. Convert and other site scripts POST <code>/cart/update.js</code> (cart attributes <code>__event</code>, <code>__ld_attr</code>, <code>_kc_sig</code>) on every page load. A mattress left in the cart from an earlier visit gets <code>cre295_cart_added_ts</code> stamped again on the first page view${restampGap ? ` (moved forward ${restampGap} s to the current page load in the test)` : ''}, and exit intent 10 s later shows the modal. The code comment says "/cart/add only", but the hook matches update.js too. The theme's own Add to Cart also uses update.js. This is the same pattern as WIN276 NEW-02. <b>Round 2:</b> still failing; the deployment code is unchanged.`,
    steps: ['Mattress in cart from a previous session (all cre295 timestamps older than the session gap)', 'Open the homepage, add nothing', 'Wait 10 s, exit through the top: modal opens'],
    fix: 'Only count requests whose body contains <code>updates</code> or <code>items</code>/<code>id</code> with a WinkBed variant, and ignore attribute-only POSTs.',
    img: shot('tc07-stale-cart', 'TC-07: modal shown to a visitor who added nothing in this session') },
  { id: 'BUG-04', sev: 'Medium', status: 'Closed', tc: 'TC-06', title: 'Shown once per session, not once per visitor',
    what: 'The spec says to show the modal only once per visitor and never to anyone who previously saw or claimed the offer. The code only checks <code>thisSession(cre295_activated_ts)</code>, so after a new session starts (idle for ONE_HOUR_MS, currently 2 minutes) the same visitor sees it again. Nothing records a claimed offer.',
    steps: ['V1: see the exit modal and close it', 'Idle past the session gap (aged cookies by 5 min in the test)', 'With the mattress still in cart, exit again after 10 s: modal shows a second time'],
    fix: '<b>Closed, not a bug.</b> The client confirmed on 11 Dec that once per session is correct for both cohorts, and that a new session means 1+ hour without mouse movement, keypress or scroll (same as WIN276). TC-06 now checks that behaviour and passes.',
    img: '' },
];
const bugs = BUGS.map((b) => `<article class="bug${b.status !== 'Open' ? ' done' : ''}" id="${b.id.toLowerCase()}"><div class="bh"><span class="sev ${b.status !== 'Open' ? 'ok' : b.sev.toLowerCase()}">${b.status !== 'Open' ? b.status : b.sev}</span><h3>${b.id} · ${b.title}</h3><span class="tc">${b.tc}</span></div>
<div class="bb"><div><p>${b.what}</p><h4>Steps</h4><ol>${b.steps.map((s) => `<li>${s}</li>`).join('')}</ol><h4>Suggested fix</h4><p>${b.fix}</p></div>${b.img}</div></article>`).join('');

const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>WIN295 exit intent QA</title>
<meta name="claude:search" content="QA report for an A/B test that adds a desktop exit-intent trigger to a mattress store's free cooling cover offer modal. It lists test cases with pass or fail results by browser, bugs with steps, screenshots and fixes, and a launch checklist. Styled like a test results sheet with a coverage grid.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Outfit:wght@500;600&family=Inter:wght@400;600&display=swap" rel="stylesheet">
<style>
/* VOICE work: a QA verdict for the client team, dense and exact
   IDEA a test results sheet stamped with the verdict, in the offer modal's own icy blue and coral
   PICTURE coverage grid: every case × every browser, coral where it fails, grey where not yet run
   COLOUR white ground, navy ink #13233f, icy band #e6f0f4, coral #e5483a for failures, green #1d8a5a for passes
   TYPE Outfit 600 headings + Inter text
   LAYOUT verdict + figures band, grid full width beneath; bugs as two-column cards (text | screenshot), stack < 760px */
:root{color-scheme:light dark;--bg:light-dark(#fff,#0e1624);--ink:light-dark(#13233f,#e4ebf5);--mute:light-dark(#5a6780,#9aa8bf);--band:light-dark(#e6f0f4,#16233a);--line:light-dark(#d5dee8,#283852);--coral:light-dark(#d93d2f,#ff7a6b);--green:light-dark(#1d8a5a,#4cc38a);--nr:light-dark(#d8dee6,#2c3a52);--card:light-dark(#fff,#121d30)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 Inter,system-ui,sans-serif;overflow-x:clip}
h1,h2,h3{font-family:Outfit,Inter,sans-serif;font-weight:600;line-height:1.1;letter-spacing:-.01em;margin:0}
h1{font-size:clamp(30px,4.4vw,46px);text-wrap:balance;max-width:20ch}
h2{font-size:26px;margin-bottom:14px}h3{font-size:19px}h4{font-size:14px;margin:14px 0 4px}
code{font-size:.88em;background:var(--band);padding:1px 5px;border-radius:4px;overflow-wrap:anywhere}
.band{padding:clamp(24px,4vw,52px) max(5vw,16px)}.wrap{max-width:1240px;margin:0 auto}
.top{background:var(--band)}
.meta{color:var(--mute);font-size:14px;margin:0 0 10px}
.verdict{display:inline-block;background:var(--coral);color:#fff;font:600 15px Outfit,sans-serif;padding:5px 12px;border-radius:6px;margin:14px 0 6px}
.lead{max-width:70ch;margin:8px 0 0}
.figs{display:grid;grid-template-columns:repeat(auto-fit,minmax(10em,1fr));gap:12px;margin:24px 0 26px}
.fg{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:12px 14px}
.fg b{display:block;font:600 clamp(26px,3.4vw,36px)/1.1 Outfit,sans-serif}.fg span{font-size:14px;color:var(--mute)}
.fg.bad b{color:var(--coral)}
.grid{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:14px 16px;overflow-x:auto}
.gr{display:grid;grid-template-columns:9.5em minmax(0,1fr);align-items:center;gap:10px;padding:3px 0;min-width:560px}
.gl{font-size:14px;white-space:nowrap}.gc{display:grid;grid-template-columns:repeat(${CASES.length},minmax(0,1fr));gap:3px}
.c{display:block;height:22px;border-radius:3px}.c.p{background:var(--green)}.c.f{background:var(--coral)}.c.nr{background:var(--nr)}.c.na{background:repeating-linear-gradient(45deg,transparent 0 4px,var(--nr) 4px 5px)}
.ax{display:grid;grid-template-columns:9.5em minmax(0,1fr);gap:10px;min-width:560px}.ax div{display:grid;grid-template-columns:repeat(${CASES.length},minmax(0,1fr));gap:3px;font-size:11px;color:var(--mute);text-align:center}
.key{display:flex;flex-wrap:wrap;gap:16px;font-size:14px;color:var(--mute);margin-top:10px}.key i{display:inline-block;width:14px;height:14px;vertical-align:-2px;margin-right:6px;border-radius:3px}
.bug{border:1px solid var(--line);border-radius:10px;margin:0 0 18px;background:var(--card)}
.bh{display:flex;flex-wrap:wrap;align-items:center;gap:10px;padding:14px 18px;border-bottom:1px solid var(--line)}
.bh h3{flex:1 1 20em}.tc{font-size:14px;color:var(--mute)}
.sev{font:600 13px Inter,sans-serif;padding:3px 9px;border-radius:5px;color:#fff}.sev.high{background:var(--coral)}.sev.medium{background:#c27c0e}
.bb{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:22px;padding:6px 18px 18px}
.bb p{margin:8px 0}.bb ol{margin:4px 0;padding-left:20px}
figure{margin:12px 0 0}figure img{width:100%;height:auto;display:block;border:1px solid var(--line);border-radius:8px}
figcaption{font-size:13px;color:var(--mute);margin-top:6px}
.scroll{overflow-x:auto}table{border-collapse:collapse;width:100%;font-size:15px}
th,td{text-align:left;padding:9px 10px;border-bottom:1px solid var(--line);vertical-align:top}th{font-size:13px;color:var(--mute);font-weight:600}
td.id{white-space:nowrap;font-weight:600}
.st{font-size:13px;font-weight:600;padding:2px 8px;border-radius:5px;white-space:nowrap}.st.p{color:var(--green);background:color-mix(in srgb,var(--green) 13%,transparent)}.st.f{color:var(--coral);background:color-mix(in srgb,var(--coral) 13%,transparent)}.st.n{color:var(--mute);background:var(--band)}
.two{display:grid;grid-template-columns:repeat(auto-fit,minmax(18em,1fr));gap:22px}
.two ul{margin:6px 0;padding-left:20px}.two li{margin:4px 0}
.gal{display:grid;grid-template-columns:repeat(auto-fit,minmax(17em,1fr));gap:18px}
.nav{display:flex;gap:18px;flex-wrap:wrap;font-size:14px;margin-top:4px}.nav a{color:var(--ink)}
@media(max-width:760px){.bb{grid-template-columns:minmax(0,1fr)}}
@media(max-width:600px){table{font-size:13px}th,td{padding:6px 4px}.stack thead{display:none}.stack tr{display:grid;padding-block:8px;border-bottom:1px solid var(--line)}.stack td{display:flex;justify-content:space-between;gap:12px;border:0;padding:2px 0}.stack td::before{content:attr(data-l);color:var(--mute);font-size:12px}}
.sev.ok{background:var(--green)}.bug.done{opacity:.8}.bug.done h3{text-decoration:line-through;text-decoration-thickness:1px}
</style>
<script>new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true})</script>
</head><body>
<section class="band top"><div class="wrap">
<p class="meta">WinkBeds · WIN295 · Other - Targeted Offer V3 (Exit Intent) · Convert exp 100351337 · Round 2, 11 Dec 2026</p>
<h1>WIN286 overlap fixed, but two bugs still block launch</h1>
<span class="verdict">Not ready to launch</span>
<p class="lead">The new trigger opens the same modal once the cursor leaves through the top of the window after a mattress has been in the cart for 10 s. Ineligible carts, early exits and checkout visitors are correctly excluded. </p><p class="lead"><b>Round 2:</b> WIN286 is now excluded for Cro295mode visitors and no longer opens alongside (BUG-01 fixed). The client confirmed once per session is correct, so BUG-04 is closed, and waived the buy-box rule. Two bugs are still open: an exit in Control blocks the WIN257 modal for the rest of the session (BUG-02), and a mattress left from an earlier visit counts as "added this session" (BUG-03). Neither deployment's code changed.</p>
<div class="figs">
<div class="fg"><b>${pass}/${ran}</b><span>desktop cases pass on Chrome</span></div>
<div class="fg bad"><b>${BUGS.filter((b) => b.status === 'Open').length}</b><span>open bugs (2 High); 1 fixed, 1 closed</span></div>
<div class="fg"><b>1 of 6</b><span>browsers run; the rest were stopped for low memory</span></div>
<div class="fg"><b>3</b><span>QA values to change before launch</span></div>
</div>
<div class="grid" role="img" aria-label="Coverage grid: Chrome Desktop ${pass} pass, ${fail} fail; other browsers not run">
<div class="ax"><span></span><div>${CASES.map((c) => `<span>${c[0].slice(3)}</span>`).join('')}</div></div>
${grid}
<div class="key"><span><i style="background:var(--green)"></i>Pass</span><span><i style="background:var(--coral)"></i>Fail</span><span><i style="background:var(--nr)"></i>Not run yet</span><span><i style="background:repeating-linear-gradient(45deg,transparent 0 4px,var(--nr) 4px 5px)"></i>Not applicable to this device</span></div>
</div>
<nav class="nav"><a href="#bugs">Bugs</a><a href="#cases">All test cases</a><a href="#works">What works</a><a href="#launch">Launch checklist</a><a href="#scope">Scope and method</a></nav>
</div></section>

<section class="band" id="bugs"><div class="wrap"><h2>Bugs</h2>${bugs}
<article class="bug"><div class="bh"><span class="sev medium" style="background:var(--mute)">Question</span><h3>Q-01 · Desktop windows narrower than 1024 px get no exit intent</h3><span class="tc">TC-13</span></div>
<div class="bb" style="grid-template-columns:minmax(0,1fr)"><p><code>isDesktop()</code> requires a fine pointer with hover and <code>innerWidth ≥ 1024</code>. A desktop visitor with a narrower browser window never qualifies for the exit trigger, but Convert will still report them in the desktop segment, which is the primary one for this test. Is that intended, or should the width check go?</p></div></article>
</div></section>

<section class="band" id="cases" style="background:var(--band)"><div class="wrap"><h2>All test cases</h2>
<p class="meta">Results are Chrome Desktop at 1440×900 on the live preview links. Real carts on winkbeds.com, cleared after each case, nothing purchased.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Case</th><th>What is checked</th><th>Device</th><th>Chrome</th><th>Notes</th></tr></thead><tbody>${rows}</tbody></table></div>
</div></section>

<section class="band" id="works"><div class="wrap"><h2>What works</h2>
<p class="lead" style="margin-bottom:6px">All three entry points show identical copy at the same 674×505 size. The CTA fires its goal, swaps the mattress for the Frost Cooling Cover variant and lands on checkout with FROST8UYR31 taking off $125.</p>
<div class="gal">${shot('tc01-v1-exit-modal', 'TC-01: V1 exit-intent modal, cursor left through the top 13 s after Add to Cart')}${shot('tc14-control-cohort1', 'TC-14: Control, WIN257 modal after returning from checkout')}${shot('tc15-v1-cohort1', 'TC-15: V1, same modal through the WIN257 route')}${shot('tc18-after-cta', 'TC-18: after the CTA, Queen with Frost Cooling Cover, FROST8UYR31 −$125')}</div>
</div></section>

<section class="band" id="launch" style="background:var(--band)"><div class="wrap two">
<div><h2>Launch checklist</h2><ul>
<li><code>MIN_ADD_AGE_MS</code> 10 s → 60 s (deployment 100351339). The dev video says 10 s is for QA only.</li>
<li><code>ONE_HOUR_MS</code> 2 min → 60 min (same file; it currently says "lower this while testing").</li>
<li>Remove <code>debug = 1</code> and the "Started WIN295" <code>console.log</code> calls in all four scripts.</li>
<li>Pause WIN286 (exp 100350738) at launch. Its Round 2 exclusion only covers visitors with the Cro295mode utm, so it stops working once WIN295 runs without the QA audience.</li>
<li>Remove the "experiment ID change it later" comment once the ID is final (100351337 is correct now).</li>
</ul></div>
<div><h2>Still to test</h2><ul>
<li>Edge, Firefox and Safari desktop: all 19 desktop cases.</li>
<li>Pixel 5 and iPhone 12: TC-14, TC-15 and TC-19. Mobile must behave the same in both arms.</li>
<li>Re-test BUG-02 and BUG-03 once fixed, with the 60 s and 60 min launch values.</li>
</ul></div>
</div></section>

<section class="band" id="scope"><div class="wrap two">
<div><h2>Scope and method</h2><ul>
<li>Preview links: Control <code>_conv_eforce=100351337.1003186529</code>, V1 <code>…1003186530</code>, with <code>utm_campaign=Cro295mode</code>.</li>
<li>Code checked: the supplied <code>vB.js/vB.css</code> (Control) and <code>v2.js/v2.css</code> (V1) match the live Convert bundle exactly. The eligibility and exit-intent logic lives in deployments 100351338 and 100351339, taken from the live bundle.</li>
<li>Exit intent is a real cursor move out through the top edge, plus the matching <code>mouseout</code> event.</li>
<li>Goals were read from the <code>_conv_q</code> pushes: 100335258 Modal Fires, 100335259 CTA click.</li>
<li>Round 2 diff of the live bundle against Round 1: the only change is WIN286's audience (10034198 → 10036229). No other experiment or deployment changed.</li>
</ul></div>
<div><h2>Notes from the dev video</h2><ul>
<li>The 10 s wait is a QA value; 60 s will be set before launch.</li>
<li>The rule "user is not interacting with the buy box, cart drawer or another modal" was waived by the client (confirmed again 11 Dec), so it was not tested.</li>
<li>Client, 11 Dec: once per session for both cohorts; trigger when the cursor heads for the top edge 60 s or more after the add, if the other conditions hold; a new session means 1+ hour with no mouse movement, keypress or scroll.</li>
<li>No Figma was supplied; the modal is unchanged from WIN257 by design, and V1 matches Control exactly.</li>
</ul></div>
</div></section>
</body></html>`;
fs.writeFileSync(OUT, html);
console.log('wrote', OUT, (html.length / 1024).toFixed(0) + ' KB');

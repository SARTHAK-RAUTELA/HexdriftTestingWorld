// PAY26: build the self-contained HTML QA report from the Playwright JSON results (screenshots are embedded in them).
// usage: node testing/pay26-recon/build-report.js
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const KB = path.join(__dirname, '..', '..', 'qa-knowledge-base', 'pay-com-au');
const RES = path.join(KB, 'pay26-results');
const OUT = path.join(KB, 'pay26-getting-started-modal-v3-qa-report.html');
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const strip = (s) => String(s || '').replace(/\x1b\[[0-9;]*m/g, '');

const PROJECTS = [
  { name: 'Mobile Chrome (Pixel 5)', short: 'Pixel 5 (Chrome)', file: 'pixel5.json' },
  { name: 'Mobile Safari (iPhone 12)', short: 'iPhone 12 (WebKit)', file: 'iphone12.json' },
];

const results = {}; const order = []; const shots = {};
for (const p of PROJECTS) {
  const file = path.join(RES, p.file); if (!fs.existsSync(file)) continue;
  const walk = (s) => {
    (s.suites || []).forEach(walk);
    for (const sp of s.specs || []) for (const t of sp.tests) {
      const r = t.results[t.results.length - 1]; if (!r) continue;
      if (!results[sp.title]) { results[sp.title] = {}; order.push(sp.title); }
      const json = (r.attachments || []).filter((a) => a.contentType === 'application/json' && a.body).map((a) => a.name + ': ' + Buffer.from(a.body, 'base64').toString().replace(/\s+/g, ' '));
      results[sp.title][p.name] = {
        status: r.status === 'passed' ? 'P' : r.status === 'skipped' ? 'S' : 'F',
        error: [...(r.errors || []).map((e) => strip(e.message).split('\n').filter(Boolean).slice(0, 4).join(' | ')), ...json].join('\n'),
      };
      for (const a of r.attachments || []) if (a.contentType === 'image/png' && a.body) shots[`${p.name}|${sp.title}|${a.name}`] = a.body;
    }
  };
  JSON.parse(fs.readFileSync(file, 'utf8')).suites.forEach(walk);
}

const BUGS = [
  { id: 'BUG-01', sev: 'Fixed', where: 'V2 (control fixed in R1 recheck)', tests: 'TIMING',
    title: 'FIXED (17 Dec, R2): V2 now has VARIATION_DELAY_SECONDS = 50, so it fires 50s after activation (65s live)',
    body: '<strong>R2 (17 Dec):</strong> the deployed V2 now declares <code>var VARIATION_DELAY_SECONDS = 50; // Extra 50 seconds</code>, and the ReferenceError is gone. Measured on Pixel 5, from activation to modal: control +25.0s, V1 +0s, V2 +50.5s. With the 15s trigger that gives 40 / 15 / 65s. No JS errors in any arm.<br><em>Earlier (R1 recheck):</em> Re-judged on 17 Dec against the agreed timing model. The manual Optimizely trigger (still to be set up) activates the experiment at <strong>15s</strong>, and each arm\'s JS adds its extra delay. Control and V1 are now correct (see the timing table). V2 (<code>va3.js</code>) in the deployed preview code still has <code>// var VARIATION_DELAY_SECONDS = 0; // Extra 0 seconds</code> commented out, but <code>init()</code> uses it. That throws <code>ReferenceError</code> inside the <code>waitForElement</code> interval, so V2 never shows a modal, whatever the trigger does. Even uncommented, <code>0</code> would make V2 fire at 15s, the same as V1.',
    fix: 'None. Confirm the 15 / 40 / 65s timings in live QA once the 15s manual trigger (<code>global.js</code>) is set up.' },
  { id: 'BUG-02', sev: 'Resolved', where: 'V1', tests: 'TIMING',
    title: 'RESOLVED (17 Dec): V1 showing right after activation is correct, because the 15s comes from the Optimizely trigger',
    body: 'R1 flagged V1 firing ~4s after load. Preview links activate the experiment immediately (there is no trigger in preview), so V1 showed as soon as its code ran. With the planned manual trigger firing at 15s and no extra delay in <code>v2.js</code>, V1 will show at 15s as specified. Verify in live QA once the trigger is in place.',
    fix: 'None in code. Live QA: confirm V1 shows at ~15s.' },
  { id: 'BUG-03', sev: 'Fixed', where: 'Control', tests: 'STYLE',
    title: 'FIXED (17 Dec): control body class now matches its CSS (cre-t-26-control)',
    body: 'The deployed control sets <code>variation_name = "cre-t-26-control"</code> and its CSS targets <code>body.cre-t-26-control</code>. The control modal renders fully styled (screenshot below, fired on its own 25s timer in preview).',
    fix: 'None.' },
  { id: 'BUG-04', sev: 'Fixed', where: 'All arms', tests: 'CTA',
    title: 'FIXED (17 Dec): CTA now opens sign-up (id.pay.com.au/register) in all 3 arms',
    body: 'The handler now clicks <code>.pay-header__compact-cta a</code>. Tapping "Create your free account" landed on <code>https://id.pay.com.au/register</code> for control, V1 and V2 on Pixel 5.',
    fix: 'None. Optional hardening: fall back to <code>location.href = "https://id.pay.com.au/register"</code> if the header button is ever missing.' },
  { id: 'BUG-05', sev: 'Fixed', where: 'All arms', tests: 'CTA',
    title: 'FIXED (17 Dec): CTA goal is now pushed before navigation',
    body: 'All 3 arms push <code>pay26_-_clicks_on__create_your_free_account__button</code>, then the <code>User_Modal_CTA_Clicked</code> attribute, then click the header CTA. <code>pay26_-_modal_fires</code> still fires once per modal. Preview sends nothing to logx, so confirm both goals on the results page in live QA.',
    fix: 'None.' },
  { id: 'BUG-06', sev: 'Fixed', where: 'All arms · tracking', tests: 'EXCLUSIVE',
    title: 'FIXED (17 Dec, R2): Clicked and Dismissed groups are now mutually exclusive (first action wins)',
    body: '<strong>R2 (17 Dec):</strong> all 3 arms now store the group in <code>localStorage["cre-t-26-group"]</code> (<code>dismissed</code> | <code>cta</code>). <code>setGroup()</code> pushes only the matching attribute and ignores later actions, and <code>executeModalView()</code> returns early once a group exists. Verified per arm on Pixel 5: dismiss → <code>User_Modal_Dismissed=yes</code> only → new session (session cookie and sessionStorage cleared) → <strong>no modal</strong> after waiting past the arm\'s delay, and <code>optimizely.get("visitor").custom</code> holds only Dismissed. CTA → goal + <code>User_Modal_CTA_Clicked=yes</code> only → lands on id.pay.com.au/register.<br><em>Earlier (R1 recheck):</em> Unchanged in the deployed code. The "shown" flag is still a session cookie (<code>cre-t-26=modal-shown</code>, no expiry), while the Optimizely attributes persist. A visitor who dismisses, returns in a new session, sees the modal again and clicks the CTA ends up with <code>User_Modal_Dismissed=yes</code> <em>and</em> <code>User_Modal_CTA_Clicked=yes</code>. The ticket says "users should not be counted in both groups".',
    fix: 'None (implemented as suggested). Original suggestion: first action wins. Store the group in a long-lived first-party flag, set only the matching attribute, and never set the other one. Also stop re-showing the modal once a group exists:<pre>var g = localStorage.getItem("cre-t-26-group");          // "dismissed" | "cta"\nfunction setGroup(v){ if (g) return; g = v; localStorage.setItem("cre-t-26-group", v);\n  window.optimizely.push({type:"user", attributes: v === "cta" ? {User_Modal_CTA_Clicked:"yes"} : {User_Modal_Dismissed:"yes"}}); }\n// in executeModalView(): if (g) return;</pre>' },
  { id: 'BUG-07', sev: 'Withdrawn', where: 'All arms', tests: 'DESIGN',
    title: 'WITHDRAWN (17 Dec): "your" navy italic and "options" are what the client asked for',
    body: 'R1 compared against the PAY19 Figma (blue "your", "option"). The client thread (13 and 15 Dec) and the approved design show "your" in navy italic and the word "options". The preview matches.',
    fix: 'None.' },
  { id: 'DES-01', sev: 'High', where: 'All arms (identical UI) · mobile', tests: 'Approved design vs preview',
    title: 'STILL OPEN (R2, CSS unchanged): Modal does not match the approved design ("Approved Variation 1"): type scale, text colours, CTA, close X, card size, overlay',
    body: 'Measured at 390px (DPR 1) against the approved PNG (390×856). See the side-by-side and the table above. In short: the card text is pure black and heavier than the design\'s navy/grey; the CTA is bold 19px and 40px tall instead of a regular-weight 48px button; the close X is light grey instead of navy; the card is smaller with 8px corners instead of nearly full-screen with large corners; icon tiles are 47px instead of 60px; and the background is blurred instead of a flat grey tint.',
    fix: 'Starting point (mobile; confirm exact values in Figma):<pre>.cre-t-26-overlay{backdrop-filter:none;-webkit-backdrop-filter:none;background:rgba(43,50,77,.35)}\n.cre-t-26-modal-container{width:calc(100% - 24px);border-radius:20px;padding:48px 24px 44px}\n.cre-t-26-main-title{font-size:36px;line-height:1.15}\n.cre-t-26-icon-box{width:60px;height:60px;min-width:60px;min-height:60px}\n.cre-t-26-card-title{color:#2B324D;font-size:20px;font-weight:600}\n.cre-t-26-card-subtitle{color:#495175;font-size:16px;font-weight:400;line-height:24px}\n.cre-t-26-features-container{gap:40px}\n.cre-t-26-modal-cta{font-size:16px;font-weight:500;height:48px;padding:0 24px}\n/* close X: navy #2B324D icon, ~14px glyph, top-right inside the card */</pre>' },
  { id: 'Q-01', sev: 'Question', where: 'Tracking design', tests: 'n/a',
    title: 'Segmenting the 7 funnel goals by User_Modal_* attribute will under-count: it needs a decision on how sign-up events are sent',
    body: 'The current approach sets an Optimizely <em>custom attribute</em>: <code>User_Modal_Dismissed</code> (id 4761514748411904) or <code>User_Modal_CTA_Clicked</code> (id 5289631778865152). Both exist in the project and both survive reloads and page navigation (PERSIST passes). However: (1) Optimizely counts a visitor in an attribute segment only if the attribute was on their <em>decision</em> or on a <em>conversion event</em>. Here the attribute is set 15–65s after the decision, so only conversions sent from pay.com.au afterwards carry it. (2) Sign-up happens on <code>id.pay.com.au</code>, which loads <strong>no Optimizely snippet</strong>. The attribute lives in pay.com.au localStorage, and pay.com.au sets no <code>optimizelyEndUserId</code> cookie, so whatever sends <code>ABN_submit</code> (Account Signup), <code>account_registration</code>, <code>account_onboarding</code> and <code>sign_up_funnel_entry</code> will not include the group. The Clicked and Dismissed segments would then show modal metrics but few or no sign-ups.',
    fix: 'Ask the client or dev how the funnel events reach Optimizely (Segment destination? Events API? a snippet on app.pay.com.au?). Recommended: keep the attributes, and also write the group to a <code>.pay.com.au</code> cookie (e.g. <code>cre_t_26_group=cta|dismissed</code>, 1 year) so the funnel-side sender can attach <code>User_Modal_*</code> to its events. At minimum, add two custom goals (<code>PAY26 - Modal dismissed</code>, <code>PAY26 - Modal CTA clicked</code>) so group sizes are measurable. Then re-QA one real sign-up per group, because preview mode sends no events to logx.' },
  { id: 'NOTE-01', sev: 'Low', where: 'All arms', tests: 'code review',
    title: 'Clean-ups before launch',
    body: '<code>debug = 1</code> is still on (console logs) in all 3 files. R2: the subtitle\'s stray quote is fixed, and each log message now states that arm\'s real delay. The experiment still includes the <strong>CRE_qa</strong> audience (<code>?cre=qa</code> / IP list) and the campaign is named "[QA]". Remove the audience at launch.',
    fix: 'Set <code>debug = 0</code> and remove CRE_qa from the experiment audience at launch.' },
];

const PASSES = [
  '<strong>R2 (17 Dec) group exclusivity:</strong> in all 3 arms, dismiss → only <code>User_Modal_Dismissed</code>, and no modal in a later session. CTA → <code>pay26_-_clicks_on__create_your_free_account__button</code> + only <code>User_Modal_CTA_Clicked</code> → id.pay.com.au/register. <code>pay26_-_modal_fires</code> fires once per modal.',
  '<strong>Audience "Prospective Customers (Exclude Recognised Existing Customers)"</strong> is created and applied. Its conditions are NOT cookie-exists for <code>ajs_user_id</code>, <code>ajs_group_id</code> and <code>_ga_J1TTM72DKF</code>, combined with AND. Real (unforced) evaluation: each of the 3 cookies alone excludes the visitor, a fresh visitor qualifies, and a visitor with only <code>ajs_anonymous_id</code> still qualifies.',
  '<strong>Sign-up funnel does not trigger the exclusion:</strong> loading <code>id.pay.com.au/register</code> (personal-details step) sets only <code>ajs_anonymous_id</code>. A fresh visitor also never gets <code>_ga_J1TTM72DKF</code> on the marketing site (it uses <code>_ga_GJ3XYFSFMS</code>), so the GA cookie does not exclude everyone.',
  '<strong>Mobile only:</strong> "Mobile Users" (iphone OR mobile). Pixel 5 and iPhone 12 are IN; desktop and iPad are OUT.',
  '<strong>URL targeting:</strong> URL contains <code>https://pay.com.au</code> and NOT <code>https://app.pay.com.au</code> / <code>https://id.pay.com.au</code>. <code>www.pay.com.au</code> redirects to the apex, so it is covered.',
  '<strong>V1/V2 modal</strong> (with the delay fixed for testing): styled overlay, scroll lock, copy and icons match PAY19 V2, and the whole box, close icon and CTA fit on Pixel 5 (393×727) and iPhone 12 (390×664). PAY19\'s iPhone 12 CTA clipping is gone.',
  'Close via X and via a tap outside both close the modal, unlock scrolling and set <code>User_Modal_Dismissed=yes</code>. The modal does not re-open on reload or on another page in the same session. The group attribute persists after reload and on /pricing/.',
  '"PAY26 - Modal fires" (<code>pay26_-_modal_fires</code>) is pushed exactly once per modal in every arm.',
  'No other cre-t modal (PAY08/PAY19 code is still on the site) opened during the 50–75s timing windows.',
];
const NOTES = [
  '<strong>R2 scope (17 Dec):</strong> code from the dev\'s pay-26 zip (control / variationB / variationC + global.js 15s trigger). It is identical to what the preview links serve. Checked on Pixel 5 (Chromium) only, because R2 changed only JS logic and the CSS is unchanged. Scripts: <code>testing/pay26-recon/r2-recheck.js</code>, <code>r2-timing.js</code> → <code>out/r2/</code>.',
  '<strong>Live = local.</strong> The preview links serve the same code as <code>local_testing/Local2/variation/</code>: control = vB.js/vB.css, V1 = v2.js/v2.css, V2 = va3.js/va3.css. The ReferenceError, body classes and CSS selectors are identical.',
  'To test the rest of the behaviour despite BUG-01, the STYLE/CONTENT/FIT/GOAL/DISMISS/CTA/PERSIST/EXCLUSIVE tests define <code>window.VARIATION_DELAY_SECONDS = 2</code> before the page loads, which makes the modal open after 2s. The TIMING tests use no shim.',
  'Optimizely preview mode sends nothing to logx, so goals and attributes were verified by spying on <code>window.optimizely.push</code> and reading <code>optimizely.get("visitor").custom</code>. The Optimizely results page was not checked.',
  'Audience tests use the preview link without <code>optimizely_x</code> / <code>optimizely_x_audiences</code> (forcing bypasses audiences), plus <code>?cre=qa</code> for the QA audience.',
  'Not covered: real iOS/Android hardware (Playwright emulation used), a real sign-up, and existing-customer cookies set by the real app (synthetic values used).',
];

const ICON = { P: '<span class="st p">Pass</span>', F: '<span class="st f">Fail</span>', S: '<span class="st s">n/a</span>' };
const BUGMAP = [
  [/\[control\] TIMING/, 'BUG-01 (fixed)'], [/\[v2\] TIMING/, 'BUG-01 (fixed R2)'], [/\[v1\] TIMING/, 'BUG-02 (resolved)'],
  [/\[control\] (STYLE|DISMISS|PERSIST)/, 'BUG-03 (fixed)'], [/\[control\] EXCLUSIVE/, 'BUG-06 (fixed R2)'],
  [/CTA:/, 'BUG-04/05 (fixed)'], [/EXCLUSIVE/, 'BUG-06 (fixed R2)'], [/DESIGN/, 'BUG-07 (withdrawn)'],
];
const bugFor = (t) => (BUGMAP.find(([re]) => re.test(t)) || [, ''])[1];

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const jpg = async (b64, maxW) => {
    await page.setContent(`<style>body{margin:0}img{display:block;max-width:${maxW}px;height:auto}</style><img src="data:image/png;base64,${b64}">`);
    await page.waitForFunction(() => document.images[0].complete);
    const box = await page.locator('img').boundingBox();
    await page.setViewportSize({ width: Math.ceil(box.width), height: Math.min(Math.ceil(box.height), 8000) });
    return (await page.locator('img').screenshot({ type: 'jpeg', quality: 72 })).toString('base64');
  };
  const fig = async (proj, title, name, cap) => {
    const k = Object.keys(shots).find((x) => x.startsWith(proj + '|') && x.includes(title) && x.endsWith('|' + name));
    if (!k) return '';
    return `<figure><img src="data:image/jpeg;base64,${await jpg(shots[k], 393)}" alt="${esc(cap)}" loading="lazy"><figcaption>${esc(cap)}</figcaption></figure>`;
  };
  const PX = 'Mobile Chrome (Pixel 5)', IP = 'Mobile Safari (iPhone 12)';
  const evidence = {
    'BUG-01': [await fig(PX, '[control] TIMING', 'at-deadline', 'Control, Pixel 5, 50s after load: no modal'), await fig(PX, '[v2] TIMING', 'at-deadline', 'V2, Pixel 5, 75s after load: no modal')],
    'BUG-02': [await fig(PX, '[v1] TIMING', 'at-deadline', 'V1, Pixel 5: modal already open ~4s after load')],
    'BUG-03': [await fig(PX, '[control] STYLE', 'modal', 'Control (delay patched), Pixel 5: unstyled modal'), await fig(IP, '[control] STYLE', 'modal', 'Control (delay patched), iPhone 12'), await fig(PX, '[v1] STYLE', 'modal', 'V1 for comparison: styled correctly')],
    'BUG-04': [await fig(PX, '[v1] CTA', 'after-cta', 'V1, Pixel 5, after tapping the CTA: still on pay.com.au, modal closed')],
    'BUG-06': [await fig(PX, '[v1] EXCLUSIVE', 'modal-reopened-next-session', 'V1: a dismisser sees the modal again in a new session')],
  };
  const gallery = [];
  for (const [proj, label] of [[PX, 'Pixel 5'], [IP, 'iPhone 12']]) {
    const items = [];
    for (const arm of ['control', 'v1', 'v2']) items.push(await fig(proj, `[${arm}] CONTENT`, 'modal', `${arm.toUpperCase()}: modal (delay patched)`));
    items.push(await fig(proj, '[v1] TIMING', 'at-deadline', 'V1 live (no patch)'));
    items.push(await fig(proj, '[v2] TIMING', 'at-deadline', 'V2 live (no patch) at 75s'));
    gallery.push(`<h3>${label}</h3><div class="grid">${items.join('')}</div>`);
  }
  const UI = path.join(__dirname, 'out', 'ui-recheck');
  const uiFig = async (f, cap) => fs.existsSync(path.join(UI, f)) ? `<figure><img src="data:image/jpeg;base64,${await jpg(fs.readFileSync(path.join(UI, f)).toString('base64'), /design-vs/.test(f) ? 820 : 393)}" alt="${esc(cap)}" loading="lazy"><figcaption>${esc(cap)}</figcaption></figure>` : '';
  const R2 = path.join(__dirname, 'out', 'r2');
  const r2Fig = async (f, cap) => fs.existsSync(path.join(R2, f)) ? `<figure><img src="data:image/jpeg;base64,${await jpg(fs.readFileSync(path.join(R2, f)).toString('base64'), 393)}" alt="${esc(cap)}" loading="lazy"><figcaption>${esc(cap)}</figcaption></figure>` : '';
  evidence['BUG-01'] = [await r2Fig('v2-dismiss.png', 'R2: V2 modal fired, Pixel 5 (+50.5s after activation; Optimizely QA banner on top)'), await r2Fig('control-dismiss.png', 'R2: control modal, Pixel 5 (+25.0s)')];
  evidence['BUG-06'] = [];
  const designFig = await uiFig('design-vs-preview.png', 'Left: approved design · Right: preview V1 at 390px');
  const uiShots = [await uiFig('pixel-v1-clean.png', 'Pixel 5: modal (17 Dec preview, QA overlay hidden)'), await uiFig('iphone-v1-clean.png', 'iPhone 12: modal (17 Dec preview)'), await uiFig('pixel-control.png', 'Pixel 5: control arm, styled (BUG-03 fixed)'), await uiFig('pixel-site-native.png', 'Native pay.com.au: reference button/heading styles')];
  await browser.close();

  const ran = PROJECTS.filter((p) => order.some((o) => results[o][p.name]));
  const tot = ran.map((p) => { const t = { P: 0, F: 0, S: 0 }; order.forEach((o) => { const r = results[o][p.name]; if (r) t[r.status]++; }); return t; });
  const all = tot.reduce((a, t) => ({ P: a.P + t.P, F: a.F + t.F, S: a.S + t.S }), { P: 0, F: 0, S: 0 });
  const matrix = order.map((title) => {
    const cells = ran.map((p) => { const r = results[title][p.name]; return `<td>${r ? ICON[r.status] : '-'}</td>`; }).join('');
    const notes = [...new Set(ran.map((p) => { const r = results[title][p.name]; return r && r.error && r.status !== 'S' ? `${p.short}${r.status === 'F' ? ' FAIL' : ''}: ${r.error}` : ''; }).filter(Boolean))];
    return `<tr><td>${esc(title)}</td>${cells}<td class="bug">${bugFor(title)}</td></tr>` + (notes.length ? `<tr class="detail"><td colspan="${ran.length + 2}"><details><summary>Details</summary><pre>${esc(notes.join('\n'))}</pre></details></td></tr>` : '');
  }).join('');
  const bugCards = BUGS.map((b) => `<article class="bug-card sev-${b.sev.toLowerCase()}"><header><span class="id">${b.id}</span><span class="sev">${b.sev}</span><span class="meta">${b.where} · tests: ${b.tests}</span></header><h4>${b.title}</h4><p>${b.body}</p><div class="fix"><strong>Fix:</strong> ${b.fix}</div>${(evidence[b.id] || []).filter(Boolean).length ? `<div class="grid">${evidence[b.id].join('')}</div>` : ''}</article>`).join('');

  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>PAY26 Getting Started Modal V3 QA</title>
<style>
:root{--bg:#f6f6f4;--card:#fff;--ink:#18181b;--mute:#6b6b70;--line:#e4e4e7;--pass:#15803d;--passbg:#dcfce7;--fail:#b91c1c;--failbg:#fee2e2;--warn:#a16207;--warnbg:#fef3c7;--q:#1d4ed8}
@media (prefers-color-scheme:dark){:root{--bg:#121214;--card:#1c1c1f;--ink:#ececee;--mute:#a1a1aa;--line:#2e2e33;--passbg:#14301f;--failbg:#3b1717;--warnbg:#3a2d0d;--pass:#4ade80;--fail:#f87171;--warn:#fbbf24;--q:#93c5fd}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.55 system-ui,-apple-system,"Segoe UI",sans-serif}
main{max-width:1200px;margin:0 auto;padding:32px 16px 80px}h1{font-size:28px;margin:0 0 4px}h2{font-size:20px;margin:40px 0 12px;padding-top:8px;border-top:1px solid var(--line)}h3{font-size:16px;margin:28px 0 10px}
.sub{color:var(--mute);margin:0 0 20px}.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;margin:20px 0}
.kpi{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:14px}.kpi b{display:block;font-size:24px;font-variant-numeric:tabular-nums}.kpi span{color:var(--mute);font-size:13px}
.verdict{background:var(--failbg);border-left:4px solid var(--fail);padding:14px 16px;border-radius:8px}
table{width:100%;border-collapse:collapse;background:var(--card);border:1px solid var(--line);font-size:14px}
th,td{padding:8px 10px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}th{background:var(--bg);font-weight:600}
.tablewrap{overflow-x:auto}.st{display:inline-block;padding:1px 8px;border-radius:999px;font-size:12px;font-weight:600;white-space:nowrap}.st.p{background:var(--passbg);color:var(--pass)}.st.f{background:var(--failbg);color:var(--fail)}.st.s{background:var(--bg);color:var(--mute)}
tr.detail td{padding:0 10px 8px}details summary{cursor:pointer;color:var(--mute);font-size:13px}pre{white-space:pre-wrap;word-break:break-word;font-size:12px;background:var(--bg);padding:8px;border-radius:6px}
td.bug{font-weight:600;color:var(--fail);white-space:nowrap}
.bug-card{background:var(--card);border:1px solid var(--line);border-left:5px solid var(--warn);border-radius:10px;padding:14px 16px;margin:12px 0}
.bug-card.sev-critical{border-left-color:#7f1d1d}.bug-card.sev-high{border-left-color:var(--fail)}.bug-card.sev-medium{border-left-color:#ea580c}.bug-card.sev-low{border-left-color:#ca8a04}.bug-card.sev-question{border-left-color:var(--q)}.bug-card.sev-fixed,.bug-card.sev-resolved{border-left-color:var(--pass);opacity:.75}.bug-card.sev-withdrawn{border-left-color:var(--pass);opacity:.75}.bug-card.sev-withdrawn h4{text-decoration:line-through}
.bug-card header{display:flex;gap:10px;flex-wrap:wrap;align-items:center;font-size:13px}.bug-card .id{font-weight:700}.bug-card .sev{padding:1px 8px;border-radius:999px;background:var(--bg)}.bug-card .meta{color:var(--mute)}
.bug-card h4{margin:8px 0 6px;font-size:16px}.bug-card p{margin:6px 0}.fix{color:var(--mute);margin:6px 0}code{font-size:13px;background:var(--bg);padding:0 4px;border-radius:4px;word-break:break-word}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:14px;margin-top:10px}
figure{margin:0;background:var(--card);border:1px solid var(--line);border-radius:8px;padding:8px}figure img{width:100%;height:auto;display:block;border-radius:4px}figcaption{font-size:12px;color:var(--mute);margin-top:6px}
ul{padding-left:20px}li{margin:4px 0}@media (max-width:640px){.grid{grid-template-columns:1fr}}
</style></head><body><main>
<h1>Pay.com.au — PAY26 — Sitewide — Getting Started Modal V3 (Mobile)</h1>
<p class="sub">Optimizely campaign 4677274937589760 · experiment 4735830843981824 · Control 5602310364069888 (PAY19 V2, 40s) · V1 6565418192601088 (15s) · V2 6194224033431552 (65s) · <code>cre-t-26</code> · QA round 1, 2026-12-16 · Recheck 2026-12-17 (trigger model + approved design) · <strong>R2 2026-12-17</strong> (dev fixes: V2 delay, group exclusivity) · Pixel 5 (Chrome) + iPhone 12 (WebKit)</p>
<div class="kpis">
<div class="kpi"><b>${all.P}/${all.P + all.F}</b><span>R1 matrix checks passed (16 Dec, before fixes)${all.S ? ` (${all.S} n/a: audience checks run once)` : ''}</span></div>
${ran.map((p, i) => `<div class="kpi"><b>${tot[i].P}/${tot[i].P + tot[i].F}</b><span>${esc(p.short)} · R1</span></div>`).join('')}
<div class="kpi"><b>0 / 1</b><span>open critical / high (DES-01 only)</span></div><div class="kpi"><b>5 fixed · 2 closed</b><span>BUG-01/03/04/05/06 fixed · BUG-02 resolved · BUG-07 withdrawn</span></div>
</div>
<p class="verdict" style="background:var(--warnbg);border-left-color:var(--warn)"><strong>Verdict (R2, 17 Dec): logic READY, design NOT READY. One item is open.</strong> The dev's R2 code, which matches what's deployed in preview, fixes the last two logic bugs. <strong>BUG-01:</strong> V2 now waits 50s after activation, so with the 15s trigger the arms fire at 40 / 15 / 65s (measured activation +25.0 / +0 / +50.5s). <strong>BUG-06:</strong> the first action now locks the visitor into one group, a dismisser is not shown the modal again in a later session, and only one <code>User_Modal_*</code> attribute is ever set. The CTA goal and the sign-up redirect still work in all 3 arms. <strong>Still open: DES-01.</strong> The CSS is unchanged since the last round, so the modal still doesn't match the approved design. Either restyle it (values in the DES-01 card) or get the client to sign off on the current look. Before launch, set up the 15s manual trigger (<code>global.js</code>), set <code>debug = 0</code>, remove the CRE_qa audience, and answer Q-01. Then run the live checks listed under "Verify in live QA".</p>

<h2>Timing — judged against the 15s trigger model</h2>
<p class="sub">From the thread (9 Dec, Arafat/Eamon): V1 fires at 15s, and the 15s firing rule is shared. The plan is "reuse and update previous manual trigger". The Optimizely page will activate at 15s, and the variation JS adds the remaining delay. Preview links activate instantly, so they cannot show real timings. The table below uses the <em>deployed preview code</em> (Optimizely revision 3064). R2 measurement on Pixel 5, from activation to modal: control +25.0s, V1 +0s, V2 +50.5s.</p>
<div class="tablewrap"><table><thead><tr><th>Arm</th><th>Spec</th><th>Trigger</th><th>Extra delay in deployed JS</th><th>Expected live</th><th>Result</th></tr></thead><tbody>
<tr><td>Control (PAY19 V2)</td><td>40s</td><td>15s</td><td><code>VARIATION_DELAY_SECONDS = 25</code> (cross-page sessionStorage timer)</td><td>40s</td><td>${ICON.P}</td></tr>
<tr><td>V1</td><td>15s</td><td>15s</td><td>none: <code>executeModalView()</code> runs straight from <code>init()</code></td><td>15s</td><td>${ICON.P}</td></tr>
<tr><td>V2</td><td>65s</td><td>15s</td><td><code>VARIATION_DELAY_SECONDS = 50</code> (R2; was commented out → ReferenceError)</td><td>65s</td><td>${ICON.P} BUG-01 fixed</td></tr>
</tbody></table></div>
<h3>Verify in live QA (once the Publisher role / trigger access is granted)</h3>
<ul>
<li>The trigger activates at 15s on mobile only. Then control shows at ~40s, V1 at ~15s and V2 at ~65s, measured from first landing.</li>
<li><strong>Cross-page:</strong> the control/V2 timer is stored in <code>sessionStorage</code> (<code>cre-t-26-variation-time</code>), but the variation code only runs after the trigger activates on each page. If the trigger is per-page (15s after each load, or it skips once a "triggered" cookie exists, like PAY13's), a visitor who changes page during the extra delay may see the modal late or never. Test: land, move to /pricing/ at ~20s, and time the modal.</li>
<li>Goals <code>pay26_-_modal_fires</code> and <code>pay26_-_clicks_on__create_your_free_account__button</code> appear on the results page (preview sends nothing to logx).</li>
<li>The audience still excludes the 3 existing-customer cookies with the real snippet (no <code>optimizely_x</code> forcing).</li>
</ul>

<h2>Approved design vs preview (390px) — DES-01 still open in R2</h2>
<p class="sub"><strong>R2 (17 Dec):</strong> the deployed CSS was diffed against the previous round and has <strong>no style changes</strong>, so every row below still applies.</p>
<p class="sub">Reference: "Approved Variation 1 (Change the icon colours to match the control).png", 390×856. Preview: V1 arm at 390×856, DPR 1. All three arms render the same UI. Design values come from pixel measurement of the PNG, so sizes are approximate (±1–2px).</p>
<div class="tablewrap"><table><thead><tr><th>Element</th><th>Approved design</th><th>Preview</th><th>Result</th></tr></thead><tbody>
<tr><td>Headline copy, "your" italic</td><td>See <em>your</em> fees, points and rewards · navy #2B324D</td><td>Same copy, italic, navy #2B324D</td><td>${ICON.P}</td></tr>
<tr><td>Headline size</td><td>Line 1 text ≈272px wide (≈36px type, like site h1)</td><td>32px / 700 · line 1 ≈241px wide (~11% smaller)</td><td>${ICON.F}</td></tr>
<tr><td>Card titles</td><td>Navy #2B324D, semibold</td><td>#000, 23px / 700</td><td>${ICON.F}</td></tr>
<tr><td>Card descriptions</td><td>Muted navy-grey ≈#495175, regular weight, ≈16px</td><td>#000, 18px / 500 (heavier, darker)</td><td>${ICON.F}</td></tr>
<tr><td>Copy "options"</td><td>"…card and rewards options."</td><td>Same</td><td>${ICON.P}</td></tr>
<tr><td>Icon tiles</td><td>60×60, #EBF2FF, blue icons</td><td>47×47, #EBF2FF, blue icons</td><td>${ICON.F} size</td></tr>
<tr><td>CTA</td><td>230×48, #005AFF, regular weight ≈16px</td><td>248×40, #005AFF, 19px / 800</td><td>${ICON.F}</td></tr>
<tr><td>Close X</td><td>Navy #2B324D, inside card top-right</td><td>Light grey thin X (test8 asset), 16×21</td><td>${ICON.F}</td></tr>
<tr><td>Modal card</td><td>Near full-screen (12px side margins, ≈36→848px tall), large radius (~20px)</td><td>371×622, centred, 8px radius</td><td>${ICON.F}</td></tr>
<tr><td>Vertical rhythm</td><td>≈182px between card titles</td><td>≈142px between card titles</td><td>${ICON.F}</td></tr>
<tr><td>Backdrop</td><td>Flat grey tint, page sharp behind</td><td><code>blur(5px)</code> + rgba(0,0,0,.2)</td><td>${ICON.F}</td></tr>
</tbody></table></div>
<div class="grid" style="grid-template-columns:1fr">${designFig}</div>
<div class="grid">${uiShots.join('')}</div>

<h2>Findings</h2>${bugCards}

<h2>What passes</h2><ul>${PASSES.map((n) => `<li>${n}</li>`).join('')}</ul>

<h2>Notes</h2><ul>${NOTES.map((n) => `<li>${n}</li>`).join('')}</ul>

<h2>Test matrix (R1, 2026-12-16 — before the fixes above)</h2>
<p class="sub">Expected values come from the ticket and the PAY19 V2 design, not from the code. "Details" shows measurements, captured goals/attributes and failure messages.</p>
<div class="tablewrap"><table><thead><tr><th>Test</th>${ran.map((p) => `<th>${esc(p.short)}</th>`).join('')}<th>Finding</th></tr></thead><tbody>${matrix}</tbody></table></div>

<h2>Scope and method</h2>
<ul>
<li>Order: ticket → PAY19 V2 design/spec (no new Figma; ticket says "same as V2 of PAY19") → local code (vB / v2 / va3) → live preview links + Optimizely client data (pages, audiences, events) → Playwright spec <code>my-playwright-project/testing/pay26-getting-started-modal-v3.spec.js</code> (config <code>pay26.config.js</code>) → this report. Probes: <code>testing/pay26-recon/</code>.</li>
<li>Mobile-only test, so only mobile projects were run: Pixel 5 (Chromium) and iPhone 12 (WebKit). The audience matrix also creates desktop and iPad contexts.</li>
</ul>

<h2>Screenshots</h2>${gallery.join('')}
</main></body></html>`;
  fs.writeFileSync(OUT, html);
  console.log('wrote', OUT, (fs.statSync(OUT).size / 1024).toFixed(0) + ' KB', JSON.stringify(all));
})();

// Builds the SWF170 R1 QA report (HTML, embedded screenshots) from recon output
const fs = require('fs');
const D = 'qa-knowledge-base/travel-insurance-gurus/';
const R = D + 'swf170-recon/';
const img = (f, cap) => `<figure><img src="data:image/png;base64,${fs.readFileSync(R + f).toString('base64')}" alt="${cap}"><figcaption>${cap}</figcaption></figure>`;
const bugs = [
  ['BUG-01', 'Critical', 'V1 + V2', 'Variation CSS never applies: React hydration wipes the base body classes',
   'init() adds <code>body.cre-t-170</code> (and, in V2, <code>cre-t-170-home</code>) as soon as &lt;body&gt; exists, before Next.js hydrates. Hydration resets body.className, so only <code>cre-t-170-ready</code> (added later) survives. Every CSS rule is scoped to <code>body.cre-t-170</code>, so the injected destination field and quote card render as raw unstyled markup, and the original subheadline, hero CTA and note stay visible. Reproduced on every load: 12/12 desktop Chromium + WebKit, plus iPhone 12 and Pixel 5.',
   'Add <code>cre-t-170</code> / <code>cre-t-170-home</code> at the same time as <code>-ready</code> (in addDestinationField / addQuoteForm), or re-add them from the observer. Alternatively, scope the CSS to <code>.cre-t-170-ready</code>.'],
  ['BUG-02', 'High', 'V2', 'Header CTA is not removed, and body CTAs open the funnel instead of scrolling to the hero form',
   'Both behaviours depend on <code>body.cre-t-170-home</code>, which BUG-01 removes. The header "Check Prices" stays visible on desktop and mobile. Clicking the body "Check Prices" goes to <code>/quote</code> ("Where to?") on Chrome, Safari, iPhone 12 and Pixel 5. The spec says: no header CTA, and the body CTA smooth-scrolls to the hero.',
   'The BUG-01 fix resolves this. Retest afterwards.'],
  ['BUG-03', 'High', 'Control + V1 + V2', 'The custom goal "SWF170 – Clicks on Check Prices in Hero" is not wired',
   'All three deployed arms push <code>triggerConversion</code> with the placeholder <code>"SWF170_GOAL_ID"</code>. The experiment\'s goal list (100038278, 100036168, 100036169, 100038412, 100038413, 100038414) has no hero-click goal, so the primary goal records nothing.',
   'Create the goal in Convert, attach it to exp 100053139, and replace the placeholder ID in all three arms.'],
  ['BUG-04', 'High', 'Setup', 'The provided preview links do not show the variations',
   'Exp 100053139 has status "active" (QA) and audience 10008313, which requires utm_campaign to contain <code>Cro170mode</code>. The supplied <code>?cro_mode=qa&amp;_conv_eforce=…</code> links match neither condition, so every link renders control. Working form: <code>?utm_campaign=Cro170mode&amp;convert_action=convert_vpreview&amp;convert_e=100053139&amp;convert_v=&lt;varId&gt;&amp;_conv_eforce=100053139.&lt;varId&gt;</code>. Before launch, the audience must also be switched to "All users", as the ticket specifies.',
   'Share corrected links, and change the audience at launch.'],
  ['BUG-05', 'Medium', 'Setup', 'Other tests overlap the same hero and funnel',
   'SWF172 (exp 100053055, cre-t-172) restyles the same homepage hero: background, 100vh height, and it hides the logos section. SWF171 (exp 100053062) injects a destination banner on <code>/quote</code>, where V1 sends users. Both use the <code>cro_mode=qa</code> cookie audience, so the client\'s preview links (which contain <code>cro_mode=qa</code>) put QA visitors into SWF172 alongside SWF170.',
   'Confirm with the client that SWF171/172 will not run at the same time as SWF170, or make the tests mutually exclusive.'],
  ['BUG-06', 'Medium', 'V1 + V2', 'The variations introduce React hydration error #418',
   'Every V1/V2 load throws "Minified React error #418" (hydration mismatch); control loads do not. The variation changes the DOM before hydration, so React falls back to client rendering. This triggers BUG-01 and can cause flicker.',
   'Delay DOM changes until after hydration (for example, wait for a hydrated marker). This also resolves BUG-01.'],
  ['NOTE-01', 'Low', 'V2', 'Main destination is a native &lt;select&gt; with a chevron',
   'The wireframe shows a searchable input with a clear "×", like the live funnel\'s destination field. The native select works (251 options; the 39 countries without coverage are disabled), but on mobile it is a scroll list of about 250 items.',
   'Client decision: accept the native select, or switch to a searchable field.'],
  ['Q-01', 'Question', 'V2', 'Ages are converted to January 1 birth dates',
   '<code>dob = currentYear − age + "-01-01"</code>. For example, age 35 becomes 1991-01-01. If insurers price by exact age, quotes could differ slightly from the native funnel. Results loaded correctly in testing.',
   'Confirm this approximation is acceptable. Does the blog form use the same approach?'],
];
const passes = [
  ['V1', 'Hero copy matches the wireframe: "Choose your main travel destination to see prices", "Select destination e.g. Italy, France…", "Check Prices", "No email or payment details needed to see prices." (checked with the class restored)'],
  ['V1', 'Submitting with no destination shows "Please select your main destination" and does not navigate'],
  ['V1', 'Destination list shows the 10 popular countries first, then all countries; the 39 countries without coverage are disabled'],
  ['V1', 'Hero submit goes to <code>/quote?dest=France</code> with the destination prefilled. When the variation runs on /quote, it skips straight to "When are you going?"'],
  ['V1', 'Header CTA still opens the funnel at "Where to?", as the spec requires (header and body CTAs keep the destination step)'],
  ['V2', 'Card copy and labels match the wireframe; all 7 tooltips use the funnel\'s wording'],
  ['V2', 'Submitting the empty form shows 7 field errors that match the funnel\'s validation copy'],
  ['V2', 'A valid submit lands directly on the results page: <code>/quote?step=select&amp;dest=Italy&amp;dep=…&amp;state=CA&amp;cost=3000&amp;dob=…</code> shows "Your trip: Italy · Dec 20–Dec 30 · $3,000 · 2 travelers" with plans listed'],
  ['V2', 'With the class restored, desktop matches the wireframe (headline, subheading and rating on the left; 440px card on the right), and mobile stacks the headline above the form'],
  ['All', 'No horizontal overflow at 390/393px. The deployed Convert code matches the local vB.js, vB.css, va3.js and va3.css'],
];
const sev = s => ({ Critical: '#b91c1c', High: '#c2410c', Medium: '#a16207', Low: '#4b5563', Question: '#1d4ed8' }[s]);
const html = `<title>SWF170 Funnel QA</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Space+Grotesk:wght@600;700&display=swap">
<style>
/* Layout: single reading column, summary first (verdict, counts), then bugs, passes, screenshot evidence */
:root{--bg:#f4f6f8;--card:#ffffff;--ink:#16202b;--mut:#5b6875;--line:#dde3e9;--soft:#eaeef2;--accent:#1f4e79;--bad-bg:#fdecec;--bad-line:#f3b4b4;--bad-ink:#8f1d1d;
--display:"Space Grotesk",Inter,system-ui,sans-serif;--body:Inter,system-ui,-apple-system,"Segoe UI",sans-serif}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){--bg:#0f151b;--card:#17202a;--ink:#e6ecf1;--mut:#9aa8b5;--line:#2a3643;--soft:#1f2a35;--accent:#8cb8e2;--bad-bg:#3a1717;--bad-line:#6e2a2a;--bad-ink:#f5b8b8;color-scheme:dark}}
:root[data-theme="dark"]{--bg:#0f151b;--card:#17202a;--ink:#e6ecf1;--mut:#9aa8b5;--line:#2a3643;--soft:#1f2a35;--accent:#8cb8e2;--bad-bg:#3a1717;--bad-line:#6e2a2a;--bad-ink:#f5b8b8;color-scheme:dark}
body{background:var(--bg);color:var(--ink);font:15px/1.6 var(--body)}
main{max-width:1100px;margin:0 auto;padding-block:32px 48px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}
h1,h2{font-family:var(--display);text-wrap:balance;letter-spacing:-.01em}h1{margin:0 0 4px;font-size:2rem}h2{margin:40px 0 12px;font-size:1.35rem;color:var(--accent)}
.meta{color:var(--mut);margin:0 0 18px}
.toc{display:flex;flex-wrap:wrap;gap:8px 16px;margin:18px 0 0;font-size:14px}.toc a{color:var(--accent)}
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;margin:20px 0}
.kpi{background:var(--card);border:1px solid var(--line);border-radius:8px;padding:14px}.kpi b{display:block;font:700 1.9rem var(--display);font-variant-numeric:tabular-nums}
.verdict{background:var(--bad-bg);border:1px solid var(--bad-line);color:var(--bad-ink);border-radius:8px;padding:14px 16px;font-weight:600}
table{width:100%;border-collapse:collapse;background:var(--card);border:1px solid var(--line)}
th,td{padding:10px 12px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}th{background:var(--soft);font-size:12px;text-transform:uppercase;letter-spacing:.05em}
.sev{color:#fff;border-radius:999px;padding:2px 9px;font-size:12px;font-weight:600;white-space:nowrap}
code{background:var(--soft);border-radius:4px;padding:1px 4px;font-size:13px;word-break:break-all}
.shots{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:14px}
figure{margin:0;background:var(--card);border:1px solid var(--line);border-radius:8px;padding:8px;min-width:0}figure img{width:100%;max-width:100%;border-radius:4px;display:block}
figcaption{font-size:13px;color:var(--mut);margin-top:6px}.wrap{overflow-x:auto}
</style><main>
<h1>SWF170: Travel Insurance Funnel</h1>
<p class="meta">QA round 1 · 2026-11-20 · Convert exp 100053139 (Control 1000258058 · V1 1000258059 · V2 1000258060) · www.travelfullyinsured.com · Tester: Sarthak</p>
<nav class="toc" aria-label="Contents"><a href="#env">Environment</a><a href="#bugs">Bugs and issues</a><a href="#passes">Passed checks</a><a href="#shots">Wireframe vs. live</a></nav>
<div class="verdict">Verdict: NOT READY. Neither variation renders as designed in any browser (BUG-01), and the hero-click goal is not wired (BUG-03).</div>
<div class="kpis"><div class="kpi"><b>4</b>Critical/high bugs</div><div class="kpi"><b>2</b>Medium bugs</div><div class="kpi"><b>10</b>Checks passed</div><div class="kpi"><b>4</b>Browser/device combinations</div></div>
<h2 id="env">Environment</h2><div class="wrap"><table><tr><th>Browser</th><th>Viewport</th><th>Result</th></tr>
<tr><td>Chrome desktop (Chromium)</td><td>1440×900</td><td>BUG-01 on 3 of 3 loads for each variation</td></tr>
<tr><td>Safari desktop (WebKit)</td><td>1440×900</td><td>BUG-01 on 3 of 3 loads for each variation</td></tr>
<tr><td>Mobile Safari (iPhone 12)</td><td>390×664</td><td>BUG-01 and BUG-02 reproduced</td></tr>
<tr><td>Mobile Chrome (Pixel 5)</td><td>393×727</td><td>BUG-01 and BUG-02 reproduced</td></tr></table></div>
<p>The full Playwright suite was not run in this round. BUG-01 fails on every load, so every visual and layout case would fail the same way. Functional flows were checked with recon scripts in <code>testing/swf170-recon/</code>. The full browser matrix will run after the fix.</p>
<h2 id="bugs">Bugs and issues</h2><div class="wrap"><table><tr><th>ID</th><th>Severity</th><th>Arm</th><th>Issue</th><th>Fix</th></tr>
${bugs.map(b => `<tr><td><b>${b[0]}</b></td><td><span class="sev" style="background:${sev(b[1])}">${b[1]}</span></td><td>${b[2]}</td><td><b>${b[3]}</b><br>${b[4]}</td><td>${b[5]}</td></tr>`).join('')}</table></div>
<h2 id="passes">Passed checks</h2><div class="wrap"><table><tr><th>Arm</th><th>Check</th></tr>${passes.map(p => `<tr><td>${p[0]}</td><td>${p[1]}</td></tr>`).join('')}</table></div>
<h2 id="shots">Wireframe vs. live</h2><div class="shots">
${img('r4-control-desktop.png', 'Control, desktop: as live')}
${img('r4-v1-desktop.png', 'V1, desktop, as deployed: unstyled field; original subheadline and CTA still shown (BUG-01)')}
${img('r5-v1-desktop-class-restored.png', 'V1, desktop, with body.cre-t-170 restored by hand: matches the wireframe')}
${img('r4-v2-desktop.png', 'V2, desktop, as deployed: card unstyled; original CTA visible (BUG-01)')}
${img('r5-v2-desktop-class-restored.png', 'V2, desktop, with the class restored: matches the wireframe, but the header CTA is still visible (it also needs cre-t-170-home)')}
${img('r6-v2-iphone12.png', 'V2, iPhone 12, as deployed')}
${img('r4-v2-empty-submit.png', 'V2, empty submit: validation messages (unstyled because of BUG-01)')}
${img('r4-v2-results.png', 'V2, valid submit: results page loads directly')}
${img('r4-v1-header-cta.png', 'V1, header CTA: opens the funnel at "Where to?" (expected)')}
</div>
<p class="meta" style="margin-top:32px">Generated 2026-11-20 · Playwright (Chromium, WebKit) · recon data: <code>qa-knowledge-base/travel-insurance-gurus/swf170-recon/</code></p>
</main>`;
fs.writeFileSync(D + 'swf170-funnel-qa-report.html', html);
console.log('written', (html.length / 1024).toFixed(0) + ' KB');

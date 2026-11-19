// Round 2 (2026-11-17). Builds qa-knowledge-base/afp/afp44-qa/afp44-qa-report.html from the Chrome + Safari results JSON.
// Reuses the AFP43 report's <style> block so AFP reports share one look.
const fs = require('fs');
const path = require('path');
const AFP = path.join(__dirname, '..', '..', 'qa-knowledge-base', 'afp');
const OUT = path.join(AFP, 'afp44-qa');
const css = fs.readFileSync(path.join(AFP, 'afp43-qa', 'afp43-qa-report.html'), 'utf8').match(/<style>[\s\S]*?<\/style>/)[0]
  .replace('</style>', `.pill.high { background: var(--fail-bg); color: var(--fail); }
.bug.high { border-left-color: var(--fail); }
</style>`);
const chrome = require(path.join(OUT, 'results-chrome-desktop.json'));
const safari = require(path.join(OUT, 'results-safari-desktop.json'));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const by = (arr) => Object.fromEntries(arr.map(r => [r.id, r]));
const C = by(chrome), S = by(safari);
const ids = chrome.map(r => r.id);
const cell = (r) => r ? `<td class="st"><span class="s ${r.pass ? 'pass' : 'fail'}" title="${esc(r.detail)}">${r.pass ? 'PASS' : 'FAIL'}</span></td>` : '<td class="st">–</td>';
const rows = ids.map(id => `<tr><td class="id">${id}</td><td>${esc(C[id].title)}</td>${cell(C[id])}${cell(S[id])}</tr>`).join('\n');
const details = ids.map(id => `<div><b>${id}</b> Chrome: ${esc(C[id].detail)}<br>Safari: ${esc(S[id] ? S[id].detail : '–')}</div>`).join('\n');
const passed = (a) => a.filter(r => r.pass).length;
const fig = (src, alt, cap, full) => `<figure${full ? ' class="full"' : ''}><a href="${src}" target="_blank"><img src="${src}" alt="${esc(alt)}"></a><figcaption>${cap}</figcaption></figure>`;

const html = `<title>AFP44 FP&amp;A Forum Pricing QA</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap">
${css}

<div class="wrap">
  <header>
    <span class="eyebrow">AFP · VWO exp 90 · QA round 2 (retest) · 17 Nov 2026</span>
    <h1>AFP44: FP&amp;A Forum Pricing Page</h1>
    <div class="meta">
      <span>Variation <b>cre-t-44</b> (vB.js / vB.css)</span>
      <span>Targeting <b>/afp-fp-a--forum/pricing, Desktop only</b></span>
      <span>Browsers <b>Chrome + Safari desktop</b></span>
      <span>Method <b>Playwright on VWO preview links</b></span>
    </div>
  </header>

  <section class="verdict">
    <h2>Verdict: the copy fixes are in. Two tracking items left before launch</h2>
    <p>All three round-1 copy bugs are fixed on the live preview, in Chrome and Safari. The CTA reads <b>Register Now &amp; Save $400</b>. Row 3 reads <b>Register after February 19 and onsite</b>. The callout, the green badge, the new CTA and the bottom-of-page CTA all say <b>$400</b>. The layout, the prices (12/12 equal to control), the links, the control arm and the resize behaviour still pass.</p>
    <p>Two CTA click goals were added (Q-01), but they only match the variation's own classes, so control can never convert on them (NEW-01). The &lt;1200px bucketing gap (BUG-04) is unchanged.</p>
    <div class="tally">
      <div><strong>${passed(chrome) + passed(safari)} / ${chrome.length + safari.length}</strong><span>checks passed (${passed(chrome)}/${chrome.length} Chrome, ${passed(safari)}/${safari.length} Safari)</span></div>
      <div><strong>3 / 3</strong><span>round-1 copy bugs fixed</span></div>
      <div><strong>2</strong><span>open: control goal gap, &lt;1200px bucketing</span></div>
      <div><strong>12 / 12</strong><span>prices equal to the control table</span></div>
    </div>
    <div class="figs">
      ${fig('chrome-desktop/v-section.png', 'Variation pricing section in Chrome at 1440px', 'Variation, Chrome 1440px (round 2)')}
      ${fig('chrome-desktop/v-table.png', 'Variation table with and onsite row 3 and Save $400 badge', 'Table: Save $400 badge, row 3 "and onsite"')}
      ${fig('safari-desktop/v-actions.png', 'Safari CTA row with Register Now and Save $400', 'Safari: "Register Now &amp; Save $400"')}
    </div>
  </section>

  <section>
    <h2>Round-1 findings: status</h2>
    <div class="table-scroll"><table>
      <thead><tr><th>ID</th><th>Round 1</th><th>Round 2 (17 Nov)</th><th>Status</th></tr></thead>
      <tbody>
        <tr><td class="id">BUG-01</td><td>CTA "Save $200" (client: $400)</td><td>"Register Now &amp; Save $400", Chrome + Safari (TC-08)</td><td class="st"><span class="s pass">FIXED</span></td></tr>
        <tr><td class="id">BUG-02</td><td>Row 3 missing "and onsite"</td><td>"Register after February 19 and onsite" (TC-06)</td><td class="st"><span class="s pass">FIXED</span></td></tr>
        <tr><td class="id">BUG-03</td><td>$200 callout/badge/CTA vs $400 bottom CTA</td><td>All four say $400 (TC-09)</td><td class="st"><span class="s pass">FIXED</span></td></tr>
        <tr><td class="id">BUG-04</td><td>&lt;1200px desktop windows bucketed but see control</td><td>Unchanged: 1199px gets combo 2 and sees control (TC-19)</td><td class="st"><span class="s fail">OPEN</span></td></tr>
        <tr><td class="id">Q-01</td><td>No CTA click goal</td><td>Goals 4 + 5 added, but variation-only selectors (see NEW-01)</td><td class="st"><span class="s fail">PARTIAL</span></td></tr>
      </tbody>
    </table></div>
  </section>

  <section>
    <h2>Open items</h2>
    <article class="bug">
      <div class="bug-head"><span class="pill med">Medium</span><h3>NEW-01 · New click goals can only fire in the variation</h3></div>
      <p>Goal 4 "AFP44 - Click on the “Register Now &amp; Save $400/$200” Button" and goal 5 "AFP44 - Click on the “Register Your Team” Button" are <code>vwo_dom_click</code> goals on <code>.cre-t-44-cta-register</code> and <code>.cre-t-44-cta-team</code>. Those classes exist only in the variation's injected section. Control has no element that matches, so control records 0 conversions and the comparison reads as an automatic win for the variation.</p>
      <dl>
        <dt>Seen in</dt><dd><code>_vwo_exp[90].goals</code> on the preview (TC-24 lists all 5 goals).</dd>
        <dt>Suggested fix</dt><dd>Add the control top-block CTAs to each goal's selector (for example <code>.cre-t-44-cta-register, a.afp-button-pill[href*="FPAForumMbrRedirector"]</code>). Alternatively, tag the control CTAs with the same classes from a control-arm script. Optional: drop "/$200" from the goal 4 name.</dd>
      </dl>
    </article>

    <article class="bug">
      <div class="bug-head"><span class="pill med">Medium</span><h3>BUG-04 (still open) · Desktop visitors under 1200px are bucketed into Variation but see control</h3></div>
      <p><code>vB.css</code> still shows the new section only at <code>min-width: 1200px</code>, while the audience is device-type "Desktop". A 1440×900 laptop at 125% scaling (1152px CSS width), or a non-maximised window, gets <code>combination_chosen = 2</code> but sees the original page. The fallback is clean (TC-20), so this affects the data, not the visuals. Same gap as AFP43 BUG-02. If the client accepts the dilution, this can be closed as "won't fix".</p>
      <dl>
        <dt>Seen in</dt><dd>Chrome and Safari at 1199px (TC-19).</dd>
        <dt>Suggested fix</dt><dd>Add a VWO custom-JS segment <code>window.innerWidth &gt;= 1200</code>, or lower the breakpoint.</dd>
      </dl>
      <div class="figs">${fig('chrome-desktop/v-1199-top.png', 'Variation preview at 1199px showing control', '1199px, Variation bucket: original page shown')}</div>
    </article>
  </section>

  <section>
    <h2>Questions and notes</h2>
    <article class="bug q">
      <div class="bug-head"><span class="pill low">Note</span><h3>N-01 · CTA text colour changed on the live preview during QA; local file not updated</h3></div>
      <p>In the first Chrome run the CTA text was navy <code>#002B49</code>. A few minutes later, Chrome and Safari both showed black <code>#000</code>. The deployed VWO CSS now has <code>color: #000</code> on <code>.cre-t-44-cta</code>, and that is its only difference from local <code>vB.css</code> (still <code>#002b49</code>). Black matches the site's own orange pills (bottom "REGISTER NOW AND SAVE $400" is <code>#000</code> on <code>#FB8F2E</code>), so it looks intentional and is accepted (TC-13). Please sync the local file, and confirm that black over the wireframe's navy is the intended choice.</p>
    </article>
    <article class="bug q">
      <div class="bug-head"><span class="pill low">Note</span><h3>N-02 · Register now hands off to the new AFP sign-in page</h3></div>
      <p>Since round 1, the eWeb registration link redirects to <code>login.financialprofessionals.org</code> (a new sign-in) instead of the eWeb login page. The control CTA does exactly the same, so this is a site change, not the test (TC-22).</p>
    </article>
    <article class="bug q">
      <div class="bug-head"><span class="pill low">Note</span><h3>N-03 · Carry-overs from round 1</h3></div>
      <p>The Team CTA still copies control's <code>…903013fp</code> DocuSign accountId (the form still loads). The page errors "Invalid or unexpected token" and LiveChat "License expired" come from the site and also appear in control (TC-17).</p>
    </article>
  </section>

  <section>
    <h2>Test matrix</h2>
    <p>Hover a status for the measured values. Expected values come from the wireframe and the client's answers, not the code.</p>
    <div class="table-scroll"><table>
      <thead><tr><th>ID</th><th>Check</th><th>Chrome</th><th>Safari</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    <details><summary>Measured values per check</summary><div class="detail-list">${details}</div></details>
  </section>

  <section>
    <h2>Evidence</h2>
    <div class="figs">
      ${fig('chrome-desktop/v-actions-hover.png', 'Register CTA hover state', 'CTA hover: #7A4616 / white')}
      ${fig('chrome-desktop/v-1200-top.png', 'Variation at 1200px', '1200px: table fits, no overflow')}
      ${fig('chrome-desktop/v-1920-top.png', 'Variation at 1920px', '1920px')}
      ${fig('safari-desktop/v-1200-actions.png', 'Safari 1200px CTA row', 'Safari 1200px: CTAs + Affirm on one row')}
      ${fig('chrome-desktop/v-register-click.png', 'eWeb login after Register click', 'Register click → AFP sign-in (no purchase); control does the same')}
      ${fig('chrome-desktop/v-1440-full.png', 'Full variation page', 'Full page: content below the section untouched')}
    </div>
  </section>
</div>
`;
fs.writeFileSync(path.join(OUT, 'afp44-qa-report.html'), html);
console.log('written', passed(chrome), passed(safari));

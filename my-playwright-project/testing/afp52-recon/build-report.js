// AFP52 R1 (2026-12-02). Builds qa-knowledge-base/afp/afp52-qa/afp52-qa-report.html from results-*.json.
// Reuses the AFP43 report's <style> block so AFP reports share one look.
const fs = require('fs');
const path = require('path');
const AFP = path.join(__dirname, '..', '..', 'qa-knowledge-base', 'afp');
const OUT = path.join(AFP, 'afp52-qa');
const css = fs.readFileSync(path.join(AFP, 'afp43-qa', 'afp43-qa-report.html'), 'utf8').match(/<style>[\s\S]*?<\/style>/)[0]
  .replace('</style>', `.pill.high { background: var(--fail-bg); color: var(--fail); }
.bug.high { border-left-color: var(--fail); }
</style>`);
const PROJECTS = [['chrome-desktop', 'Chrome'], ['edge-desktop', 'Edge'], ['firefox-desktop', 'Firefox'], ['safari-desktop', 'Safari'], ['mobile-chrome-pixel-5', 'Pixel 5'], ['mobile-safari-iphone-12', 'iPhone 12']];
const runs = PROJECTS.map(([k, label]) => { const f = path.join(OUT, `results-${k}.json`); return fs.existsSync(f) ? { k, label, r: require(f) } : null; }).filter(Boolean);
const notRun = PROJECTS.filter(([k]) => !runs.find(x => x.k === k)).map(p => p[1]);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const by = (arr) => Object.fromEntries(arr.map(r => [r.id, r]));
const maps = runs.map(x => by(x.r));
const ids = [...new Set(runs.flatMap(x => x.r.map(r => r.id)))].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
const nameOf = id => (maps.find(m => m[id]) || {})[id].name;
const cell = (r) => r ? `<td class="st"><span class="s ${r.pass ? 'pass' : 'fail'}" title="${esc(r.actual)}">${r.pass ? 'PASS' : 'FAIL'}</span></td>` : '<td class="st">–</td>';
const rows = ids.map(id => `<tr><td class="id">${id}</td><td>${esc(nameOf(id))}</td>${maps.map(m => cell(m[id])).join('')}</tr>`).join('\n');
const details = ids.map(id => `<div><b>${id}</b> ${runs.map((x, i) => maps[i][id] ? `${x.label}: ${esc(maps[i][id].actual)} <i>(expected ${esc(maps[i][id].expected)})</i>` : '').filter(Boolean).join('<br>')}</div>`).join('\n');
const all = runs.flatMap(x => x.r);
const passed = all.filter(r => r.pass).length;
const fig = (src, alt, cap) => `<figure><a href="${src}" target="_blank"><img src="${src}" alt="${esc(alt)}"></a><figcaption>${cap}</figcaption></figure>`;
const goalRow = (n, name, type, sel, status, cls, ev) => `<tr><td class="id">${n}</td><td>${name}</td><td>${type}</td><td><code>${esc(sel)}</code></td><td class="st"><span class="s ${cls}">${status}</span></td><td>${ev}</td></tr>`;

const html = `<title>AFP52 Member Benefits QA</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap">
${css}

<div class="wrap">
  <header>
    <span class="eyebrow">AFP · VWO exp 93 · QA round 1 · 2 Dec 2026</span>
    <h1>AFP52: Member Benefits Reposition</h1>
    <div class="meta">
      <span>Variation <b>AFP_52</b> (vB.js / vB.css)</span>
      <span>Targeting <b>all pages, all users</b></span>
      <span>Browsers <b>${runs.map(x => x.label).join(', ')}</b>${notRun.length ? ` (not yet run: ${notRun.join(', ')})` : ''}</span>
      <span>Method <b>Playwright on VWO preview links</b></span>
    </div>
  </header>

  <section class="verdict">
    <h2>Verdict: not ready yet. The wireframe build is correct; one goal can't fire and the browser runs aren't finished</h2>
    <p>Every wireframe change is live and correct in Chrome. In the Membership menu, <b>"Member Benefits"</b> is first under Member Resources, <b>"Join AFP"</b> reads <b>"Explore AFP Membership"</b>, and <b>"AFP Membership Brochure"</b> is removed without leaving a gap. All links keep their original URLs. On the benefits page, the new headline <b>"Explore Your AFP Member Benefits"</b> and the new intro use the control's font and position, and the breadcrumb is unchanged, as the wireframe shows. The control arm is unchanged.</p>
    <p>Before launch: <b>goal 10 (Download Brochure) can't convert in either arm</b> (BUG-01). The benefits copy is also missed on a mixed-case URL (BUG-02, low). ${notRun.length ? `This run covers ${runs.map(x => x.label).join(', ')} only. The ${notRun.join(', ')} runs were stopped for low memory and are still to do.` : ''}</p>
    <div class="tally">
      <div><strong>${passed} / ${all.length}</strong><span>checks passed (${runs.map(x => `${x.r.filter(r => r.pass).length}/${x.r.length} ${x.label}`).join(', ')})</span></div>
      <div><strong>10 / 11</strong><span>AFP52 goals verified firing or matching (goal 10 fails)</span></div>
      <div><strong>2</strong><span>bugs: 1 high (goal 10), 1 low (mixed-case URL)</span></div>
      <div><strong>${runs.length} / ${PROJECTS.length}</strong><span>browser projects run</span></div>
    </div>
    <div class="figs">
      ${fig('chrome-desktop/variation-menu.png', 'Variation Membership menu at 1440px', 'Variation menu, Chrome 1440px')}
      ${fig('chrome-desktop/control-menu.png', 'Control Membership menu at 1440px', 'Control menu (unchanged)')}
      ${fig('chrome-desktop/benefits-variation.png', 'Variation benefits page with new headline and intro', 'Benefits page: new headline + intro, breadcrumb unchanged')}
    </div>
  </section>

  <section>
    <h2>Wireframe vs live</h2>
    <div class="table-scroll"><table>
      <thead><tr><th>Wireframe callout</th><th>Live variation (Chrome)</th><th>Status</th></tr></thead>
      <tbody>
        <tr><td>Move "All AFP Member Benefits" to the top of Member Resources and rename it "Member Benefits"</td><td>First item in Member Resources, same /membership/explore-membership/benefits link, same font, colour and left edge as the links below it (TC-03, 05, 07)</td><td class="st"><span class="s pass">MATCH</span></td></tr>
        <tr><td>Rename "Join AFP" to "Explore AFP Membership"</td><td>Renamed, link still /membership/explore-membership/join (TC-04, 06)</td><td class="st"><span class="s pass">MATCH</span></td></tr>
        <tr><td>Remove "All AFP Member Benefits" + "AFP Membership Brochure" from Explore Membership</td><td>Column shows Explore AFP Membership / AFP Corporate Membership / Volunteer Opportunities. Brochure is <code>display:none</code> with even row spacing, so no gap (TC-08, 09)</td><td class="st"><span class="s pass">MATCH</span></td></tr>
        <tr><td>Headline → "Explore Your AFP Member Benefits"</td><td>Exact text, control typography (TC-13, 16)</td><td class="st"><span class="s pass">MATCH</span></td></tr>
        <tr><td>Intro → "Make the most of your membership with access to professional learning, research, practical tools and a community of treasury and finance professionals."</td><td>Exact text, same span styling as control (TC-14, 16)</td><td class="st"><span class="s pass">MATCH</span></td></tr>
        <tr><td>Breadcrumb (not annotated, still "All AFP Member Benefits")</td><td>Unchanged (TC-15)</td><td class="st"><span class="s pass">MATCH</span></td></tr>
        <tr><td>Hamburger nav (≤1199px)</td><td>Both columns correct at 1199px and 1024px (TC-21, 22)</td><td class="st"><span class="s pass">MATCH</span></td></tr>
      </tbody>
    </table></div>
    <div class="figs">${fig('wireframe.png', 'AFP52 wireframe', 'Wireframe (Group 2.png)')}${fig('chrome-desktop/variation-1024-menu.png', 'Hamburger menu at 1024px', '1024px hamburger: Explore Membership column')}</div>
  </section>

  <section>
    <h2>Goals</h2>
    <p>Checked through VWO's preview goal pings (<code>debug_vis_opt_exp_93_goal_N</code>), each arm in a new browser context. Click goals were clicked from the Membership menu. Visit goals were checked after a warm-up page, because preview doesn't ping goals on a visitor's first page.</p>
    <div class="table-scroll"><table>
      <thead><tr><th>#</th><th>Goal</th><th>Type</th><th>Selector / page</th><th>Status</th><th>Evidence</th></tr></thead>
      <tbody>
        ${goalRow(7, 'Clicks on ‘Join AFP/Explore AFP Membership’ Link', 'click', '.afp-nav__item a[href="/membership/explore-membership/join"]', 'PASS', 'pass', 'Fires in both arms (TC-25, 26)')}
        ${goalRow(3, 'Visit Join Us Page', 'pageview', '/membership/explore-membership/join', 'PASS', 'pass', 'Fires only on its page (TC-35)')}
        ${goalRow(8, 'Clicks on ‘AFP Membership Brochure’ Link', 'click', '.afp-nav__item a[href="/membership/explore-membership/afp-membership-brochure"]', 'PASS*', 'pass', 'Fires in control (TC-28). *Can\'t fire in the variation by design, because the link is removed')}
        ${goalRow(4, 'Visit Membership Brochure Page', 'pageview', '/membership/explore-membership/afp-membership-brochure', 'PASS', 'pass', 'TC-35')}
        ${goalRow(9, 'Clicks on ’AFP Corporate Membership” Link', 'click', '.afp-nav__item a[href="/membership/explore-membership/afp-corporate-membership"]', 'PASS', 'pass', 'Fires (TC-27). Goal name has mismatched quotes (cosmetic)')}
        ${goalRow(5, 'Visit Corporate Membership Page', 'pageview', '/membership/explore-membership/afp-corporate-membership', 'PASS', 'pass', 'Fires in both arms, and only goal 5 (TC-29, 30)')}
        ${goalRow(10, 'Clicks on Corporate Membership ‘Download Brochure\' Button', 'click', '.hs-submit [type="submit"][value="Download"]', 'FAIL', 'fail', '0 matches on the page, 1 inside the HubSpot iframe. Never fires (TC-33, 34): BUG-01')}
        ${goalRow(11, 'Clicks on Corporate Membership ‘Talk to Sales\' Button', 'click', '.afp-button-primary[href="mailto:corporatemembership@…"]', 'PASS', 'pass', 'Selector matches "Talk to Corporate Sales" in both arms (TC-31, 32). Not clicked, because it opens mailto:')}
        ${goalRow(12, 'Clicks on Corporate Membership ‘Register Your Team\' Button', 'click', '.afp-button-primary-alt[href*="na2.docusign.net/…PowerFormSigning.aspx"]', 'PASS', 'pass', 'Selector matches in both arms (TC-31, 32)')}
        ${goalRow(13, 'Clicks on ‘All AFP Member Benefits/Member Benefits’ Link', 'click', '.afp-nav__item [href="/membership/explore-membership/benefits"]', 'PASS', 'pass', 'Fires in both arms, including from the moved position (TC-23, 24)')}
        ${goalRow(6, 'Visit Member Benefits Page', 'pageview', '/membership/explore-membership/benefits', 'PASS', 'pass', 'TC-35')}
      </tbody>
    </table></div>
    <p>Goals 1 "Member Brochure Downloads" and 2 "New Membership Registrations" are older site-wide custom goals also attached to the campaign. They weren't in scope.</p>
  </section>

  <section>
    <h2>Bugs</h2>
    <article class="bug high">
      <div class="bug-head"><span class="pill high">High</span><h3>BUG-01 · Goal 10 "Download Brochure" can never fire, in either arm</h3></div>
      <p>The goal is a <code>vwo_dom_click</code> on <code>.hs-submit [type="submit"][value="Download"]</code>. On the Corporate Membership page that button exists only inside the HubSpot form iframe (<code>iframe.hs-form-iframe</code>). The page itself has 0 matches. VWO click goals only listen on the main page, so clicking the button records nothing. Playwright clicked the button inside the iframe in both arms and no goal-10 ping was sent.</p>
      <dl>
        <dt>Seen in</dt><dd>Chrome, control and variation (TC-33, TC-34).</dd>
        <dt>Suggested fix</dt><dd>If the goal means the form submission, track HubSpot's form-submit callback (the <code>hsFormCallback</code> / <code>onFormSubmitted</code> message) and trigger a VWO custom-event conversion from it. If it means the visible <b>"Download the Brochure to Learn More"</b> button, change the selector to <code>a.afp-button-primary[href$="#download"]</code>. Please confirm which one the client wants.</dd>
      </dl>
      <div class="figs">${fig('chrome-desktop/corp-download-variation.png', 'Corporate Membership download form', 'Corporate Membership page after the Download click')}</div>
    </article>
    <article class="bug">
      <div class="bug-head"><span class="pill low">Low</span><h3>BUG-02 · Benefits headline and intro aren't changed on a mixed-case URL</h3></div>
      <p><code>vB.js</code> applies the page copy only when <code>location.pathname == '/membership/explore-membership/benefits'</code>. The site serves <code>/Membership/Explore-Membership/Benefits</code> with a 200 and no redirect. On that URL the visitor is bucketed and the nav changes, but the old headline and intro stay. A trailing slash is fine (the site redirects it) and so are query strings.</p>
      <dl>
        <dt>Seen in</dt><dd>Chrome (TC-20).</dd>
        <dt>Suggested fix</dt><dd><code>location.pathname.toLowerCase().replace(/\\/$/, '') === '/membership/explore-membership/benefits'</code></dd>
      </dl>
    </article>
  </section>

  <section>
    <h2>Notes</h2>
    <article class="bug q">
      <div class="bug-head"><span class="pill low">Note</span><h3>N-01 · No visible headline flicker in preview</h3></div>
      <p>The headline text changes 156–188 ms after it first renders. During that time VWO's anti-flicker style (<code>#_vis_opt_path_hides</code>) is still on the page, so the old headline isn't visible (TC-17). Worth a quick look on the live campaign after launch.</p>
    </article>
    <article class="bug q">
      <div class="bug-head"><span class="pill low">Note</span><h3>N-02 · Out of scope / unchanged by design</h3></div>
      <p>The header "JOIN" button (/membership/benefits/join-now), the homepage hero "JOIN AFP" button and the footer "Member Resources" / "Explore Membership" headings aren't covered by the wireframe and are untouched. The page errors "Invalid or unexpected token" and LiveChat "License expired" come from the site and also appear in control (TC-11, 12).</p>
    </article>
  </section>

  <section>
    <h2>Test matrix</h2>
    <p>Hover a status for the measured value. Expected values come from the wireframe, not the code.</p>
    <div class="table-scroll"><table>
      <thead><tr><th>ID</th><th>Check</th>${runs.map(x => `<th>${x.label}</th>`).join('')}</tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    <details><summary>Measured values per check</summary><div class="detail-list">${details}</div></details>
  </section>

  <section>
    <h2>Evidence</h2>
    <div class="figs">
      ${fig('chrome-desktop/benefits-control.png', 'Control benefits page', 'Control benefits page')}
      ${fig('chrome-desktop/benefits-variation.png', 'Variation benefits page', 'Variation benefits page')}
      ${fig('chrome-desktop/variation-1199-menu.png', 'Variation 1199px hamburger menu', '1199px hamburger menu')}
      ${fig('chrome-desktop/corp-download-control.png', 'Control corporate page download form', 'Control: Download click, no goal 10')}
    </div>
  </section>
</div>
`;
fs.writeFileSync(path.join(OUT, 'afp52-qa-report.html'), html);
console.log('written', passed, '/', all.length, 'runs:', runs.map(x => x.label).join(','));

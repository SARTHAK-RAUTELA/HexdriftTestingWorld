// Results of running cro-ai-test-cases on the web version, 10 Dec 2026 (Chrome, Windows, Owner/Super-user, read-only).
// Run from my-playwright-project/:  node testing/cro-ai-web-qa/record-test-results.js
// Writes qa-knowledge-base/cro-ai/cro-ai-test-results-2026-12-10.md and .csv
const fs = require('fs');
const path = require('path');
const rows = require('./build-test-cases.js');

const D = 'Needs the desktop app (not installed on this PC).';
const W = 'Changes data in a real workspace; needs a test workspace or your OK.';
const R = 'Needs a Viewer/Editor/Reviewer account (only Owner available).';
// id -> [status, what was seen]
const S = {
'TD-01': ['Partial', 'Evening greeting and "Thursday, 10 Dec 2026" correct and greeting names the website. Clock could not be changed, so morning/afternoon not checked.'],
'TD-02': ['Pass', 'Tiles link to #/experiments, #/issues, #/audits, #/data-sources.'],
'TD-03': ['Pass', 'GrowthHit 13 = Issues shown 13; Brillmark 38 = 38. Archived exclusion not tested (would need archiving).'],
'TD-04': ['Fail', 'GrowthHit Today: "None high priority" but Issues flags 8 cards HIGH PRIORITY. Brillmark Today: "4 high priority" but Issues flags 2. Review issue opens the whole /ai-website-optimization/ page (18 issues), where the named "9-field Get Started form" is WATCH.'],
'TD-05': ['Pass', 'Brillmark "4 things": High, Medium, Medium, Low; GrowthHit "2 things": Medium, Low.'],
'TD-06': ['Partial', '"1 draft experiment is not scheduled" + "No owner and no start date yet." shown. Owner change not run (write).'],
'TD-07': ['Not run', 'No late experiment exists; making one is a write.'],
'TD-08': ['Pass', 'GrowthHit card "4 Dec · Score 74 · 13 issues" = History row 74 / 13 issues; links to that audit.'],
'TD-09': ['Pass', 'Desktop line + Open in desktop app; no quick-ask buttons; fold has no asks; no Connect GA4 rows.'],
'TD-10': ['Fail', 'From the run earlier today: no install note appears. Not re-clicked now, because the cro-ai:// link disconnects the test browser.'],
'TD-11': ['Fail', 'GrowthHit, Brillmark and test all say "No agents are set up yet"; Agents lists 9 agents, all On.'],
'TD-12': ['Pass', 'Switch to Brillmark shows "Loading this website…" then every number changes. (GA4 Dashboard does not follow the switch: see NEW-1.)'],
'TD-13': ['Partial', '"test" website: Experiments/Issues tiles "–" + "None yet". It has 2 audits, so the fully empty state was not reachable. Its Medium row offers "Get test ideas", which on the web just opens Issues (NEW-3).'],
'TD-14': ['Partial', '"No goal yet. Set one on Goals." links to #/goals. Adding a primary conversion not run (write).'],
'TD-15': ['Blocked', D],
'GA-01': ['Pass', '"test": "No saved numbers yet" sentence, Open in desktop app, no Refresh / Ask Claude / Connect GA4.'],
'GA-02': ['Pass', '"Saved numbers, as of 7 Dec 2026, 10:49" + live-numbers line + Open in desktop app (only after a browser reload: see NEW-1).'],
'GA-03': ['Pass', 'Checked in the run earlier today (bounce rate up shown red, before values on every card).'],
'GA-04': ['Fail', 'Changed since this morning: Last 28 days now shows "No GA4 numbers are saved for this website yet" (wrong, numbers exist) and disables all four period buttons. This morning it showed the week\'s numbers under a 28-day label.'],
'GA-05': ['Fail', 'After Last 28 days or ‹, Last week / Last 28 days / ‹ / › are all disabled; only a browser reload recovers.'],
'GA-06': ['Pass', '‹ "Show the 28 days before"; › disabled "Disabled: you are already looking at the latest 28 days".'],
'GA-07': ['Pass', 'Mobile only → chip "Device is mobile", "(not saved yet)", "Not saved yet. These filters are for this visit only."; gone after reload.'],
'GA-08': ['Not run', W],
'GA-09': ['Pass', 'Location list 23 (5 continents + 18 countries), 18 fields, 12 conditions. Starters (4) checked this morning.'],
'GA-10': ['Pass', 'Checked in the run earlier today.'],
'GA-11': ['Not run', 'Downloading a file needs your OK. 9 Download table buttons present.'],
'GA-12': ['Pass', 'What Claude receives holds sessions 121 = the Sessions card.'],
'GA-13': ['Blocked', D],
'CL-01': ['Pass', '"Last 3 days, UTC · fetched 5 days ago", Refresh line + Open in desktop app; desktop-only parts hidden.'],
'CL-02': ['Fail', 'Brillmark: "Live from Microsoft Clarity" appears while loading. test (nothing saved): it stays on screen permanently above "No saved Clarity numbers yet".'],
'CL-03': ['Fail', 'No page tables; text still says "(see Pages below)".'],
'CL-04': ['Fail', 'No More numbers fold; "Also saved" lists DeadClickCount etc.'],
'CL-05': ['Pass', 'Sessions 44 matches the saved data.'],
'CL-06': ['Pass', 'Channel bars 70% + 25% + 2% + 2% ≈ 100%; format "n · %".'],
'CL-07': ['Not run', 'Upload is a write.'],
'CL-08': ['Blocked', D],
'FN-01': ['Pass', '"test": "No funnel yet"; example shows "Example data, not your numbers" with all five numbers; Hide closes it; Find my funnel replaced by the desktop line.'],
'FN-02': ['Not run', W],
'FN-03': ['Not run', W],
'FN-04': ['Fail', 'Escape does NOT close the open … menu (real key press). Rename/Delete flow not run (write).'],
'FN-05': ['Pass', 'Rename and Delete greyed: "This funnel only has GA4 numbers. It has no saved plan to change."'],
'FN-06': ['Pass', '15% + 85% leave = 100; 0% + 100% leave = 100; empty stage 0%.'],
'FN-07': ['Fail', 'Session start, Viewed /about-us/ and Completed a key event all show "Page /about-us/".'],
'FN-08': ['Pass', 'Last 7 and 90 days greyed with "Not available yet: only Last 28 days has been read for this funnel".'],
'FN-09': ['Pass', 'Sessions header sorts ▲ ascending / ▼ descending; Previous disabled on page 1, Next enabled.'],
'FN-10': ['Pass', 'Desktop line shown; no enabled Get test ideas / Find my funnel buttons.'],
'AU-01': ['Pass', 'Start form replaced; Manage… = Archive, Delete; no Retry/Re-run/Duplicate/Stop/Export PDF on the audit page.'],
'AU-10': ['Fail', 'Search "pricing" → 2, nonsense → "No audit matches your search.", Latest hidden on A–Z: OK. But A–Z order is "/ (home page), /contact-us, /ai-website-optimization/, …".'],
'AU-11': ['Partial', 'Show Archived → "Nothing in the Archive." Archive/Restore not run (write).'],
'AU-12': ['Fail', 'Newest audit: History 86, summary "Audit score 100 of 100", observations "Score: 86 of 100".'],
'AU-13': ['Fail', '5 enabled "Get test ideas with Claude" buttons on the web audit page.'],
'AU-14': ['Fail', 'How audits work still has "Paste an address…" / "Connect GA4" on the web.'],
'AU-15': ['Not run', 'No audit with a missing cloud picture available.'],
'IS-01': ['Fail', 'Still reproduces: Brillmark "/ (Home)" evidence quotes GrowthHit\'s headline, "BOOK A STRATEGY CALL" and form.typeform.com/to/yqpba9.'],
'IS-02': ['Pass', 'Checked in the run earlier today.'],
'IS-03': ['Partial', 'Search narrows ("Heavy navigation" → 8 of 13, nonsense → 0 of 13) but no word gave "1 of N": every card on a page carries the whole page\'s evidence, so words match many cards.'],
'IS-04': ['Pass', 'Nonsense → "Issues shown: 0 of 13" + "No issues match these choices." + Clear filters → 13, search box emptied.'],
'IS-05': ['Pass', '#/issues?page=/ → "Showing issues for / only." + Show all pages; #/opportunities → #/issues.'],
'IS-06': ['Fail', 'Mark as… still only Delete / Change type / Duplicate.'],
'IS-07': ['Not run', W], 'IS-08': ['Not run', W], 'IS-09': ['Not run', W],
'IS-10': ['Pass', 'No Check again; desktop line present.'],
'IS-11': ['Blocked', D],
'IS-12': ['Fail', 'No Review row on any card in this cloud workspace (Reviewer role itself not available).'],
'IS-13': ['Not run', W],
'IS-14': ['Pass', 'Scores 57, 57, 52 … 47, never rising.'],
'IS-15': ['Partial', '13 and 38 cards load without freezing; no website has 50+ cards. GrowthHit lists one card 3 times (NEW-5).'],
'EX-01': ['Partial', 'Existing experiment shows "Saved earlier." (no "on this Mac"), address #/campaign/<id>. Creating a new one not run (write).'],
'EX-02': ['Not run', W], 'EX-03': ['Not run', W], 'EX-04': ['Not run', W], 'EX-05': ['Not run', W],
'EX-06': ['Not run', 'Needs dated experiments (none have dates).'],
'EX-07': ['Not run', 'Manage… offers Block / Archive; pressing them is a write.'],
'EX-08': ['Blocked', D], 'EX-09': ['Not run', W], 'EX-10': ['Not run', 'No Done experiment exists.'],
'EX-11': ['Pass', '"Claude answers these in the desktop app." + Open in desktop app; no Check my idea.'],
'EX-12': ['Blocked', D],
'EX-13': ['Pass', '#/cro-planner → #/experiments.'],
'RP-01': ['Pass', 'Sidebar order Funnels > Reports > Audits.'],
'RP-02': ['Pass', 'Summary, Experiments 0, Next priorities 3 each show only their section; All shows all.'],
'RP-03': ['Partial', 'Copy summary as text present; clipboard result not confirmed in the test browser.'],
'RP-04': ['Pass', 'Selection = Duplicate, Delete; page shows "PDF export is in the desktop app."; no Export PDF.'],
'RP-05': ['Fail', 'In the list, ticking only the Weekly row enables Duplicate and Delete with no refusal. On the Weekly page they are correctly greyed with the reason.'],
'RP-06': ['Not run', W],
'RP-07': ['Pass', '#/reports?report=pricing-2026-12-04.html → #/reports/pricing-2026-12-04.html.'],
'RP-08': ['Not run', 'Not checked this round.'],
'RP-09': ['Pass', 'Escape on the Weekly page returns to #/reports.'],
'RP-10': ['Pass', 'Report frame sandbox="allow-same-origin" (no allow-scripts).'],
'RP-11': ['Fail', '"Unavailable until GA4 is connected" although Brillmark has saved GA4 numbers.'],
'RP-12': ['Blocked', D],
'DS-01': ['Pass', '"1 of 5 sources connected · 1 turned on"; five rows in guide order.'],
'DS-02': ['Partial', 'The four unconnected switches are disabled, but no "Connect <name> first" tooltip was found.'],
'DS-03': ['Fail', 'Focus stays inside the dialog after 15 Tabs (OK); Escape closes it but focus jumps to the team menu, not back to Add data source.'],
'DS-04': ['Pass', '#/data-sources/ab-testing → Convert; #/data-sources/nothing → "This data source is gone" + Back to Data Sources.'],
'DS-05': ['Pass', 'Escape on the GA4 page returns to the list. In-field half not run.'],
'DS-06': ['Pass', 'Opens #/data-sources/ga4, path "/". R1 B1 stays fixed.'],
'DS-07': ['Fail', 'Last sync: Never for GA4, Clarity, Convert, Your own data; GA4 page shows "Needs connection" and "Connected by Deepak Singh on 7 Dec 2026" together.'],
'DS-08': ['Fail', 'Sync and Used by show the same "Connecting Google Analytics 4 uses your Google sign-in…" line as Connection.'],
'DS-09': ['Blocked', D],
'DS-10': ['Fail', 'No visible upload control on the Clarity page without opening the token fold.'],
'DS-11': ['Blocked', D], 'DS-12': ['Blocked', D], 'DS-13': ['Blocked', D],
'KN-01': ['Pass', 'No Edit on business-profile.md; questions window "2 of 19 answered", "2 of 4 required", desktop line instead of Fill with Claude.'],
'KN-02': ['Fail', 'Import markdown files into Knowledge button still shown.'],
'KN-03': ['Fail', 'Paste or upload notes still shown.'],
'KN-04': ['Not run', W], 'KN-05': ['Not run', W], 'KN-06': ['Not run', W], 'KN-07': ['Not run', W],
'KN-08': ['Partial', '"hello" finds hello.md; nonsense → "No files match your search." Mid-note snippet not verified.'],
'KN-09': ['Not run', W],
'KN-10': ['Pass', 'Finish with empty required answers → "Answer the required questions first: …industry?; …B2B or B2C?." Closed without saving.'],
'KN-11': ['Blocked', D],
'KN-12': ['Not run', 'Export downloads a file; needs your OK.'],
'AG-01': ['Pass', 'Playground and Tool servers desktop lines; Skills read-only (run earlier today).'],
'AG-02': ['Pass', '"coach" → idea-coach.md only; Collapse all folds and reopens. Keyboard Up/Down not run.'],
'AG-03': ['Partial', 'auditor.md Edit: Name read-only, Runs disabled, tooltip "A built-in agent keeps its own tools and hand-offs.", Save disabled. Saving / Reset to built-in not run (write).'],
'AG-04': ['Not run', W], 'AG-05': ['Not run', W],
'AG-06': ['Not run', 'Could raise a browser dialog that stops the test browser; needs a manual check.'],
'AG-07': ['Not run', W],
'AG-08': ['Pass', 'Tooltip "…Brillmark uses 9 of 9."; opens Settings (earlier today).'],
'AG-09': ['Pass', '"audit" → @get_audit, @list_audits, @run_audit with Read only / Only after you confirm; "zzz" → "No tool matches your search."'],
'PR-01': ['Pass', 'Only the desktop line + Open in desktop app.'],
'PR-02': ['Blocked', D], 'PR-03': ['Blocked', D], 'PR-04': ['Blocked', D], 'PR-05': ['Blocked', D], 'PR-06': ['Blocked', D],
'GO-01': ['Pass', '"test": "No goals yet", Set up this website now first, Add conversion second.'],
'GO-02': ['Partial', 'Existing Purchase: Primary, Unverified; Verify event greyed "Connect GA4 to check them." Adding a conversion not run (write).'],
'GO-03': ['Not run', W], 'GO-04': ['Not run', W], 'GO-05': ['Not run', W], 'GO-06': ['Not run', W], 'GO-07': ['Not run', W],
'GO-08': ['Blocked', R],
'GO-09': ['Pass', 'Checked in the run earlier today.'],
'GO-10': ['Blocked', D],
'GO-11': ['Not run', 'Needs a second device adding a conversion.'],
'ST-01': ['Partial', '?section=roles opens Roles; ?section=nonsense opens General on a fresh load, but when changed inside the app it keeps the previous section (NEW-8).'],
'ST-02': ['Not run', 'The test browser window could not be resized.'],
'ST-03': ['Fail', 'Dark, Light and System all render rgb(27,28,30) (computer in dark mode). Theme put back to Light.'],
'ST-04': ['Blocked', R],
'ST-05': ['Pass', 'All six web lines present; Roles has no Try as this role.'],
'ST-06': ['Pass', '"You can change the workspace theme in the desktop app for now."'],
'ST-07': ['Not run', W], 'ST-08': ['Not run', W], 'ST-09': ['Not run', W], 'ST-10': ['Not run', W],
'ST-11': ['Not run', 'Signing out would end the test session.'],
'GL-01': ['Pass', 'Sidebar text "Claude runs in the desktop app", not a button.'],
'GL-02': ['Pass', '"Claude answers in the desktop app."; no text box.'],
'GL-03': ['Pass', '"Adding a website happens in the desktop app. Discovery runs in the desktop app." + Open in desktop app.'],
'GL-04': ['Blocked', D], 'GL-05': ['Blocked', D], 'GL-06': ['Blocked', D], 'GL-07': ['Blocked', D],
'GL-08': ['Blocked', R],
'GL-09': ['Not run', 'Not checked this round.'],
'GL-10': ['Pass', 'Switching website clears the screen and shows "Loading this website…". R1 B11 fixed.'],
'GL-11': ['Pass', 'Second visit to Data Sources ready in about 0.3 s.'],
'GL-12': ['Not run', 'Signing out would end the test session.'],
'GL-13': ['Not run', 'The test browser window could not be resized.'],
'GL-14': ['Not run', 'Only Chrome available in this session.'],
};
for (const id of ['AU-02', 'AU-03', 'AU-04', 'AU-05', 'AU-06', 'AU-07', 'AU-08', 'AU-09']) S[id] = ['Blocked', D];

const NEW = [
 ['NEW-1', 'High', 'GA4 Dashboard ignores a website switch', 'Switch GrowthHit → Brillmark in the Website menu, open GA4 Dashboard: "No saved numbers yet" and every period button disabled. A browser reload shows Brillmark\'s saved numbers. Likely the cause of the GA4 lock-up seen this morning.'],
 ['NEW-2', 'Medium', 'GA4 Last 28 days now says no numbers are saved for the website', 'Changed during the day: Last 28 days now says no GA4 numbers are saved at all and locks the period buttons (this morning: week numbers under a 28-day label).'],
 ['NEW-3', 'Low', 'Today offers "Get test ideas" on the web', '"test" website: Needs attention row "Turn the newest audit into test ideas" with Get test ideas; on the web it only opens Issues, which then says test ideas are made in the desktop app.'],
 ['NEW-4', 'Low', 'Reports says a report needs an audit when there are audits', '"test" website has 2 audits; Reports says "No reports yet. A report needs at least one audit…".'],
 ['NEW-5', 'Low', 'Duplicate issue cards', 'GrowthHit Issues lists "No call to action bar at the bottom of the phone screen" three times for / (Home).'],
 ['NEW-6', 'Low', 'Escape does not close the funnel … menu', 'Funnels → … → press Escape: menu stays open.'],
 ['NEW-7', 'Low', 'Focus not returned after closing Add data source', 'Escape closes the dialog; focus lands on the team menu instead of the Add data source button.'],
 ['NEW-8', 'Low', 'Settings section address ignored inside the app', 'Changing #/settings?section=… to an unknown value inside the app keeps the previous section; only a fresh load falls back to General.'],
];

const out = rows.map(r => { const s = S[r.id.replace('TC-', '')] || ['Not run', 'Not reached']; return { ...r, status: s[0], seen: s[1] }; });
const n = st => out.filter(r => r.status === st).length;
const ran = n('Pass') + n('Fail') + n('Partial');
const dir = path.join(__dirname, '..', '..', 'qa-knowledge-base', 'cro-ai');
const cell = v => /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
const head = ['ID', 'Module', 'Scenario', 'Platform', 'Priority', 'Related bug', 'Status', 'What I saw'];
fs.writeFileSync(path.join(dir, 'cro-ai-test-results-2026-12-10.csv'), '﻿' + [head.join(',')].concat(out.map(r => [r.id, r.module, r.title, r.platform, r.pri, r.bug, r.status, r.seen].map(cell).join(','))).join('\r\n'));

const md = [];
const c = v => String(v || '–').replace(/\|/g, '\\|');
md.push('# CRO AI — test run, 10 Dec 2026', '');
md.push('Ran `cro-ai-test-cases.md` on https://cro-ai-bm.web.app in Chrome (Windows), signed in as Owner / Super-user, websites GrowthHit, Brillmark and test. Read-only: nothing was created, saved, marked, uploaded or deleted. The theme was switched to try it and put back to Light; the website was put back to GrowthHit.', '');
md.push(`**${out.length} cases: ${n('Pass')} Pass · ${n('Fail')} Fail · ${n('Partial')} Partial · ${n('Blocked')} Blocked · ${n('Not run')} Not run.** Of the ${ran} cases that could be run, ${Math.round(n('Pass') / ran * 100)}% passed.`, '');
md.push('- **Blocked** = needs the desktop app (not on this PC) or another role (only Owner available).');
md.push('- **Not run** = would change data in a real client workspace, download a file, sign out, or needs a resizable window / other browser.');
md.push('- "Checked in the run earlier today" = verified in the screen-by-screen check of the same build on 10 Dec, not repeated.', '');
md.push('## P1 failures', '', '| ID | Scenario | What I saw |', '|---|---|---|');
out.filter(r => r.status === 'Fail' && r.pri === 'P1').forEach(r => md.push(`| ${r.id} | ${c(r.title)} | ${c(r.seen)} |`));
md.push('', '## New problems found during the run', '', '| ID | Severity | Problem | Detail |', '|---|---|---|---|');
NEW.forEach(x => md.push(`| ${x.map(c).join(' | ')} |`));
md.push('', '## By screen', '', '| Screen | Pass | Fail | Partial | Blocked | Not run |', '|---|---|---|---|---|---|');
const mods = [...new Set(out.map(r => r.module))];
mods.forEach(mo => { const g = out.filter(r => r.module === mo); const k = s => g.filter(r => r.status === s).length; md.push(`| ${mo} | ${k('Pass')} | ${k('Fail')} | ${k('Partial')} | ${k('Blocked')} | ${k('Not run')} |`); });
for (const mo of mods) {
  md.push('', `## ${mo}`, '', '| ID | Scenario | Pri | Status | What I saw |', '|---|---|---|---|---|');
  out.filter(r => r.module === mo).forEach(r => md.push(`| ${r.id} | ${c(r.title)} | ${r.pri} | **${r.status}** | ${c(r.seen)} |`));
}
fs.writeFileSync(path.join(dir, 'cro-ai-test-results-2026-12-10.md'), md.join('\n') + '\n');
console.log(JSON.stringify({ total: out.length, pass: n('Pass'), fail: n('Fail'), partial: n('Partial'), blocked: n('Blocked'), notRun: n('Not run'), unmapped: rows.filter(r => !S[r.id.replace('TC-', '')]).map(r => r.id), p1fail: out.filter(r => r.status === 'Fail' && r.pri === 'P1').map(r => r.id) }));

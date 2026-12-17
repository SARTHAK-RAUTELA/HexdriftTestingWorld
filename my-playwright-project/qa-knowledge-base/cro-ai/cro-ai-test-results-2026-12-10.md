# CRO AI — test run, 10 Dec 2026

Ran `cro-ai-test-cases.md` on https://cro-ai-bm.web.app in Chrome (Windows), signed in as Owner / Super-user, websites GrowthHit, Brillmark and test. Read-only: nothing was created, saved, marked, uploaded or deleted. The theme was switched to try it and put back to Light; the website was put back to GrowthHit.

**177 cases: 57 Pass · 26 Fail · 14 Partial · 33 Blocked · 47 Not run.** Of the 97 cases that could be run, 59% passed.

- **Blocked** = needs the desktop app (not on this PC) or another role (only Owner available).
- **Not run** = would change data in a real client workspace, download a file, sign out, or needs a resizable window / other browser.
- "Checked in the run earlier today" = verified in the screen-by-screen check of the same build on 10 Dec, not repeated.

## P1 failures

| ID | Scenario | What I saw |
|---|---|---|
| TC-TD-04 | High-priority count matches flagged cards | GrowthHit Today: "None high priority" but Issues flags 8 cards HIGH PRIORITY. Brillmark Today: "4 high priority" but Issues flags 2. Review issue opens the whole /ai-website-optimization/ page (18 issues), where the named "9-field Get Started form" is WATCH. |
| TC-TD-10 | Open in desktop app without the desktop app | From the run earlier today: no install note appears. Not re-clicked now, because the cro-ai:// link disconnects the test browser. |
| TC-GA-04 | Last 28 days really covers 28 days | Changed since this morning: Last 28 days now shows "No GA4 numbers are saved for this website yet" (wrong, numbers exist) and disables all four period buttons. This morning it showed the week's numbers under a 28-day label. |
| TC-GA-05 | Going back to an empty period is recoverable | After Last 28 days or ‹, Last week / Last 28 days / ‹ / › are all disabled; only a browser reload recovers. |
| TC-CL-03 | Page tables built from saved URL rows | No page tables; text still says "(see Pages below)". |
| TC-FN-07 | Each stage shows its own page | Session start, Viewed /about-us/ and Completed a key event all show "Page /about-us/". |
| TC-AU-12 | One score per audit | Newest audit: History 86, summary "Audit score 100 of 100", observations "Score: 86 of 100". |
| TC-AU-13 | No Claude buttons on a web audit | 5 enabled "Get test ideas with Claude" buttons on the web audit page. |
| TC-IS-01 | Evidence never crosses websites | Still reproduces: Brillmark "/ (Home)" evidence quotes GrowthHit's headline, "BOOK A STRATEGY CALL" and form.typeform.com/to/yqpba9. |
| TC-IS-06 | Mark as Action item on the web | Mark as… still only Delete / Change type / Duplicate. |
| TC-DS-07 | Status agrees with the dashboards | Last sync: Never for GA4, Clarity, Convert, Your own data; GA4 page shows "Needs connection" and "Connected by Deepak Singh on 7 Dec 2026" together. |
| TC-KN-02 | No Import on the web | Import markdown files into Knowledge button still shown. |
| TC-KN-03 | No Claude note-converter on the web | Paste or upload notes still shown. |
| TC-ST-03 | Theme choice is applied | Dark, Light and System all render rgb(27,28,30) (computer in dark mode). Theme put back to Light. |

## New problems found during the run

| ID | Severity | Problem | Detail |
|---|---|---|---|
| NEW-1 | High | GA4 Dashboard ignores a website switch | Switch GrowthHit → Brillmark in the Website menu, open GA4 Dashboard: "No saved numbers yet" and every period button disabled. A browser reload shows Brillmark's saved numbers. Likely the cause of the GA4 lock-up seen this morning. |
| NEW-2 | Medium | GA4 Last 28 days now says no numbers are saved for the website | Changed during the day: Last 28 days now says no GA4 numbers are saved at all and locks the period buttons (this morning: week numbers under a 28-day label). |
| NEW-3 | Low | Today offers "Get test ideas" on the web | "test" website: Needs attention row "Turn the newest audit into test ideas" with Get test ideas; on the web it only opens Issues, which then says test ideas are made in the desktop app. |
| NEW-4 | Low | Reports says a report needs an audit when there are audits | "test" website has 2 audits; Reports says "No reports yet. A report needs at least one audit…". |
| NEW-5 | Low | Duplicate issue cards | GrowthHit Issues lists "No call to action bar at the bottom of the phone screen" three times for / (Home). |
| NEW-6 | Low | Escape does not close the funnel … menu | Funnels → … → press Escape: menu stays open. |
| NEW-7 | Low | Focus not returned after closing Add data source | Escape closes the dialog; focus lands on the team menu instead of the Add data source button. |
| NEW-8 | Low | Settings section address ignored inside the app | Changing #/settings?section=… to an unknown value inside the app keeps the previous section; only a fresh load falls back to General. |

## By screen

| Screen | Pass | Fail | Partial | Blocked | Not run |
|---|---|---|---|---|---|
| Today | 6 | 3 | 4 | 1 | 1 |
| GA4 Dashboard | 8 | 2 | 0 | 1 | 2 |
| Clarity Dashboard | 3 | 3 | 0 | 1 | 1 |
| Funnels | 6 | 2 | 0 | 0 | 2 |
| Audits | 1 | 4 | 1 | 8 | 1 |
| Issues | 5 | 3 | 2 | 1 | 4 |
| Experiments | 2 | 0 | 1 | 2 | 8 |
| Reports | 6 | 2 | 1 | 1 | 2 |
| Data Sources | 4 | 4 | 1 | 4 | 0 |
| Knowledge | 2 | 2 | 1 | 1 | 6 |
| Agents | 4 | 0 | 1 | 0 | 4 |
| Prompts & Instructions | 1 | 0 | 0 | 5 | 0 |
| Goals | 2 | 0 | 1 | 2 | 6 |
| Settings | 2 | 1 | 1 | 1 | 6 |
| Whole app and web hand-off | 5 | 0 | 0 | 5 | 4 |

## Today

| ID | Scenario | Pri | Status | What I saw |
|---|---|---|---|---|
| TC-TD-01 | Greeting follows the time of day | P3 | **Partial** | Evening greeting and "Thursday, 10 Dec 2026" correct and greeting names the website. Clock could not be changed, so morning/afternoon not checked. |
| TC-TD-02 | Each tile opens its screen | P2 | **Pass** | Tiles link to #/experiments, #/issues, #/audits, #/data-sources. |
| TC-TD-03 | Issues found tile equals the Issues list | P1 | **Pass** | GrowthHit 13 = Issues shown 13; Brillmark 38 = 38. Archived exclusion not tested (would need archiving). |
| TC-TD-04 | High-priority count matches flagged cards | P1 | **Fail** | GrowthHit Today: "None high priority" but Issues flags 8 cards HIGH PRIORITY. Brillmark Today: "4 high priority" but Issues flags 2. Review issue opens the whole /ai-website-optimization/ page (18 issues), where the named "9-field Get Started form" is WATCH. |
| TC-TD-05 | Needs attention order and cap | P2 | **Pass** | Brillmark "4 things": High, Medium, Medium, Low; GrowthHit "2 things": Medium, Low. |
| TC-TD-06 | Unscheduled drafts row reacts to owner | P2 | **Partial** | "1 draft experiment is not scheduled" + "No owner and no start date yet." shown. Owner change not run (write). |
| TC-TD-07 | Late experiment row | P2 | **Not run** | No late experiment exists; making one is a write. |
| TC-TD-08 | Latest audit card agrees with Audits | P2 | **Pass** | GrowthHit card "4 Dec · Score 74 · 13 issues" = History row 74 / 13 issues; links to that audit. |
| TC-TD-09 | Web hides Claude quick asks on Today | P1 | **Pass** | Desktop line + Open in desktop app; no quick-ask buttons; fold has no asks; no Connect GA4 rows. |
| TC-TD-10 | Open in desktop app without the desktop app | P1 | **Fail** | From the run earlier today: no install note appears. Not re-clicked now, because the cro-ai:// link disconnects the test browser. |
| TC-TD-11 | Agents card agrees with Agents screen | P2 | **Fail** | GrowthHit, Brillmark and test all say "No agents are set up yet"; Agents lists 9 agents, all On. |
| TC-TD-12 | Switching website refreshes every number | P1 | **Pass** | Switch to Brillmark shows "Loading this website…" then every number changes. (GA4 Dashboard does not follow the switch: see NEW-1.) |
| TC-TD-13 | Brand-new website empty state | P3 | **Partial** | "test" website: Experiments/Issues tiles "–" + "None yet". It has 2 audits, so the fully empty state was not reachable. Its Medium row offers "Get test ideas", which on the web just opens Issues (NEW-3). |
| TC-TD-14 | Goal line links to Goals | P3 | **Partial** | "No goal yet. Set one on Goals." links to #/goals. Adding a primary conversion not run (write). |
| TC-TD-15 | Damaged audit file is reported, not hidden | P3 | **Blocked** | Needs the desktop app (not installed on this PC). |

## GA4 Dashboard

| ID | Scenario | Pri | Status | What I saw |
|---|---|---|---|---|
| TC-GA-01 | Never-read website shows a plain sentence | P1 | **Pass** | "test": "No saved numbers yet" sentence, Open in desktop app, no Refresh / Ask Claude / Connect GA4. |
| TC-GA-02 | Saved numbers show their age | P1 | **Pass** | "Saved numbers, as of 7 Dec 2026, 10:49" + live-numbers line + Open in desktop app (only after a browser reload: see NEW-1). |
| TC-GA-03 | Change tags colour by meaning | P3 | **Pass** | Checked in the run earlier today (bounce rate up shown red, before values on every card). |
| TC-GA-04 | Last 28 days really covers 28 days | P1 | **Fail** | Changed since this morning: Last 28 days now shows "No GA4 numbers are saved for this website yet" (wrong, numbers exist) and disables all four period buttons. This morning it showed the week's numbers under a 28-day label. |
| TC-GA-05 | Going back to an empty period is recoverable | P1 | **Fail** | After Last 28 days or ‹, Last week / Last 28 days / ‹ / › are all disabled; only a browser reload recovers. |
| TC-GA-06 | Period arrow tips | P3 | **Pass** | ‹ "Show the 28 days before"; › disabled "Disabled: you are already looking at the latest 28 days". |
| TC-GA-07 | Visit-only filter | P2 | **Pass** | Mobile only → chip "Device is mobile", "(not saved yet)", "Not saved yet. These filters are for this visit only."; gone after reload. |
| TC-GA-08 | Saved filter follows the account | P2 | **Not run** | Changes data in a real workspace; needs a test workspace or your OK. |
| TC-GA-09 | Filter options match the guide | P3 | **Pass** | Location list 23 (5 continents + 18 countries), 18 fields, 12 conditions. Starters (4) checked this morning. |
| TC-GA-10 | Pick from my data on the web | P3 | **Pass** | Checked in the run earlier today. |
| TC-GA-11 | Top pages CSV equals the table | P2 | **Not run** | Downloading a file needs your OK. 9 Download table buttons present. |
| TC-GA-12 | What Claude receives mirrors the screen | P2 | **Pass** | What Claude receives holds sessions 121 = the Sessions card. |
| TC-GA-13 | Desktop Refresh updates the age | P2 | **Blocked** | Needs the desktop app (not installed on this PC). |

## Clarity Dashboard

| ID | Scenario | Pri | Status | What I saw |
|---|---|---|---|---|
| TC-CL-01 | Saved Clarity numbers on the web | P1 | **Pass** | "Last 3 days, UTC · fetched 5 days ago", Refresh line + Open in desktop app; desktop-only parts hidden. |
| TC-CL-02 | No "Live" wording on the web | P2 | **Fail** | Brillmark: "Live from Microsoft Clarity" appears while loading. test (nothing saved): it stays on screen permanently above "No saved Clarity numbers yet". |
| TC-CL-03 | Page tables built from saved URL rows | P1 | **Fail** | No page tables; text still says "(see Pages below)". |
| TC-CL-04 | More numbers in plain words | P2 | **Fail** | No More numbers fold; "Also saved" lists DeadClickCount etc. |
| TC-CL-05 | Overview cards equal the saved totals | P2 | **Pass** | Sessions 44 matches the saved data. |
| TC-CL-06 | Breakdown percentages add up | P3 | **Pass** | Channel bars 70% + 25% + 2% + 2% ≈ 100%; format "n · %". |
| TC-CL-07 | CSV-only workspace | P2 | **Not run** | Upload is a write. |
| TC-CL-08 | Days to read changes the range | P2 | **Blocked** | Needs the desktop app (not installed on this PC). |

## Funnels

| ID | Scenario | Pri | Status | What I saw |
|---|---|---|---|---|
| TC-FN-01 | Example funnel | P2 | **Pass** | "test": "No funnel yet"; example shows "Example data, not your numbers" with all five numbers; Hide closes it; Find my funnel replaced by the desktop line. |
| TC-FN-02 | Make a funnel by hand | P2 | **Not run** | Changes data in a real workspace; needs a test workspace or your OK. |
| TC-FN-03 | Stage count limits | P3 | **Not run** | Changes data in a real workspace; needs a test workspace or your OK. |
| TC-FN-04 | Rename and delete a funnel | P2 | **Fail** | Escape does NOT close the open … menu (real key press). Rename/Delete flow not run (write). |
| TC-FN-05 | GA4-only Main cannot be renamed | P2 | **Pass** | Rename and Delete greyed: "This funnel only has GA4 numbers. It has no saved plan to change." |
| TC-FN-06 | Funnel arithmetic | P2 | **Pass** | 15% + 85% leave = 100; 0% + 100% leave = 100; empty stage 0%. |
| TC-FN-07 | Each stage shows its own page | P1 | **Fail** | Session start, Viewed /about-us/ and Completed a key event all show "Page /about-us/". |
| TC-FN-08 | Unread periods explain themselves | P3 | **Pass** | Last 7 and 90 days greyed with "Not available yet: only Last 28 days has been read for this funnel". |
| TC-FN-09 | Journey table sorts and pages | P3 | **Pass** | Sessions header sorts ▲ ascending / ▼ descending; Previous disabled on page 1, Next enabled. |
| TC-FN-10 | No Claude test-idea buttons on the web | P1 | **Pass** | Desktop line shown; no enabled Get test ideas / Find my funnel buttons. |

## Audits

| ID | Scenario | Pri | Status | What I saw |
|---|---|---|---|---|
| TC-AU-01 | Web shows history, not the start form | P1 | **Pass** | Start form replaced; Manage… = Archive, Delete; no Retry/Re-run/Duplicate/Stop/Export PDF on the audit page. |
| TC-AU-02 | Run a one-page audit | P1 | **Blocked** | Needs the desktop app (not installed on this PC). |
| TC-AU-03 | Private and local addresses are refused | P1 | **Blocked** | Needs the desktop app (not installed on this PC). |
| TC-AU-04 | Choose pages cleans the list | P2 | **Blocked** | Needs the desktop app (not installed on this PC). |
| TC-AU-05 | Only three audits run at once | P2 | **Blocked** | Needs the desktop app (not installed on this PC). |
| TC-AU-06 | Same page twice is refused | P3 | **Blocked** | Needs the desktop app (not installed on this PC). |
| TC-AU-07 | Stop and retry | P2 | **Blocked** | Needs the desktop app (not installed on this PC). |
| TC-AU-08 | Broken page fails cleanly | P2 | **Blocked** | Needs the desktop app (not installed on this PC). |
| TC-AU-09 | Whole-site cap asks first | P2 | **Blocked** | Needs the desktop app (not installed on this PC). |
| TC-AU-10 | Search and sort history | P2 | **Fail** | Search "pricing" → 2, nonsense → "No audit matches your search.", Latest hidden on A–Z: OK. But A–Z order is "/ (home page), /contact-us, /ai-website-optimization/, …". |
| TC-AU-11 | Archive and restore | P3 | **Partial** | Show Archived → "Nothing in the Archive." Archive/Restore not run (write). |
| TC-AU-12 | One score per audit | P1 | **Fail** | Newest audit: History 86, summary "Audit score 100 of 100", observations "Score: 86 of 100". |
| TC-AU-13 | No Claude buttons on a web audit | P1 | **Fail** | 5 enabled "Get test ideas with Claude" buttons on the web audit page. |
| TC-AU-14 | How audits work fits the web | P3 | **Fail** | How audits work still has "Paste an address…" / "Connect GA4" on the web. |
| TC-AU-15 | Picture too big for the cloud | P3 | **Not run** | No audit with a missing cloud picture available. |

## Issues

| ID | Scenario | Pri | Status | What I saw |
|---|---|---|---|---|
| TC-IS-01 | Evidence never crosses websites | P1 | **Fail** | Still reproduces: Brillmark "/ (Home)" evidence quotes GrowthHit's headline, "BOOK A STRATEGY CALL" and form.typeform.com/to/yqpba9. |
| TC-IS-02 | Card links back to its audit | P2 | **Pass** | Checked in the run earlier today. |
| TC-IS-03 | Search inside evidence | P2 | **Partial** | Search narrows ("Heavy navigation" → 8 of 13, nonsense → 0 of 13) but no word gave "1 of N": every card on a page carries the whole page's evidence, so words match many cards. |
| TC-IS-04 | Filters to nothing and back | P2 | **Pass** | Nonsense → "Issues shown: 0 of 13" + "No issues match these choices." + Clear filters → 13, search box emptied. |
| TC-IS-05 | Deep links | P3 | **Pass** | #/issues?page=/ → "Showing issues for / only." + Show all pages; #/opportunities → #/issues. |
| TC-IS-06 | Mark as Action item on the web | P1 | **Fail** | Mark as… still only Delete / Change type / Duplicate. |
| TC-IS-07 | Archive keeps the count honest | P2 | **Not run** | Changes data in a real workspace; needs a test workspace or your OK. |
| TC-IS-08 | Two kinds of delete | P2 | **Not run** | Changes data in a real workspace; needs a test workspace or your OK. |
| TC-IS-09 | Change type and duplicate | P3 | **Not run** | Changes data in a real workspace; needs a test workspace or your OK. |
| TC-IS-10 | Check again stays on the desktop | P1 | **Pass** | No Check again; desktop line present. |
| TC-IS-11 | Web marks reach the desktop | P1 | **Blocked** | Needs the desktop app (not installed on this PC). |
| TC-IS-12 | Review row in a cloud workspace | P2 | **Fail** | No Review row on any card in this cloud workspace (Reviewer role itself not available). |
| TC-IS-13 | Idea becomes an experiment | P2 | **Not run** | Changes data in a real workspace; needs a test workspace or your OK. |
| TC-IS-14 | Sort by idea score | P3 | **Pass** | Scores 57, 57, 52 … 47, never rising. |
| TC-IS-15 | Large list stays responsive | P3 | **Partial** | 13 and 38 cards load without freezing; no website has 50+ cards. GrowthHit lists one card 3 times (NEW-5). |

## Experiments

| ID | Scenario | Pri | Status | What I saw |
|---|---|---|---|---|
| TC-EX-01 | New experiment saves on the web | P1 | **Partial** | Existing experiment shows "Saved earlier." (no "on this Mac"), address #/campaign/<id>. Creating a new one not run (write). |
| TC-EX-02 | Default card values | P3 | **Not run** | Changes data in a real workspace; needs a test workspace or your OK. |
| TC-EX-03 | Hypothesis needs a reason | P2 | **Not run** | Changes data in a real workspace; needs a test workspace or your OK. |
| TC-EX-04 | Unknown heading survives | P3 | **Not run** | Changes data in a real workspace; needs a test workspace or your OK. |
| TC-EX-05 | Lift and due date on the card | P3 | **Not run** | Changes data in a real workspace; needs a test workspace or your OK. |
| TC-EX-06 | Sorted by due date | P3 | **Not run** | Needs dated experiments (none have dates). |
| TC-EX-07 | Block, unblock, archive, restore | P2 | **Not run** | Manage… offers Block / Archive; pressing them is a write. |
| TC-EX-08 | Illegal status jump refused | P2 | **Blocked** | Needs the desktop app (not installed on this PC). |
| TC-EX-09 | Title limits | P2 | **Not run** | Changes data in a real workspace; needs a test workspace or your OK. |
| TC-EX-10 | Done experiment menu | P3 | **Not run** | No Done experiment exists. |
| TC-EX-11 | Idea coach asks on the web | P2 | **Pass** | "Claude answers these in the desktop app." + Open in desktop app; no Check my idea. |
| TC-EX-12 | Web experiment reaches the desktop | P1 | **Blocked** | Needs the desktop app (not installed on this PC). |
| TC-EX-13 | Old planner address | P3 | **Pass** | #/cro-planner → #/experiments. |

## Reports

| ID | Scenario | Pri | Status | What I saw |
|---|---|---|---|---|
| TC-RP-01 | Sidebar position and highlight | P3 | **Pass** | Sidebar order Funnels > Reports > Audits. |
| TC-RP-02 | Weekly summary tabs | P2 | **Pass** | Summary, Experiments 0, Next priorities 3 each show only their section; All shows all. |
| TC-RP-03 | Copy summary as text | P3 | **Partial** | Copy summary as text present; clipboard result not confirmed in the test browser. |
| TC-RP-04 | No PDF export on the web | P1 | **Pass** | Selection = Duplicate, Delete; page shows "PDF export is in the desktop app."; no Export PDF. |
| TC-RP-05 | Weekly row has no file actions | P2 | **Fail** | In the list, ticking only the Weekly row enables Duplicate and Delete with no refusal. On the Weekly page they are correctly greyed with the reason. |
| TC-RP-06 | Delete a report | P2 | **Not run** | Changes data in a real workspace; needs a test workspace or your OK. |
| TC-RP-07 | Old report address | P3 | **Pass** | #/reports?report=pricing-2026-12-04.html → #/reports/pricing-2026-12-04.html. |
| TC-RP-08 | List state kept | P3 | **Not run** | Not checked this round. |
| TC-RP-09 | Escape leaves a report | P3 | **Pass** | Escape on the Weekly page returns to #/reports. |
| TC-RP-10 | Report frame cannot run scripts | P2 | **Pass** | Report frame sandbox="allow-same-origin" (no allow-scripts). |
| TC-RP-11 | Conversion tile wording with GA4 saved | P3 | **Fail** | "Unavailable until GA4 is connected" although Brillmark has saved GA4 numbers. |
| TC-RP-12 | Export two PDFs | P3 | **Blocked** | Needs the desktop app (not installed on this PC). |

## Data Sources

| ID | Scenario | Pri | Status | What I saw |
|---|---|---|---|---|
| TC-DS-01 | List order and count | P2 | **Pass** | "1 of 5 sources connected · 1 turned on"; five rows in guide order. |
| TC-DS-02 | Switch locked until connected | P2 | **Partial** | The four unconnected switches are disabled, but no "Connect <name> first" tooltip was found. |
| TC-DS-03 | Add data source dialog keyboard | P2 | **Fail** | Focus stays inside the dialog after 15 Tabs (OK); Escape closes it but focus jumps to the team menu, not back to Add data source. |
| TC-DS-04 | Source deep links | P3 | **Pass** | #/data-sources/ab-testing → Convert; #/data-sources/nothing → "This data source is gone" + Back to Data Sources. |
| TC-DS-05 | Escape on a source page | P3 | **Pass** | Escape on the GA4 page returns to the list. In-field half not run. |
| TC-DS-06 | Connect with Google stays in the app | P1 | **Pass** | Opens #/data-sources/ga4, path "/". R1 B1 stays fixed. |
| TC-DS-07 | Status agrees with the dashboards | P1 | **Fail** | Last sync: Never for GA4, Clarity, Convert, Your own data; GA4 page shows "Needs connection" and "Connected by Deepak Singh on 7 Dec 2026" together. |
| TC-DS-08 | GA4 page sections have content | P2 | **Fail** | Sync and Used by show the same "Connecting Google Analytics 4 uses your Google sign-in…" line as Connection. |
| TC-DS-09 | Turned-off source is ignored by Claude | P2 | **Blocked** | Needs the desktop app (not installed on this PC). |
| TC-DS-10 | Clarity CSV upload is findable | P2 | **Fail** | No visible upload control on the Clarity page without opening the token fold. |
| TC-DS-11 | Google sign-in edge cases | P2 | **Blocked** | Needs the desktop app (not installed on this PC). |
| TC-DS-12 | Own Google client is masked | P2 | **Blocked** | Needs the desktop app (not installed on this PC). |
| TC-DS-13 | Disconnect the website safely | P3 | **Blocked** | Needs the desktop app (not installed on this PC). |

## Knowledge

| ID | Scenario | Pri | Status | What I saw |
|---|---|---|---|---|
| TC-KN-01 | Business profile is read-only on the web | P1 | **Pass** | No Edit on business-profile.md; questions window "2 of 19 answered", "2 of 4 required", desktop line instead of Fill with Claude. |
| TC-KN-02 | No Import on the web | P1 | **Fail** | Import markdown files into Knowledge button still shown. |
| TC-KN-03 | No Claude note-converter on the web | P1 | **Fail** | Paste or upload notes still shown. |
| TC-KN-04 | Create and save a note | P2 | **Not run** | Changes data in a real workspace; needs a test workspace or your OK. |
| TC-KN-05 | Field limits | P3 | **Not run** | Changes data in a real workspace; needs a test workspace or your OK. |
| TC-KN-06 | Type moves the file | P3 | **Not run** | Changes data in a real workspace; needs a test workspace or your OK. |
| TC-KN-07 | Folder name required | P3 | **Not run** | Changes data in a real workspace; needs a test workspace or your OK. |
| TC-KN-08 | Full-text search | P3 | **Partial** | "hello" finds hello.md; nonsense → "No files match your search." Mid-note snippet not verified. |
| TC-KN-09 | Stop agents reading, then undo | P2 | **Not run** | Changes data in a real workspace; needs a test workspace or your OK. |
| TC-KN-10 | Required questions enforced | P2 | **Pass** | Finish with empty required answers → "Answer the required questions first: …industry?; …B2B or B2C?." Closed without saving. |
| TC-KN-11 | Notes cannot instruct Claude | P1 | **Blocked** | Needs the desktop app (not installed on this PC). |
| TC-KN-12 | Export as zip | P3 | **Not run** | Export downloads a file; needs your OK. |

## Agents

| ID | Scenario | Pri | Status | What I saw |
|---|---|---|---|---|
| TC-AG-01 | Desktop-only parts hand off on the web | P1 | **Pass** | Playground and Tool servers desktop lines; Skills read-only (run earlier today). |
| TC-AG-02 | Explorer search, fold and keyboard | P3 | **Pass** | "coach" → idea-coach.md only; Collapse all folds and reopens. Keyboard Up/Down not run. |
| TC-AG-03 | Built-in agent limits | P2 | **Partial** | auditor.md Edit: Name read-only, Runs disabled, tooltip "A built-in agent keeps its own tools and hand-offs.", Save disabled. Saving / Reset to built-in not run (write). |
| TC-AG-04 | New agent validation | P2 | **Not run** | Changes data in a real workspace; needs a test workspace or your OK. |
| TC-AG-05 | Unknown mention flagged | P3 | **Not run** | Changes data in a real workspace; needs a test workspace or your OK. |
| TC-AG-06 | Unsaved changes guard | P2 | **Not run** | Could raise a browser dialog that stops the test browser; needs a manual check. |
| TC-AG-07 | Website switch resets agents | P2 | **Not run** | Changes data in a real workspace; needs a test workspace or your OK. |
| TC-AG-08 | Choose agents for the website | P3 | **Pass** | Tooltip "…Brillmark uses 9 of 9."; opens Settings (earlier today). |
| TC-AG-09 | Tools tab search | P3 | **Pass** | "audit" → @get_audit, @list_audits, @run_audit with Read only / Only after you confirm; "zzz" → "No tool matches your search." |

## Prompts & Instructions

| ID | Scenario | Pri | Status | What I saw |
|---|---|---|---|---|
| TC-PR-01 | Whole screen replaced on the web | P1 | **Pass** | Only the desktop line + Open in desktop app. |
| TC-PR-02 | Edited instruction takes effect | P2 | **Blocked** | Needs the desktop app (not installed on this PC). |
| TC-PR-03 | Empty instruction refused | P3 | **Blocked** | Needs the desktop app (not installed on this PC). |
| TC-PR-04 | Locked instruction | P3 | **Blocked** | Needs the desktop app (not installed on this PC). |
| TC-PR-05 | Turning off an audit check needs a reason | P2 | **Blocked** | Needs the desktop app (not installed on this PC). |
| TC-PR-06 | Search with no match | P3 | **Blocked** | Needs the desktop app (not installed on this PC). |

## Goals

| ID | Scenario | Pri | Status | What I saw |
|---|---|---|---|---|
| TC-GO-01 | Empty state buttons follow setup | P2 | **Pass** | "test": "No goals yet", Set up this website now first, Add conversion second. |
| TC-GO-02 | Add the first conversion | P1 | **Partial** | Existing Purchase: Primary, Unverified; Verify event greyed "Connect GA4 to check them." Adding a conversion not run (write). |
| TC-GO-03 | Duplicate needs an event | P2 | **Not run** | Changes data in a real workspace; needs a test workspace or your OK. |
| TC-GO-04 | Only one Primary | P1 | **Not run** | Changes data in a real workspace; needs a test workspace or your OK. |
| TC-GO-05 | Event used once | P2 | **Not run** | Changes data in a real workspace; needs a test workspace or your OK. |
| TC-GO-06 | Leave without saving | P3 | **Not run** | Changes data in a real workspace; needs a test workspace or your OK. |
| TC-GO-07 | Guardrail life cycle | P2 | **Not run** | Changes data in a real workspace; needs a test workspace or your OK. |
| TC-GO-08 | Viewer cannot change goals | P2 | **Blocked** | Needs a Viewer/Editor/Reviewer account (only Owner available). |
| TC-GO-09 | Quick asks on the web | P1 | **Pass** | Checked in the run earlier today. |
| TC-GO-10 | Claude respects manual edits | P2 | **Blocked** | Needs the desktop app (not installed on this PC). |
| TC-GO-11 | Updates arrive on focus | P3 | **Not run** | Needs a second device adding a conversion. |

## Settings

| ID | Scenario | Pri | Status | What I saw |
|---|---|---|---|---|
| TC-ST-01 | Section addresses | P3 | **Partial** | ?section=roles opens Roles; ?section=nonsense opens General on a fresh load, but when changed inside the app it keeps the previous section (NEW-8). |
| TC-ST-02 | Narrow window layout | P3 | **Not run** | The test browser window could not be resized. |
| TC-ST-03 | Theme choice is applied | P1 | **Fail** | Dark, Light and System all render rgb(27,28,30) (computer in dark mode). Theme put back to Light. |
| TC-ST-04 | Theme locked for Viewers and Editors | P2 | **Blocked** | Needs a Viewer/Editor/Reviewer account (only Owner available). |
| TC-ST-05 | Web wording in Settings | P1 | **Pass** | All six web lines present; Roles has no Try as this role. |
| TC-ST-06 | Workspace theme on the web | P3 | **Pass** | "You can change the workspace theme in the desktop app for now." |
| TC-ST-07 | Invite rules | P2 | **Not run** | Changes data in a real workspace; needs a test workspace or your OK. |
| TC-ST-08 | Remove a member asks first | P2 | **Not run** | Changes data in a real workspace; needs a test workspace or your OK. |
| TC-ST-09 | Custom role from a default | P2 | **Not run** | Changes data in a real workspace; needs a test workspace or your OK. |
| TC-ST-10 | Reset app keeps websites | P2 | **Not run** | Changes data in a real workspace; needs a test workspace or your OK. |
| TC-ST-11 | Sign out | P2 | **Not run** | Signing out would end the test session. |

## Whole app and web hand-off

| ID | Scenario | Pri | Status | What I saw |
|---|---|---|---|---|
| TC-GL-01 | Web sidebar Claude line | P1 | **Pass** | Sidebar text "Claude runs in the desktop app", not a button. |
| TC-GL-02 | Ask Claude panel on the web | P1 | **Pass** | "Claude answers in the desktop app."; no text box. |
| TC-GL-03 | Website menu on the web | P1 | **Pass** | "Adding a website happens in the desktop app. Discovery runs in the desktop app." + Open in desktop app. |
| TC-GL-04 | Hand-off opens the same screen and website | P1 | **Blocked** | Needs the desktop app (not installed on this PC). |
| TC-GL-05 | Unlinkable screens open Today | P3 | **Blocked** | Needs the desktop app (not installed on this PC). |
| TC-GL-06 | Hand-off refusals explain themselves | P2 | **Blocked** | Needs the desktop app (not installed on this PC). |
| TC-GL-07 | Malformed cro-ai:// links are refused | P1 | **Blocked** | Needs the desktop app (not installed on this PC). |
| TC-GL-08 | Viewer cannot write from the browser console | P1 | **Blocked** | Needs a Viewer/Editor/Reviewer account (only Owner available). |
| TC-GL-09 | Two tabs, two websites | P2 | **Not run** | Not checked this round. |
| TC-GL-10 | Website switch shows loading | P3 | **Pass** | Switching website clears the screen and shows "Loading this website…". R1 B11 fixed. |
| TC-GL-11 | Repeat visits use the cache | P3 | **Pass** | Second visit to Data Sources ready in about 0.3 s. |
| TC-GL-12 | Sign-out leaves nothing behind | P2 | **Not run** | Signing out would end the test session. |
| TC-GL-13 | Phone width | P2 | **Not run** | The test browser window could not be resized. |
| TC-GL-14 | Other browsers | P2 | **Not run** | Only Chrome available in this session. |

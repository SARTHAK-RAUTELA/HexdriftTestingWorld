# CRO AI web — screen-by-screen check against the User guide (2026-12-10)

- **App:** https://cro-ai-bm.web.app (web version), Chrome desktop on Windows, signed in as Owner / Super-user, workspace "My team".
- **Websites used:** GrowthHit (no saved GA4) and Brillmark (saved GA4 numbers).
- **Spec:** `cro-ai-help-guide.md` + `cro-ai-desktop-vs-web.md` in this folder.
- **Method:** used each screen the way a person would (clicked, opened folds/menus, changed periods/filters) and compared every visible line with the guide. Read-only: nothing created, saved or deleted. Filters were applied for the visit only and cleared.
- Legend: ✅ matches guide · ❌ bug (differs from guide) · ⚠️ guide gap / doc mismatch / unclear · 🖥️ desktop-only leak on web

## Summary

**Verdict: NOT READY.** The web version follows the guide closely on most screens. Desktop-only parts are mostly swapped for the right "… in the desktop app." line and **Open in desktop app**, and Prompts & Instructions, Settings > Local agent / Data, and the Agents Playground and Tool servers folds all match word for word. Below are the problems found.

### Bugs (most serious first)
| # | Screen | Problem |
|---|---|---|
| 7.8 | Issues | 🔴 **Brillmark's "/ (Home)" evidence is GrowthHit's home page** (GrowthHit headline, "BOOK A STRATEGY CALL", GrowthHit links) under a Brillmark screenshot. Data from one website shows on another |
| 2.13 | GA4 Dashboard | **Last 28 days shows last week's numbers** under a "vs the 28 days before" label (dates 30 Nov to 6 Dec) |
| 2.15 | GA4 Dashboard | **Dead end:** on any period with no saved numbers, all 4 period buttons are disabled. Only a full browser reload gets out |
| 2.14 | GA4 Dashboard | ‹ from Last 28 days shows "No GA4 numbers are saved for this website yet" (should be "No numbers were saved for that 28 days.") |
| 3.7 | Clarity Dashboard | **No page tables** even though URL-level data is saved; says "Page-by-page numbers are not loaded yet… (see Pages below)" and there is no Pages card on the web |
| 3.10 / 3.9 | Clarity Dashboard | More numbers fold missing; "Also saved" line uses raw API names (DeadClickCount, ScrollDepth…) |
| 7.9 | Issues | **Mark as… has no marks.** Action item, Review later and Archive are missing; only Delete / Change type / Duplicate |
| 7.10 | Issues | Review row (Approve / Comment / Ask for changes) missing in a cloud workspace |
| 7.13 / 11.6 | Today vs Issues / Agents | Today says "4 high priority" but Issues flags 2. Today says "No agents are set up yet" but Agents shows 9 agents, all On |
| 4.7 | Funnels | Every stage shows the same page pill "/about-us/", including Session start |
| 6.7 | Audits | Sort "Page, A to Z" is out of order (/contact-us before /ai-website-optimization/) |
| 6.13 | Audits | Audit summary says "Audit score 100 of 100"; the same audit's observations and History row say 86 |
| 9.6 / 9.7 | Data Sources > GA4 | Page says "Needs connection" and "without GA4…" and also "Connected by Deepak Singh on 7 Dec 2026". Its Configuration / Sync / Used by / Danger zone sections all show the same line |
| 9.8 / 9.9 | Data Sources | Clarity and GA4 say "Last sync: Never", and Clarity says "Nothing is saved for this workspace yet", while both dashboards show saved numbers |
| 1.12 | Today (all Open in desktop app) | With no desktop app installed, nothing happens and the "Install or update the desktop app…" note never appears |
| 14.4 | Settings | Theme Light selected, app renders dark (R1, still open) |
| 3.6 | Clarity Dashboard | "Live from Microsoft Clarity" while loading on the web (R1, still open) |

### Desktop-only features showing on the web 🖥️
| # | Screen | What leaks |
|---|---|---|
| 6.11 | Audit page | **5 × "Get test ideas with Claude"** buttons, enabled. Clicking one just opens the Ask Claude panel with "Claude answers in the desktop app." (R1, still open) |
| 10.4 | Knowledge | **Import markdown files into Knowledge** (⤒) button. The guide says it is not shown on the web |
| 10.5 | Knowledge | **Paste or upload notes**: "Claude turns them into Knowledge files". A Claude feature, live on the web and not in the guide |
| 6.9 | Audits | "How audits work" tells the web user to "Paste an address… Start an audit" and to "Connect GA4" |
| 5.7 / 10.8 | Reports / Knowledge | Desktop wording on the web: "CRO team, on this computer", "Saved on this Mac" |

### Fixed since R1
- **Connect with Google** on Data Sources now opens `#/data-sources/ga4` correctly (9.5).

### Guide out of date or self-contradicting ⚠️
Today has an undocumented Agents card and "Tell Claude about your business" box, and its button reads "Run an audit in desktop app". Issues is a collapsed row list, not cards. Reports offers an undocumented "Custom report (Markdown)" option. Agents / Skills counts are 9 / 10, not 7 / 8. Workspace theme: the guide's web table says it works on the web, the Settings page says it doesn't. Reset business questions on the web is undocumented. Funnels shows its numbers below the bars, not above.

### Not covered in this run
Mobile widths, Safari, Firefox and Edge; Viewer, Editor and Reviewer roles; anything that changes data (marking, saving, uploads, On/Off switches, deleting); the Open in desktop app hand-off with a desktop app installed; Clarity's nothing-saved and CSV-only states.

---

## Step 1 — Today (GrowthHit)

| # | Check | Result |
|---|---|---|
| 1.1 | Title "Today", greeting "Good afternoon. Here is what needs your attention on GrowthHit.", date "Thursday, 10 Dec 2026" | ✅ |
| 1.2 | Tiles: Experiments 1 "1 draft · 0 running"; Issues found 13 "None high priority"; Audits done 1 "The newest is ready to read"; Data sources "–" + "Open in desktop app" | ✅ (web rule for Data sources tile) |
| 1.3 | Tiles link to #/experiments, #/issues, #/audits, #/data-sources | ✅ |
| 1.4 | Needs attention "2 things": Medium "1 draft experiment is not scheduled" / "No owner and no start date yet. Nothing is due this week." + Open Experiments; Low "Read the newest audit" + Open audit | ✅ order High→Medium→Low, count correct |
| 1.5 | Latest audit card: picture, title, "4 Dec · Score 74 · 13 issues", card + All audits link to Audits | ✅ (13 issues = Issues tile 13) |
| 1.6 | Data sources card: "What is connected is kept on your computer. Open CRO AI on your computer (the desktop app) to see it." + Manage | ✅ |
| 1.7 | Ask Claude card: "Claude answers in the desktop app, so the quick asks work there." + Open in desktop app; no quick asks | ✅ |
| 1.8 | Context and quick asks fold: "No goal yet. Set one on Goals." (→ #/goals), How we label data: Verified / Estimated / Unavailable / Example; no quick asks inside | ✅ |
| 1.9 | No "Connect …" attention rows on web | ✅ |
| 1.10 | Top-right button reads **"Run an audit in desktop app"** (guide: **Run an audit**, opens Audits). Web handoff is reasonable but neither Today page nor web-version table documents it | ⚠️ guide gap |
| 1.11 | An **Agents** card ("No agents are set up yet. Finish the setup of your website to get a team of agents." + Open Agents) sits between Needs attention and Latest audit. The guide lists Today's parts 1–8 and has no Agents card | ⚠️ guide out of date |
| 1.12 | **Open in desktop app / Run an audit in desktop app** on a PC without the desktop app: the cro-ai:// link fires (browser tool detached = external-protocol navigation) but **no "Install or update the desktop app, then press Open in desktop app again." note ever appears** (checked at 4 s and 6 s). The user sees nothing happen | ❌ |

## Step 2 — GA4 Dashboard

GrowthHit (nothing saved):

| # | Check | Result |
|---|---|---|
| 2.1 | "Live numbers need your Google sign-in, which stays on your computer." + Open in desktop app; "No saved numbers yet" + "No GA4 numbers are saved for this website yet. Open GA4 Dashboard in the desktop app once; …" | ✅ word for word |
| 2.2 | No Refresh, no Ask Claude how it is going, no Connect GA4 | ✅ |
| 2.3 | Filters fold: Location Show only/Leave out, 5 continents + 18 countries, Apply; 5 one-click; 18 fields; 12 conditions; Pick from my data; Add filter; 4 custom starters; Save to my account; Clear all | ✅ all counts match |
| 2.4 | Pick from my data → "Loading your data..." then "The list of values comes from Google Analytics. Live numbers and fresh reads come from the desktop app, where you are signed in to Google. You can still type a value." | ✅ |
| 2.5 | Mobile only → chip "Device is mobile", "(not saved yet)", "Not saved yet. These filters are for this visit only." | ✅ |
| 2.6 | With a filter on a website that has **nothing** saved, message switches to "No numbers were saved for these filters…" instead of the nothing-saved message | ⚠️ minor wording |
| 2.7 | Period buttons all disabled when nothing is saved; the guide says on the web every role can switch period | ⚠️ acceptable but undocumented |
| 2.8 | Placeholder icon shows a bare letter "C" above "No saved numbers yet" | ⚠️ cosmetic |

Brillmark (saved numbers):

| # | Check | Result |
|---|---|---|
| 2.9 | Header "30 Nov to 6 Dec · vs the week before", Last week filled, "Saved numbers, as of 7 Dec 2026, 10:49. They are what the desktop app last read from Google Analytics." + live-numbers line + Open in desktop app | ✅ |
| 2.10 | Cards Sessions / Active users / Conversions / Conversion rate with before + change tag; up green, down red; Bounce rate ↑ shown red (inverted) | ✅ |
| 2.11 | Visits bars, What stands out (Fix/Watch tags), In short (no "Read from Google Analytics at" on web), Copy summary, Where visits came from, Devices ("Mobile is 4.1% of sessions."), Conversions, Top pages + Landing pages with Download table (CSV) ×2, More numbers fold (Engagement rate, Avg engagement time, Bounce rate, New users, Visits each day, Conversions each day empty text), Filters, What Claude receives (get_analytics_report note + report) | ✅ |
| 2.12 | No Refresh / Ask Claude buttons | ✅ |
| 2.13 | **Last 28 days shows the week's data under a 28-day label**: header "30 Nov to 6 Dec · vs the 28 days before" (a 7-day range), numbers identical to the week (121 vs 72), bars still "23 to 29 Nov / 30 Nov to 6 Dec", Visits subtitle "Sessions in these 28 days against the 28 days before." | ❌ wrong data under the label |
| 2.14 | ‹ from Last 28 days → "No GA4 numbers are saved for this website yet…" (guide: "No numbers were saved for that 28 days.") | ❌ wrong message |
| 2.15 | **Dead end:** on any period with nothing saved (‹ from 28 days, or ‹ twice from Last week → "No numbers were saved for that week." ✅ text) **all four period buttons are disabled** — Last week / Last 28 days can't be pressed to jump back (guide: "Click Last week or Last 28 days to jump back to the latest"). Leaving and coming back keeps it stuck; only a full browser reload recovers (~16 s) | ❌ |
| 2.16 | ‹ from Last week to 23–29 Nov: "Saved numbers, as of 6 Dec 2026, 18:18", neither period filled | ✅ |
| 2.17 | ‹ tip "Show the week before"/"Show the 28 days before"; › tip "Disabled: you are already looking at the latest week" | ✅ |
| 2.18 | Date header disappears in every "No saved numbers" state | ⚠️ minor |

## Step 3 — Clarity Dashboard (Brillmark, saved numbers)

| # | Check | Result |
|---|---|---|
| 3.1 | Top: "Last 3 days, UTC · fetched 5 days ago"; "Refresh asks Clarity with a token that stays on your computer." + Open in desktop app | ✅ |
| 3.2 | No Days to read, Refresh, Ask Claude which pages frustrate visitors, Break the numbers down by fold, Pages card | ✅ desktop-only parts hidden |
| 3.3 | Overview cards Sessions 44, Bot sessions 29, Pages per session 7.5, Engagement time "106.8 s", Quick backs 30 | ✅ |
| 3.4 | Bar cards "Sessions by Browser" (Chrome 44 · 100%) and "Sessions by Channel" (Direct 31 · 70% …) | ✅ format "n · %" |
| 3.5 | What Claude receives: "…calls get_clarity_insights … never calls Clarity…" + exact data | ✅ |
| 3.6 | While loading, the subtitle reads **"Live from Microsoft Clarity"** on the web (guide: only before any numbers are saved; the web never has live numbers). Same as R1 finding | ❌ misleading copy |
| 3.7 | **Page tables missing although URL data is saved.** What Claude receives shows `"dimensions": ["URL","Browser","Channel"]` with per-URL rows, yet the screen says "Page-by-page numbers are not loaded yet, so problems on single pages cannot show here" and shows none of Pages with the most rage clicks / dead clicks / quick backs / Popular pages | ❌ |
| 3.8 | That sentence ends "(see Pages below)" but the Pages card is desktop-only and not on the web — the pointer leads nowhere | ❌ web copy |
| 3.9 | "Also saved from Clarity (DeadClickCount, ExcessiveScroll, RageClickCount, ScriptErrorCount, ErrorClickCount, ScrollDepth)" — raw API names; guide shows plain words ("average scroll depth, dead clicks, rage clicks") | ❌ copy |
| 3.10 | **More numbers** fold (Average scroll depth, Dead clicks, Rage clicks, Error clicks, Excessive scrolls, Script errors) is not shown, though those totals are saved; the guide does not mark it desktop-only | ❌ |
| 3.11 | Not tested: web "No saved Clarity numbers yet" state (GrowthHit), CSV-only state | — |

## Step 4 — Funnels (Brillmark, measured Main funnel)

| # | Check | Result |
|---|---|---|
| 4.1 | Chips "Main" (filled) + "+ Add a funnel"; periods Last 7 / 28 / 90 days (28 filled); "Claude finds test ideas in the desktop app." + Open in desktop app; no Get test ideas / Find my funnel buttons | ✅ desktop-only replaced |
| 4.2 | Sessions at each stage: "Bar length = share of the 195 who reached Session start"; Session start 195 100% → "↓ 85% leave · 165 sessions" → Viewed /about-us/ 30 15% → "↓ 100% leave · 30 sessions · biggest drop in main funnel" → Completed a key event 0 0% | ✅ |
| 4.3 | Overall conversion "0.0%" / "0 of 195 sessions reached Completed a key event"; Sessions lost 195 "between Session start and Completed a key event"; "Biggest drop in main funnel" −100% "Completed a key event · 30 sessions lost" | ✅ (guide says a zero step shows "0%"; screen shows "0.0%" — trivial) |
| 4.4 | The three numbers are shown **below** the bars; guide says "Three numbers above the bars" | ⚠️ layout vs guide |
| 4.5 | Funnel stage card opens on the biggest-drop stage with **Biggest drop** tag; Hypothesis ×2; "No test ideas saved for this page yet."; View related issues → #/issues?page=/about-us/ | ✅ |
| 4.6 | Click Session start → "195 sessions start here.", "Nothing to explain: no visitors were lost here." | ✅ |
| 4.7 | **Page pill is "Page /about-us/" on every stage** — Session start and Completed a key event too (only stage 2 is /about-us/). Guide: the picked stage's page, or "No page was saved with this funnel." | ❌ |
| 4.8 | The "…" menu on Sessions at each stage offers **Rename / Delete** for the measured Main funnel. Guide: a Main chip that only has GA4 numbers "has nothing to rename or delete" (true only when no Main funnel file was saved — could not tell which) | ⚠️ confirm |
| 4.9 | Last 7 days and Last 90 days are disabled with no tip; guide expects them clickable with "Nothing has been read for Last 90 days yet, so Last 28 days is shown." | ⚠️ |
| 4.10 | Customer journey and friction table: 6 columns, sortable, pager (Previous/Next), note "How each landing page's visits went…"; How page capture works fold | ✅ |

## Step 5 — Reports (Brillmark)

| # | Check | Result |
|---|---|---|
| 5.1 | "Reports", "Shareable summaries of your audits and experiments for Brillmark."; toolbar Filter / Sort / Group / Search / New report ▾; columns Report / Type / Created / Covers | ✅ |
| 5.2 | Rows: Weekly CRO summary (Experiments, 10 Dec 2026, "No experiment launched this week") + 4 page reports (Audit, "/pricing/: 10 findings, 5 ideas" …); newest first | ✅ |
| 5.3 | Quick asks replaced by "Claude makes page reports and PDFs in the desktop app." + Open in desktop app | ✅ |
| 5.4 | Tick a row → selection actions **Duplicate, Delete** only (no Export PDF) | ✅ web rule |
| 5.5 | New report ▾ offers **Weekly report** and **Custom report (Markdown)**. Guide: on the web only Weekly report; "Custom report (Markdown)" is not documented anywhere in the guide | ⚠️ guide gap / confirm intended |
| 5.6 | Report page: "‹ Reports / title", Audit tag, 5 Dec 2026, page, "14 findings, 7 ideas"; Copy summary as text → "Copied. Paste it into email or Slack."; "PDF export is in the desktop app." + Open in desktop app; Share link greyed "Coming soon"; Duplicate; Delete; locked frame (`sandbox="allow-same-origin"`) | ✅ |
| 5.7 | About on a page report reads **"Who can see it: CRO team, on this computer"** on the web — desktop wording ("this computer") not swapped for the web | ⚠️ web wording |
| 5.8 | Weekly CRO summary: tabs All / Summary / Experiments 0 / Next priorities 3; "Dec 4 to 10, 2026 · for marketing leadership"; "Built from this website's data"; Issues found 26, Experiments running 0 "None live", Conversion change "n/a" "Unavailable until GA4 is connected"; What changed "26 issues were found. No experiment has launched, …" | ✅ per guide (note: Brillmark does have saved GA4 numbers, yet the tile says GA4 is not connected — guide says this tile is always n/a, so wording is misleading) |
| 5.9 | Weekly summary also offers Duplicate / Delete — it is always a generated row; unclear what Delete does | ⚠️ confirm |

## Step 6 — Audits (Brillmark, 6 audits)

| # | Check | Result |
|---|---|---|
| 6.1 | Run an audit card on web: "Audits run in the desktop app. The audits you ran there are listed below." + "Start an audit in the desktop app." + Open in desktop app; no address box / Scope / Goal / Start audit | ✅ |
| 6.2 | History "6", Search audits, Show (All audits / Active / Archived), Sort (Newest first / Oldest first / Page, A to Z), "Audits shown: 6" | ✅ |
| 6.3 | Rows: score circle (86 green, 56 amber …), page path link, "brillmark.com · Latest" on newest, "Goal: …", date, "N issues" link, Open, Manage… | ✅ |
| 6.4 | Manage… on the web holds only **Archive, Delete** (no Re-run audit, Duplicate); no Retry anywhere | ✅ web rule |
| 6.5 | Search "pricing" → "Audits shown: 2"; "zzzz" → "No audit matches your search." / "Try other words, or change Show." | ✅ |
| 6.6 | Show Archived → "Nothing in the Archive." / "Archive an audit from its Manage menu to put it away. Restore brings it back." | ✅ |
| 6.7 | **Sort "Page, A to Z" is not alphabetical**: / (home page), **/contact-us**, /ai-website-optimization/, /case-studies-client-reviews/, /pricing/, /pricing/ (looks sorted by full address, not by the page path shown) | ❌ |
| 6.8 | "Latest" mark hidden when Sort ≠ Newest first | ✅ |
| 6.9 | How audits work fold on the web says "Paste an address … Start an audit and you can follow it here." and "**GA4 is not connected.** … **Connect GA4**" — desktop instructions on the web (you can't paste or start here), and the GA4 line contradicts GA4 Dashboard, which shows saved GA4 numbers for this same website (the web cannot see connections) | 🖥️ / ❌ copy |
| 6.10 | Audit page: "Claude and PDF export are in the desktop app." + Open in desktop app; no Export PDF, Find more issues, Make page report, Retry/Re-run/Duplicate/Stop | ✅ |
| 6.11 | **"Get test ideas with Claude" buttons are live on the web audit page** — 5 enabled buttons, one per issue ("No test idea for this issue yet. Get test ideas with Claude"). Guide: test-idea buttons on an audit are desktop only. Clicking one just opens the Ask Claude panel with "Claude answers in the desktop app." (dead end). Same as R1 finding — still not fixed | 🖥️ ❌ |
| 6.12 | Ask Claude panel opened that way shows the desktop line twice: "Claude answers in the desktop app." + Open in desktop app, then again "Claude answers in the desktop app. Press Open in desktop app to ask it there." | ⚠️ duplicate copy |
| 6.13 | Audit summary text says "**Audit score 100 of 100**" while the observations and History row say "**Score: 86 of 100**"; the summary also says "No analytics connected, so sessions are 0" for a site with saved GA4 numbers | ❌ data contradiction (R1 saw every audit scoring 100) |
| 6.14 | Observations say "Goal: Not sure yet" while the History row for the same audit says "Goal: No goal set" | ⚠️ |
| 6.15 | Desktop (1470×956) and phone (390×844) screenshots load | ✅ |
| 6.16 | "Mark fixed" / "Dismiss" present on issues (web allows marking issues) | ✅ (not pressed — read-only run) |

## Step 7 — Issues (Brillmark, 38 issues)

| # | Check | Result |
|---|---|---|
| 7.1 | Title row: Issues, Search issues box, **Add an idea → Open in desktop app** (owner may write) | ✅ |
| 7.2 | Line "Checking a page again and Claude's test ideas are in the desktop app." + Open in desktop app | ✅ |
| 7.3 | Filters Type (All types / Test / Quick win / Tracking), Evidence (All / Has evidence / Needs evidence), Page (All pages / / (Home) / Other pages), Status (All statuses / Not marked / Action items / Review later / Archived), Sort (Newest / Oldest / Idea score / Page A–Z) | ✅ |
| 7.4 | "Issues shown: 38"; Page = / (Home) → "Issues shown: 8 of 38"; Status = Action items → "Issues shown: 0 of 38" + "No issues match these choices." + Clear filters | ✅ |
| 7.5 | 38 = 8 (/) + 7 (/case-studies…) + 18 (/ai-website-optimization/) + 5 (/pricing/) = the audits' issue counts; Today tile "Issues found 38" | ✅ |
| 7.6 | Quick asks replaced by "Claude answers these in the desktop app." + Open in desktop app; Import ideas fold → Import ideas from CSV, Download idea template | ✅ |
| 7.7 | Card: picture "/ (Home) · desktop" (+ "Loading the picture..."), flag, "Idea score 52", Created 7 Dec 2026, Evidence, The idea "No test idea yet…", "Claude finds test ideas for this page in the desktop app." + Open in desktop app (instead of Get test ideas), See it in the audit (tooltip "Found in the page list of the audit · 7 Dec 2026"); no Open in Browser mode | ✅ |
| 7.8 | 🔴 **Cross-website data mix-up:** on **Brillmark**'s card "A page script failed to download" (/ (Home)), the picture is Brillmark's home page but the **Evidence is GrowthHit's home page**: "Line under the headline: "GrowthHit is a growth marketing agency built by operators…"", main button "BOOK A STRATEGY CALL", CTAs to form.typeform.com/to/yqpba9 and /neat-shopify-brand-growth-case-study. Evidence for "/" is being taken from the other website of the workspace | ❌ **Critical** |
| 7.9 | **Mark as… menu has no marks**: options are only Delete / Change type / Duplicate — **Action item, Review later, Archive are missing**, though the guide (Issues + web-version table) says marking works on the web and the Status filter offers those marks | ❌ |
| 7.10 | **Review row missing** (decision, Comment, Approve, Ask for changes) — guide: "Only in a cloud workspace" and listed under "Works on the web"; this is a cloud workspace | ❌ (or guide wrong) |
| 7.11 | Check again not in the menu | ✅ web rule |
| 7.12 | Layout: the list is collapsed one-line rows (flag · score · title · page · date · ▸) that open into the card; the guide only describes full cards | ⚠️ guide out of date |
| 7.13 | **High-priority count disagrees:** Today tile "38 · **4 high priority**" + High row "Review the 4 high-priority issues, starting with: 9-field Get Started form", but the Issues list flags only **2** cards HIGH PRIORITY, and the "9-field Get Started form" card on /ai-website-optimization/ is flagged WATCH in the list while the page view ("Already known on this page") tags it High | ❌ inconsistent counts/flags |
| 7.14 | Review issue (from Today) → #/issues?page=/ai-website-optimization/ with "Showing issues for /ai-website-optimization/ only. Show all pages" | ✅ |
| 7.15 | Today (Brillmark) shows a **"Tell Claude about your business · 19 questions · 2 answered · Continue / Not now"** box that the Today guide page does not mention | ⚠️ guide gap |

## Step 8 — Experiments (Brillmark, 5 drafts)

| # | Check | Result |
|---|---|---|
| 8.1 | Title bar: Experiments, Search experiments, New + ⌄ (tooltip "From a test idea", aria "New from a test idea") | ✅ |
| 8.2 | Count line "5 Draft · 0 Running · 0 Completed"; Status select All statuses / Draft / Running / Completed / Blocked / Archived; extra line "Experiments shown: 5" (not in guide, harmless) | ✅ |
| 8.3 | Cards: status chip Draft, "Medium priority", "– Unassigned", Manage… (Block / Archive), title, hypothesis (2 lines), Page, Main metric "Not set", Expected lift "Not estimated yet", Starts "Not scheduled", From issue "None linked", Open | ✅ |
| 8.4 | Status = Blocked → "No experiments match. Clear the search or pick All statuses." | ✅ |
| 8.5 | Search "pricing" → "Experiments shown: 1" (the /pricing/ card) | ✅ |
| 8.6 | No "Record the results with Claude" (no Completed experiment, so the Learnings line correctly does not show) | ✅ (web desktop-only line not reachable here) |
| 8.7 | Editor: "Experiment editor", Draft chip, save line **"Saved earlier."** (no "on this Mac") | ✅ web wording |
| 8.8 | Editor Brief: "3 of 7 sections complete", Preview / Edit, sections Goal / Audience / Problem and evidence / Hypothesis / Variations / Targeting and measurement / Risks and dependencies with Done / Needs input / Optional | ✅ |
| 8.9 | Idea coach "2 of 10 checks passed" with Missing/Check items; "Ask Claude about this experiment" → "Claude answers these in the desktop app." + Open in desktop app; Start from an idea starters shown | ✅ web rule |
| 8.10 | Profile note says "(**2 of 4** answers)" while Today says "Tell Claude about your business · **19 questions · 2 answered**" for the same website | ⚠️ inconsistent count |
| 8.11 | "From issue: None linked" on all 5 cards although their hypotheses clearly came from the audit issues (9-field form, small menu-bar button…) | ⚠️ link not kept |
| 8.12 | Editor took ~4 s on "Opening the experiment…" | ⚠️ slow |

## Step 9 — Data Sources (Brillmark)

| # | Check | Result |
|---|---|---|
| 9.1 | Title, "Where Claude reads your numbers from. Turn a source off to stop Claude using it.", Add data source, "1 of 5 sources connected · 1 turned on" | ✅ |
| 9.2 | Web note "Sources are connected in the desktop app. A button here opens the source's page, which shows what the desktop saved and offers Open in desktop app." | ✅ |
| 9.3 | Rows in order Website / Google Analytics 4 / Microsoft Clarity / Convert / Your own data, with sentence, pill, Last sync, Used by (Audits, Funnels · Today, GA4 Dashboard, Funnels · Clarity Dashboard · Experiments …), switch and button (Manage / Connect with Google / Add API token / Add API details / Upload file) | ✅ |
| 9.4 | GA4, Clarity, Convert read "Needs connection" on the web | ✅ per guide ("the web cannot see what the desktop connected") |
| 9.5 | **R1 bug re-test — Connect with Google** now opens `#/data-sources/ga4` (hash route) instead of the broken path URL `/data-sources/ga4#/` | ✅ **FIXED** |
| 9.6 | **GA4 page contradicts itself**: "Needs connection", "Connect GA4 to turn this source on.", yellow "Data quality warning: without GA4, funnels and conversion results stay unavailable…" **and** green "Saved in this workspace, encrypted. **Connected by Deepak Singh on 7 Dec 2026.** Everyone allowed to use data sources here uses this login; nobody needs to connect again." — plus GA4 Dashboard shows saved numbers for this site | ❌ contradictory |
| 9.7 | **GA4 page sections are empty**: choosing Configuration, Sync, Used by or Danger zone (real clicks; the radio does switch) always shows the same "Connecting Google Analytics 4 uses your Google sign-in, which stays in the desktop app." — no property, no sync info, no Used by list. Website and Clarity pages switch content correctly | ❌ |
| 9.8 | List: Clarity "Last sync: **Never**", GA4 "Last sync: **Never**" and the list warning "Connect Google Analytics 4, Microsoft Clarity or Convert so your numbers are real, not guesses." — while both dashboards show saved numbers (Clarity fetched 5 days ago, GA4 saved 7 Dec) | ❌ misleading on web (same as R1) |
| 9.9 | Clarity page: "Nothing is saved for this workspace yet. …" and Sync section "Last refreshed: Never" — but Clarity Dashboard shows saved numbers | ❌ |
| 9.10 | Clarity page web line "A Clarity API token is typed in the desktop app and saved encrypted in your workspace. You can still upload a Clarity CSV file below." + Open in desktop app; Days to read select disabled; Remove token disabled; Used by "Clarity Dashboard" | ✅ |
| 9.11 | **"Upload CSV instead" is hidden inside the closed "How to get a token" fold** — the line says "upload a Clarity CSV file below" but nothing is visible below until you open the token help | ⚠️ discoverability |
| 9.12 | Website page: Address https://brillmark.com, Last read 4 Dec 20:50, Pages found 5; "Reading your website again uses Claude, which runs in the desktop app." + Open in desktop app; Danger zone "Disconnecting the website is done in the desktop app."; Used by Audits, Funnels | ✅ |
| 9.13 | Add data source window: "Add a data source" / "Pick where your numbers live. You can turn a source off any time." + 5 sources (Website Connected · Manage …) + Cancel | ✅ |
| 9.14 | Data Sources list takes ~6–10 s on "Loading Data Sources..."; Add data source does nothing if pressed while loading | ⚠️ slow |
| 9.15 | Not touched: On/Off switches, uploads (would change workspace data) | — |

## Step 10 — Knowledge (Brillmark)

| # | Check | Result |
|---|---|---|
| 10.1 | Title row "Knowledge", Preview (no Edit on business-profile.md), New file | ✅ web: Business profile read-only |
| 10.2 | Explorer icons: New file ＋, New folder ▢, Collapse all ⌃, Export ⤓ ("Export Knowledge as a zip of markdown files"), "!" with tooltip "2 files · 1 lacks a short description", Search files | ✅ |
| 10.3 | Folders in order learnings ("Lessons you save from finished tests appear here.") / business / best-practices / past-experiments ("No files here yet.") / research (1: hello.md); business-profile.md at root; View Learnings › | ✅ |
| 10.4 | **Import button ⤒ "Import markdown files into Knowledge" is shown on the web** — guide: Import is desktop only, "the button is not shown" on the web | 🖥️ ❌ (not clicked — opens a file picker) |
| 10.5 | **"Paste or upload notes"** button + window: "Give Claude your notes in any shape … **Claude turns them into Knowledge files** … Nothing is saved until you press Save." with Choose a file (.txt, .md, .csv or .json) and **Turn into Knowledge files**. A Claude feature live on the web, and not in the guide at all | 🖥️ ⚠️ (not submitted) |
| 10.6 | Business profile preview: "What CRO AI knows about Brillmark…", Business name Brillmark, Website https://brillmark.com; status line "Claude reads the header (18 tokens) before the file (43 tokens)"; **Answer Claude's questions**; **Stop agents reading this file** | ✅ |
| 10.7 | Questions window: "2 of 19 answered", "2 of 4 required", 5 chapters (Business basics 2/4, Audience 0/2, Goals & conversions 0/4, Analytics & testing setup 0/5, Pages & seasonality 0/4 = 19), 4 required questions word-for-word, "Claude can fill these in from your website in the desktop app." + Open in desktop app (instead of Fill with Claude), Skip all, Next, Close | ✅ |
| 10.8 | Path line on the web says **"Saved on this Mac · Updated Dec 7 …"** (also on hello.md) — desktop wording; the guide itself admits it ("the path line still says Saved on this Mac") | ⚠️ known web wording |
| 10.9 | Opening hello.md shows tabs (business-profile.md ×, hello.md ×), Edit / Preview switch, path "research / hello.md" | ✅ (took ~3 s to open) |

Correction to 8.10: the editor's "(2 of 4 answers)" matches the questions window's "2 of 4 required" — the note counts required answers, Today counts all 19 questions. Only the wording differs ("answers" vs "required"). Downgraded to cosmetic.

## Step 11 — Agents (Brillmark)

| # | Check | Result |
|---|---|---|
| 11.1 | Title, Edit / Preview, New agent; tabs **Agents 9 · Skills 10 · Tools 108**; "Choose agents for Brillmark" (tooltip "Opens Settings, where you pick which agents and skills this website uses. Shared …") | ✅ (guide's test expects Agents 7 / Skills 8 — counts in the guide are out of date ⚠️) |
| 11.2 | Explorer: ＋ New agent, Collapse all, Search agents, folder "agents 9", 9 files each with green On dot; "9 agents · 9 on"; analyst.md opens first in Preview; status "15 mentions found, all available · header 122 tokens, body 28"; Switch off, Save (disabled until a change) | ✅ |
| 11.3 | Playground fold: "The Playground tries an agent on a safe copy with Claude, so it runs in the desktop app." + Open in desktop app | ✅ web rule |
| 11.4 | Tool servers fold: "Tool servers are the tools on your computer, so you connect them in the desktop app." + Open in desktop app | ✅ web rule |
| 11.5 | Skills tab: read-only list (@accessibility-review … "Built in · N agents"), no edit controls | ✅ web: skills read-only |
| 11.6 | **Today's Agents card says "No agents are set up yet. Finish the setup of your website to get a team of agents."** for Brillmark (and GrowthHit) while Agents shows 9 agents, all On | ❌ contradiction |
| 11.7 | The business-profile note ("Agents use the business profile. It is not finished…" + Finish the business profile) sits inside the Playground fold, not at the top of the screen as the guide says | ⚠️ |
| 11.8 | Not done: editing/saving an agent (would change workspace data) | — |

## Step 12 — Prompts & Instructions

| # | Check | Result |
|---|---|---|
| 12.1 | Whole screen replaced: "What Claude is told, word for word, and how each website's audit checks are set." + "The instructions Claude is given are shown in the desktop app." + Open in desktop app; no Audit checks card | ✅ word for word |

## Step 13 — Goals (Brillmark)

| # | Check | Result |
|---|---|---|
| 13.1 | Title row Goals, Search, Filter, Sort, Group, ···, Add conversion; table Conversion / Type / Tracking: Purchase (Primary, Unverified), Thank you page (Secondary, Unverified), Thank you calmeet (Secondary, Unverified); "Guardrails (none yet)" | ✅ |
| 13.2 | Open Purchase: Counts when "GA4 records the key event purchase", Event "purchase, counted once per visit", Event check "Not verified yet", Win rule / Compare by "Not set", Tracking source ga4; note "Events are marked verified only after a real submission was seen. Connect GA4 to check them and to see counts."; Edit conversion, **Verify event greyed**, Duplicate, Remove, Details | ✅ |
| 13.3 | Goals and conversions (Details): title "Purchase", pill "Event unverified", Verify event, Save conversion, Define this conversion (Name / Event name / Counts as), "Connect GA4 to check it fired in the last 7 days.", Actions for this goal (3 rows, Primary first, "Event: purchase · counts as the win"), Conversion details (Counted Once per visit, Current rate "Unavailable Connect GA4 to see it.", Test check …), Guardrails fold + "Add or change guardrails on Goals" | ✅ |
| 13.4 | Quick asks fold: "Claude answers these in the desktop app." + Open in desktop app | ✅ web rule |
| 13.5 | "Connect GA4 …" lines everywhere although GA4 numbers are saved for this site (same web-can't-see-connection issue as Data Sources) | ⚠️ |

## Step 14 — Settings

| # | Check | Result |
|---|---|---|
| 14.1 | Sections list: General, Appearance, Workspace, Approvals, Local agent, Data, Team, Roles, Learning loop, Reset | ✅ |
| 14.2 | Account: name, email, Role "Owner", Members "6 of 25 in My team · 1 invite waiting" + Manage members, Plan "Pro · you own 1 of 3 workspaces" + See plan, Sign out "Ends your sign-in in this browser. You sign in again to use the app." | ✅ web wording |
| 14.3 | Appearance: Theme "How the app looks in this browser" Light / Dark / System; Show the details panel; Compact layout | ✅ web wording |
| 14.4 | **Theme = Light is selected (`data-theme="light"`) but the app renders dark** (body rgb(27,28,30)) — same as R1 | ❌ still open |
| 14.5 | Approvals rows incl. "Publishing or sharing a report — Nothing leaves CRO AI without approval — Always on" | ✅ web wording |
| 14.6 | Local agent: "Claude runs in the desktop app, so its sign-in and the account it uses are checked and chosen there." + Open in desktop app | ✅ |
| 14.7 | Data: "Sync to cloud, Restore from cloud, backups, the tools address and diagnostics are in the desktop app: the desktop does the syncing." + Open in desktop app | ✅ |
| 14.8 | About settings → Your data: "Settings are stored in this browser. Do not put sensitive customer data where it is not needed." | ✅ web wording |
| 14.9 | Workspace: "Workspace theme — You can change the workspace theme in the desktop app for now." (read-only, no Open in desktop app button). Matches the Settings guide page; **contradicts the web-version table**, which lists Workspace theme under "Works on the web" | ⚠️ guide contradiction |
| 14.10 | Team: members with role selects, Remove, "Owner cannot be given by changing a role. Use Transfer ownership instead." (repeated under every member), Invite someone (Email, Role Admin/Editor/Reviewer/Viewer, Invite, "An invite waits for 7 days."), Waiting invites | ✅ (repeated hint is noisy ⚠️) |
| 14.11 | Roles: five default roles with counts (Owner 1, Admin 4, Editor 1, Reviewer 0, Viewer 0), Duplicate as custom role, What X can do / Who is X, Create a custom role, "No custom roles yet"; **no Try as this role, no description box** | ✅ web rule |
| 14.12 | Learning loop: "Each finished test teaches CRO AI…", factors with "No results yet · Not enough yet", Reset learning loop | ✅ |
| 14.13 | Reset fold: **Reset app** ("Clears saved settings and approvals. Your websites stay.") and **Reset business questions** ("Clears this website's business questions and answers…"). Guide's web table only mentions "Reset (settings in this browser)" — resetting the website's business answers from the web is not documented | ⚠️ (not pressed) |
| 14.14 | Setup block: "Website setup: 4 of 5 done." + Open the checklist; "Agent setup … Open agent setup" — not in the guide's Settings sections | ⚠️ guide gap |

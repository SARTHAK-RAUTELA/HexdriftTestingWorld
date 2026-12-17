# CRO AI — Desktop app vs Web version

Compiled 2026-12-10 from the in-app User guide (`cro-ai-help-guide.md` in this folder): the
"Desktop app and web version" page (`#/help/web-version`) plus the "Desktop and web" section of
every other guide page, the Glossary and the FAQ. Quoted lines are the exact words the app shows.

---

## 1. In short

| | Desktop app (Mac) | Web version (browser tab) |
|---|---|---|
| What it is | CRO AI installed on the computer; keeps the workspace's files in a folder there | A browser tab at the team's web address; reads and writes the **cloud copy** |
| Where its data comes from | Its own folder + live reads from Google Analytics, Clarity, Convert, websites | Only what a desktop app copied up with **Sync to cloud** |
| Claude | Runs here (own Claude sign-in) | Never. Shows "Claude answers in the desktop app." |
| Audits / opening web pages | Yes (hidden browser, desktop + phone pictures) | No |
| GA4 / Clarity numbers | Live | **Saved numbers** only ("Saved numbers, as of <day, time>") |
| Sync, backups, diagnostics | Yes | No |
| Read everything | Yes | Yes (every role has **See websites**) |
| Edit ideas, experiments, notes, goals, agents, funnels | Yes | Yes (same role rules; cloud refuses a Viewer) |
| Sign-in | Browser sign-in page, app waits | Google sign-in in a popup |
| Sidebar bottom line | Claude status button (Ready / Not found / Checking) → opens Connect AI | Plain text "Claude runs in the desktop app" (not a button) |
| **Open in desktop app** button | Never appears anywhere | Shown wherever the desktop is needed |

**The rule:** the web reads and edits the synced files; the desktop runs Claude, audits, live data
reads, syncing, backups and diagnostics.

---

## 2. Features the desktop app has that the web version does NOT have

Grouped by why they are desktop-only. On the web each one is replaced by a grey line + **Open in desktop app** (or simply hidden, where noted).

### 2.1 Anything that needs Claude
| Feature | Screen | What the web shows instead |
|---|---|---|
| Ask Claude chat (message box, page context card, ideas, Past chats, New chat) | Ask Claude panel | "Claude answers in the desktop app." — no box to type in; context/ideas/past chats hidden |
| Quick asks | Today | "Claude answers in the desktop app, so the quick asks work there." |
| Quick asks in "Context and quick asks" | Today | Hidden |
| Ask Claude how it is going | GA4 Dashboard | Hidden |
| Ask Claude which pages frustrate visitors | Clarity Dashboard | Hidden |
| Find my funnel (from the website) | Funnels | "Claude finds your funnel from the website in the desktop app." |
| Get test ideas on a stage | Funnels | "Claude finds test ideas in the desktop app." |
| Get test ideas, Find more issues, Make page report (from an audit) | Audits | "Claude and PDF export are in the desktop app." |
| Get test ideas on a card, the two quick asks | Issues | "Claude finds test ideas for this page in the desktop app." / "Claude answers these in the desktop app." |
| Add an idea | Issues | **Open in desktop app** (only for roles that may write ideas; others see the locked button) |
| Check again (re-check a page) | Issues | Not in the Mark as menu; "Checking a page again and Claude's test ideas are in the desktop app." |
| Idea coach questions to Claude | Experiment editor | "Claude answers these in the desktop app." |
| Record the results with Claude | Experiments | "Claude records results in the desktop app, where it can ask you about the numbers." |
| Add lesson | Learnings | "Adding a lesson works in the desktop app, where Claude can ask you about it and save it." |
| Page report from an audit, report quick asks | Reports | Only **Weekly report** in New report; "Claude makes page reports and PDFs in the desktop app." |
| Quick asks on the conversions page | Goals | "Claude answers these in the desktop app." |
| Changing the Business profile with Claude | Knowledge | "Claude asks these questions, and the Business profile is changed, in the desktop app." (for roles that may not set up websites) |
| Fill with Claude (business profile questions) | Getting started / Knowledge | "Claude can fill these in from your website in the desktop app." |
| Reviewing Claude's suggestions (Website setup screen) | Websites | "Claude's suggestions are reviewed in the desktop app." |
| Read again (re-read the website) | Data Sources | "Reading your website again uses Claude, which runs in the desktop app." |
| Playground (try an agent on a safe copy) | Agents | "The Playground tries an agent on a safe copy with Claude, so it runs in the desktop app." |
| Answering a task's approval | Agents | Not on the web |
| Prompts & Instructions — the **whole screen** (instructions list + editing, Audit checks card) | Prompts | "The instructions Claude is given are shown in the desktop app." |
| Claude connection: Connect AI dialog, account list, Local agent card | Settings / Sidebar | "Claude runs in the desktop app, so its sign-in and the account it uses are checked and chosen there." |
| Claude Code **Terminal** button (Owner/Admin) | Ask Claude panel | Not shown |
| **Voice Agent** (settings, microphone, voice bar, Hold to talk) | Profile / Ask Claude | "Voice settings and the microphone work in the desktop app." — no voice bar, never asks for the mic |

### 2.2 Audits (opening real web pages)
| Feature | What the web shows instead |
|---|---|
| Start an audit (Run an audit card) | "Audits run in the desktop app. The audits you ran there are listed below." / "Start an audit in the desktop app." |
| Stop, Retry, Re-run audit, Duplicate | Not shown |
| First home-page audit that starts by itself for a new website | Never starts |
| Open in Browser mode (Issues) | Not shown — the web has no Browser mode |
| Empty History text | "Audits are started in the desktop app. They show here once they are synced." |

### 2.3 Live data reads and connecting sources
| Feature | Screen | What the web shows instead |
|---|---|---|
| Live GA4 numbers, **Refresh** | GA4 Dashboard | "Live numbers need your Google sign-in, which stays on your computer." No Refresh; "In short" has no "Read from Google Analytics at" time |
| **Pick from my data** live value list | GA4 Dashboard | "The list of values comes from Google Analytics. … You can still type a value." |
| Clarity **Refresh**, Days to read | Clarity Dashboard | "Refresh asks Clarity with a token that stays on your computer." |
| Break the numbers down by, Pages card | Clarity Dashboard | Hidden |
| Connect Google Analytics 4 (Google sign-in) | Data Sources | "Connecting Google Analytics 4 uses your Google sign-in, which stays in the desktop app." |
| Type / save Clarity API token | Data Sources | "A Clarity API token is typed in the desktop app and saved encrypted in your workspace. You can still upload a Clarity CSV file below." |
| Type Convert key | Data Sources | "A Convert key is typed in the desktop app and saved encrypted in your workspace." |
| Disconnect the website | Data Sources | "Disconnecting the website is done in the desktop app." |
| Seeing what is connected | Data Sources / Today | Cards read **"Needs connection"**; Today's card: "What is connected is kept on your computer. Open CRO AI on your computer (the desktop app) to see it."; Data sources tile shows "–" |
| "Connect …" attention rows | Today | Never shown |
| Refresh numbers on a launched test, Link Convert test | Experiments / Learnings | Buttons hidden; "Refreshing the numbers reads GA4 in the desktop app." |
| Conversions from GA4 key events | Goals | "Not confirmed in code yet" for the web |

### 2.4 Adding websites
| Feature | What the web shows instead |
|---|---|
| Add website (Website menu and Websites page) | "Adding a website happens in the desktop app." |
| Quick start box (add website + first audit) | "Adding a website and starting its audit happens in the desktop app." |

### 2.5 Files, PDFs, folders
| Feature | Screen | What the web shows instead |
|---|---|---|
| Export PDF, open a PDF | Audits | "Claude and PDF export are in the desktop app." |
| Export PDF, Open PDF, Show in folder | Reports | "PDF export is in the desktop app."; Export PDF not in table selection actions |
| Import notes | Knowledge | Button not shown |
| Show the folder / Show in folder for unreadable files | Knowledge | "Fix these files in the desktop app." |
| Editing the Business profile file like a note | Knowledge | Read-only on the web |
| Export | Knowledge | Works, but as a browser download instead of a Save dialog |

### 2.6 Sync, backups, diagnostics, local tools
| Feature | What the web shows instead |
|---|---|
| Settings > Data card: Sync to cloud, Sync automatically, Restore from cloud, backups, tools address, diagnostics | "Sync to cloud, Restore from cloud, backups, the tools address and diagnostics are in the desktop app: the desktop does the syncing." |
| Backups list / restore | None — backups never reach the cloud |
| Tool servers (MCP tools on the computer) | "Tool servers are the tools on your computer, so you connect them in the desktop app." |

### 2.7 Team / roles extras
| Feature | Web |
|---|---|
| **Try as this role** | Not shown |
| Role description box | Not shown (the cloud keeps only name + permissions) |
| Giving a custom role from the Team section | "Not on the web yet" |
| Role from the team file on this computer (no sign-in) | No |
| Workspace theme — changing it | Read-only: "You can change the workspace theme in the desktop app for now." |
| Skills (Agents) | Read-only on the web |

---

## 3. What works on BOTH (web can read and change)

| Screen | Works on the web |
|---|---|
| Sign-in | Google popup, pick a workspace, accept an invite |
| Today | Tiles, What needs your attention, Latest audit (picture or "Picture not synced") |
| GA4 Dashboard | Saved numbers for periods/weeks/filters the desktop already read; saving filters (editor+); saved filters follow your account |
| Clarity Dashboard | Saved numbers, cards, tables, What Claude receives; **Upload a Clarity CSV** |
| Funnels | Measured + planned funnels, journey table, periods; add, rename, delete a planned funnel |
| Audits | History, search, Show, Sort, Open; one audit, scope counts, pages; Copy summary; Archive (Put away), Restore (Bring back), Delete; mark an issue fixed / dismissed / open; screenshots when synced |
| Issues | Cards, search, filters, sort; Mark as (Action item, Review later, Archive); change page type; Duplicate; Delete; discard ideas; Import ideas from CSV; Review row |
| Experiments + editor | Board and table, search, filter, Manage; make, edit, move, copy, delete; Idea coach checks, starters; launched tests list |
| Learnings | Table, search, filter, lesson pages, win rate; Remove from Knowledge (keep away from agents), Put it back, Duplicate, Delete |
| Reports | Table, weekly summary, report page, Copy, Duplicate, Delete; New report > **Weekly report** |
| Data Sources | List, pages, status, facts; turn a source On/Off; Clarity click-file upload; Your own data upload; "Saved in this workspace, encrypted" line |
| Knowledge | Read, search, Preview; New file, Edit, Save, folders, choose which agents read a note; Export (download) |
| Agents | Explorer, editor, Skills (read-only), Tools tabs; New, Save, Switch on/off, Reset, Delete (owner/admin) |
| Goals | Goals and guardrails: list, add, edit, duplicate, delete |
| Settings | Account, Appearance, Approvals (kept in this browser), Team, Roles (no Try as / description), Learning loop, Reset (this browser's settings) |
| Profile window | Name, email, role, Claude sign-in label |
| Business profile questions | Questions, answers, Skip all, Finish, Start again (no Fill with Claude) |
| Websites | Website menu search + switch; Websites page Open, Archive, Restore (editor+); Setup checklist |
| Workspaces & plans | Workspace switcher, Plan page (Claude card "Checked in the desktop app"), plan-limit, Ask to create, Create, Accept invite, Waiting for access |
| Super-user console | Identical on both (both talk only to the server); Platform group in Sidebar for a Super-user |

---

## 4. Only on the web (not in the desktop app)

| Feature | Desktop instead |
|---|---|
| **"You are invited"** full page with Accept / Decline (person in no workspace yet) | Highest invite is accepted for you; invites show in Settings > Team |
| **"Choose a workspace"** page when in several workspaces and none picked (asked once per browser) | Opens one for you (the last one) |
| **Open in desktop app** button + its notes ("Pick a workspace first…", "Could not make the link…", "Install or update the desktop app…") | Never shown |
| Grey placeholder in the workspace switcher while loading | — |

---

## 5. Same feature, different behaviour

| Topic | Desktop app | Web version |
|---|---|---|
| GA4 / Clarity numbers | Live | Saved snapshot; missing periods/filters show "No numbers were saved for that week." etc.; never-read site: "No GA4 numbers are saved for this website yet…" |
| Clarity refreshes left today | Counted | Read from the synced file |
| Today re-read | When saved data changes, every 60 s and on focus | On focus only |
| Funnels re-read | Every 4 s | Never automatically — reload the screen |
| Experiment editor reads Claude's changes | Every 4 s | Only on window focus |
| Goals re-read while empty | Every 4 s | Only on window focus |
| Knowledge re-read | When a note changes + every 60 s | Only on focus |
| Super-user console refresh | Every minute and on focus | Every minute (polling) |
| Web cache | — | Keeps cloud answers ~30 s; within 30 s of returning to the tab it does not re-read; own changes show at once. Holds no tokens/secrets; emptied when a different person signs in |
| Where per-device settings live (Appearance, Approvals, fold state, remembered period, chosen website) | On this computer | In this browser, for the signed-in person (never the cloud) |
| Switching workspace | App restarts on the other workspace's folder | Page reloads |
| Sign out | Websites and settings stay on the computer | They stay saved in the workspace |
| Knowledge export | Save dialog | Browser download |
| Without cloud sign-in | Super-user console says "The server is not connected in this window yet." | Not reachable — web always needs sign-in |
| Large files | — | Picture/file over 27,000 KB is never synced: "The desktop picture of this audit is not in the cloud, so it is not shown here. See it in the desktop app." |
| Website added on desktop but not yet synced | Shown | "The file of "shop" is listed but has not reached the cloud. Press Sync to cloud on the computer that has it." |

**Wording changes on the web**

| Desktop words | Web words |
|---|---|
| How the app looks on this Mac | How the app looks in this browser |
| Ends your sign-in on this computer. You sign in again to use the app. | Ends your sign-in in this browser. You sign in again to use the app. |
| You will see the sign-in page. Your websites and settings stay on this computer. | You will see the sign-in page. Your websites and settings stay saved in your workspace. |
| Nothing leaves this Mac without approval | Nothing leaves CRO AI without approval |
| Settings are stored on this Mac. … | Settings are stored in this browser. … |
| Experiment save line "… on this Mac" | No "on this Mac" |

---

## 6. The "Open in desktop app" hand-off

- Makes a link `cro-ai://open?workspace=<id>&website=<id>&screen=<screen>` — it only says **where** to look, never carries a command. The desktop opens that website + screen and **starts nothing** (no audit, chat or task).
- **Screens a link may open (12):** Today, GA4, Clarity, Funnels, Audits, Issues, Experiments, Data Sources, Knowledge, Agents, Goals, Websites. Anything else (Settings, Reports, Prompts…) opens **Today**.
- No answer within **~2.5 s** → web shows "Install or update the desktop app, then press Open in desktop app again."
- Desktop refuses (note at top of window + **Dismiss**): empty / >600 chars; not a link; wrong scheme / not `open` / user, password, port, path or `#`; extra field like `run=1`; a field twice; screen not on the list; no workspace; bad workspace/website id; nobody signed in; different workspace; website not on this computer; website could not be opened.
- Links handled one at a time; a link during start-up waits for sign-in; second launch brings the window forward. Only a packaged app registers `cro-ai://` (not `npm start` / test runs).
- Shown to everyone on the web, except: Issues **Add an idea** becomes the button only for roles that may write; Funnels top-ideas button needs the right to ask.

---

## 7. Known gaps listed by the guide (web)

- Not on the web yet: where an idea came from (its audit or note), lesson scores in idea order, what is connected on Data Sources, giving a custom role from Team, role description, saved Clarity lines of a page on an audit.
- Sync to cloud never deletes — an old computer can send back archived/deleted items.
- Two browsers saving the same file in the same second: last save wins (Knowledge notes have a revision check).
- The web rewrites the cloud's file list without a lock; a Sync running at the same moment can undo a web save.
- Websites whose knowledge notes are in the old single-file form show no notes on the web until a computer migrates and syncs.
- Websites whose agents were never opened on a computer since the old agent format show the built-in agents on the web.
- Not confirmed in code: how the Claude terminal and past chats look on the web (the web answers the past-chats list, but the panel shows only the Open in desktop app line).

---

## 8. QA notes — inconsistencies inside the guide itself

1. **Workspace theme:** the web-version screen table lists "Workspace theme" under *Works on the web*, but the Settings page says web is read-only ("You can change the workspace theme in the desktop app for now."). R1 web QA (2026-12-09) saw the desktop-only wording on web — that matches the Settings page, not the summary table.
2. **Audit test-idea buttons:** guide says "Get test ideas" on an audit is desktop-only; R1 web QA found "Get test ideas with Claude" buttons live on web → bug per spec.
3. **Business profile on the web:** web-version table puts "Changing the Business profile with Claude" under desktop-only, while Knowledge says **Answer Claude's questions** still opens the questions window on the web for roles that may set up websites (only Fill with Claude is desktop-only).
4. **Reports via link:** Reports is not a link screen, so Open in desktop app from Reports lands on Today — documented as a known gap, not a bug.
5. **Goals "conversions from GA4 key events"** on web is marked "Not confirmed in code yet" — needs a decision.

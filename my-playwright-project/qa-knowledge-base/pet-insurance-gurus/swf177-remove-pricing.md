# SWF177 (exp 100053185) — Pet Insurance Gurus "Remove Pricing"

**Test date:** 2026-11-27 · **Browsers:** Chrome Desktop, Safari Desktop (WebKit), Pixel 5, iPhone 12 (WebKit), iPad Gen 7
**Force URLs:** `?cro_mode=qa&_conv_eforce=100053185.1000258160` (control) / `…161` V1 / `…162` V2 / `…163` V3
**URLs:** `/`, `/home/`, `/comparison/`, `/compare/` · all users
**Code:** V1 `local_testing/Local2/variation/vB.js|css`, V2 `v2.js|css`, V3 `va3.js|css` (all labelled `cre-t-177`, dated 2026-11-27). v2.css == va3.css (CRLF only).
**Report:** [swf177-remove-pricing-qa-report.html](swf177-remove-pricing-qa-report.html) · artifact https://claude.ai/artifact/P3VMZqpLGGCwSph99U3e8o
**Spec:** `testing/swf177-remove-pricing.spec.js` · recon/probes: `testing/swf177-recon/` · results `swf177-results/`, shots `swf177-screenshots/`

## Brief (ticket sheet + wireframe `Group 1.png`)
| | Control | V1 | V2 | V3 |
|---|---|---|---|---|
| #1 | Lemonade 9.6 | **Spot** 9.6 | Lemonade 9.6 | **Spot** 9.6 |
| Listing design | current (prices) | current (prices) | non-pricing (Figma) | non-pricing (Figma) |
| #1 copy/prices/tracking | current | Spot copy (from live /comparison/) | current | Spot copy |
| Yellow bar #1 | current | Spot Visa bar (staging /comparison/) | current | Spot Visa bar |
Rows 2–10 identical in all arms: ASPCA 8.7, Fetch 8.4, Embrace 8.5, Pumpkin 8.1, Figo 7.4, Trupanion 6.9 Good, Liberty Mutual 5.1, Odie 4.8, AKC 4.3. All arms: #1 also in Best Overall, hide filters, disable exit modal.
Wireframe V2/V3 desktop: cost info removed, **bullet column wider**, score moved to right column above VIEW PLANS, score+button+microcopy vertically centred. Mobile: logo+score row, then the first desktop bullet as centred copy (editable), VIEW PLANS, guarantee, yellow bar.
Tinyurls: `2ped7xmu` → live `/comparison/`, `3yaww965` → `stg-petinsurancepluginupdate-staging.kinsta.cloud/comparison/`. Native Spot there: link `go.petinsurancegurus.com/9W598/548B3D/`, $28.79 base ($24.90 after CRE-T-143), 90%, **$10,000** annual benefit, Visa bar — the code's hardcoded copy matches, except the benefit is never written.

## Findings (round 1)
| ID | Sev | Summary |
|---|---|---|
| BUG-01 | High | V1: Spot card (and Best Overall) shows **Lemonade's Annual Benefit $20,000** on `/`, `/home/`, `/compare/` every load, and usually **Lemonade's price $20.28/mo** (also on mobile, where it's the biggest text). Code writes the CRE-T-143 spans once, then `if (map.spot) return` skips every later pass, so CRE-T-143 re-writing its spans wins; benefit column is never touched. Native Spot = $24.90 / $10,000. |
| BUG-02 | High | Goals: per-partner Convert goals exist for Lemonade (100034512 + 100034513; Best Overall on /comparison/ fires 514) and ASPCA (100034516) but **no Spot goal** — V1/V3 #1 and Best Overall Spot clicks fire only the generic 100034508/509 (CTA) / 510 (logo). Even native Spot on control /comparison/ has no partner goal. Affiliate attribution itself is fine: site handler rewrites Spot href to `548B3D/?sub1=%2F&sub5=null&sub3=<exps>&sub4=<vars>` incl. 100053185/…161/…163. |
| BUG-03 | High | Intermittent: variation not applied on `/` in ~15–30% of loads (V1 1/12, V2 4/19, V3 2/14) → V1/V3 Lemonade stays #1 with old ratings, V2 desktop has **no score at all** (native hidden by CSS, clone missing). Root cause: the init auto-clicks Show More / Show Less; each click re-renders the whole `.plan-repeater` (new nodes), and the code only re-applies inside its 15s interval + verify at 0.4/1/1.8s. No MutationObserver. |
| BUG-06 | High | V1 only (intermittent: Chrome 2/7 tries, also Pixel 5 + Safari desktop): after a user clicks **Show More**, #8 Liberty Mutual shows **6.4 Good** and #9 Odie **5.9 Average** (sheet 5.1 / 4.8). The click re-renders the list with native ratings; V1's `isEverythingCorrect()` checks order, Spot, plan numbers and Best Overall but not rating text, so it never re-runs. V2/V3 escape only because the missing score clones force a full pass. |
| BUG-04 | Med | Control arm has no code and doesn't match the sheet's "Control (currently hardcoded)": Fetch 8.5 / Embrace 8.4 / Trupanion 6.8 vs sheet 8.4 / 8.5 / 6.9; `/comparison/` control = Spot #1, Pumpkin #4, Embrace #5, Liberty 6.4, Odie 5.9. Control vs variations differ in more than pricing; on /comparison/ control #1 == V1 #1. |
| BUG-05 | Med | V2/V3 desktop: bullet column **not widened** (372px at 1440, 275px at 1024 — identical to control); left column stays 476px with a 240px logo → ~230px blank gap. Wireframe: "Make bullet copy element wider". |
| Q-01 | — | "Disable exit modal": no exit modal appears on any arm/page after an exit-intent trigger; `.exit-modal` (the CSS hide rule) matches nothing on the site. Which modal is meant? |
| LOW-01 | Low | All three CSS files are reused scratch files: duplicated header + ~500 lines of leftover cre-t-164 rules; V1 CSS also carries V2/V3-only rules. Harmless today (guarded by `body.cre-t-164-default`), but should be stripped. |
| NOTE | — | Pre-existing (not SWF177): control /comparison/ Spot shows $24.90 in #1 but $28.79 in Best Overall (CRE-T-143 doesn't discount that card). iPad (810px) uses the desktop layout with logo above bullets. |

## Gotchas learned
- **Show More/Less on this site rebuilds the whole listing** (`.plan-repeater` and every card get new nodes). Any test that mutates cards must re-apply via MutationObserver, not a time-boxed interval.
- Only 7 cards are in the DOM while collapsed on `/`, `/home/`, `/compare/`; #8–#10 exist only after Show More. `/comparison/` keeps all 10.
- Convert goal IDs are readable from `metrics.convertexperiments.com/v1/track/...` POST bodies (`"goalId"`). Wait ≥8s after the click — a 3s wait sometimes misses the batch.
- Git Bash rewrites a bare `/` CLI arg into a Windows path — `export MSYS_NO_PATHCONV=1` before node probes that take a URL path.

## Results (2026-11-27, conclusive variation checks passed)
Chrome desktop 11/15 · Safari desktop 5/9 · iPad 4/6 · Pixel 5 10/15 · iPhone 12 5/7 (+ re-run) = **35/52, NOT READY**. Control fails by design (BUG-04).
Inconclusive: WebKit 60s `.plan-box` timeouts (Safari 3, iPhone 12 4 after re-run, iPad 4); `/comparison/` #8–10 "rating empty" on iPad/WebKit = cards inside the collapsed Show More area (same in control) → test artifact.

## Round 2 — 2026-11-30 (same force-preview links `?cro_mode=qa&_conv_eforce=100053185.<var>`)
Dev republished; deployed V1 now writes Spot $24.90 + $10,000, rating text added to `isEverythingCorrect()`, init no longer auto-clicks Show More (250ms pass for 15s + verify on native Show More click). Still no MutationObserver. **Local vB.js/v2.js/va3.js are stale** — deployed code extracted to `testing/swf177-recon/out/r2-v1-js.txt` (`bundlecheck.js` + `extract.js`).
| ID | R2 status |
|---|---|
| BUG-01 | **FIXED** (Chrome all 4 pages) |
| BUG-02 | **OPEN** — Spot #1/logo/Best Overall still fire only 508/509/510; new goals 100035145/146/147 (code_trigger) attached but fired on none of the tested clicks |
| BUG-03 | **FIXED** — failprobe 24/24 OK on `/` (V1/V2/V3 × 8), V2 score clone always present |
| BUG-04 | unchanged (control) |
| BUG-05 | **OPEN** — desc column 372px @1440 / 275px @1024, same as control |
| BUG-06 | **FIXED** on Chrome (V1 Show More test pass) |
Chrome Desktop **15/15** variation checks. Safari desktop partial (killed at 10/20, memory): V1 /home/ pass; V1 / and /compare/ = WebKit 60s `.plan-box` timeout (inconclusive); V1 /comparison/ #8–10 empty rating = known collapsed-area artifact. Pixel 5 / iPhone 12 / iPad **not run**. Results in `swf177-results/r2/`.

## Client feedback — 2026-12-01 (4 Screencast shots, "not ready for review")
All 4 points re-checked live on V2 (`…162`) with `testing/swf177-recon/feedback-r3.js` + `fb-card3.js` (shots `out/fb-*`). All valid:
| # | Client point | Live finding | Did our QA catch it? |
|---|---|---|---|
| 1 | Reduce gap between quote box and #1 | 40px desktop / 31px mobile, same as control; filters hidden but spacing not tightened | No — only asserted `filtersVisible=false` |
| 2 | Card: empty white space, score not centred on button, button not wider | Logo stays top-left in a 476px column, ~236px blank before 372px bullets (same as control); button 210px (control width) | **Partly** — BUG-05 (R1+R2, Med) = white space / column; button width + score/button alignment never checked |
| 3 | Score + button block not vertically centred | Card #3 Fetch @1440: 55px above vs 36px below the group; client's width shows it top-aligned | No — the brief said "vertically centred" but the spec only asserted `scoreAboveCta` |
| 4 | More margin (mobile, logo → copy) | ~12px between logo row and copy | No — mobile checked copy text only; R2 mobile not run |
**Lesson:** for any layout/"design" ticket, every wireframe note needs a geometry assertion (gaps, centring offsets, widths vs control) plus a side-by-side screenshot against the wireframe at 1440/1024/390. Text-only/data checks ≠ design QA. The SWF177 wireframe is NOT on disk (`Downloads/Group 1 (1).png` is SWF178 Travel Gurus) — get it again before the retest.
**Wireframe found:** `Downloads/Group 1.png` (no "(1)"). Notes: "Make bullet copy element wider", "Move reviews badge here. Vertically centre the reviews badge, button and microcopy block", "Remove all the cost information", mobile "Replace all the cost elements with the copy from the first bullet point".
Measured against it (`fb-align.js`, `fb-shot1536.js`): bullets wireframe ≈40% of card vs live 33% (372/1120px); left logo column ≈20% vs live ≈45% (≈236px blank); button ≈25% of card (≈280px) vs live 210px; score centred over button OK (0px at 1280/1366, by eye at 1536); group not centred: Fetch card 52px above / 35px below @1536, card 1 @1920 79/97. Gap quote → #1 ≈80px @1536 (native, same as control; the wireframe stacks cards tightly). Mobile logo→copy ≈12px vs ≈25–30px in the wireframe.

## Live check — 2026-12-04 (client: "Spot flashes #1 then Lemonade, even with convert_optout=1; Spot conversions ~2 vs ~10/day")
Probes: `testing/swf177-recon/spotprobe.js` (timeline + DOM-move stack traces, 4 modes), `spotprobe2.js` (final order/arm, plugin XHR), `clickprobe.js`, `goalprobe2.js`. Outputs `out/spotprobe-comparison.json`, `out/spotprobe2-comparison.json`, `out/plugin-data-0.txt`.
- **Root cause of the flash is NOT Convert.** `/comparison/` is two-stage: the server HTML (cached AND `?convert_optout=1` uncached) still has **Spot #1**; then the site's React plugin `insurance-finder-plugin13/react-dist/assets/index.js` (`#insurance-finder-react-js`) fetches `/wp-json/insurance-finder/v1/options?path=/comparison/` and re-renders the list at ~1.8s. That payload's `initialQuotes` = Lemonade 9.6, ASPCA, Fetch, Embrace, Pumpkin, Figo, Trupanion, Liberty, Odie, AKC — **Spot isn't in it at all**. Stack traces of the Lemonade move point only at the plugin bundle; with opt-out no `_conv_v` is set and no Convert code runs.
- **This changed after 2026-12-01 17:21 IST** — our control `/comparison/` screenshot then (`swf177-screenshots/chrome-desktop/control-comparison-card1.png`) settled on Spot #1 $24.90 + Visa bar (that was BUG-04). Likely someone edited the plugin's /comparison/ list to match the sheet's "control = Lemonade".
- **Impact = the conversion drop:** control + V2 on `/comparison/` (≈50% of its traffic) now have **no Spot link anywhere**; before, 100% of /comparison/ saw Spot #1. `/`, `/home/`, `/compare/` control are also Lemonade-first with no Spot (same as before).
- V1/V3 OK on all 4 pages: Spot #1 + Best Overall; brief Spot→Lemonade→Spot flicker (~100ms) when the plugin re-renders.
- **Tracking OK:** Spot outbound = `9W598/548B3D/?sub1=%2Fcomparison%2F&sub5=null&sub3=<exps incl 100053185>&sub4=<vars incl …161/…163>` — same shape as Lemonade (`GTSC3`). Convert goals on Spot clicks: 100034508 + 509 (CTA) / 510 (logo) **+ new Spot goals 100038549 + 100038551** → BUG-02 FIXED. Lemonade = 512+513, ASPCA = 516.
- No quote form is reachable (filters hidden in all arms), so no quotes-endpoint re-render path.
- Other experiments bucketed on the page: 100052609, 100053048, 100053197 (+ body classes cre-t-144, cre-t-167).
- **`/`, `/home/`, `/compare/` (checked 2026-12-04, opt-out query + opt-out cookie):** server HTML #1 = Lemonade and plugin #1 = Lemonade → **no Spot flash, no Spot on the page** (same as R1–R3, never had Spot natively). Not part of the drop. Minor: HTML rows 3–7 = Figo, Pumpkin, Odie, Embrace, Trupanion vs plugin = Fetch, Embrace, Pumpkin, Figo, Trupanion → rows 3–7 can reshuffle on load (#1/#2 stable).
- **Fix (told to client via AM):** clearing cache alone does NOT fix it — the uncached opt-out load shows the same swap. Client must edit the insurance-finder plugin's /comparison/ listing in WP admin (put Spot back, or decide the control baseline), THEN purge WP Rocket + Cloudflare so HTML and plugin agree. If control stays Lemonade, control/V2 /comparison/ visitors never see Spot — the test's /comparison/ data since ~Dec 1 is confounded.

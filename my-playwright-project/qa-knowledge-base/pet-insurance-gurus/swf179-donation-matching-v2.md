# SWF179 — Pet Insurance — Donation Matching V2 (R1, 2026-12-16)

- Convert exp **100053265**, 5 × 20%: Control 1000258324 (= SWF167 V2 "Donate"), V1 …325 "Donate ♥", V2 …326 + hero ", plus match your donations", V3 …327 + red underline/heart SVGs, V4 …328 "We Give Back ♥".
- Force URL: `/?utm_campaign=Cro179mode&_conv_eforce=100053265.<var>` (audience = utm_campaign contains Cro179mode → switch to All users at launch).
- Code: local `local_testing/Local2/variation/` v5 / vB / v2 / va3 / v4 = deployed (v12).
- Goals: 100038615 nav click, 100038616 FAQ open (also on close mousedown), 100034508 outbound (`.rt-aff-link` mousedown, site-wide). SWF167's old 100038337 is no longer attached anywhere.
- Spec `testing/swf179-donation-matching-v2.spec.js`, config `swf179.config.js` (run one project at a time, `SWF179_OUT=<name>`), recon `testing/swf179-recon/` (extract-deployed, probe, sweep, tippy, build-report).
- Report `swf179-donation-matching-v2-qa-report.html` — 174/186: Chrome 44/44, Safari 44/44, Pixel 5 44/49, iPhone 12 42/49.

## Findings
- **BUG-01 High**: V4 "We Give Back ♥" overflows mobile nav 320–413px (375 +36, 390 +21, 393 +18). Worst at 371–413 because the site's 12px rule starts at ≤370.
- **BUG-02 Medium**: V1–V3 +5px at 320px. Control fits.
- Fix verified at 320–430 in all arms: ≤430 `nav li margin-right:5px`, `font-size:13px`; ≤370 `margin 4px`, `11px`, heart 10×9.
- SITE-01 Info: intermittent `i.tippy is not a function` (breed select) on WebKit, also seen in control. Not SWF179.

## Gotchas
- An in-page `fetch()` of the crocdn SVG fails (CORS via the Convert fetch wrapper). Use `page.request.get` instead.
- On WebKit mobile the partner listings render late. Wait for `.rt-aff-link` before the outbound goal test.

## R2 retest (2026-12-16, same day): still NOT READY — 184/212
- Report regenerated (R2) and the R1 copy saved as `swf179-donation-matching-v2-qa-report-r1.html`. Builder: `testing/swf179-recon/build-report.js` + `r2-content.js` (R1 builder: `build-report-r1.js`). Results: `swf179-results/r2-*.json`.
- Convert still shows **version 12**, but the code changed. R1 dump is in `testing/swf179-recon/out-r1/` for diffs. Local v-files are now STALE (reused for other tickets).
- BUG-01 partly fixed: the dev added mobile CSS to V4 only (14px/7px ≤768, 12px ≤370). Still 390 +9, 375 +24, 371 +28, 320 +31. Fits ≥400.
- BUG-02 not fixed: no mobile CSS in V1–V3, still +5 at 320.
- NEW BUG-03 Medium: V4 desktop overflow at 992–1149 (1061 +57, 1080 +38). The logo returns to 450px at 1061. V1–V3 +7 at 1061. Also present in R1 code; R1 checked 1440 only. New spec test -11 (1024/1080).
- NEW Q-02: the heart moved BEFORE the label in V1–V4 (brief = after). New spec test -01b. Waiting on client intent.
- R2 fix CSS verified at 320–1200 in all arms (`fix-r2.js`). The dev's `html body.cre-t-179 …` selectors out-rank the R1 fix, so the new CSS uses `.oxy-header-right` for stronger specificity. Desktop nav spacing is `margin-left:20px`, NOT margin-right.
- SITE-01 tippy hit 5 WebKit runs incl. control; all passed on rerun.
- **360px floor (user, same day):** mobile QA starts at 360px. BUG-02 closed, spec -08 now runs at 360 (all pass), 320 rows dropped → **192/212**. Keep the ≤370 fix block: V4 is +7 at 360 without it.

# AFP44 — FP&A Forum Pricing Page (VWO exp 90)

**Status:** R2 retest 2026-11-17, Chrome + Safari desktop: 50/52 (25/26 each). BUG-01/02/03 FIXED. Open: NEW-01 (click goals are variation-only), BUG-04 (<1200px bucketing). R1 results and report are kept in `afp44-qa/r1/`.
**R1:** 2026-11-16, 42/52, NOT READY: 2 high + 2 medium + 1 question.
**Report:** [afp44-qa/afp44-qa-report.html](afp44-qa/afp44-qa-report.html) (published artifact `LvgaVMvUi1ZWRu68qcXXAt`), rebuilt by `testing/afp44-recon/build-report.js` from the results JSON.
**Spec:** `testing/afp44-fpa-forum-pricing.spec.js` · recon in `testing/afp44-recon/`
**Variation class:** `cre-t-44` · code `local_testing/Local2/variation/vB.js` + `vB.css` (deployed matched local on 2026-11-16)
**Targeting:** `https://www.financialprofessionals.org/afp-fp-a--forum/pricing`, audience Desktop only.
**Preview:** `_vis_preview_data` exp `90`, `v:"1"` control, `v:"2"` variation.

## What the variation does
- Tags the control top blocks (intro `h1#REGISTER`, centred "Pricing" h3, grey table, CTA block, Affirm block) with `.cre-t-44-hide-*`, then inserts `.cre-t-44-pricing` before the intro; CSS hides the old blocks only at ≥1200px once `body.cre-t-44-ready` is set, and hides the new section <1200px (clean resize swap).
- Prices are read from the live control table (fallback = Figma values); CTA hrefs are copied from the control links.

## Client answers (ticket)
- CTA amount → **$400** (Figma said $200).
- Row 3 → **"Register after February 19 and onsite"**.
- "View eligibility details" → existing `/afp-fp-a--forum/general-information/Eligibility`.

## Findings
- **BUG-01 (High):** CTA still "Register Now & Save $200".
- **BUG-02 (High):** row 3 still "Register after February 19" (no "and onsite").
- **BUG-03 (Medium):** callout + badge + CTA say $200, the untouched bottom-of-page CTA says $400 → recommend $400 everywhere.
- **BUG-04 (Medium):** 1200px CSS gate vs device-type "Desktop" audience → <1200 windows bucketed but see control (same as AFP43 BUG-02).
- **Q-01:** only 3 site-wide custom goals (fpAInfoSessionRegistration, vwo_pageView, fpACertificationRegistrations); no CTA click goal.
- Note: first control "Register Your Team" DocuSign link has stray `…903013fp` accountId; the variation copies it but the PowerForm still loads fine (verified).
- Page errors "Invalid or unexpected token" / LiveChat "License expired" are pre-existing (also on the plain page).

## Harness notes
- `describe.serial` + failing `expect.soft` still stops the run → this spec records pass/fail to JSON via `check()` annotations instead of failing tests.
- The variation section screenshot is clipped at the top by the sticky site header; use the full-page shot for visuals.
- Running the spec with `-g` OVERWRITES `results-<project>.json` with only the filtered tests (afterAll writes it). Do full runs before `build-report.js`.

## Round 2 (2026-11-17)
- BUG-01/02/03 fixed: CTA "Register Now & Save $400"; row 3 "Register after February 19 and onsite"; the callout, badge, CTA and bottom CTA all say $400.
- Q-01: goals 4 and 5 were added (`vwo_dom_click` on `.cre-t-44-cta-register` / `.cre-t-44-cta-team`). Those classes exist only in the variation, so control can never convert → **NEW-01 (Medium)**. Fix: add the control selector, e.g. `a.afp-button-pill[href*="FPAForumMbrRedirector"]`.
- BUG-04 unchanged.
- N-01: the dev changed the CTA text to `#000` on the LIVE VWO CSS during QA (matches the site's own pills). Local vB.css still has `#002b49`. TC-13 now accepts both.
- N-02: the eWeb register link now redirects to `login.financialprofessionals.org`. This is a site change (control does the same). TC-22 accepts both.

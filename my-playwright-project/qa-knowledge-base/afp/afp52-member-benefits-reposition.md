# AFP52 — Member Benefits Reposition (VWO exp 93)

**Status:** R1 2026-12-02 — Chrome desktop 32/35. Edge/Firefox/Safari desktop + Pixel 5 / iPhone 12 NOT run yet (background run killed for low memory). Report: [afp52-qa/afp52-qa-report.html](afp52-qa/afp52-qa-report.html), rebuilt by `testing/afp52-recon/build-report.js` (picks up any results-<project>.json present).
**Spec:** `testing/afp52-member-benefits.spec.js` (records checks into `afp52-qa/results-<project>.json`, merges across `-g` runs) · recon `testing/afp52-recon.spec.js`, probes `testing/afp52-probe*.spec.js`, preview data in `testing/afp52-recon/pd.json`
**Wireframe:** `afp52-qa/wireframe.png`
**Code:** `local_testing/Local2/variation/vB.js` + `vB.css`, body class `AFP_52`. Deployed behaviour matches local.
**Targeting:** all pages, all users. Preview `_vis_preview_data` exp 93, `v:"1"` control, `v:"2"` variation.

## What the variation does
- Membership mega-menu: "Join AFP" → "Explore AFP Membership" (same /join href); "All AFP Member Benefits" moved to top of Member Resources and renamed "Member Benefits" (same /benefits href); "AFP Membership Brochure" hidden by CSS.
- `/membership/explore-membership/benefits`: H1 → "Explore Your AFP Member Benefits", intro → "Make the most of your membership…". Breadcrumb unchanged (matches wireframe).

## Findings (R1)
- **BUG-01 (High):** goal 10 "Download Brochure" (`.hs-submit [type="submit"][value="Download"]`) matches only inside the HubSpot form iframe `iframe.hs-form-iframe` (same-origin) → VWO dom_click never fires in either arm. Fix: track the HubSpot submit (`hsFormCallback` message → VWO custom conversion), or point the goal at `a.afp-button-primary[href$="#download"]` ("Download the Brochure to Learn More") if that is what is meant — ask client.
- **BUG-02 (Low):** benefits copy uses an exact, case-sensitive `pathname ==` check; site serves `/Membership/Explore-Membership/Benefits` 200 without redirect → old H1/intro there (nav still changed). Trailing slash is redirected by the site; query strings fine.
- Note: goal 8 (brochure nav click) cannot convert in variation by design (link removed).
- Note: goal 9 name has mismatched quotes (’…”) — cosmetic.
- Note: H1 swap lands ~156–188 ms after render, but the VWO anti-flicker style `#_vis_opt_path_hides` is still present then → no visible flicker in preview.

## Harness notes
- Nav column headings are `<div href="/membership/member-resources">`, not `<a>` — select `[href=…]`, not `a[href=…]`.
- Hamburger nav (≤1199px, also mobile) is an ACCORDION: opening "Explore Membership" closes "Member Resources" → read each column right after expanding it.
- Preview mode sends `ping_tpc.php?name=debug_vis_opt_exp_93_goal_<n>` pings — usable to verify goals. Pageview goal pings do NOT fire on the visitor's first page in preview → warm up on a non-goal page first. Switching arms in one context replays old goal pings (false positives) → new context per arm.
- Click goals 7/8/9/13 and pageview goals 3/4/5/6 verified firing in both arms (Chrome); goal 11/12 selectors match the Corporate Membership buttons.

# WIN295 — Other - Targeted Offer V3 (Exit Intent)

**Convert exp:** 100351337 (a/b, audience 10036222 = utm_campaign Cro295mode, location 100311105 = `window.test_295_Experiment == 1`)
**Arms:** Control 1003186529 (WIN257 winner, Cohort 1 only) · Variation 1003186530 (Cohort 1 + Cohort 2 exit intent)
**Deployments:** 100351338 activation + exit listener · 100351339 `CRE295_helpers`, cookies, fetch hook (both sitewide, same audience)
**Preview:** `/pages/shop-winkbed?utm_campaign=Cro295mode&_conv_eforce=100351337.<arm id>`
**Goals:** 100335258 Modal Fires · 100335259 CTA click (both code_trigger, both arms)
**Code:** local `local_testing/Local2/variation/vB.*` (Control) / `v2.*` (V1) == live bundle 2026-12-11 (diffed, CSS identical apart from CRLF).
Deployment code only in the bundle: `testing/win295-recon/extract.js` → `out/100351338_*.js`, `out/100351339_*.js`.
**Spec:** `testing/win295-exit-intent-offer.spec.js` + `win295.config.js` (TC-01..19). Results `win295-results/results.jsonl`, shots `win295-screenshots/`.

## Dev video (transcribed with ffmpeg whisper filter)
- MIN_ADD_AGE 10 s is a QA value → 60 s at launch.
- "User is not interacting with buy box / cart drawer / another modal" — client said disregard. Not tested as a failure.

## Round 1 — 2026-12-11, Chrome Desktop 1440×900: 14/18 desktop cases pass
Other browsers NOT run: Edge run killed for low memory before its first result; Firefox/Safari/Pixel 5/iPhone 12 pending.

Pass: TC-01 exit after 10 s → modal, cohort 2, Modal Fires goal once · TC-02 exit at ~5 s ignored, later exit fires once ·
TC-03 no exit no modal · TC-04 X close, re-exit, reload → not re-shown (passed 2/2 on rerun; 1 earlier miss where the
modal never opened, unconfirmed/intermittent) · TC-05 overlay closes, nothing retrievable · TC-08 checkout clicked → no
modal · TC-09 Frost variant / TC-10 qty 2 / TC-11 accessory / TC-12 removed → no modal · TC-13 <1024px window → off ·
TC-14 Control cohort 1 · TC-15 V1 cohort 1, same copy + same 674×505 box as Control, exit afterwards no re-fire ·
TC-18 CTA: goal 100335259, spinner, cart → Frost variant, lands on /checkouts/.

### Bugs
- **BUG-01 (High) TC-17 — double modal with WIN286.** WIN286 exp 100350738 is still active for ALL desktop visitors
  (audience is_desktop), deploys 100350740/741 no audience. Its Cohort 1 = same checkout-return trigger, so both
  `.cre-t-286-modal` and `.cre-t-295-modal` open within 0.1 s. Pause WIN286 (or exclude Cro295mode) before launch.
- **BUG-02 (High) TC-16 — Control changed by exit intent.** Activation runs `activate(2)` in Control too and
  `markActivated()` sets `cre295_activated_ts`; `qualifiesCohort1` then refuses for the rest of the session, so a
  Control visitor who exited before clicking checkout never gets the WIN257 modal on return (got WIN286's instead).
  Control no longer = WIN257. Fix: in Control don't mark activated for cohort 2 (or only block cohort 1 when a modal was shown).
- **BUG-03 (High) TC-07 — "added this session" not enforced.** Fetch hook matches any `/update.js` and Convert's own
  `__event` / `__ld_attr` `/cart/update.js` POSTs fire on every page load (WIN276 NEW-02 pattern). A cart left from a
  previous session gets `cre295_cart_added_ts` re-stamped on first page view → exit 10 s later shows the modal.
  Code comment says "/cart/add only" but the theme ATC itself uses update.js, so match on `updates` in the request body.
- **BUG-04 (Medium) TC-06 — once per session, not once per visitor.** Only `thisSession(activated_ts)` is checked.
  After a new session (ONE_HOUR_MS idle; 2 min on live code) the modal shows again. Spec: "only once per visitor".
  Also no "previously claimed" check.
- **Q-01** isDesktop() needs innerWidth ≥ 1024 + hover/pointer:fine — desktop windows under 1024 px are excluded but
  Convert will report them as desktop. OK?

### Launch checklist
MIN_ADD_AGE_MS 10 s → 60 s · ONE_HOUR_MS 2 min → 60 min · `debug = 1` + console.logs in all 4 files ·
"experiment ID change it later" comment · pause WIN286 (100350738).
- **Report:** `win295-exit-intent-offer-qa-report.html` (builder `testing/win295-recon/build-report.js`).

## Round 2 — 2026-12-11 (Chrome Desktop 17/19)
- Client clarifications: once per SESSION for both cohorts (BUG-04 closed, not a bug); buy-box/cart/modal interaction rule waived; new session = 1+ h with no mouse/key/scroll (same as WIN276); trigger at 60 s+ after add if other conditions hold.
- Bundle diff vs R1: only change = WIN286 exp 100350738 audience 10034198 -> 10036229 (is_desktop AND utm_campaign NOT contains Cro295mode). WIN295 deployments 100351338/339 unchanged.
- BUG-01 FIXED: TC-17 + new TC-20 (internal pages without utm) show no WIN286 modal. WIN286 deployment still pushes executeExperiment 100350738; Convert rejects on audience. Launch caveat: exclusion keys off the QA utm -> pause WIN286 at launch.
- BUG-02 still open (TC-16): Control exit burns cohort 1; now visitor gets NO modal at all.
- BUG-03 still open (TC-07): stale cart re-stamped by background update.js POSTs.
- R1 results archived to win295-results/results-r1.jsonl, R1 report images in win295-report-img/r1/.

## Round 3 — 2026-12-15 (Chrome Desktop 18/19 + Pixel 5 2/2; Safari BLOCKED)
- New local vB/v2 == live variation code (only Convert wrapper differs). Bundle diff vs R2 (`out/bundle-r2.js`): WIN295 exp +
  deployments 100351338/339 byte-identical; only change = WIN286 100350738 status active -> completed (paused). Still QA values:
  MIN_ADD_AGE 10 s, ONE_HOUR_MS 2 min, debug=1, fetch hook matches any `/update.js`.
- BUG-01 closed for good (WIN286 paused). BUG-02 (TC-16) now PASSES 4/4 (full run + --repeat-each=3) with unchanged code — R2 return
  page executed WIN286 100350738 instead of 100351337, so WIN286 was the blocker; pausing it fixed Control.
- BUG-03 (TC-07) STILL OPEN: stale cart re-stamped, modal shown with no add this session.
- Mobile (Pixel 5) TC-19 control+variation pass: no exit listener, cohort 1 modal identical in both arms (screenshots match).
- Safari Desktop / iPhone 12: Playwright WebKit (headless AND headed) stuck on Cloudflare "Just a moment..." challenge — all
  WebKit cases invalid (log `testing/win295-recon/r3-safari.log`, probe `testing/win295-recon/probe-webkit.js`). Needs real Safari.
- R2 results archived to `win295-results/results-r2.jsonl`.
- R3 Safari update: page challenge is intermittent, but even when the page loads, WebKit gets **429 + `cf-mitigated: challenge`** on
  `/cart/update.js` and `/cart.js` (probe `testing/win295-recon/probe-webkit-cart.js`; Chromium same call = 200). No WebKit case can add a
  mattress -> Safari Desktop + iPhone 12 marked BLOCKED in report (invalid log kept as `r3-safari-blocked.log`). Real device needed.
- Report rebuilt for R3 (builder now reads `testing/win295-recon/r3-*.log`; R2 builder kept as `build-report-r2.js`, R2 images in `win295-report-img/r2/`).
- **NEW BUG-05 (R3, TC-21, Chrome) — modal shown twice per session.** V1: exit modal (cohort 2) -> close -> checkout click + return ->
  cohort 1 modal opens again, Modal Fires goal fires again. `qualifiesCohort1()` only checks `cre_295_checkout_visited` + cart, never
  `cre295_activated_ts`; `activate()` marks activated for cohort 2 only. Breaks spec "must not cause the modal to be shown twice" and
  client "once per session for both cohorts". Fix: in V1, cohort 1 also refuses when activated_ts is this session (Control unaffected,
  it never shows a cohort 2 modal). Not yet in the HTML report.

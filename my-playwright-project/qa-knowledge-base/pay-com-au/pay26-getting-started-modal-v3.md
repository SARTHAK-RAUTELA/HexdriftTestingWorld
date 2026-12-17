# PAY26 (cre-t-26) — Getting Started Modal V3, Sitewide, Mobile Only

**Optimizely:** campaign 4677274937589760, experiment 4735830843981824 ("[QA] PAY26 ...")
**Arms:** Control 5602310364069888 = PAY19 V2 @ 40s (`vB.js/.css`) · V1 6565418192601088 @ 15s (`v2.js/.css`) · V2 6194224033431552 @ 65s (`va3.js/.css`)
**Audiences (AND):** Prospective Customers (Exclude Recognised Existing Customers) 5173035429265408 · CRE_qa 5278072321081344 (remove at launch) · Mobile Users 4890433231257600
**Page:** url contains `https://pay.com.au`, NOT app./id. sub-domains; activation `url_changed` (no Activation Code → timer must be in variation JS)
**Goals:** `pay26_-_modal_fires` (6540927039176704), `pay26_-_clicks_on__create_your_free_account__button` (6428632342593536). Account Signup = `ABN_submit`.
**Attributes:** `User_Modal_Dismissed` 4761514748411904, `User_Modal_CTA_Clicked` 5289631778865152
**Spec:** `testing/pay26-getting-started-modal-v3.spec.js` (config `pay26.config.js`, one project at a time). Probes + report builder: `testing/pay26-recon/`
**Report:** `pay26-getting-started-modal-v3-qa-report.html`

## R1 — 2026-12-16 — NOT READY (Pixel 5 26/42, iPhone 12 17/33)
- BUG-01 Critical: control + V2 `VARIATION_DELAY_SECONDS` commented out → ReferenceError, modal never shows (live confirmed). vB.js == va3.js byte-identical.
- BUG-02 Critical: V1 (v2.js) has no timer, fires ~4s after load.
- BUG-03 Critical: control JS adds `cre-t-26-variation`, vB.css targets `cre-t-26-control` → unstyled (3rd time on this client).
- BUG-04 Critical: CTA clicks `.sticky-get-started a#mob-get-started`; header rebuilt, `.sticky-get-started` gone → CTA only closes modal. `#mob-get-started` now in `.pay-header__compact-cta`, href id.pay.com.au/register.
- BUG-05 High: CTA goal event never pushed.
- BUG-06 High: groups not exclusive — session cookie `cre-t-26` vs persistent attributes; dismiss → new session → CTA = both attributes.
- BUG-07 High: "your" highlight navy italic, PAY19 V2 Figma #3066C9; "options" vs PAY19 "option".
- Q-01: id.pay.com.au has NO Optimizely snippet and pay.com.au sets no optimizelyEndUserId cookie; attribute set after decision → funnel goal segmentation by attribute will under-count. Ask how ABN_submit etc. reach Optimizely.
- PASS: audience cookie logic (each cookie excludes, ajs_anonymous_id doesn't, register page sets only ajs_anonymous_id, fresh visitors never get _ga_J1TTM72DKF — marketing GA is _ga_GJ3XYFSFMS), mobile-only (desktop/iPad out), V1/V2 fit + copy + close + persist, modal-fires once.

## Testing gotchas
- Preview `optimizely_x` (force) bypasses audiences; for real evaluation drop `optimizely_x` AND `optimizely_x_audiences`, add `?cre=qa`.
- Preview mode sends nothing to logx → spy `window.optimizely.push` via a defineProperty setter in addInitScript; read attributes via `optimizely.get('visitor').custom`.
- `.cre-t-26-modal-main.active` is zero-size → wait with `state: 'attached'`, not visible.
- `window.VARIATION_DELAY_SECONDS = 2` init-script shim lets the broken arms be tested.

## R2 recheck — 2026-12-17
Same preview links; the dev's code (control/variationB/variationC + global.js trigger 15s) matches what's deployed in preview.
- BUG-01 V2 delay: FIXED. `VARIATION_DELAY_SECONDS = 50`. Measured: control activation+25.0s, V1 +0, V2 +50.5s, which gives 15/40/65s with the 15s trigger.
- BUG-06 group overlap: FIXED. A localStorage `cre-t-26-group` lock means the first action wins and the modal is suppressed after that. Dismiss → new session (cookie and sessionStorage cleared) gives no modal and only `User_Modal_Dismissed`. CTA gives the goal, only `User_Modal_CTA_Clicked`, and lands on id.pay.com.au/register. All 3 arms checked, no JS errors.
- DES-01 approved-design mismatch: STILL OPEN. There is no CSS change since R1 (black 23/18px card text, 19px/800 CTA at 40px tall, grey thin X, 0.79 scale).
- Still to do at launch: set up the 15s manual trigger (global.js) and run the live timing QA.
Scripts: `testing/pay26-recon/r2-recheck.js`, `r2-timing.js` → `out/r2/`.
- Trigger (global.js) 2026-12-17: the LOGIC WORKS when simulated in the main frame (`testing/pay26-recon/r2-trigger-sim.js`). It activates at 15.1s, still at 15.6s after a page change at 8s, not at all with the `cre-t-26=modal-shown` cookie, and not at all on desktop. It can't be seen end-to-end yet: preview links force-activate and skip page triggers, and the live snippet rev 3064 has no PAY26 campaign or trigger (only PAY19's `cre-t-19` 20s trigger). To test, run the experiment with only the CRE_qa audience and open `?cre=qa` without `optimizely_x`. Small gap: the trigger doesn't check localStorage `cre-t-26-group`, so returning visitors who are already grouped still get bucketed. Gotcha: addInitScript also runs in iframes, so wrap simulations in `window.top === window`.

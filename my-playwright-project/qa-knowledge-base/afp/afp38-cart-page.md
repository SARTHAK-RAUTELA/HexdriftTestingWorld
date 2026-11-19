# AFP38 — Funnel: Cart Page redesign (VWO exp 87, eWeb)

**Status:** QA 2026-11-13, 2 rounds the same day (variation republished mid-QA). Chrome, Safari, Pixel 5, iPhone 12 + member account. 72/81 on round-2 build. 7 bugs open (2 high), 3 fixed during QA. **No purchase made.**
**Report:** [afp38-qa/afp38-qa-report.html](afp38-qa/afp38-qa-report.html) (artifact `WYqGB82DVdQJSp9fvg46Zk`)
**Spec:** `testing/afp38-cart-page.spec.js` · helpers + recon in `testing/afp38-recon/` (`afp38-shared.js` = login, addWebinar, preview IDs; `afp38-member.spec.js` = member alert check)
**Variation class:** `cre-t-38` · code `local_testing/Local2/variation/v6.js` + `v6.css`. **Local files are older than the deployed build** (still have the bad email + 15s timeout + round-1 header): test the preview link.
**Targeting:** eWeb cart page, all users. Preview: `_vis_preview_data` exp `87`, `v:"1"` control, `v:"2"` variation, on `https://eweb.afponline.org/eweb/`.

## How to get a cart (no purchase)
1. Log in at `https://eweb.afponline.org/eweb/DynamicPage.aspx?webcode=LoginRequired&Site=afp` (test accounts are in the Trello card: `afpnonmember@…`, `afpmember@…`; pass creds via env `AFP38_EMAIL`/`AFP38_PASS`, never in files).
2. Open the webinar registration `DynamicPage.aspx?Reg_evt_key=49f7d1b3-854f-4419-a760-9122ddce59b5&WebCode=EvtRedirector&courseId=5297190`, tick the fee checkbox `[id^="CB_1"]`, click `#Bottom_2` "Add to Cart" → Shopping Cart (`WebCode=AFPCOE`). $50 non-member, $0 member.
3. Cart is **session-based** — empty again on every new login. Header cart link = `webcode=afpcoe`.
4. Never click `#Bottom_4` Check-Out for real: the spec installs a capture-phase spy (`window.__spy`) that preventDefaults it and refuses to click checkout if the spy is missing.

## Findings
- **BUG-01 High:** help email `customerservice@financeprofessionals.org` — domain has no MX, bounces. Real: `customerservice@financialprofessionals.org` (typo is in the wireframe too).
- **BUG-02 High:** logged-in member (webinar at $0 member price) still sees "Not an AFP member or need to renew?" — code only hides on a "membership" cart line.
- **BUG-03 Medium:** `waitForElement` 15s cap vs eWeb ~10.5–11.9s to render Check-Out after VWO runs the code; once observed not applying → bucketed visitor sees control.
- **BUG-05 Medium (partly fixed R2):** drop-down now My profile · Email preferences · My purchases · Logout; wireframe My profile · My purchases · Email preferences · Sign out. Goals 13–16 use `li:nth-child()` → update with the order.
- **BUG-06 Medium:** goal 5 (`.cre-t-38-checkout`) and 11 (`.cre-t-38-remove`) are variation-only; add `#Bottom_4` / `a.iconpro-remove`.
- **BUG-07 Low (partly fixed R2):** heading now 32px/700/#002B49 but still Lexia serif, and 32px on mobile (24px intended).
- **BUG-09 Low:** expanded discount field lacks wireframe label "Discount code (optional)", placeholder, rounded input, grey Apply.
- Fixed in R2: BUG-04 click closed hover-opened menu, BUG-08 "MY ACCOUNT" casing, BUG-10 iPhone 5px overflow.
- Also live on the cart: AFP37 login announcement (exp 86) and `[QA] AFP38 - A/A - Purchase funnel goals` (exp 89, likely purchase tracking). Goals 1–4, 17, 18 on exp 87 have no selector.

## Harness gotchas (eWeb)
- eWeb is slow (~11s to cart HTML); wait for `load` + selectors, 90–120s timeouts.
- WebKit on Windows: intermittent "Could not resolve hostname"/"Could not connect" → retry `goto`; eWeb validator sometimes flags pre-filled City "Required" → retype + retry Add to Cart.
- Phones: `#vwo-debugger` iframe and `#LoginButtonContainer` cover the login Continue → hide iframe, click `#btnContinue` via DOM.
- Mobile Safari drops the preview cookie across the login redirect → re-open the preview link after login (done in `login()`).
- The login redirect goes via financialprofessionals.org; reopen eWeb after login.
- Run one browser at a time (a 4-browser background run was killed for low memory).
- Video walkthrough had Hindi narration, no transcript — only on-screen content used.

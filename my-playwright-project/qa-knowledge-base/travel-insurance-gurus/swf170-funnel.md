# SWF170 — Travel Insurance — Funnel (hero destination / embedded quote form)

- **Site:** www.travelfullyinsured.com homepage (+ /quote for V1 skip) · **Audience (ticket):** all users
- **Convert:** exp 100053139 · Control 1000258058 · V1 1000258059 · V2 1000258060 · status "active" (QA), audience 10008313 (utm_campaign `Cro170mode`), location "URL contains https://www.travelfullyinsured.com/"
- **Code:** V1 `local_testing/Local2/variation/vB.js/.css`, V2 `va3.js/.css` (deployed == local on 2026-11-20). Control arm has JS only (hero-click goal).
- **Wireframe:** `Downloads/Group 2.png` (Current / V1 / V2 desktop)
- **Report:** `swf170-funnel-qa-report.html` · recon data `swf170-recon/` · scripts `testing/swf170-recon/`

## Spec
- V1: destination select + "Check Prices" in the hero → /quote?dest=X, skip "Where to?" step. Header/body CTAs still go to the funnel with the step.
- V2: full funnel form card in hero (styled per wireframe, funnel tooltips) → results page directly. No header CTA; body CTA smooth-scrolls to hero. Mobile: headline first, form overlapping hero/body backgrounds.
- Goal: "SWF170 – Clicks on Check Prices Button in Hero" (all arms).

## R1 — 2026-11-20 — NOT READY
- **BUG-01 Critical:** `body.cre-t-170` / `cre-t-170-home` wiped by React hydration (React #418) on 100% of loads (Chromium, WebKit, iPhone 12, Pixel 5) → all variation CSS unapplied, raw markup shown, original hero CTA still visible.
- **BUG-02 High (V2):** header CTA not hidden; body CTA goes to /quote instead of scrolling (both gated on `-home` class).
- **BUG-03 High:** hero goal not wired — `heroCtaGoalId = "SWF170_GOAL_ID"` placeholder in all 3 arms; no such goal on the experiment.
- **BUG-04 High (setup):** client preview links (`cro_mode=qa&_conv_eforce`) never show the variations; audience must become All users at launch.
- **BUG-05 Medium:** SWF172 (same hero) + SWF171 (/quote) overlap; both on `cro_mode=qa` QA audience.
- **BUG-06 Medium:** React #418 hydration error only on variation arms.
- NOTE-01: V2 destination is a native select (wireframe shows searchable field with ×). Q-01: V2 ages → Jan-1 DOB approximation.
- Passed: V1 copy/validation/country list, V1 skip works when variation runs on /quote ("When are you going?"), V1 header CTA keeps the step; V2 copy/tooltips/validation copy, V2 submit → results page with correct params; layouts match wireframe once class restored; no mobile overflow.
- Full Playwright matrix deferred until BUG-01 fixed.

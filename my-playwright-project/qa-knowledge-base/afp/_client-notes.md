# AFP — Client Notes (cross-test quirks)

**Client:** AFP (Association for Financial Professionals)
**Sites:** `www.financialprofessionals.org` + `conference.financialprofessionals.org`
**A/B platform:** VWO (`window.VWO` events)
**Tests done:** AFP08, AFP09, AFP10, AFP13, AFP15, AFP18, AFP19 (variation classes `cre-t-8` … `cre-t-19`)

## Environment / site quirks (apply to every AFP test)

- **Mock HTML must include BOTH header navs:** `#global-login` (guests) and `#global-logout` (logged-in). Variations loop over both; missing one hides injection bugs (see AFP10 TC-15/16 count=2 issue).
- **Firefox CSP blocks `addStyleTag`** on the live URLs — always wrap in try/catch and fall back to `page.evaluate()` creating a `<style>` element manually.
- **Use `page.addInitScript({ content: JS })`, not `page.evaluate()`** — matches how VWO injects before DOM parse (AFP13 pattern).
- **Edge requires `channel: 'msedge'`** in the Playwright project config.
- **Desktop-only variations are the norm** — breakpoints seen: 1024px (modals AFP08/09), 1199/1200px (nav button AFP10). Always test the exact breakpoint edge.
- **VWO "Desktop" audience is device-type, not width** (AFP43, again AFP44): a JS `min-width:1200px` gate leaves 992–1199px desktop windows bucketed into Variation but seeing control. Always test bucketing at 1152/1199 and flag it.
- **Goal definitions are readable at runtime** from `window._vwo_exp[<id>].goals`; hits are `ping_tpc.php?...name=_vis_opt_exp_<id>_goal_<n>` on the `?utm_campaign=Cro_mode` QA link (preview links don't track).
- **eWeb (eweb.afponline.org) tests need a login + session cart** (AFP38): cart is empty on every new login; add the $50 AFP Learn webinar via its EvtRedirector link. Mobile Safari loses the VWO preview cookie across the login redirect — reopen the preview link after login. Spy-cancel Check-Out (`#Bottom_4`); never purchase.
- **Timed modals persist timer in `sessionStorage.startTime`** across same-domain navigation. AFP08 = 15s + `sessionStorage.modalTriggered` guard; AFP09 = 30s + exit intent + `exit_popup_dismissed` **cookie** guard (clear with `max-age=0` between tests).
- **Blur targets differ per test:** AFP08 blurs `.mm-page`; AFP09 blurs `#site-header` + `#site-main`. Check the variation code, don't assume.
- **Nav uses `[type="button"]` elements, not `<button>`** — dropdown clicks may need `scrollIntoViewIfNeeded()` + `click({ force: true })` + JS-dispatch fallback (AFP15).
- **`test.fail(true, reason)`** is the established way to document known Figma-vs-code bugs while keeping `describe.serial` suites running (AFP15 BUG-01/02).

## Known content risk

Copy is frequently carried over from earlier AFP tests (AFP05 → AFP10 stale button text). **Always diff variation copy against the current Figma, never against previous code.**
**Ticket Q&A answers override the Figma.** AFP44: dev kept the Figma "$200" CTA and dropped "and onsite" after the client had answered "$400" / "and onsite". Build expected values from the answers.

## Test files

| Test | File |
|------|------|
| AFP08 — 15s timed modal | [afp08-timed-modal.md](afp08-timed-modal.md) |
| AFP09 — 30s timed modal + exit intent | [afp09-timed-modal-exit-intent.md](afp09-timed-modal-exit-intent.md) |
| AFP10 — Nav CTA button | [afp10-nav-cta-button.md](afp10-nav-cta-button.md) |
| AFP13 — Register & Save button | [afp13-register-save-button.md](afp13-register-save-button.md) |
| AFP15 — Events nav dropdown | [afp15-events-nav.md](afp15-events-nav.md) |
| AFP18 — Download summary nav link | [afp18-download-summary-link.md](afp18-download-summary-link.md) |
| AFP19 — Compensation survey hero | [afp19-compensation-survey-hero.md](afp19-compensation-survey-hero.md) |
| AFP21 — Join AFP membership page redesign | [afp21-membership-page-redesign.md](afp21-membership-page-redesign.md) |
| AFP26 — Homepage updated design (hero + sections) | [afp26-homepage-updated-design.md](afp26-homepage-updated-design.md) |
| AFP43 — FP&A Forum navigation (exp 88) | [afp43-fpa-forum-navigation.md](afp43-fpa-forum-navigation.md) |
| AFP38 — eWeb cart page redesign (exp 87) | [afp38-cart-page.md](afp38-cart-page.md) |
| AFP44 — FP&A Forum pricing page (exp 90) | [afp44-fpa-forum-pricing.md](afp44-fpa-forum-pricing.md) |
| AFP52 — Member Benefits reposition (exp 93) | [afp52-member-benefits-reposition.md](afp52-member-benefits-reposition.md) |

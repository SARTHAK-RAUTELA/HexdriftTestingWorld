# WinkBeds — Client Notes (cross-test quirks)

**Client:** WinkBeds
**Site:** winkbeds.com (shop-winkbed Buy Box page)
**A/B platform:** Convert.com (preview via `?convert_action=convert_vpreview&convert_e=<id>&convert_v=<id>`)
**Tests done:** [cre-t-253 — Buy Box sub-total line](cre-t-253-buybox-subtotal.md) · [WIN266/cre-t-266 — Shop
Page Select Sub-Total V2](win266-shop-subtotal-v2.md)

## Environment / site quirks (apply to every winkbeds.com test)

- **Playwright automation needs a `navigator.webdriver` override.** The Buy Box (`#orderForm`) does not render
  under vanilla Playwright, headless or headed — the site withholds it when `navigator.webdriver` reads `true`
  (Playwright/CDP's default). Fix: add this at the top of `gotoAndWaitReady()`/equivalent, before `page.goto()`:
  ```js
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'webdriver', { get: () => false });
  });
  ```
  This is legitimate first-party QA of our own variation script, not third-party evasion. With this in place the
  full 6-browser Playwright matrix runs normally — see `winkbeds/cre-t-253-buybox-subtotal.md` for the working
  spec. Also use `waitUntil: 'domcontentloaded'` (not the default `'load'`) on `page.goto()` — the page is heavy
  enough (1.6-1.8MB DOM) that the `load` event can exceed a 45s timeout.
- **Intermittent popups intercept pointer events on Buy Box buttons.** A "try before you buy" retention overlay
  (button text "OK, GOT IT") and a third coexisting CRO test's timed modal (`cre-wb-test-28-popup`) can both pop
  up unpredictably and block Playwright's normal actionability-checked `.click()`. Fix: use a raw DOM click —
  `page.evaluate((sel) => document.querySelector(sel).click(), selector)` — which bypasses occlusion checks
  entirely. Also needed for WebKit specifically: `scrollIntoViewIfNeeded()` can loop indefinitely on "element is
  not stable" (the page has continuous micro re-layout after first render) — use
  `page.evaluate((sel) => document.querySelector(sel)?.scrollIntoView({block:'center'}), selector)` instead.
- **Prefer polling assertions (`expect(...).toHaveText(...)`) over fixed `waitForTimeout()` after any Buy Box
  interaction.** The variation re-renders on a 300ms interval, but a fixed wait (even 500-700ms) can still race
  it under load — seen as flaky failures on whichever browser happened to be slowest that run, not a real bug.
- **Convert.com preview cookie persists across navigation.** Visiting the `convert_vpreview` URL once sets a
  session cookie that keeps activating the live experiment class/variation on subsequent page loads in that same
  browser session — even a fresh `page.goto()` with no query params will show the variation active. Don't assume
  a plain reload gives you "control" once you've hit a preview link in that browser session.
- **Coexisting tests share the Buy Box:** at time of testing, `cre-t-202` (a mattress price box variant) was live
  alongside `cre-t-253`. Body class list included both. CSS must account for coexistence (see the `.cre-t-202.cre-t-253`
  compound selector in `cre-t-253`'s CSS for an `order` override).
- **Mattress Setup/Removal is a 3-tier modal**, not a simple toggle: "Mattress Setup & Removal" (combo), "Mattress
  Setup" only, "Mattress Removal" only — each independently addable/removable, plus optional +$50/+$25 add-on
  checkboxes inside the modal. The collapsed summary badge (`.order-form__loadup-button-price`) reflects whichever
  tier is selected, but **does not update when an add-on checkbox inside the modal is checked** — see BUG-01 in
  the cre-t-253 test file.
- **WebKit engines (Safari Desktop, Mobile Safari iPhone 12, Tablet iPad Gen 7) render injected sub-total
  lines noticeably slower/less consistently than Chromium or Firefox.** An 8s poll window for line-presence
  that is 100% reliable on Chrome/Firefox/Edge/Mobile Chrome can still time out on WebKit. Mobile Safari
  specifically is also prone to a hard `page.goto` timeout (45s) mid-run that breaks the rest of that
  `describe` block — the same "429 wall" pattern seen on WIN257. If adding WebKit projects to a new WinkBeds
  spec, consider a per-project (WebKit-only) longer timeout rather than raising it universally. See WIN266.

- **Shared Buy Box layout is flex `order`-driven by cre-t-202.** `#orderForm` is a flex column, and cre-t-202 sets
  `order` on its children (financing block = 3). A new element appended to `#orderForm` only lands in the right
  place if its CSS accounts for that; scoping the fix to `.cre-t-202` makes it depend on WIN202 staying live (WIN272 BUG-01).
  cre-t-202 also re-adds its own body class, so to simulate it being off, strip the class with a MutationObserver.

## Test files

| Test | File |
|------|------|
| cre-t-253 — Buy Box sub-total line | [cre-t-253-buybox-subtotal.md](cre-t-253-buybox-subtotal.md) |
| WIN266/cre-t-266 — Shop Page Select Sub-Total V2 | [win266-shop-subtotal-v2.md](win266-shop-subtotal-v2.md) |
| WIN272/cre-t-272 — Shop Page Truemed Badges | [win272-truemed-badge.md](win272-truemed-badge.md) |
| WIN282/cre-t-282 — Shop Page Click Navigation | [win282-click-navigation.md](win282-click-navigation.md) |
| WIN269/cre-t-269 — Shop Page Reassurance Benefits (Desktop) | [win269-reassurance-benefits.md](win269-reassurance-benefits.md) |
| WIN283/cre-t-283 — Shop Page Select Sub-Total V3 | [win283-shop-subtotal-v3.md](win283-shop-subtotal-v3.md) |
| WIN286/cre-t-286 — Persistent Targeted Offer (badge) | [win286-persistent-targeted-offer.md](win286-persistent-targeted-offer.md) |
| WIN270/cre-t-270 — Deprioritise Secondary Firmness Levels | [win270-deprioritise-firmness.md](win270-deprioritise-firmness.md) |
| WIN291/cre-t-291 — Reassurance Benefits V2 (Desktop, no links) | [win291-reassurance-benefits-v2.md](win291-reassurance-benefits-v2.md) |

- **Add to Cart posts to `/cart/update.js` (`{"updates":{variantId:1}}`), not `/cart/add`.** Assert via `fetch('/cart.js').item_count`.
  The `cre-wb-test-28-overlay` "try before you buy" popup also swallows forced clicks on the ATC button (WIN283).
- **Firmness URL param:** the theme reads `?firmness=softer|luxuryfirm|firmer|plus` on load (it never writes it back). Any
  test that restores a saved firmness must not override it (WIN270 BUG-03). Restoring by dispatching `change` on
  `#firmness-select` also fires any goal bound to that event (WIN270 BUG-01).
- **Sticky nav (`.cre37-navigation-link*`) scrolls by matching link text.** A CSS-only rename keeps the old target (WIN270 BUG-02).
- **Cloudflare challenge blocks Playwright WebKit (2026-12-15, WIN295 R3).** www.winkbeds.com now serves "Just a moment..." (intermittent) and, even when pages load, answers the Shopify cart API (`/cart/update.js`, `/cart.js`) with 429 + `cf-mitigated: challenge`
  to Playwright WebKit, headless and headed, so the page never loads. Chromium (desktop + Pixel 5) still loads. Safari/iPhone checks
  need real Safari or a cloud device until the client allowlists the QA traffic. Probe: `testing/win295-recon/probe-webkit.js`.

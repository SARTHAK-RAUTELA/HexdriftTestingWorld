# SWF178 — Travel Insurance — Elevate Faye Listing

- Client: The Swiftest / Travel Insurance Gurus (www.travelfullyinsured.com, Next.js)
- Convert exp **100053199** (v12): Control `1000258187`, V1 `1000258188`. Audience 10008294 (`cro_mode=qa` cookie or query), location 100012175 (URL contains `/quote`).
- Preview links work as given: `/quote?cro_mode=qa&_conv_eforce=100053199.<var>`. To reach the results page, use `/quote?step=select&dest=France&dep=…&ret=…&state=CA&cost=15000&type=FLIGHT&paid=…&dob=a,b&cro_mode=qa&_conv_eforce=…`.
- No local code. The Local2 files are still SWF177, so test the bundle (`swf178-recon/v1-deployed.js` = extracted V1 JS).
- Report: `swf178-elevate-faye-qa-report.html`, artifact https://claude.ai/artifact/BZE4ThdrvRoNxwLGGokyta

## Spec (wireframe)
The lowest-priced Faye listing (the first Faye in Price: Low to High) moves to #1, with the orange "HIGHEST-RATED PROVIDER" tag and an always-on, thicker orange outline (same colour as the hover outline). Only applies in the default sort. Other sorts remove it.

## Code
- V1 JS: `observeSelector('div:has(>[data-unique*="Listing-Only"])')` → MutationObserver on the list → if the sort label contains "low to high"/"lowest price", add `.cre-t-178-faye-first` to the first `[data-unique="outbound-partner-clicks-Faye-Listing-Only"]` and `insertBefore` it at the top.
- CSS: `border:2px solid rgb(255,139,0)` and `::before` content "Highest-Rated Provider" (uppercase, 14px/600).
- Listings are direct children of one list. There are 2 sort triggers (a hidden mobile one labelled "Lowest Price", a desktop one labelled "Price: Low to High") and they stay in sync.
- React re-renders on a sort change drop the class, so the tag disappears on other sorts even though the code doesn't remove it.

## R1 2026-11-30: NOT READY (88/104, Chrome/Edge/Firefox/WebKit, desktop + mobile)
Visual change passes everywhere: sort switching, CFAR filter, second search (Mexico senior), no JS errors.
- **BUG-01 Critical:** goal 100038508 uses `[data-unique*="-Listing-Only"]:first-child:not(Faye) [see-plans-button]`. In V1, Faye is the first child, so the old #1 never matches and the goal never fires (network confirmed). It also misses in control when Faye is naturally cheapest (CFAR on).
- **BUG-02 High:** goal 100038507 = `.cre-t-178-faye-first` exists only in V1, so control has no Faye baseline.
- NOTE-01: goal 1 counts a click anywhere on the card, goal 2 only the Select-plan button. The click areas aren't equal.

## Retest checklist
1. Re-download the bundle and check the goal 100038507/508 selectors.
2. In V1, check that the 508 selector matches the 2nd listing. In control, check that 507 matches a Faye listing.
3. Click Select plan on each and confirm the goal IDs in the `metrics.convertexperiments.com/v1/track` POST body.
4. Rerun `node testing/swf178-recon/xb.js <browser>` one browser at a time, then `build-report.js`.

## R2 goal check, 2026-12-01 (client clarifications)
Client rules: (a) **remove the change when filters are applied**; (b) non-default sort means no tag, no outline and no #1 move; (c) goals track **across all sorts**; (d) goal 508 = the top listing aside from the Faye we moved. In control that is the #1 listing full stop; in V1 it is the listing directly under the moved Faye.
The bundle was rebuilt, but SWF178 is **unchanged**: goals 507/508 and the V1 JS are identical to R1. Probe `testing/swf178-recon/r2-goals.js`, results `swf178-recon/r2/r2-goals.json`. Select plan moves the SPA to the next step, so use a fresh page per click.
| Scenario | #1 / #2 | 508 expected → actual | 507 |
|---|---|---|---|
| control default | AXA / AXA | #1 fires ✓ | n/a (no baseline) |
| control High→Low | Seven Corners | #1 fires ✓ | – |
| control Best Rated | Faye (native) | #1 should fire → **no** ✗ | – |
| control CFAR filter | Faye (native) | #1 should fire → **no** ✗ | – |
| V1 default | Faye[TAG] / AXA | #2 AXA should fire → **no** ✗ (BUG-01) | Faye fires ✓ |
| V1 High→Low | Seven Corners | #1 fires ✓ | – |
| V1 Best Rated | Faye (no tag ✓) | #1 should fire → **no** ✗ | – |
| V1 CFAR filter | Faye **[TAG]** | change should be removed → **still tagged ✗ (NEW BUG-03)**; 508 no ✗ | 507 fires ✗ (should not) |
Native per-partner goals fire in both arms: 100038391 (all), 100038392 AXA, 100038393 Faye, 100038394 Seven Corners, 100038414. 393 can serve as the Faye baseline.
Suggested 508 selector: `[data-unique*="-Listing-Only"]:first-child:not(.cre-t-178-faye-first) [data-unique="outbound-partner-see-plans-button"], .cre-t-178-faye-first + [data-unique*="-Listing-Only"] [data-unique="outbound-partner-see-plans-button"]`. This needs V1 to skip the change and remove the class when a filter is active (only CFAR was tested; the "Filter results" panel still needs a test).

### When Faye is NOT in the results (2026-12-01, V1 arm; probes r2-nofaye*.js, json in swf178-recon/r2/)
- **Destination Cuba**: AXA only (4 plans). Russia: 1 Trawick only. Iran, North Korea, Ukraine: no results.
- **Trip cost under $1,000**: $500 and $900 have no Faye ($1,000 has Faye; $750 didn't load).
- **Departure within 2 days**: tomorrow and +2 days have no Faye; +3 days has Faye.
- Faye IS present for: Japan, Mexico, Canada, UK, Australia, Italy; states CA, TX, WA, FL, IL, PA, MD, IN, NH, MO, HI; ages 1–90; trips of 1 and 95 days; costs $1k–$100k; departure up to 18 months out.
- NY: the quote flow won't accept NY ("Where is home?" step), so there are no results. 200-day trip and $0 cost: no results.
- With no Faye, V1 does nothing (no tag, no reorder, no JS errors). That's correct. Goal 508's `:first-child:not(Faye)` should match #1 there (not click-tested).

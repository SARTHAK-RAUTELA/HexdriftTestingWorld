# SWF177 (exp 100053185) — Pet Insurance Gurus "Remove Pricing"

**Test date:** 2026-11-27 · **Browsers:** Chrome Desktop, Safari Desktop (WebKit), Pixel 5, iPhone 12 (WebKit), iPad Gen 7
**Force URLs:** `?cro_mode=qa&_conv_eforce=100053185.1000258160` (control) / `…161` V1 / `…162` V2 / `…163` V3
**URLs:** `/`, `/home/`, `/comparison/`, `/compare/` · all users
**Code:** V1 `local_testing/Local2/variation/vB.js|css`, V2 `v2.js|css`, V3 `va3.js|css` (all labelled `cre-t-177`, dated 2026-11-27). v2.css == va3.css (CRLF only).
**Report:** [swf177-remove-pricing-qa-report.html](swf177-remove-pricing-qa-report.html) · artifact https://claude.ai/artifact/P3VMZqpLGGCwSph99U3e8o
**Spec:** `testing/swf177-remove-pricing.spec.js` · recon/probes: `testing/swf177-recon/` · results `swf177-results/`, shots `swf177-screenshots/`

## Brief (ticket sheet + wireframe `Group 1.png`)
| | Control | V1 | V2 | V3 |
|---|---|---|---|---|
| #1 | Lemonade 9.6 | **Spot** 9.6 | Lemonade 9.6 | **Spot** 9.6 |
| Listing design | current (prices) | current (prices) | non-pricing (Figma) | non-pricing (Figma) |
| #1 copy/prices/tracking | current | Spot copy (from live /comparison/) | current | Spot copy |
| Yellow bar #1 | current | Spot Visa bar (staging /comparison/) | current | Spot Visa bar |
Rows 2–10 identical in all arms: ASPCA 8.7, Fetch 8.4, Embrace 8.5, Pumpkin 8.1, Figo 7.4, Trupanion 6.9 Good, Liberty Mutual 5.1, Odie 4.8, AKC 4.3. All arms: #1 also in Best Overall, hide filters, disable exit modal.
Wireframe V2/V3 desktop: cost info removed, **bullet column wider**, score moved to right column above VIEW PLANS, score+button+microcopy vertically centred. Mobile: logo+score row, then the first desktop bullet as centred copy (editable), VIEW PLANS, guarantee, yellow bar.
Tinyurls: `2ped7xmu` → live `/comparison/`, `3yaww965` → `stg-petinsurancepluginupdate-staging.kinsta.cloud/comparison/`. Native Spot there: link `go.petinsurancegurus.com/9W598/548B3D/`, $28.79 base ($24.90 after CRE-T-143), 90%, **$10,000** annual benefit, Visa bar — the code's hardcoded copy matches, except the benefit is never written.

## Findings (round 1)
| ID | Sev | Summary |
|---|---|---|
| BUG-01 | High | V1: Spot card (and Best Overall) shows **Lemonade's Annual Benefit $20,000** on `/`, `/home/`, `/compare/` every load, and usually **Lemonade's price $20.28/mo** (also on mobile, where it's the biggest text). Code writes the CRE-T-143 spans once, then `if (map.spot) return` skips every later pass, so CRE-T-143 re-writing its spans wins; benefit column is never touched. Native Spot = $24.90 / $10,000. |
| BUG-02 | High | Goals: per-partner Convert goals exist for Lemonade (100034512 + 100034513; Best Overall on /comparison/ fires 514) and ASPCA (100034516) but **no Spot goal** — V1/V3 #1 and Best Overall Spot clicks fire only the generic 100034508/509 (CTA) / 510 (logo). Even native Spot on control /comparison/ has no partner goal. Affiliate attribution itself is fine: site handler rewrites Spot href to `548B3D/?sub1=%2F&sub5=null&sub3=<exps>&sub4=<vars>` incl. 100053185/…161/…163. |
| BUG-03 | High | Intermittent: variation not applied on `/` in ~15–30% of loads (V1 1/12, V2 4/19, V3 2/14) → V1/V3 Lemonade stays #1 with old ratings, V2 desktop has **no score at all** (native hidden by CSS, clone missing). Root cause: the init auto-clicks Show More / Show Less; each click re-renders the whole `.plan-repeater` (new nodes), and the code only re-applies inside its 15s interval + verify at 0.4/1/1.8s. No MutationObserver. |
| BUG-06 | High | V1 only (intermittent: Chrome 2/7 tries, also Pixel 5 + Safari desktop): after a user clicks **Show More**, #8 Liberty Mutual shows **6.4 Good** and #9 Odie **5.9 Average** (sheet 5.1 / 4.8). The click re-renders the list with native ratings; V1's `isEverythingCorrect()` checks order, Spot, plan numbers and Best Overall but not rating text, so it never re-runs. V2/V3 escape only because the missing score clones force a full pass. |
| BUG-04 | Med | Control arm has no code and doesn't match the sheet's "Control (currently hardcoded)": Fetch 8.5 / Embrace 8.4 / Trupanion 6.8 vs sheet 8.4 / 8.5 / 6.9; `/comparison/` control = Spot #1, Pumpkin #4, Embrace #5, Liberty 6.4, Odie 5.9. Control vs variations differ in more than pricing; on /comparison/ control #1 == V1 #1. |
| BUG-05 | Med | V2/V3 desktop: bullet column **not widened** (372px at 1440, 275px at 1024 — identical to control); left column stays 476px with a 240px logo → ~230px blank gap. Wireframe: "Make bullet copy element wider". |
| Q-01 | — | "Disable exit modal": no exit modal appears on any arm/page after an exit-intent trigger; `.exit-modal` (the CSS hide rule) matches nothing on the site. Which modal is meant? |
| LOW-01 | Low | All three CSS files are reused scratch files: duplicated header + ~500 lines of leftover cre-t-164 rules; V1 CSS also carries V2/V3-only rules. Harmless today (guarded by `body.cre-t-164-default`), but should be stripped. |
| NOTE | — | Pre-existing (not SWF177): control /comparison/ Spot shows $24.90 in #1 but $28.79 in Best Overall (CRE-T-143 doesn't discount that card). iPad (810px) uses the desktop layout with logo above bullets. |

## Gotchas learned
- **Show More/Less on this site rebuilds the whole listing** (`.plan-repeater` and every card get new nodes). Any test that mutates cards must re-apply via MutationObserver, not a time-boxed interval.
- Only 7 cards are in the DOM while collapsed on `/`, `/home/`, `/compare/`; #8–#10 exist only after Show More. `/comparison/` keeps all 10.
- Convert goal IDs are readable from `metrics.convertexperiments.com/v1/track/...` POST bodies (`"goalId"`). Wait ≥8s after the click — a 3s wait sometimes misses the batch.
- Git Bash rewrites a bare `/` CLI arg into a Windows path — `export MSYS_NO_PATHCONV=1` before node probes that take a URL path.

## Results (2026-11-27, conclusive variation checks passed)
Chrome desktop 11/15 · Safari desktop 5/9 · iPad 4/6 · Pixel 5 10/15 · iPhone 12 5/7 (+ re-run) = **35/52, NOT READY**. Control fails by design (BUG-04).
Inconclusive: WebKit 60s `.plan-box` timeouts (Safari 3, iPhone 12 4 after re-run, iPad 4); `/comparison/` #8–10 "rating empty" on iPad/WebKit = cards inside the collapsed Show More area (same in control) → test artifact.

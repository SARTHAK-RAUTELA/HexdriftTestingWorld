# Travel Insurance Gurus — client notes

- **Production = https://www.travelfullyinsured.com/** (client confirmed 2026-11-20). travelinsurancegurus.com is NOT the build target; staging is travelinsuarancegurus-web.vercel.app.
- Same Swiftest family as Pet/Renters Insurance Gurus, but **Next.js (React), not WordPress/Oxygen** — client-side routing, hydration.
- Convert project bundle: `cdn-4.convertexperiments.com/v1/js/10007679-10007822.js`.

## Quirks
- **React hydration wipes `<body>` classes added before hydration** (React error #418). Any variation that adds `body.cre-t-XXX` at init and scopes CSS to it will render unstyled. Check `document.body.className` after ~6s on every test (SWF170 BUG-01).
- **Preview links:** experiments in "active" (QA) status do NOT apply with `_conv_eforce` alone. Working form:
  `?utm_campaign=<Audience campaign>&convert_action=convert_vpreview&convert_e=<exp>&convert_v=<var>&_conv_eforce=<exp>.<var>`.
  Read the audience rule from the bundle (e.g. SWF170 audience 10008313 = utm_campaign contains `Cro170mode`; SWF171/172 audience 10008294 = cookie `cro_mode=qa`).
- Preview bucketing does not persist across full navigations: after leaving the homepage, Convert re-buckets on `/quote` (SWF170 landed in V2 on /quote). To test /quote behaviour, re-append the preview params to the /quote URL.
- Funnel: `/quote` step 1 "Where to?" (destination input pre-fills from `?dest=`); `/quote?step=select&dest=&dep=&ret=&state=&cost=&type=FLIGHT&paid=&dob=` loads results directly.
- Homepage CTAs are `form[action="/go/quote"]` (header sticky form is outside `main section`).
- Other tests on the same surfaces: SWF172 (hero restyle, exp 100053055), SWF171 (/quote banner, exp 100053062), 100053021 (A/A sitewide).
- Bash heredocs containing `\'` break in this env — write scripts with the Write tool.

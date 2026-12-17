// SWF179 R2 report content (findings / passes / notes), used by build-report.js
const BUGS = [
  { id: 'BUG-01', sev: 'High', status: 'Still open (partly fixed)', where: 'V4 · mobile 371–399px (iPhone 12/13/14/15, iPhone SE 2/3, iPhone X/11 Pro, Pixel 5)', tests: 'V4-07',
    title: 'V4 "We Give Back ♥" still overflows the mobile header: the label is cut off at the right edge and the page scrolls sideways',
    body: 'The new mobile CSS (14px nav text + 7px gaps at ≤768px, 12px at ≤370px) helps, but it is <strong>only in V4</strong> and is not small enough for "We Give Back ♥". Measured page overflow (Chromium, deployed code): 360–370px ok, <strong>371px +28</strong>, <strong>375px +24</strong>, 380px +19, <strong>390px +9</strong>, 393px +6. It fits from 400px up. In R1 it was 375 +36 / 390 +21. On iPhone 12 (390px, WebKit) the page is 399px wide: "Back" is clipped at the edge (screenshot). Fails V4-07 on Pixel 5 and iPhone 12. Passes the 360px check (V4-08). The 371–393px band is still the worst, because the ≤370px rule doesn\'t cover it.',
    fix: 'Replace the current ≤768/≤370 nav rules with the CSS below, in <strong>all 5 arms</strong>. It is verified in all 5 arms in Chromium at 360, 365, 370, 371, 375, 390, 393, 414, 430, 431, 500, 768, 992, 1000, 1024, 1060, 1061, 1080, 1100, 1149, 1150 and 1200px, with no overflow anywhere. It also fixes BUG-03. Keep the ≤370px block: without it V4 overflows by 7px at 360px. The R1 suggestion no longer works as written, because the new <code>html body.cre-t-179 …</code> rules out-rank it. This version uses stronger selectors.<pre>__FIX__</pre>' },
  { id: 'BUG-03', sev: 'Medium', status: 'New (also in R1 code, not covered in R1)', where: 'V4 (V1–V3 slightly) · desktop 992–1149px (iPad landscape, laptops at 125% Windows scaling ≈ 1093px)', tests: 'V4-11 + width sweep',
    title: 'V4 "We Give Back ♥" overflows the desktop header between 992 and 1149px',
    body: 'Between 992 and 1149px the site switches to the desktop header. The site shrinks the logo to 350px only up to 1060px; from 1061px it is back to 450px. The longer V4 label then doesn\'t fit. V4 overflow: 992px +26, 1000px +18, 1010px +8, <strong>1061px +57</strong>, <strong>1080px +38</strong>, 1100px +18. It fits from 1150px up. V1–V3 overflow +7px at 1061px only. Control fits everywhere. At 1080px the "Prices" button is pushed half off-screen (screenshot). Fails V4-11 on Chrome and Safari desktop. The common 1366px laptop at 125% Windows scaling gives a viewport of about 1093px, in the worst part of this band. R1 checked desktop at 1440px only. The relevant CSS is unchanged since R1, so this was already present then.',
    fix: 'The last media block of the BUG-01 CSS (330px logo + 12px nav gaps at 992–1149px) fixes this in every arm (verified).' },
  { id: 'Q-02', sev: 'Question', status: 'New in R2', where: 'V1–V4 nav item · all devices', tests: 'V1-01b V2-01b V3-01b V4-01b',
    title: 'The heart moved to before the label ("♥ Donate", "♥ We Give Back"). The brief asks for after.',
    body: 'In R1 the heart sat after the label, as the brief asks ("Donate ♥"). The new code puts the <code>&lt;img&gt;</code> first and switches <code>margin-left</code> to <code>margin-right</code>, so all 4 heart arms now show the heart <strong>before</strong> the text. The wireframe shows it that way, but the brief overrides the wireframe on this. The heart is still 12×11px, 5px from the text and vertically centred, so it is a placement question, not a styling bug. The -01b check fails on all 4 browsers/devices for this reason only.',
    fix: 'If the client asked for "♥ Donate", nothing to do: treat -01b as passed. If not, revert line 183 of the JS (text first, then <code>&lt;img&gt;</code>) and switch <code>margin-right</code> back to <code>margin-left</code>. Please confirm which one is wanted.' },
  { id: 'SITE-01', sev: 'Info', status: 'Unchanged (site)', where: 'Site · all arms incl. control · WebKit', tests: 'V3-01 V4-09 (Safari) · Control-09 V2-09 V3-09 (iPhone 12)',
    title: 'Intermittent JS error from the site\'s breed selector: "i.tippy is not a function" (not caused by SWF179)',
    body: 'Same site load-order race as R1. The site\'s breed-select bundle sometimes calls <code>tippy()</code> before tippy has loaded. In R2 it hit 5 WebKit runs, including the <strong>control</strong>. All 5 passed on rerun. SWF179 code never touches tippy.',
    fix: 'Optional, site side: guard the tooltip init. Not a launch blocker.' },
  { id: 'Q-01', sev: 'Question', status: 'Still waiting for the client', where: 'Convert goals', tests: 'all -05/-06/-10',
    title: 'Custom goals: confirm 100038615 / 100038616 are the "same as SWF167" goals',
    body: 'Unchanged from R1. The same 3 goals are attached, and all fire in every arm on all 4 browsers/devices: nav click → <strong>100038615</strong>, FAQ open → <strong>100038616</strong>, outbound partner click → <strong>100034508</strong>. SWF167\'s old goal 100038337 is not attached.',
    fix: 'Client to confirm 100038615 = "Clicks on Donate link" and 100038616 = "Donations FAQ opens".' },
  { id: 'NOTE-01', sev: 'Low', status: 'Unchanged (optional)', where: 'All arms (incl. control)', tests: 'code review',
    title: 'Minor, equal across arms: FAQ-open goal also fires on the click that closes the FAQ; nav item is not keyboard-focusable',
    body: 'Unchanged from R1. Both are inherited from SWF167 V2 and identical in all 5 arms, so they don\'t bias the test.',
    fix: 'Optional: fire 100038616 only when the item becomes <code>active</code>. Render the nav item as <code>&lt;a href="#" role="button"&gt;</code>.' },
];
const RETEST = [
  ['BUG-01 High: V4 mobile header overflow', 'Partly fixed: fits at 360–370px now, but still +9px at 390px and +24px at 375px', 'f'],
  ['BUG-02 Medium: V1–V3 +5px at 320px', 'Closed: 320px is below the 360px mobile support floor. All arms fit at 360px on Pixel 5 and iPhone 12', 'p'],
  ['SITE-01 tippy error (site)', 'Unchanged, not SWF179', 's'],
  ['Q-01 goal IDs', 'No answer yet. The goals still fire correctly', 's'],
  ['NOTE-01 FAQ goal on close / keyboard', 'Unchanged (optional)', 's'],
  ['Other R2 changes: heart hover filter, SWF167 hide rules', 'OK. The heart no longer dims on hover. The SWF167 hide rules are harmless (SWF167 isn\'t in the bundle)', 'p'],
  ['NEW: heart moved before the label (V1–V4)', 'Question Q-02: the brief says after', 'q'],
  ['NEW: V4 desktop overflow 992–1149px', 'BUG-03 Medium (present in R1 code, not covered then)', 'f'],
];
const PASSES = [
  '<strong>Header label</strong> per arm on all 4 browsers/devices: Control "Donate" (no heart), V1–V3 "Donate" + heart, V4 "We Give Back" + heart. Contact is hidden. The item is last, after How We Rank and About. Font, size, weight and colour match the neighbouring links (-01).',
  'Heart: 12×11px, 5px from the text, vertically centred within 1px, red <code>#D44352</code>. On hover it now stays red: the site\'s nav-image darkening is cancelled (-01, -02). Its side is covered in Q-02.',
  '<strong>Hero copy</strong>: Control/V1/V4 unchanged ("We donate for every policy purchased"). V2/V3 add ", plus match your donations" in the same 14px / 400 Montserrat (-03).',
  '<strong>V3 decorations</strong> are still correct. The red underline spans "match your donations", with the heart right after "donations", raised, on desktop and mobile (-03).',
  'Donation FAQ is first in every arm, with the exact copy, collapsed on load (-04). The nav link scrolls to it and opens it (-05). Opening a native FAQ closes it (-06).',
  'All 4 target URLs render each arm (-09). The desktop header fits at 1024px and 1440px in all arms (-07, -11). Control fits at every width tested.',
  '<strong>Goals</strong>: 100038615, 100038616 and 100034508 fire in every arm on every device (-05, -06, -10).',
];
const NOTES = [
  '<strong>What changed since R1</strong> (deployed code; Convert still shows version 12): V1–V4 heart moved before the label; heart hover <code>filter:none</code>; SWF167 nav/FAQ hide rules in V1–V4; V4 only: mobile nav 14px / 7px gaps at ≤768px and 12px at ≤370px. Control is byte-identical to R1.',
  '<strong>Local files are stale.</strong> <code>local_testing/Local2/variation/</code> vB/v2/va3/v4 no longer match what is deployed: they have been reused for other tickets. This round tested the deployed code taken from <code>window.convert.data</code>.',
  '<strong>The audience is still QA-only</strong> (<code>utm_campaign</code> contains <code>Cro179mode</code>). Switch it to <strong>All users</strong> at launch.',
  '"Pass (rerun)" = failed only on the site\'s tippy error (SITE-01), or the partner listings loaded late on WebKit. Passed on a second run.',
  'Not covered: real iOS/macOS hardware (Playwright WebKit used), Edge/Firefox (not requested), Convert reporting.',
];
module.exports = { BUGS, RETEST, PASSES, NOTES };

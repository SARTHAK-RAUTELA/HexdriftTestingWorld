// AFP44 — FP&A Forum Pricing Page (VWO exp 90), 2026-11-16.
// Variation (cre-t-44): replaces the top of /afp-fp-a--forum/pricing (intro, centred "Pricing"
// heading, grey price table, two orange pill CTAs, Affirm line) with one redesigned section:
// serif title, meta line, intro, "Pricing" + orange callout, navy-header table with a highlighted
// early-bird row + badge, footnote, two CTAs + Affirm, and an eligibility/team note block.
// Desktop only (CSS gate 1200px). Expected values: wireframe "Group 1 (1).png" + client answers:
//   - CTA amount = $400 (not the Figma $200)
//   - row 3 = "Register after February 19 and onsite"
//   - "View eligibility details" → existing eligibility page (same as control)
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const PAGE = 'https://www.financialprofessionals.org/afp-fp-a--forum/pricing';
const PD = {
  control: 'eyJhIjoiMDg0ODI1ODRmOWUxYzM5MjliMjg1NDlhYzRkMWMwYTYiLCJlIjp7IjkwIjp7InYiOiIxIiwiZCI6MCwicyI6MCwidGciOjAsInQiOjAsInRkIjowLCJsIjowLCJhbGgiOjAsImlwbGUiOjAsImlobyI6MCwicGFoaSI6bnVsbCwic2FiZXIiOm51bGwsIm5ld1F1ZXJ5Qm94IjpudWxsLCJkYXRhUmVnaW9uIjpudWxsLCJtYXRjaFR5cGUiOm51bGwsImNuIjoidW5kZWZpbmVkIiwidXJsIjoiaHR0cHMlMjUzQSUyNTJGJTI1MkZ3d3cuZmluYW5jaWFscHJvZmVzc2lvbmFscy5vcmclMjUyRmFmcC1mcC1hLS1mb3J1bSUyNTJGcHJpY2luZyIsImFwcCI6ImFwcCIsInRzIjoxNzk0NDg0NDczNzkzfX19',
  variation: 'eyJhIjoiMDg0ODI1ODRmOWUxYzM5MjliMjg1NDlhYzRkMWMwYTYiLCJlIjp7IjkwIjp7InYiOiIyIiwiZCI6MCwicyI6MCwidGciOjAsInQiOjAsInRkIjowLCJsIjowLCJhbGgiOjAsImlwbGUiOjAsImlobyI6MCwicGFoaSI6bnVsbCwic2FiZXIiOm51bGwsIm5ld1F1ZXJ5Qm94IjpudWxsLCJkYXRhUmVnaW9uIjpudWxsLCJtYXRjaFR5cGUiOm51bGwsImNuIjoidW5kZWZpbmVkIiwidXJsIjoiaHR0cHMlMjUzQSUyNTJGJTI1MkZ3d3cuZmluYW5jaWFscHJvZmVzc2lvbmFscy5vcmclMjUyRmFmcC1mcC1hLS1mb3J1bSUyNTJGcHJpY2luZyIsImFwcCI6ImFwcCIsInRzIjoxNzk0NDg0NDk5OTExfX19',
};
const url = (arm) => `${PAGE}?_vis_preview_data=${PD[arm]}`;

const OUT = path.join(__dirname, '..', 'qa-knowledge-base', 'afp', 'afp44-qa');
const results = [];
let project = '';

const PREP = `
  window.__errors = [];
  window.addEventListener('error', function (e) { window.__errors.push(String(e.message)); });
  document.addEventListener('DOMContentLoaded', function () {
    var st = document.createElement('style');
    st.textContent = '#truste-consent-track,#hubspot-messages-iframe-container,#hs-web-interactives-top-anchor{display:none!important}';
    document.head.appendChild(st);
  });
  setInterval(function () {
    document.querySelectorAll('body > div, body > iframe').forEach(function (el) {
      if (el.__chk) return;
      if ((el.id || '').toLowerCase().indexOf('vwo') > -1 || /Preview Mode/.test(el.textContent || '')) { el.style.setProperty('display', 'none', 'important'); el.__chk = 1; }
    });
  }, 200);
`;

// Results are judged in the JSON/report; a failing check must not stop the serial run.
function check(pass) { test.info().annotations.push({ type: pass ? "check-pass" : "check-fail" }); }
function slug(s) { return s.replace(/[^a-z0-9]+/gi, '-').toLowerCase(); }
async function shot(page, name, opts = {}) {
  const dir = path.join(OUT, slug(project));
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, `${name}.png`);
  await page.screenshot({ path: file, ...opts }).catch(() => {});
  return path.relative(OUT, file).replace(/\\/g, '/');
}
async function shotEl(page, sel, name) {
  const dir = path.join(OUT, slug(project));
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, `${name}.png`);
  await page.locator(sel).first().screenshot({ path: file }).catch(() => {});
  return path.relative(OUT, file).replace(/\\/g, '/');
}
function record(id, title, pass, detail, shots = [], severity = '') {
  results.push({ id, title, pass, detail, shots, severity });
}

async function open(page, arm, width = 1440) {
  await page.setViewportSize({ width, height: 900 });
  await page.addInitScript({ content: PREP });
  await page.goto(url(arm), { waitUntil: 'domcontentloaded' });
  await page.waitForLoadState('load').catch(() => {});
  if (arm === 'variation') await page.waitForSelector('body.cre-t-44-ready', { timeout: 20000 }).catch(() => {});
  else await page.waitForTimeout(5000);
  await page.waitForTimeout(1000);
}

const vis = `(el) => !!el && el.getBoundingClientRect().height > 0 && getComputedStyle(el).display !== 'none' && getComputedStyle(el).visibility !== 'hidden'`;

async function state(page) {
  return page.evaluate((visSrc) => {
    const vis = eval(visSrc);
    const q = (s) => document.querySelector(s);
    const cs = (el) => el && getComputedStyle(el);
    const txt = (s) => { const e = q(s); return e ? e.innerText.replace(/\s+/g, ' ').trim() : null; };
    const sec = q('.cre-t-44-pricing');
    const rows = [...document.querySelectorAll('.cre-t-44-table tbody tr')].map(tr => ({
      label: tr.querySelector('th span') ? tr.querySelector('th span').innerText.trim() : tr.querySelector('th').innerText.trim(),
      badge: tr.querySelector('.cre-t-44-badge') ? tr.querySelector('.cre-t-44-badge').innerText.trim() : null,
      prices: [...tr.querySelectorAll('td')].map(td => td.innerText.trim()),
      bg: cs(tr).backgroundColor, font: cs(tr.querySelector('td')).fontFamily.split(',')[0],
    }));
    const heads = [...document.querySelectorAll('.cre-t-44-table thead th')].map(th => ({
      title: th.childNodes[0].textContent.trim(), sub: th.querySelector('span') ? th.querySelector('span').innerText.trim() : '',
      bg: cs(th).backgroundColor, color: cs(th).color,
    }));
    const ctlTable = [...document.querySelectorAll('.sfContentBlock table')][0];
    const ctlRows = ctlTable ? [...ctlTable.querySelectorAll('tr')].map(tr => [...tr.querySelectorAll('td,th')].map(c => c.innerText.trim())) : [];
    const hidden = {};
    ['intro', 'heading', 'table', 'ctas', 'affirm'].forEach(k => { const e = q('.cre-t-44-hide-' + k); hidden[k] = e ? !vis(e) : 'missing'; });
    const cta = (s) => { const a = q(s); if (!a) return null; const c = cs(a); return { text: a.innerText.trim(), href: a.getAttribute('href'), bg: c.backgroundColor, color: c.color, radius: c.borderRadius, size: c.fontSize, h: Math.round(a.getBoundingClientRect().height) }; };
    const img = q('.cre-t-44-affirm img');
    const title = q('.cre-t-44-title');
    return {
      combo: window._vwo_exp && window._vwo_exp[90] && window._vwo_exp[90].combination_chosen,
      bodyClass: document.body.className,
      sectionCount: document.querySelectorAll('.cre-t-44-pricing').length,
      sectionVisible: vis(sec),
      sectionBeforeIntro: !!(sec && q('.cre-t-44-hide-intro') && (sec.compareDocumentPosition(q('.cre-t-44-hide-intro')) & 4)),
      hidden,
      title: title && { text: title.innerText.trim(), font: cs(title).fontFamily.split(',')[0], size: cs(title).fontSize, color: cs(title).color, tag: title.tagName,
        fontLoaded: document.fonts ? document.fonts.check('600 48px kepler-std-semicondensed-dis') : null },
      h1Count: [...document.querySelectorAll('h1')].filter(vis).length,
      meta: txt('.cre-t-44-meta'), intro: txt('.cre-t-44-intro'), subtitle: txt('.cre-t-44-subtitle'),
      callout: txt('.cre-t-44-callout'), calloutBg: q('.cre-t-44-callout') && cs(q('.cre-t-44-callout')).backgroundColor,
      calloutBorder: q('.cre-t-44-callout') && cs(q('.cre-t-44-callout')).borderLeftColor,
      heads, rows, ctlRows,
      badge: q('.cre-t-44-badge') && { text: q('.cre-t-44-badge').innerText.trim(), bg: cs(q('.cre-t-44-badge')).backgroundColor, color: cs(q('.cre-t-44-badge')).color },
      footnote: txt('.cre-t-44-footnote'), footnoteAlign: q('.cre-t-44-footnote') && cs(q('.cre-t-44-footnote')).textAlign,
      register: cta('#cre-t-44-cta-register'), team: cta('#cre-t-44-cta-team'),
      affirm: img && { src: img.getAttribute('src'), loaded: img.complete && img.naturalWidth > 0, text: txt('.cre-t-44-affirm p') },
      notes: [...document.querySelectorAll('.cre-t-44-notes p')].map(p => p.innerText.replace(/\s+/g, ' ').trim()),
      elig: q('.cre-t-44-notes a') && { text: q('.cre-t-44-notes a').innerText.trim(), href: q('.cre-t-44-notes a').getAttribute('href') },
      ctlRegister: [...document.querySelectorAll('.sfContentBlock a[href*="FPAForumMbrRedirector"]')].map(a => ({ text: a.innerText.trim(), href: a.getAttribute('href'), vis: vis(a) })),
      ctlTeam: [...document.querySelectorAll('.sfContentBlock a[href*="powerforms.docusign.net"]')].map(a => ({ text: a.innerText.trim(), href: a.getAttribute('href'), vis: vis(a) })),
      below: ['Special Pricing Options', 'Team Registration', 'Day Pass', "What's Included", 'Make Your Case for Approval'].map(t => ({ t, vis: [...document.querySelectorAll('h1,h2,h3,h4,h5,strong,p')].some(e => e.innerText && e.innerText.trim().startsWith(t) && vis(e)) })),
      overflowX: document.documentElement.scrollWidth > window.innerWidth,
      tableWrap: q('.cre-t-44-table-wrap') && { w: Math.round(q('.cre-t-44-table-wrap').getBoundingClientRect().width), sw: q('.cre-t-44-table-wrap').scrollWidth, cw: q('.cre-t-44-table-wrap').clientWidth },
      actionsTop: [...document.querySelectorAll('.cre-t-44-actions > *')].map(e => Math.round(e.getBoundingClientRect().top)),
      errors: window.__errors || [],
    };
  }, vis);
}

test.describe.configure({ mode: 'serial' });
test.beforeAll(async ({}, info) => { project = info.project.name; });
test.afterAll(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, `results-${slug(project)}.json`), JSON.stringify(results, null, 2));
});

test.describe('Variation 1440', () => {
  let s;
  test.beforeAll(async ({ browser }) => {
    const page = await browser.newPage();
    await open(page, 'variation');
    s = await state(page);
    fs.mkdirSync(path.join(OUT, slug(project)), { recursive: true });
    fs.writeFileSync(path.join(OUT, slug(project), 'v-state-1440.json'), JSON.stringify(s, null, 2));
    await shot(page, 'v-1440-full', { fullPage: true });
    await page.close();
  });

  test('TC-01 variation applied, section inserted once, control blocks hidden', async ({ page }) => {
    await open(page, 'variation');
    const sh = await shotEl(page, '.cre-t-44-pricing', 'v-section');
    const sh2 = await shot(page, 'v-1440-top');
    const allHidden = Object.values(s.hidden).every(v => v === true);
    const pass = s.combo === '2' && s.sectionCount === 1 && s.sectionVisible && s.sectionBeforeIntro && allHidden;
    record('TC-01', 'Variation applied: new pricing section inserted once in place of the old top blocks (intro, Pricing heading, table, CTAs, Affirm)', pass,
      `combo=${s.combo}, sections=${s.sectionCount}, visible=${s.sectionVisible}, hidden=${JSON.stringify(s.hidden)}`, [sh2, sh]);
    check(pass);
  });

  test('TC-02 title, meta line, intro copy', async () => {
    const exp = {
      title: 'Register for the FP&A Forum',
      meta: 'March 22–24, 2027 · Hyatt Regency, 601 Loyola Avenue, New Orleans, LA',
      intro: 'Join 500+ finance professionals for three days of learning and networking, with sessions, hands-on workshops, keynotes and meals included in full-event registration.',
    };
    const pass = s.title.text === exp.title && s.meta === exp.meta && s.intro === exp.intro && s.title.tag === 'H1' && s.h1Count === 1;
    record('TC-02', 'Title (single H1), meta line and intro copy match the wireframe', pass,
      `title="${s.title.text}" (${s.title.tag}, ${s.title.font} ${s.title.size}, ${s.title.color}, font loaded=${s.title.fontLoaded}), visible H1s=${s.h1Count}; meta="${s.meta}"; intro="${s.intro}"`);
    check(pass);
  });

  test('TC-03 Pricing subtitle + callout', async () => {
    const pass = s.subtitle === 'Pricing' && /^Register by December 11 to save \$\d+ on full-event registration\.$/.test(s.callout)
      && s.calloutBg === 'rgb(254, 241, 226)' && s.calloutBorder === 'rgb(251, 143, 46)';
    record('TC-03', '"Pricing" subtitle + orange callout (cream bg, orange left border)', pass,
      `subtitle="${s.subtitle}", callout="${s.callout}", bg=${s.calloutBg}, border=${s.calloutBorder}`);
    check(pass);
  });

  test('TC-04 table header: 5 columns with sub-labels, navy bg', async ({ page }) => {
    const exp = [
      ['Registration Deadline', ''],
      ['Insider', 'Attended the Forum in 2025 or 2026'],
      ['Member or FPAC', 'AFP member or FPAC credential holder'],
      ['Team', '2+ attendees from the same company'],
      ['Non-Member', ''],
    ];
    const pass = s.heads.length === 5 && exp.every(([t, sub], i) => s.heads[i].title === t && s.heads[i].sub === sub)
      && s.heads.every(h => h.bg === 'rgb(0, 43, 73)' && h.color === 'rgb(255, 255, 255)');
    await open(page, 'variation');
    const sh = await shotEl(page, '.cre-t-44-table-wrap', 'v-table');
    record('TC-04', 'Table header: 5 columns + grey sub-labels on navy (#002B49)', pass,
      s.heads.map(h => `${h.title}${h.sub ? ' / ' + h.sub : ''}`).join(' | '), [sh]);
    check(pass);
  });

  test('TC-05 prices identical to control table', async ({ browser }) => {
    const page = await browser.newPage();
    await open(page, 'control');
    const c = await state(page);
    await page.close();
    const ctl = c.ctlRows.slice(1, 4).map(r => r.slice(1, 5));
    const v = s.rows.map(r => r.prices);
    const pass = ctl.length === 3 && JSON.stringify(ctl) === JSON.stringify(v);
    record('TC-05', 'All 12 prices equal the live control table (read dynamically, not hard-coded)', pass,
      `control=${JSON.stringify(ctl)} variation=${JSON.stringify(v)}`);
    check(pass);
  });

  test('TC-06 row labels (client: row 3 = "Register after February 19 and onsite")', async () => {
    const exp = ['Register by December 11', 'Register by February 19', 'Register after February 19 and onsite'];
    const got = s.rows.map(r => r.label);
    const pass = JSON.stringify(got) === JSON.stringify(exp);
    record('TC-06', 'Row labels — row 3 must read "Register after February 19 and onsite" (client answer)', pass,
      `got ${JSON.stringify(got)}; expected ${JSON.stringify(exp)}`, [], pass ? '' : 'High');
    check(pass);
  });

  test('TC-07 early-bird row highlight + badge', async () => {
    const r = s.rows[0];
    const pass = r.bg === 'rgb(231, 241, 248)' && /Bold/.test(r.font) && s.badge && s.badge.bg === 'rgb(59, 122, 71)' && s.badge.color === 'rgb(255, 255, 255)'
      && s.rows.slice(1).every(x => x.bg === 'rgb(255, 255, 255)');
    record('TC-07', 'Early-bird row: light-blue bg, bold text, green "Save $X" badge; other rows white', pass,
      `row1 bg=${r.bg} font=${r.font}, badge=${JSON.stringify(s.badge)}, other rows=${s.rows.slice(1).map(x => x.bg).join(',')}`);
    check(pass);
  });

  test('TC-08 CTA copy (client: $400)', async ({ page }) => {
    await open(page, 'variation');
    const sh = await shotEl(page, '.cre-t-44-actions', 'v-actions');
    const pass = s.register.text === 'Register Now & Save $400' && s.team.text === 'Register Your Team';
    record('TC-08', 'Primary CTA reads "Register Now & Save $400" (client confirmed $400, not Figma $200)', pass,
      `register="${s.register.text}", team="${s.team.text}"`, [sh], pass ? '' : 'High');
    check(pass);
  });

  test('TC-09 savings amount consistent across callout, badge, CTA and the page-bottom CTA', async ({ page }) => {
    await open(page, 'variation');
    const bottom = await page.evaluate(() => [...document.querySelectorAll('a')].filter(a => /SAVE \$/i.test(a.innerText) && a.getBoundingClientRect().height > 0 && !a.closest('.cre-t-44-pricing')).map(a => a.innerText.trim()));
    const amounts = [s.callout, s.badge && s.badge.text, s.register.text, ...bottom].map(t => (t.match(/\$(\d+)/) || [])[1]);
    const pass = new Set(amounts).size === 1;
    record('TC-09', 'One savings figure on the page (callout, badge, top CTA, bottom "Register Now and Save" CTA)', pass,
      `callout="${s.callout}", badge="${s.badge && s.badge.text}", CTA="${s.register.text}", bottom CTA(s)=${JSON.stringify(bottom)} → amounts ${JSON.stringify(amounts)}`, [], pass ? '' : 'Medium');
    check(pass);
  });

  test('TC-10 footnote', async () => {
    const pass = s.footnote === 'Full-event registration. All prices are per person.' && s.footnoteAlign === 'right';
    record('TC-10', 'Footnote copy, right-aligned under the table', pass, `"${s.footnote}", align=${s.footnoteAlign}`);
    check(pass);
  });

  test('TC-11 CTA hrefs reuse the control links', async ({ browser }) => {
    const page = await browser.newPage();
    await open(page, 'control');
    const c = await state(page);
    await page.close();
    const strip = (h) => (h || '').replace(/[&?]__hs[a-z]+=[^&]*/g, '');
    const ctlReg = strip(c.ctlRegister[0] && c.ctlRegister[0].href);
    const regOk = strip(s.register.href) === ctlReg && /WebCode=FPAForumMbrRedirector/.test(s.register.href);
    const teamOk = c.ctlTeam.some(t => t.href === s.team.href);
    const pass = regOk && teamOk;
    record('TC-11', 'Register CTA → eWeb FPAForumMbrRedirector, Team CTA → DocuSign PowerForm (same as control)', pass,
      `register=${strip(s.register.href)} (control ${ctlReg}); team=${s.team.href}; control team links=${JSON.stringify(c.ctlTeam.map(t => t.href))}`);
    check(pass);
  });

  test('TC-12 Team CTA DocuSign accountId value', async () => {
    const id = (s.team.href.match(/accountId=([^&]+)/) || [])[1];
    // Verified 2026-11-16: the "…fp" URL still opens the "2027 AFP FP&A Forum Team Registrant" PowerForm.
    const pass = /^1a432a83-9313-4683-9e1f-72f3f903013fp?$/.test(id || '');
    record('TC-12', 'Team CTA DocuSign link opens the Team Registrant PowerForm', pass,
      `accountId=${id}. Note: copied from the first control team link, which carries a stray trailing "p" (…903013fp). DocuSign ignores it — the form loads identically to the clean link. Inherited control typo, info only.`, [], id && id.endsWith('fp') ? 'Info' : '');
    check(pass);
  });

  test('TC-13 CTA styling + hover', async ({ page }) => {
    await open(page, 'variation');
    const cta = page.locator('#cre-t-44-cta-register');
    await cta.scrollIntoViewIfNeeded();
    await page.mouse.move(0, 0);
    await cta.hover();
    await page.waitForTimeout(400);
    const hov = await cta.evaluate(a => ({ bg: getComputedStyle(a).backgroundColor, color: getComputedStyle(a).color }));
    const sh = await shotEl(page, '.cre-t-44-actions', 'v-actions-hover');
    const base = s.register.bg === 'rgb(251, 143, 46)' && /^rgb\(0, (43, 73|0, 0)\)$/.test(s.register.color) && s.team.bg === 'rgb(251, 143, 46)' && parseFloat(s.register.radius) > 100;
    const pass = base && hov.bg === 'rgb(122, 70, 22)' && hov.color === 'rgb(255, 255, 255)';
    record('TC-13', 'CTAs: orange #FB8F2E pills, navy/black text (black since 2026-11-17, = site pills), sentence case; hover → #7A4616 / white', pass,
      `base bg=${s.register.bg} color=${s.register.color} radius=${s.register.radius} h=${s.register.h}; hover bg=${hov.bg} color=${hov.color}`, [sh]);
    check(pass);
  });

  test('TC-14 CTAs + Affirm on one row, Affirm logo loads', async () => {
    const oneRow = s.actionsTop.length === 3 && Math.max(...s.actionsTop) - Math.min(...s.actionsTop) < 20;
    const pass = oneRow && s.affirm.loaded && s.affirm.text === 'U.S. customers can select Affirm at checkout to pay over time.';
    record('TC-14', 'Register / Team / Affirm block sit on one row; Affirm logo image loads; copy matches', pass,
      `tops=${JSON.stringify(s.actionsTop)}, logo loaded=${s.affirm.loaded} (${s.affirm.src}), text="${s.affirm.text}"`);
    check(pass);
  });

  test('TC-15 eligibility + team notes', async ({ request }) => {
    const r = await request.get('https://www.financialprofessionals.org' + s.elig.href);
    const exp = [
      'This is a corporate practitioner-focused event and may require registration review based on your job function. View eligibility details.',
      'Registering a team? Complete your team’s information in DocuSign. AFP reviews eligibility and processes registration.',
    ];
    const pass = JSON.stringify(s.notes) === JSON.stringify(exp) && s.elig.text === 'View eligibility details'
      && s.elig.href === '/afp-fp-a--forum/general-information/Eligibility' && r.status() === 200;
    record('TC-15', 'Notes copy; "View eligibility details" → same eligibility page as control (client answer), page returns 200', pass,
      `notes=${JSON.stringify(s.notes)}; link=${s.elig.href} → HTTP ${r.status()}`);
    check(pass);
  });

  test('TC-16 rest of page untouched', async () => {
    const pass = s.below.every(b => b.vis);
    record('TC-16', 'Content below the new section (Special Pricing Options, Team/Day Pass cards, What’s Included, Make Your Case, bottom CTA) still renders', pass,
      JSON.stringify(s.below));
    check(pass);
  });

  test('TC-17 no JS errors, no horizontal overflow at 1440', async () => {
    const own = s.errors.filter(e => /cre-t-44|cre_t_44/.test(e));
    const pass = own.length === 0 && !s.overflowX && s.tableWrap.sw <= s.tableWrap.cw + 1;
    record('TC-17', 'No variation JS errors; no page/table horizontal overflow at 1440', pass,
      `all errors=${JSON.stringify(s.errors)}; overflowX=${s.overflowX}; table ${JSON.stringify(s.tableWrap)}`);
    check(pass);
  });
});

test.describe('Widths + resize', () => {
  for (const w of [1200, 1280, 1920]) {
    test(`TC-18 layout at ${w}px`, async ({ page }) => {
      await open(page, 'variation', w);
      const st = await state(page);
      const sh = await shot(page, `v-${w}-top`, { clip: { x: 0, y: 150, width: w, height: 900 } });
      await page.evaluate(() => document.querySelector('.cre-t-44-actions').scrollIntoView({ block: 'center' }));
      const sh2 = await shot(page, `v-${w}-actions`);
      const oneRow = Math.max(...st.actionsTop) - Math.min(...st.actionsTop) < 20;
      const pass = st.sectionVisible && !st.overflowX && st.tableWrap.sw <= st.tableWrap.cw + 1;
      record(`TC-18-${w}`, `Layout at ${w}px: section shown, no horizontal overflow, table fits`, pass,
        `visible=${st.sectionVisible}, overflowX=${st.overflowX}, table=${JSON.stringify(st.tableWrap)}, actions one row=${oneRow} tops=${JSON.stringify(st.actionsTop)}`, [sh, sh2]);
      check(pass);
    });
  }

  test('TC-19 1199px desktop window: bucketed but sees control (code gate vs "Desktop" audience)', async ({ page }) => {
    await open(page, 'variation', 1199);
    const st = await state(page);
    const ctlVisible = await page.evaluate(() => { const e = document.querySelector('.cre-t-44-hide-table'); return !!e && getComputedStyle(e).display !== 'none'; });
    const sh = await shot(page, 'v-1199-top', { clip: { x: 0, y: 150, width: 1199, height: 900 } });
    const pass = !(st.combo === '2' && !st.sectionVisible);
    record('TC-19', '1199px (e.g. 1440 laptop at 125% zoom): bucketed into Variation but sees control', pass,
      `combo=${st.combo}, new section visible=${st.sectionVisible}, control table visible=${ctlVisible}. Code falls back cleanly, but these visitors are counted as Variation while seeing control → result dilution (same as AFP43 BUG-02).`, [sh], pass ? '' : 'Medium');
    check(pass);
  });

  test('TC-20 resize 1440 → 1100 → 1440 after load', async ({ page }) => {
    await open(page, 'variation', 1440);
    await page.setViewportSize({ width: 1100, height: 900 });
    await page.waitForTimeout(500);
    const small = await page.evaluate(() => ({
      sec: getComputedStyle(document.querySelector('.cre-t-44-pricing')).display,
      ctl: getComputedStyle(document.querySelector('.cre-t-44-hide-table')).display,
    }));
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.waitForTimeout(500);
    const big = await page.evaluate(() => ({
      sec: getComputedStyle(document.querySelector('.cre-t-44-pricing')).display,
      ctl: getComputedStyle(document.querySelector('.cre-t-44-hide-table')).display,
      count: document.querySelectorAll('.cre-t-44-pricing').length,
    }));
    const pass = small.sec === 'none' && small.ctl !== 'none' && big.sec !== 'none' && big.ctl === 'none' && big.count === 1;
    record('TC-20', 'Resize after load swaps cleanly between control (<1200) and variation (≥1200); never both / neither', pass,
      `1100: section=${small.sec}, control table=${small.ctl}; back to 1440: section=${big.sec}, control table=${big.ctl}, count=${big.count}`);
    check(pass);
  });

  test('TC-21 keyboard focus on CTAs + eligibility link', async ({ page }) => {
    await open(page, 'variation');
    const out = [];
    for (const sel of ['#cre-t-44-cta-register', '#cre-t-44-cta-team', '.cre-t-44-notes a']) {
      await page.focus(sel);
      await page.waitForTimeout(300);
      out.push(await page.evaluate((sel) => { const a = document.querySelector(sel); const c = getComputedStyle(a); return { sel, active: document.activeElement === a, bg: c.backgroundColor, outline: c.outlineStyle + ' ' + c.outlineWidth }; }, sel));
    }
    await page.focus('#cre-t-44-cta-register');
    const sh = await shotEl(page, '.cre-t-44-actions', 'v-actions-focus');
    const pass = out.every(o => o.active) && out[0].bg === 'rgb(122, 70, 22)';
    record('TC-21', 'CTAs and eligibility link focusable; CTA focus state visible', pass, JSON.stringify(out), [sh]);
    check(pass);
  });

  test('TC-22 Register CTA click goes to eWeb (no purchase)', async ({ page }) => {
    await open(page, 'variation');
    await Promise.all([
      page.waitForURL(/eweb\.afponline\.org|login\.financialprofessionals\.org/, { timeout: 30000 }).catch(() => {}),
      page.click('#cre-t-44-cta-register'),
    ]);
    await page.waitForLoadState('domcontentloaded').catch(() => {});
    const u = page.url();
    const sh = await shot(page, 'v-register-click');
    // 2026-11-17: eWeb now hands off to the new login.financialprofessionals.org sign-in (the control CTA does the same).
    const pass = /eweb\.afponline\.org|login\.financialprofessionals\.org/.test(u);
    record('TC-22', 'Clicking "Register Now" lands on the eWeb registration / AFP sign-in flow (same as control)', pass, `landed: ${u.slice(0, 160)}`, [sh]);
    check(pass);
  });
});

test.describe('Control', () => {
  test('TC-23 control arm untouched', async ({ page }) => {
    await open(page, 'control');
    const c = await state(page);
    const sh = await shot(page, 'c-1440-top');
    const pass = c.combo === '1' && !/cre-t-44/.test(c.bodyClass) && c.sectionCount === 0 && c.ctlRows.length === 4
      && c.ctlRegister.some(r => r.vis);
    record('TC-23', 'Control: no cre-t-44 class/section, original table + CTAs visible', pass,
      `combo=${c.combo}, body has cre-t-44=${/cre-t-44/.test(c.bodyClass)}, sections=${c.sectionCount}, table rows=${c.ctlRows.length}, row3="${c.ctlRows[3] && c.ctlRows[3][0]}"`, [sh]);
    check(pass);
  });

  test('TC-24 goals', async ({ page }) => {
    await open(page, 'variation');
    const g = await page.evaluate(() => window._vwo_exp && window._vwo_exp[90] && window._vwo_exp[90].goals);
    const list = Object.entries(g || {}).map(([k, v]) => `${k}: ${v.name} (${v.type}${v.identifier ? ', ' + v.identifier : ''}${v.url ? ', ' + v.url : ''})`);
    const hasClick = Object.values(g || {}).some(v => /CLICK/i.test(v.type) || /click/i.test(v.identifier || '') || /cre-t-44|afp-button|eweb|docusign/i.test(v.url || ''));
    record('TC-24', 'Goals cover the CTAs on this page (Register / Register Your Team clicks)', hasClick,
      `${list.join(' · ')}${hasClick ? '' : ' — no click goal for the new CTAs.'}`, [], hasClick ? '' : 'Question');
    check(hasClick);
  });
});

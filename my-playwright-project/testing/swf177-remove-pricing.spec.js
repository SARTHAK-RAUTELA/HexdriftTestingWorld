// SWF177 — Pet Insurance Gurus — Remove Pricing (Convert exp 100053185)
// Control 1000258160 / V1 1000258161 / V2 1000258162 / V3 1000258163
// Assertions come from the ticket sheet + Figma wireframe, NOT from the variation code.
//   V1: Spot #1 (Spot copy, Visa yellow bar), prices kept.
//   V2: Lemonade #1, non-pricing layout (score above VIEW PLANS on desktop; logo+score, first bullet on mobile).
//   V3: Spot #1 + non-pricing layout.
//   All: ratings per sheet, #1 listing also in Best Overall, filters hidden, exit modal disabled.
// Run one project at a time (memory):  npx playwright test testing/swf177-remove-pricing.spec.js --project="Chrome Desktop"
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const BASE = 'https://petinsurancegurus.com';
const EXP = '100053185';
const ARMS = { control: '1000258160', v1: '1000258161', v2: '1000258162', v3: '1000258163' };
const PAGES = (process.env.SWF177_PAGES || '/,/home/,/comparison/,/compare/').split(',');

const RATINGS = [
  ['ASPCA', '8.7', 'Excellent'], ['Fetch', '8.4', 'Excellent'], ['Embrace', '8.5', 'Excellent'], ['Pumpkin', '8.1', 'Very Good'],
  ['Figo', '7.4', 'Very Good'], ['Trupanion', '6.9', 'Good'], ['Liberty-Mutual', '5.1', 'Average'], ['Odie', '4.8', 'Average'], ['AKC', '4.3', 'Average'],
];
const FIRST = { control: 'Lemonade', v1: 'Spot', v2: 'Lemonade', v3: 'Spot' };
const NO_PRICE = { control: false, v1: false, v2: true, v3: true };
const PARTNER = {
  Spot: {
    href: /go\.petinsurancegurus\.com\/9W598\/548B3D\//, logo: /spot-logo/, bar: /Bonus! You're Eligible for a \$25 Visa Gift Card/,
    bullet: 'Spot insures more than 1 million pets and offers plans from less than $1/day', price: /\$24\.90\/mo|\$28\.79\/mo/, benefit: '$10,000',
  },
  Lemonade: {
    href: /go\.petinsurancegurus\.com\/9W598\/GTSC3\//, logo: /lemonade-logo/, bar: /84,492 people ranked Lemonade as 4\.9 on/,
    bullet: 'Lemonade has the best all-around pet insurance policy at the most affordable rates. Bundle with renters insurance and save 10%', price: /\$20\.28\/mo|\$23\.44\/mo/, benefit: '$20,000',
  },
};

const SHOT_ROOT = path.join(__dirname, '..', 'qa-knowledge-base', 'pet-insurance-gurus', 'swf177-screenshots');
const slug = s => s.replace(/[^\w]+/g, '-').toLowerCase().replace(/^-|-$/g, '');
async function shot(target, info, id, opts = {}) {
  const d = path.join(SHOT_ROOT, slug(info.project.name));
  fs.mkdirSync(d, { recursive: true });
  const f = path.join(d, `${id}.png`);
  await target.screenshot({ path: f, ...opts }).catch(() => {});
  if (fs.existsSync(f)) await info.attach(id, { path: f, contentType: 'image/png' });
}
const note = msg => test.info().annotations.push({ type: 'note', description: msg });
const short = du => (du || '').replace(/outbound-partner-clicks-|-Listing-Only/g, '').replace(/[\s-]+/g, '-');

async function open(page, arm, p) {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(`${BASE}${p}?cro_mode=qa&_conv_eforce=${EXP}.${ARMS[arm]}`, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForSelector('.plan-box', { state: 'attached', timeout: 60000 });
  await page.waitForTimeout(18000); // variation init interval caps at 15s, then collapses Show More
  await page.evaluate(() => document.querySelectorAll('.cre-t-133-overlay').forEach(e => e.remove()));
  return errors;
}

// Snapshot of the listing as a user sees it.
const listing = page => page.evaluate(() => {
  const vis = el => !!el && getComputedStyle(el).display !== 'none' && getComputedStyle(el).visibility !== 'hidden' && el.getClientRects().length > 0;
  const txt = el => (el ? el.innerText.replace(/\s+/g, ' ').trim() : '');
  const one = c => {
    const scores = [...c.querySelectorAll('.score, .scorecard')].filter(vis);
    const cta = c.querySelector('.see-plans-button');
    const sc = scores[0];
    return {
      du: c.getAttribute('data-unique'),
      visible: vis(c),
      num: txt(c.querySelector('.plan-number')),
      score: sc ? txt(sc.querySelector('.rating')) : '',
      scoreCount: scores.length,
      scoreAboveCta: !!(sc && cta && sc.getBoundingClientRect().bottom <= cta.getBoundingClientRect().top + 1 && Math.abs((sc.getBoundingClientRect().left + sc.getBoundingClientRect().right) / 2 - (cta.getBoundingClientRect().left + cta.getBoundingClientRect().right) / 2) < 40),
      logo: (c.querySelector('.provider-logo') || {}).currentSrc || '',
      ctaHref: cta ? cta.getAttribute('href') : '',
      logoHref: (c.querySelector('.provider-link') || {}).getAttribute?.('href') || '',
      bar: vis(c.querySelector('.rating-bar')) ? txt(c.querySelector('.rating-bar')) : '',
      priceTexts: [...c.querySelectorAll('.plan-detail-content, .SWF173-price, .plan-detail-column')].filter(vis).map(txt).filter(Boolean),
      // cost elements only (bullet copy legitimately mentions "$1/day", "$40,000 annual benefit" etc.)
      anyPriceVisible: [...c.querySelectorAll('.plan-detail-content, .plan-detail-column, .plan-detail-title, .SWF173-price')].some(e => vis(e) && e.innerText.trim() !== ''),
      firstBullet: [...c.querySelectorAll('.cre-t-177-first-bullet')].filter(vis).map(txt),
      bullets: [...c.querySelectorAll('.plan-description-container li')].filter(vis).map(txt),
    };
  };
  const slots = [...document.querySelectorAll('.plan-repeater[data-unique="comparison-table"] > [data-unique^="outbound-partner-clicks-"]')]
    .filter(n => !n.classList.contains('best-overall-container') && !n.querySelector('.best-overall-bubble'));
  const best = document.querySelector('[data-unique="best-overall"] > [data-unique^="outbound-partner-clicks-"]')
    || document.querySelector('.plan-repeater[data-unique="comparison-table"] > [data-unique^="outbound-partner-clicks-"]:has(.best-overall-bubble)');
  return {
    slots: slots.map(one).filter(s => s.visible),
    best: best ? one(best) : null,
    filtersVisible: [...document.querySelectorAll('.filter-options, .additional-filters, .oxy-tabs, #breed-select')].some(vis),
    width: innerWidth,
  };
});

function checkOrderAndRatings(arm, slots) {
  const expected = [[FIRST[arm], '9.6', 'Exceptional'], ...RATINGS];
  slots.forEach((s, i) => {
    const [name, total, cls] = expected[i];
    expect.soft(short(s.du), `#${i + 1} partner`).toBe(name);
    expect.soft(s.num, `#${i + 1} plan number`).toBe(String(i + 1));
    expect.soft(s.score.replace(/\s+/g, ' '), `#${i + 1} ${name} rating`).toBe(`${total} ${cls}`);
  });
}

for (const arm of Object.keys(ARMS)) {
  test.describe(`SWF177 ${arm}`, () => {
    for (const p of PAGES) {
      test(`${arm} ${p} — order, ratings, #1 listing, Best Overall, pricing`, async ({ page }, info) => {
        const errors = await open(page, arm, p);
        const L = await listing(page);
        const mobile = L.width < 768;
        note(`${p} ${L.width}px: ` + L.slots.map(s => `${s.num}:${short(s.du)} ${s.score}`).join(' | ') + ` | Best: ${L.best && short(L.best.du)}`);
        const list = page.locator('.plan-repeater[data-unique="comparison-table"]').first();
        await shot(page.locator('.plan-repeater[data-unique="comparison-table"] > [data-unique^="outbound-partner-clicks-"]').first(), info, `${arm}${slug(p) ? '-' + slug(p) : '-home'}-card1`);

        // order + ratings (visible cards before Show More)
        expect(L.slots.length).toBeGreaterThan(0);
        checkOrderAndRatings(arm, L.slots);

        // #1 listing content
        const want = PARTNER[FIRST[arm]];
        const c1 = L.slots[0];
        expect.soft(c1.ctaHref, '#1 VIEW PLANS href').toMatch(want.href);
        expect.soft(c1.logoHref, '#1 logo href').toMatch(want.href);
        expect.soft(c1.logo, '#1 logo').toMatch(want.logo);
        expect.soft(c1.bar, '#1 yellow bar').toMatch(want.bar);

        // pricing removed (V2/V3) or kept and correct for the partner (control/V1)
        for (const s of L.slots) {
          if (NO_PRICE[arm]) expect.soft(s.anyPriceVisible, `${short(s.du)} has no cost info`).toBe(false);
        }
        if (!NO_PRICE[arm]) {
          const joined = c1.priceTexts.join(' | ');
          expect.soft(joined, '#1 shows its own plan cost').toMatch(want.price);
          expect.soft(joined, '#1 shows its own annual benefit').toContain(want.benefit);
        }

        // V2/V3 layout from the wireframe
        if (NO_PRICE[arm]) {
          for (const s of L.slots) {
            expect.soft(s.scoreCount, `${short(s.du)} exactly one visible score`).toBe(1);
            if (!mobile) expect.soft(s.scoreAboveCta, `${short(s.du)} score sits above VIEW PLANS (desktop)`).toBe(true);
            if (mobile) expect.soft(s.firstBullet.length, `${short(s.du)} mobile first-bullet copy`).toBe(1);
          }
          if (mobile) expect.soft(c1.firstBullet[0], '#1 mobile copy = first desktop bullet').toBe(want.bullet);
        }

        // Best Overall = #1 listing
        if (L.best) {
          expect.soft(short(L.best.du), 'Best Overall partner').toBe(FIRST[arm]);
          expect.soft(L.best.ctaHref, 'Best Overall href').toMatch(want.href);
          if (NO_PRICE[arm]) expect.soft(L.best.anyPriceVisible, 'Best Overall has no cost info').toBe(false);
          else expect.soft(L.best.priceTexts.join(' | '), 'Best Overall plan cost').toMatch(want.price);
          const bestLoc = page.locator('[data-unique="best-overall"], .plan-repeater[data-unique="comparison-table"] > :has(.best-overall-bubble)').first();
          await bestLoc.scrollIntoViewIfNeeded().catch(() => {});
          await shot(bestLoc, info, `${arm}${slug(p) ? '-' + slug(p) : '-home'}-best`);
        }

        expect.soft(L.filtersVisible, 'filters hidden').toBe(false);
        expect.soft(errors.filter(e => /177/.test(e)), 'no SWF177 errors').toEqual([]);
        await shot(list, info, `${arm}${slug(p) ? '-' + slug(p) : '-home'}-list`);
      });
    }

    test(`${arm} / — Show More reveals #8–#10 with correct ratings, Show Less collapses`, async ({ page }, info) => {
      await open(page, arm, '/');
      const btn = page.locator('.oxy-read-more-link').first();
      if (!(await btn.isVisible())) { note('no Show More on this layout'); }
      else {
        await btn.scrollIntoViewIfNeeded();
        await btn.click();
        await page.waitForTimeout(4000);
        const L = await listing(page);
        note(L.slots.map(s => `${s.num}:${short(s.du)} ${s.score}`).join(' | '));
        expect.soft(L.slots.length, 'all 10 listings after Show More').toBe(10);
        checkOrderAndRatings(arm, L.slots);
        if (NO_PRICE[arm]) for (const s of L.slots) expect.soft(s.anyPriceVisible, `${short(s.du)} no cost info after Show More`).toBe(false);
        await shot(page.locator('.plan-repeater[data-unique="comparison-table"]').first(), info, `${arm}-showmore`);
        await btn.click();
        await page.waitForTimeout(4000);
        const L2 = await listing(page);
        expect.soft(L2.slots.length, 'collapsed back after Show Less').toBeLessThan(10);
        checkOrderAndRatings(arm, L2.slots);
      }
    });
  });
}

// SWF177 recon: per arm x page, dump listing state (desktop by default; pass "mobile" / "tablet" / "webkit").
const { chromium, webkit, devices } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE = 'https://petinsurancegurus.com';
const EXP = '100053185';
const ARMS = { control: '1000258160', v1: '1000258161', v2: '1000258162', v3: '1000258163' };
const PAGES = (process.env.PAGES || '/,/home/,/comparison/,/compare/').split(',');
const ONLY = (process.env.ARMS || 'control,v1,v2,v3').split(',');
const mode = process.argv[2] || 'desktop';
const OUT = path.join(__dirname, 'out', mode);
fs.mkdirSync(OUT, { recursive: true });

const ctxOpts = {
  desktop: { viewport: { width: 1440, height: 900 } },
  tablet: { ...devices['iPad (gen 7)'] },
  mobile: { ...devices['Pixel 5'] },
  webkit: { viewport: { width: 1440, height: 900 } },
  iphone: { ...devices['iPhone 12'] },
}[mode];

const dump = () => {
  const vis = el => !!el && getComputedStyle(el).display !== 'none' && el.getClientRects().length > 0;
  const txt = el => (el ? el.innerText.replace(/\s+/g, ' ').trim() : null);
  const card = c => {
    const prices = [...c.querySelectorAll('.plan-detail-content')].map(p => ({ t: txt(p), vis: vis(p) }));
    return {
      du: c.getAttribute('data-unique'),
      num: txt(c.querySelector('.plan-number')),
      logo: (c.querySelector('.provider-logo') || {}).currentSrc || null,
      logoAlt: (c.querySelector('.provider-logo') || {}).alt || null,
      providerHref: (c.querySelector('.provider-link') || {}).href || null,
      ctaHref: (c.querySelector('.see-plans-button') || {}).href || null,
      allHrefs: [...new Set([...c.querySelectorAll('a[href]')].map(a => a.getAttribute('href')).filter(h => !h.startsWith('#')))],
      score: [...c.querySelectorAll('.score, .scorecard')].map(s => ({ cls: s.className, t: txt(s), vis: vis(s) })),
      details: prices,
      swf173: [...c.querySelectorAll('.SWF173-price')].map(s => ({ t: txt(s), vis: vis(s) })),
      desc: txt(c.querySelector('.plan-description-container')),
      bullet: [...c.querySelectorAll('.cre-t-177-first-bullet')].map(s => ({ t: txt(s), vis: vis(s) })),
      bar: txt(c.querySelector('.rating-bar')),
      barVis: vis(c.querySelector('.rating-bar')),
      visible: vis(c),
    };
  };
  const slots = [...document.querySelectorAll('.plan-repeater[data-unique="comparison-table"] > [data-unique^="outbound-partner-clicks-"]')]
    .filter(n => !n.classList.contains('best-overall-container') && !n.querySelector('.best-overall-bubble'));
  const best = document.querySelector('[data-unique="best-overall"] > [data-unique^="outbound-partner-clicks-"]')
    || document.querySelector('.plan-repeater[data-unique="comparison-table"] > [data-unique^="outbound-partner-clicks-"]:has(.best-overall-bubble)');
  return {
    body: document.body.className.split(/\s+/).filter(c => /cre-t|SWF|swf/i.test(c)),
    conv: (document.cookie.match(/_conv_v=([^;]+)/) || [])[1] || null,
    filters: [...document.querySelectorAll('.filter-options')].map(vis),
    exitModal: [...document.querySelectorAll('.exit-modal')].map(vis),
    showMore: txt(document.querySelector('.oxy-read-more-link')),
    slots: slots.map(card),
    best: best ? card(best) : null,
    bestParent: best ? (best.parentElement.getAttribute('data-unique') || best.parentElement.className) : null,
  };
};

(async () => {
  const browser = await (mode === 'webkit' || mode === 'iphone' ? webkit : chromium).launch();
  const results = {};
  for (const arm of ONLY) for (const p of PAGES) {
    const ctx = await browser.newContext(ctxOpts);
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    const key = `${arm}${p.replace(/\//g, '_')}`;
    try {
      await page.goto(`${BASE}${p}?cro_mode=qa&_conv_eforce=${EXP}.${ARMS[arm]}`, { waitUntil: 'domcontentloaded', timeout: 60000 });
      await page.waitForSelector('.plan-box', { state: 'attached', timeout: 60000 });
      await page.waitForTimeout(19000); // init interval caps at 15s
      await page.evaluate(() => document.querySelectorAll('.cre-t-133-overlay').forEach(e => e.remove()));
      const d = await page.evaluate(dump);
      d.errors = errors;
      results[key] = d;
      const first = page.locator('.plan-repeater[data-unique="comparison-table"]').first();
      await first.screenshot({ path: path.join(OUT, `${key}-list.png`) }).catch(e => console.log('shot fail', e.message));
      console.log(key, d.body.join(' '), '| filters', d.filters, '| exit', d.exitModal, '|', d.slots.map(s => `${s.num}:${(s.du || '').replace(/outbound-partner-clicks-|-Listing-Only/g, '')}`).join(' '), '| best', d.best && d.best.du);
    } catch (e) { console.log(key, 'ERR', e.message.split('\n')[0]); results[key] = { error: e.message }; }
    await ctx.close();
  }
  fs.writeFileSync(path.join(OUT, 'recon.json'), JSON.stringify(results, null, 1));
  await browser.close();
})();

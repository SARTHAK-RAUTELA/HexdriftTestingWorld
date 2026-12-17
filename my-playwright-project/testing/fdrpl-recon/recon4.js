// Fresh context per arm. Control = plain URL (not in QA audience). V1 = ?TT_QA=fd_remove.
// Output: what each variation CSS rule matches, visible section headings in order, gap hero->next block.
const { chromium } = require('playwright');
const path = require('path');
const MUA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';
const pages = process.argv.slice(2);
const RULES = ['#pro_list_header', '[class*="pro-list-results-front-door_root"]', '[class*="pro-list-results-front-door_loadMoreSection"]', ".flex-column [class*='ir-header_mainHeader']", ".flex-column [class*='ir-header_mainHeader'] + div", ".flex-column [class*='cobalt-ir-landing-page_proListWithFilters']"];
(async () => {
  const b = await chromium.launch();
  for (const [vw, tag] of [[1440, 'desk'], [390, 'mob']]) for (const base of pages) for (const arm of ['ctrl', 'v1']) {
    const ctx = await b.newContext({ viewport: { width: vw, height: 900 }, ...(tag === 'mob' ? { isMobile: true, hasTouch: true, userAgent: MUA } : {}) });
    const p = await ctx.newPage();
    const errs = []; p.on('pageerror', e => errs.push(e.message.slice(0, 100)));
    const url = arm === 'v1' ? base + (base.includes('?') ? '&' : '?') + 'TT_QA=fd_remove' : base;
    await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await p.waitForSelector('h1', { state: 'attached', timeout: 40000 }).catch(() => {});
    await p.waitForTimeout(5000);
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise(r => setTimeout(r, 100)); } scrollTo(0, 0); });
    await p.waitForTimeout(1200);
    const r = await p.evaluate((RULES) => {
      const vis = el => { const rr = el.getBoundingClientRect(); const s = getComputedStyle(el); return rr.height > 0 && s.display !== 'none' && s.visibility !== 'hidden'; };
      const rules = RULES.map(s => ({ s, n: document.querySelectorAll(s).length, items: [...document.querySelectorAll(s)].map(e => ({ cls: e.className.toString().slice(0, 60), vis: vis(e), h: Math.round(e.getBoundingClientRect().height), t: (e.innerText || e.textContent || '').trim().slice(0, 90).replace(/\s+/g, ' ') })) }));
      const heads = [...document.querySelectorAll('h1,h2,h3,[id="pro_list_header"]')].filter(vis).map(h => ({ tag: h.tagName, top: Math.round(h.getBoundingClientRect().top + scrollY), t: h.innerText.trim().slice(0, 60) }));
      const hero = document.querySelector('[class*="hero-header_"], .hero_section');
      let heroBottom = null; if (hero) { let el = hero; heroBottom = Math.round(el.getBoundingClientRect().bottom + scrollY); }
      const crumbs = [...document.querySelectorAll('nav[aria-label*="read" i], [class*="breadcrumb" i]')].map(e => ({ cls: e.className.toString().slice(0, 50), vis: vis(e), t: e.innerText.trim().slice(0, 60).replace(/\n/g, '>') }));
      const h1 = [...document.querySelectorAll('h1')].map(h => ({ vis: vis(h), t: h.innerText || h.textContent }));
      const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => { try { const j = JSON.parse(s.textContent); return [].concat(j['@graph'] || j).map(x => x['@type']).join(','); } catch (e) { return 'bad'; } });
      const anchors = [...document.querySelectorAll('a[href^="#"], a[href*="#pro"]')].map(a => a.getAttribute('href')).slice(0, 10);
      return { body: document.body.className, sh: document.documentElement.scrollHeight, sw: document.documentElement.scrollWidth, rules, heads, heroBottom, crumbs, h1, ld, anchors };
    }, RULES);
    console.log(`\n=== ${tag} ${arm} ${url}\n body="${r.body}" scrollH=${r.sh} scrollW=${r.sw} heroBottom=${r.heroBottom} errs=${JSON.stringify(errs)}`);
    console.log(' h1:', JSON.stringify(r.h1), '\n crumbs:', JSON.stringify(r.crumbs), '\n ld:', JSON.stringify(r.ld), '\n anchors:', JSON.stringify(r.anchors));
    r.rules.forEach(x => console.log(` RULE ${x.s} n=${x.n} ` + JSON.stringify(x.items)));
    r.heads.forEach(h => console.log(`  ${h.tag} @${h.top} ${h.t}`));
    const slug = base.replace(/https:\/\/www\.thumbtack\.com\//, '').replace(/[^a-z0-9]+/gi, '_').slice(0, 40);
    await p.screenshot({ path: path.join(__dirname, 'shots', `${tag}-${slug}-${arm}-full.png`), fullPage: true }).catch(e => console.log('shot fail', e.message));
    await ctx.close();
  }
  await b.close();
})();

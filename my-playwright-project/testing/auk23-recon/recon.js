// AUK23 recon: node testing/auk23-recon/recon.js [variation|control] [device]
const { chromium, webkit, devices } = require('@playwright/test');
const path = require('path');
const arm = process.argv[2] || 'variation';
const devName = process.argv[3] || 'Pixel 5';
const URLS = {
  control: 'https://www.auk.com/?cro_mode=qa&_conv_eforce=100053232.1000258251',
  variation: 'https://www.auk.com/?cro_mode=qa&_conv_eforce=100053232.1000258252',
};
const OUT = path.join(__dirname);
(async () => {
  const dev = devices[devName];
  const engine = dev.defaultBrowserType === 'webkit' ? webkit : chromium;
  const browser = await engine.launch();
  const ctx = await browser.newContext({ ...dev });
  const page = await ctx.newPage();
  if (engine === chromium) {
    const cdp = await ctx.newCDPSession(page);
    await cdp.send('Emulation.setUserAgentOverride', { userAgent: dev.userAgent, platform: 'Linux armv81',
      userAgentMetadata: { brands: [{ brand: 'Chromium', version: '131' }, { brand: 'Google Chrome', version: '131' }], fullVersion: '131.0.0.0', platform: 'Android', platformVersion: '11', architecture: '', model: 'Pixel 5', mobile: true } });
  }
  await ctx.route(/convertexperiments\.com\/v1\/js\//, async route => {
    const res = await route.fetch();
    let body = await res.text();
    body = body.replace(/"device":\{[^}]*\}/, '"device":{"mobile":true,"tablet":false,"desktop":false}');
    await route.fulfill({ response: res, body });
  });
  await page.goto('https://www.auk.com/?country=US', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForTimeout(3000);
  const logs = [];
  page.on('console', m => logs.push(m.type() + ': ' + m.text()));
  page.on('pageerror', e => logs.push('PAGEERROR: ' + e.message));
  await page.goto(URLS[arm], { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForTimeout(9000);
  await page.keyboard.press('Escape').catch(() => {});
  for (let y = 0; y < 22000; y += 700) { await page.evaluate(v => window.scrollTo(0, v), y); await page.waitForTimeout(120); }
  await page.waitForTimeout(3000);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(1500);
  console.log('UA', await page.evaluate(() => JSON.stringify({ ua: navigator.userAgent, uad: navigator.userAgentData && navigator.userAgentData.mobile, touch: navigator.maxTouchPoints, conv: window.convert && Object.keys(window.convert).join(','), hist: window.convert && window.convert.historicalData && JSON.stringify(window.convert.historicalData).slice(0, 600), cur: window.convert && window.convert.currentData && JSON.stringify(window.convert.currentData).slice(0, 1200) })));
  console.log('CONV', await page.evaluate(() => document.cookie.split('; ').filter(c => /_conv_g|_conv_v|cart_currency/.test(c)).map(decodeURIComponent).join('\n')));
  const tag = arm + '_' + devName.replace(/\W+/g, '');
  await page.screenshot({ path: path.join(OUT, tag + '_top.png') });
  const info = await page.evaluate(() => {
    const q = s => document.querySelector(s);
    const cs = (el, props) => { if (!el) return null; const c = getComputedStyle(el); const o = {}; props.forEach(p => o[p] = c[p]); return o; };
    const P = ['fontFamily','fontSize','fontWeight','letterSpacing','textTransform','backgroundColor','color','borderRadius','height','width','paddingTop','paddingLeft','boxShadow','lineHeight'];
    const atc = q('.main-content .bg-main-bg [data-testid="add-to-cart"]');
    const cta = q('.cre-t-23-cta');
    const btn = q('.cre-t-23-cta button');
    const r = el => el ? (({x,y,width,height,top,bottom}) => ({x,y,width,height,top,bottom}))(el.getBoundingClientRect()) : null;
    return {
      bodyClass: document.body.className,
      convert: typeof window.convert !== 'undefined',
      inner: [innerWidth, innerHeight],
      docH: document.documentElement.scrollHeight,
      atcCount: document.querySelectorAll('[data-testid="add-to-cart"]').length,
      bgMainCount: document.querySelectorAll('.main-content .bg-main-bg').length,
      orderTotalCount: document.querySelectorAll('[data-testid="order-total"]').length,
      orderTotalHTML: q('[data-testid="order-total"]') && q('[data-testid="order-total"]').outerHTML.slice(0, 1500),
      atcText: atc && atc.innerText, atcRect: r(atc), atcAbsTop: atc && atc.getBoundingClientRect().top + scrollY,
      atcStyle: cs(atc, P),
      ctaExists: !!cta, ctaDisplay: cta && getComputedStyle(cta).display, ctaClass: cta && cta.className,
      btnText: btn && btn.innerText, btnRect: r(btn), btnStyle: cs(btn, P),
      btnScrollW: btn && btn.scrollWidth, btnClientW: btn && btn.clientWidth,
      ctaParent: cta && cta.parentElement.className,
      wrapperTransform: q('.main-content__wrapper') && getComputedStyle(q('.main-content__wrapper')).transform,
      sections: [...document.querySelectorAll('.main-content__wrapper > *')].slice(0, 25).map(e => ({ tag: e.tagName, cls: (e.className + '').slice(0, 80), id: e.id, top: Math.round(e.getBoundingClientRect().top + scrollY), h: Math.round(e.getBoundingClientRect().height) })),
      swatches: [...document.querySelectorAll('[data-testid="variant-group-Color"] label')].map(l => (l.innerText || l.getAttribute('aria-label') || l.title || '').trim() + '|' + (l.querySelector('input') ? l.querySelector('input').value : '')),
      fixedEls: [...document.querySelectorAll('body *')].filter(e => { const p = getComputedStyle(e).position; return (p === 'fixed' || p === 'sticky') && e.getBoundingClientRect().height > 0; }).map(e => e.tagName + '.' + (e.className + '').slice(0, 60) + '#' + e.id + ' z=' + getComputedStyle(e).zIndex + ' t=' + Math.round(e.getBoundingClientRect().top) + ' b=' + Math.round(e.getBoundingClientRect().bottom)),
    };
  });
  console.log(JSON.stringify(info, null, 1));
  console.log('LOGS:\n' + logs.filter(l => /cre|error|PAGEERROR|convert/i.test(l)).slice(0, 30).join('\n'));
  await browser.close();
})();

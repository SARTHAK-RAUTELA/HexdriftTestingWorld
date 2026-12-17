// PAY26: clean modal screenshot (Optimizely QA overlay hidden) + native ATO modal styles. node ui-shot.js [pixel|iphone]
const { chromium, webkit, devices } = require('playwright'); const path = require('path');
const URL = 'https://pay.com.au/?optimizely_token=c2067cc73a557dd052f189d5d338df08f72f639a54823769691c3b1e650a1cda&optimizely_x_audiences=5173035429265408%2C5278072321081344%2C4890433231257600&optimizely_preview_layer_ids=4677274937589760&optimizely_snippet=s3-5421506776268800&optimizely_preview_mode_CAMPAIGN=4677274937589760&optimizely_embed_editor=false&optimizely_x=6565418192601088';
const w = process.argv[2] || 'pixel'; const OUT = path.join(__dirname, 'out', 'ui-recheck');
(async () => {
  const b = await (w === 'iphone' ? webkit : chromium).launch(); const ctx = await b.newContext({ ...devices[w === 'iphone' ? 'iPhone 12' : 'Pixel 5'] }); const p = await ctx.newPage();
  await p.goto(URL, { waitUntil: 'domcontentloaded', timeout: 90000 });
  await p.waitForSelector('.cre-t-26-modal-main.active', { state: 'attached', timeout: 60000 }); await p.waitForTimeout(2500);
  await p.addStyleTag({ content: '[id*=optimizely] , [class*=optimizely], iframe[src*=optimizely]{display:none!important}' });
  await p.evaluate(() => { [...document.body.children].forEach(e => { const z = +getComputedStyle(e).zIndex; if (z > 100000 && !e.className.toString().includes('cre-t-26')) e.style.display = 'none'; }); });
  await p.waitForTimeout(500); await p.screenshot({ path: path.join(OUT, `${w}-v1-clean.png`) });
  const native = await p.evaluate(() => { const st = el => { if (!el) return null; const s = getComputedStyle(el); const r = el.getBoundingClientRect(); return [el.tagName, (el.innerText||'').trim().slice(0,40), s.fontFamily.split(',')[0], s.fontSize, s.fontWeight, s.color, s.backgroundColor, s.borderRadius, Math.round(r.width)+'x'+Math.round(r.height)].join(' | '); };
    const ato = [...document.querySelectorAll('*')].find(e => /^The ATO is stopping/.test((e.innerText||'').trim()) && e.children.length === 0);
    const card = ato && ato.closest('[class*=modal],[class*=popup],[class*=banner],[class*=card],[role=dialog]') || (ato && ato.parentElement.parentElement);
    return { atoTitle: st(ato), atoBody: card ? st([...card.querySelectorAll('p')][0]) : null, atoBtn: card ? st(card.querySelector('a,button:not([aria-label*=lose])')) : null, atoCard: st(card),
      modalTitleLH: getComputedStyle(document.querySelector('.cre-t-26-main-title')).lineHeight, crossNatural: (()=>{const i=document.querySelector('.cre-t-26-cross-icon');return i.naturalWidth+'x'+i.naturalHeight+' rendered '+i.width+'x'+i.height;})() }; });
  console.log(JSON.stringify(native, null, 1)); await b.close();
})();

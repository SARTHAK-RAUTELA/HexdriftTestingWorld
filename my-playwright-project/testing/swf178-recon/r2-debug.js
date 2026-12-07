// SWF178 R2 debug: why Select-plan clicks time out
const { chromium } = require('@playwright/test');
(async () => {
  const b = await chromium.launch(); const page = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('https://www.travelfullyinsured.com/quote?step=select&dest=France&dep=2027-01-03&ret=2027-01-16&state=CA&cost=15000&type=FLIGHT&paid=2026-11-25&dob=1991-01-01%2C1993-01-01&cro_mode=qa&_conv_eforce=100053199.1000258188', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(10000);
  console.log(await page.evaluate(() => {
    const cards = [...document.querySelectorAll('[data-unique*="Listing-Only"]')];
    const c = cards.find(e => e.offsetParent);
    const btns = [...c.querySelectorAll('[data-unique="outbound-partner-see-plans-button"]')];
    const r = btns.map(x => { const q = x.getBoundingClientRect(); const top = document.elementFromPoint(q.x + q.width / 2, q.y + q.height / 2); return { tag: x.tagName, vis: !!x.offsetParent, w: q.width, y: q.y, topEl: top && (top.tagName + '.' + String(top.className).slice(0, 60)) }; });
    return JSON.stringify({ ncards: cards.length, visCards: cards.filter(e => e.offsetParent).length, btns: r, allBtns: document.querySelectorAll('[data-unique="outbound-partner-see-plans-button"]').length });
  }));
  await b.close();
})();

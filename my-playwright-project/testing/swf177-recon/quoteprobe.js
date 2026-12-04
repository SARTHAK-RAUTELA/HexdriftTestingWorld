// SWF177 2026-12-04: V1 /comparison/ — does a quote-form search re-render the list without Spot?
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const calls = [];
  page.on('response', async r => { if (/insurance-finder\/v1\/(quotes|options)/.test(r.url())) { let t = ''; try { t = await r.text(); } catch (e) {} calls.push(`${r.url().slice(30, 140)} spot=${/spot/i.test(t)}`); } });
  await page.goto(`https://petinsurancegurus.com/comparison/?cro_mode=qa&_conv_eforce=100053185.${process.argv[2] || '1000258161'}`, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(10000);
  const order = () => page.evaluate(() => [...document.querySelectorAll('[data-unique^="outbound-partner-clicks-"]')].map(n => n.getAttribute('data-unique').replace(/outbound-partner-clicks-|-Listing-Only/g, '')).filter(x => x !== 'all-partner-logos').join(','));
  console.log('before:', await order());
  const form = await page.evaluate(() => [...document.querySelectorAll('#insurance-finder-react-js input, #insurance-finder-react-js select, #insurance-finder-react-js button')].map(e => `${e.tagName} ${e.type || ''} name=${e.name} ph=${e.placeholder || ''} vis=${!!e.offsetParent} txt=${(e.innerText || '').slice(0, 20)}`));
  console.log(form.join('\n'));
  const zip = page.locator('#insurance-finder-react-js input[placeholder*="ZIP" i], #insurance-finder-react-js input[name*="zip" i]').first();
  if (await zip.count()) {
    const breed = page.locator('#insurance-finder-react-js input[placeholder*="breed" i]').first();
    if (await breed.count()) { await breed.click(); await breed.fill('Labrador'); await page.waitForTimeout(1500); const opt = page.locator('#insurance-finder-react-js [role="option"], #insurance-finder-react-js li').filter({ hasText: /Labrador/ }).first(); if (await opt.count()) await opt.click(); }
    await zip.fill('10001'); await page.waitForTimeout(500);
    const btn = page.locator('#insurance-finder-react-js button').filter({ hasText: /quote|compare|search|go|get/i }).first();
    if (await btn.count()) await btn.click().catch(e => console.log('btnErr', e.message.split('\n')[0])); else await zip.press('Enter');
    await page.waitForTimeout(10000);
    console.log('after :', await order());
    await page.screenshot({ path: 'testing/swf177-recon/out/quote-after.png' });
  }
  console.log('calls:\n  ' + calls.join('\n  '));
  await b.close();
})();

const { test } = require('@playwright/test');
const fs = require('fs'); const path = require('path');
const PAGE = 'https://www.financialprofessionals.org/afp-fp-a--forum/pricing';
test('errors per arm + plain', async ({ page }) => {
  const out = {};
  for (const [name, q] of [['plain', ''], ['control', '?_vis_preview_data=eyJhIjoiMDg0ODI1ODRmOWUxYzM5MjliMjg1NDlhYzRkMWMwYTYiLCJlIjp7IjkwIjp7InYiOiIxIiwiZCI6MCwicyI6MCwidGciOjAsInQiOjAsInRkIjowLCJsIjowLCJhbGgiOjAsImlwbGUiOjAsImlobyI6MCwicGFoaSI6bnVsbCwic2FiZXIiOm51bGwsIm5ld1F1ZXJ5Qm94IjpudWxsLCJkYXRhUmVnaW9uIjpudWxsLCJtYXRjaFR5cGUiOm51bGwsImNuIjoidW5kZWZpbmVkIiwidXJsIjoiaHR0cHMlMjUzQSUyNTJGJTI1MkZ3d3cuZmluYW5jaWFscHJvZmVzc2lvbmFscy5vcmclMjUyRmFmcC1mcC1hLS1mb3J1bSUyNTJGcHJpY2luZyIsImFwcCI6ImFwcCIsInRzIjoxNzk0NDg0NDczNzkzfX19']]) {
    const errs = [];
    const h = e => errs.push(e.message.slice(0, 200) + ' @ ' + (e.stack || '').split('\n').slice(0, 2).join(' '));
    page.on('pageerror', h);
    await page.goto(PAGE + q, { waitUntil: 'load' });
    await page.waitForTimeout(6000);
    page.off('pageerror', h);
    out[name] = errs;
  }
  for (const [name, u] of [['fp', 'https://powerforms.docusign.net/db0e2785-885e-4a7f-bfe2-533772304274?env=na2&acct=1a432a83-9313-4683-9e1f-72f3f903013f&accountId=1a432a83-9313-4683-9e1f-72f3f903013fp'], ['clean', 'https://powerforms.docusign.net/db0e2785-885e-4a7f-bfe2-533772304274?env=na2&acct=1a432a83-9313-4683-9e1f-72f3f903013f&accountId=1a432a83-9313-4683-9e1f-72f3f903013f']]) {
    await page.goto(u, { waitUntil: 'load' }).catch(e => out[name + '_err'] = e.message);
    await page.waitForTimeout(8000);
    out[name] = { url: page.url(), text: (await page.evaluate(() => document.body.innerText)).slice(0, 300) };
    await page.screenshot({ path: path.join(__dirname, `docusign-${name}.png`) });
  }
  fs.writeFileSync(path.join(__dirname, 'errs.json'), JSON.stringify(out, null, 2));
});

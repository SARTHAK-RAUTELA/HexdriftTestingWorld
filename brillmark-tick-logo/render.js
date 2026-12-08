// Renders the BrillMark Tick "bt + tick" monogram to SVG + PNG.
const fs = require('fs');
const path = require('path');
const { chromium } = require(path.join(__dirname, '..', 'my-playwright-project', 'node_modules', 'playwright'));

const NAVY = '#0B1B2B', BLUE = '#2F80ED', ICE = '#EAF2FF';

// Mark geometry on a 512 canvas, shifted left 24px to optically centre.
function mark(stroke, tick) {
  return `
  <g transform="translate(-24,0)" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="64">
    <path d="M140 190 H265" stroke="${stroke}"/>
    <path d="M200 100 V330 A80 80 0 0 0 280 410 A80 80 0 0 0 360 330" stroke="${stroke}"/>
    <path d="M360 330 L428 186" stroke="${tick}"/>
  </g>`;
}

const iconLight = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="112" fill="${ICE}"/>${mark(NAVY, BLUE)}
</svg>`;

const iconDark = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="112" fill="${NAVY}"/>${mark('#FFFFFF', BLUE)}
</svg>`;

const lockup = `<svg xmlns="http://www.w3.org/2000/svg" width="1240" height="400" viewBox="0 0 1240 400">
  <rect width="1240" height="400" fill="#FFFFFF"/>
  <g transform="translate(60,60) scale(0.546875)">
    <rect width="512" height="512" rx="112" fill="${ICE}"/>${mark(NAVY, BLUE)}
  </g>
  <text x="400" y="238" font-family="Poppins, 'Segoe UI', Arial, sans-serif" font-weight="700" font-size="120" letter-spacing="-2">
    <tspan fill="${NAVY}">BrillMark</tspan><tspan fill="${BLUE}" dx="28">Tick</tspan>
  </text>
</svg>`;

const files = { 'icon-light': iconLight, 'icon-dark': iconDark, 'lockup': lockup };

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const [name, svg] of Object.entries(files)) {
    fs.writeFileSync(path.join(__dirname, `${name}.svg`), svg);
    const [w, h] = svg.match(/width="(\d+)" height="(\d+)"/).slice(1).map(Number);
    await page.setViewportSize({ width: w, height: h });
    await page.setContent(`<html><body style="margin:0;background:transparent">${svg}</body></html>`);
    await page.screenshot({ path: path.join(__dirname, `${name}.png`), omitBackground: true });
  }
  await browser.close();
  console.log('done');
})();

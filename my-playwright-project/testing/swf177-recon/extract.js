// SWF177 R2: pull each variation's deployed JS/CSS out of the saved Convert bundle.
const fs = require('fs');
const s = fs.readFileSync('out/bundle-r2.js', 'utf8');
const BS = String.fromCharCode(92);
// read a JSON string literal starting at index of the opening quote
function readStr(at) {
  let out = '', i = at + 1;
  while (i < s.length) {
    const c = s[i];
    if (c === BS) { out += c + s[i + 1]; i += 2; continue; }
    if (c === '"') break;
    out += c; i++;
  }
  try { return JSON.parse('"' + out + '"'); } catch { return out; }
}
for (const v of ['1000258160', '1000258161', '1000258162', '1000258163']) {
  const k = s.indexOf('"id":"' + v + '"');
  const end = s.indexOf('"id":"10002581', k + 20);
  const seg = [k, end > 0 ? end : k + 200000];
  const codes = [];
  for (const key of ['"js":"', '"css":"', '"custom_js":"', '"custom_css":"']) {
    let p = k;
    while ((p = s.indexOf(key, p)) > 0 && p < seg[1]) { codes.push(readStr(p + key.length - 1)); p += key.length; }
  }
  const code = codes.join('\n/*----*/\n');
  console.log(v, 'idx', k, 'segLen', seg[1] - k, 'len', code.length,
    'MO', /MutationObserver/.test(code), 'mapSpotReturn', /if\s*\(\s*map\.spot\s*\)\s*return/.test(code),
    '10,000', /10,000/.test(code), 'dates', (code.match(/20\d\d-\d\d-\d\d/g) || []).slice(0, 4).join(','));
  fs.writeFileSync('out/r2-' + v + '.txt', code);
}

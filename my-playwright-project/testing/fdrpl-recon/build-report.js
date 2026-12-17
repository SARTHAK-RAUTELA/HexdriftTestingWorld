// Build qa-knowledge-base/thumbtack/fdrpl-remove-pro-list-qa-report.html from fdrpl-results/*.json + findings.json
const fs = require('fs');
const path = require('path');
const KB = path.join(__dirname, '..', '..', 'qa-knowledge-base', 'thumbtack');
const RES = path.join(KB, 'fdrpl-results');
const OUT = path.join(KB, 'fdrpl-remove-pro-list-qa-report.html');
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const strip = s => String(s || '').replace(/\x1b\[[0-9;]*m/g, '');
const projects = [];
for (const f of fs.readdirSync(RES).filter(f => f.endsWith('.json'))) {
  const r = JSON.parse(fs.readFileSync(path.join(RES, f), 'utf8'));
  const rows = [];
  const walk = s => { (s.specs || []).forEach(sp => sp.tests.forEach(t => { const x = t.results[t.results.length - 1] || {}; rows.push({ title: sp.title, project: t.projectName, status: x.status || 'skipped', ms: x.duration, ann: (t.annotations || []).filter(a => a.type !== 'skip'), errs: (x.errors || []).map(e => strip(e.message).split('\n').filter(Boolean).slice(0, 6).join('\n')), shots: (x.attachments || []).filter(a => a.path && a.contentType === 'image/png').map(a => path.relative(KB, a.path).replace(/\\/g, '/')) }); })); (s.suites || []).forEach(walk); };
  r.suites.forEach(walk);
  if (rows.length) projects.push({ name: rows[0].project, rows });
}
const order = ['Chrome Desktop', 'Edge Desktop', 'Firefox Desktop', 'Safari Desktop', 'Mobile Chrome (Pixel 5)', 'Mobile Safari (iPhone 12)'];
projects.sort((a, b) => order.indexOf(a.name) - order.indexOf(b.name));
const tot = { p: 0, f: 0, s: 0 };
projects.forEach(p => p.rows.forEach(r => r.status === 'passed' ? tot.p++ : r.status === 'skipped' ? tot.s++ : tot.f++));
const F = JSON.parse(fs.readFileSync(path.join(__dirname, 'findings.json'), 'utf8'));
// R2 multi-URL sweep (r2-urls.js) + flash samples (r2-flash.js output, recorded 2026-12-17)
function sweepHtml() {
  const rows = ['chrome', 'webkit'].flatMap(e => { const f = path.join(__dirname, `r2-urls-${e}.json`); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : []; });
  if (!rows.length) return '';
  const pass = rows.filter(r => r.pass).length;
  const yn = v => v === undefined ? '–' : v ? '<span class=pass>✓</span>' : '<span class=fail>✗</span>';
  const cols = ['bucketed', 'listGone', 'h1Kept', 'crumbsKept', 'heroSame', 'gapOk', 'restSame', 'noOverflow', 'noErrs'];
  const tr = rows.map(r => `<tr><td>${esc(r.eng)} ${esc(r.vp)}</td><td>${esc(r.type)}</td><td>${esc(r.url)}</td><td>${r.pass ? '<span class=pass>PASS</span>' : '<span class=fail>FAIL</span>'}</td>${r.type === 'OUT' ? `<td colspan="${cols.length}">not bucketed: ${yn(r.chk.notBucketed)}</td>` : cols.map(c => `<td>${yn(r.chk[c])}</td>`).join('')}<td>${r.c && r.c.gap != null ? r.c.gap : '–'} / ${r.v && r.v.gap != null ? r.v.gap : '–'}</td>${r.shot ? `<td><a href="fdrpl-screenshots/r2/${esc(r.shot)}" target="_blank">shot</a></td>` : '<td></td>'}</tr>`).join('');
  const flash = [[3061, 3162, 101], [2541, 2625, 84], [2619, 2723, 104], [2494, 2691, 197], [2743, 2876, 133], [2590, 2746, 156]];
  return `<h2>R2 — different URLs (control vs V1)</h2><p class="meta">${pass}/${rows.length} pass. Each row loads the plain URL (control) and <code>?TT_QA=fd_remove</code> (V1) and compares them. Columns: bucketed (V1 body class), Pro List gone (heading, cards, “Get N quotes”, Top pros), H1 kept, breadcrumbs kept, hero top/height = control ±2px, gap under hero 20–120px, visible headings = control minus Pro List, no horizontal overflow, no JS errors. Gap column = control / V1 px.</p>
<div style="overflow-x:auto"><table><tr><th>Browser · width</th><th>Type</th><th>URL</th><th>Result</th><th>Bucketed</th><th>List gone</th><th>H1</th><th>Crumbs</th><th>Hero</th><th>Gap ok</th><th>Rest same</th><th>No overflow</th><th>No errors</th><th>Gap C / V</th><th>V1</th></tr>${tr}</table></div>
<h3>Pro List flash: 6 loads, Chrome 1440, /k/house-cleaning/near-me?TT_QA=fd_remove (N-01)</h3>
<table><tr><th>Run</th><th>Heading first painted (ms)</th><th>Body class added (ms)</th><th>Visible for</th></tr>${flash.map((f, i) => `<tr><td>${i + 1}</td><td>${f[0]}</td><td>${f[1]}</td><td class="fail">${f[2]}ms</td></tr>`).join('')}</table>`;
}
const sev = s => ({ High: '#c62828', Medium: '#ef6c00', Low: '#6d6d6d', Question: '#1565c0', Pass: '#2e7d32' }[s] || '#444');
let html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>FD Remove Pro List — QA report</title><meta name="viewport" content="width=device-width,initial-scale=1">
<style>body{font:14px/1.5 -apple-system,Segoe UI,Roboto,sans-serif;color:#1d1d1f;margin:0;background:#f6f7f9}.wrap{max-width:1200px;margin:0 auto;padding:32px 24px}
h1{font-size:26px;margin:0 0 4px}h2{font-size:20px;margin:36px 0 12px;border-bottom:1px solid #ddd;padding-bottom:6px}h3{font-size:16px;margin:18px 0 8px}
.meta{color:#555}.card{background:#fff;border:1px solid #e3e5e8;border-radius:10px;padding:16px 18px;margin:12px 0}.kpis{display:flex;gap:12px;flex-wrap:wrap}
.kpi{background:#fff;border:1px solid #e3e5e8;border-radius:10px;padding:12px 18px;min-width:120px}.kpi b{display:block;font-size:24px}
.tag{display:inline-block;color:#fff;border-radius:4px;padding:1px 8px;font-size:12px;font-weight:600;margin-right:6px}
table{border-collapse:collapse;width:100%;background:#fff}td,th{border:1px solid #e3e5e8;padding:6px 8px;text-align:left;vertical-align:top}th{background:#f0f2f5}
.pass{color:#2e7d32;font-weight:600}.fail{color:#c62828;font-weight:600}.skip{color:#888}
pre{white-space:pre-wrap;background:#fafafa;border:1px solid #eee;padding:8px;font-size:12px;margin:6px 0;max-height:260px;overflow:auto}
.shots{display:flex;gap:10px;flex-wrap:wrap}.shots img{max-width:360px;max-height:420px;border:1px solid #ddd;border-radius:6px}
.pair{display:grid;grid-template-columns:1fr 1fr;gap:12px}.pair img{width:100%;border:1px solid #ddd;border-radius:6px}details summary{cursor:pointer;font-weight:600}code{background:#eef0f3;padding:1px 4px;border-radius:3px}</style></head><body><div class="wrap">
<h1>Thumbtack — FD Remove Pro List · QA report (${esc(F.round || 'R1')})</h1>
<div class="meta">${F.meta}</div>
<h2>Verdict</h2><div class="card">${F.verdict}</div>
<div class="kpis"><div class="kpi"><b>${tot.p + tot.f}</b>tests run</div><div class="kpi"><b class="pass">${tot.p}</b>passed</div><div class="kpi"><b class="fail">${tot.f}</b>failed</div><div class="kpi"><b>${projects.length}</b>browsers/devices</div></div>
<h3>Per browser</h3><table><tr><th>Project</th><th>Passed</th><th>Failed</th><th>Skipped</th></tr>
${projects.map(p => { const c = fn => p.rows.filter(r => fn(r.status)).length; return `<tr><td>${esc(p.name)}</td><td class="pass">${c(s => s === 'passed')}</td><td class="fail">${c(s => s !== 'passed' && s !== 'skipped')}</td><td class="skip">${c(s => s === 'skipped')}</td></tr>`; }).join('')}</table>
<h2>Findings</h2>${F.items.map(f => `<div class="card"><span class="tag" style="background:${sev(f.sev)}">${esc(f.sev)}</span><b>${esc(f.id)} — ${esc(f.title)}</b><p>${f.body}</p>${f.fix ? `<p><b>Suggested fix:</b> ${f.fix}</p>` : ''}
${f.shots ? `<div class="pair">${f.shots.map(s => `<figure style="margin:0"><a href="${esc(s[0])}" target="_blank"><img src="${esc(s[0])}" loading="lazy"></a><figcaption>${esc(s[1])}</figcaption></figure>`).join('')}</div>` : ''}</div>`).join('')}
${sweepHtml()}
<h2>Code review (team checklist)</h2><table><tr><th>#</th><th>Rule</th><th>Result</th></tr>${F.review.map(r => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td>${r[2]}</td></tr>`).join('')}</table>
<h2>Requirement coverage</h2><table><tr><th>Requirement (ticket)</th><th>Result</th></tr>${F.coverage.map(r => `<tr><td>${esc(r[0])}</td><td>${r[1]}</td></tr>`).join('')}</table>
<h2>All tests — details, evidence, screenshots</h2>`;
for (const p of projects) {
  html += `<h3>${esc(p.name)}</h3>`;
  for (const r of p.rows) {
    const cls = r.status === 'passed' ? 'pass' : r.status === 'skipped' ? 'skip' : 'fail';
    const ann = [...new Map(r.ann.map(a => [a.type + a.description, a])).values()];
    html += `<details class="card"><summary><span class="${cls}">${r.status.toUpperCase()}</span> — ${esc(r.title)} <span class="meta">(${Math.round((r.ms || 0) / 1000)}s)</span></summary>
${ann.map(a => `<pre><b>${esc(a.type)}</b>: ${esc(a.description)}</pre>`).join('')}${r.errs.map(e => `<pre style="border-color:#f3c0c0;background:#fff6f6">${esc(e)}</pre>`).join('')}
${r.shots.length ? `<div class="shots">${r.shots.map(s => `<a href="${esc(s)}" target="_blank"><img src="${esc(s)}" loading="lazy" title="${esc(s)}"></a>`).join('')}</div>` : ''}</details>`;
  }
}
html += `<h2>How to re-run</h2><pre>cd my-playwright-project\nnode testing/fdrpl-recon/r2-urls.js chrome   # multi-URL sweep (also: webkit)\nnode testing/fdrpl-recon/r2-flash.js 6       # flash sampler\nFDRPL_OUT=chrome-r2 npx playwright test -c fdrpl.config.js --project="Chrome Desktop"   # one project at a time\nnode testing/fdrpl-recon/build-report.js</pre></div></body></html>`;
fs.writeFileSync(OUT, html);
console.log('wrote', OUT, tot);

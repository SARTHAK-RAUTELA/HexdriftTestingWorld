// Summarize a Playwright JSON result: one line per test + its distinct failed assertion labels.
const f = process.argv[2]; const j = require(require('path').resolve(f));
const walk = s => [...(s.specs || []).flatMap(sp => sp.tests.map(t => ({ title: sp.title, r: t.results[0] }))), ...(s.suites || []).flatMap(walk)];
for (const t of j.suites.flatMap(walk)) {
  const labels = [...new Set((t.r.errors || []).map(e => (e.message || '').replace(/\x1b\[[0-9;]*m/g, '')).map(m => {
    const l = m.split('\n'); const lab = (l[0].match(/Error: (.*)/) || [])[1] || l[0];
    const rec = (l.find(x => /Received/.test(x)) || '').replace(/\s+/g, ' ').slice(0, 90);
    return `${lab.slice(0, 70)} [${rec.trim()}]`;
  }))];
  console.log(`${t.r.status === 'passed' ? 'PASS' : 'FAIL'} ${t.title.replace(/ — order.*/, '').replace(/ — Show More.*/, ' ShowMore')}${labels.length ? ' :: ' + labels.slice(0, 8).join(' ; ') : ''}`);
}

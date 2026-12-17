// Extracts the full CRO AI in-app User guide (https://cro-ai-bm.web.app/#/help) from the
// app's public JS bundle. The guide pages are the original docs/guide/*.md files, which the
// bundle carries as template literals, so this gives the exact source text of every page
// (including collapsed sections) with no sign-in needed.
//
// Run from my-playwright-project/:  node testing/cro-ai-web-qa/extract-help-guide.js
// Output: qa-knowledge-base/cro-ai/cro-ai-help-guide.md
const fs = require('fs');
const path = require('path');

const ORIGIN = 'https://cro-ai-bm.web.app';
const OUT = path.join(__dirname, '..', '..', 'qa-knowledge-base', 'cro-ai', 'cro-ai-help-guide.md');

async function get(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.text();
}

// Breadth-first walk over /_nuxt/*.js chunks until one holds the guide map.
async function findGuideBundle() {
  const html = await get(ORIGIN + '/');
  const queue = [...new Set([...html.matchAll(/\/_nuxt\/[\w.-]+\.js/g)].map((m) => m[0]))];
  const seen = new Set(queue);
  while (queue.length) {
    const p = queue.shift();
    let src;
    try { src = await get(ORIGIN + p); } catch { continue; } // regex can match non-chunk names
    if (src.includes('docs/guide/qa-checklist.md')) return { path: p, src };
    for (const m of src.matchAll(/["'`(/]\.?\/?([\w-]{6,}\.js)["'`)]/g)) {
      const next = '/_nuxt/' + m[1];
      if (!seen.has(next)) { seen.add(next); queue.push(next); }
    }
  }
  throw new Error('No bundle containing docs/guide found');
}

// Reads the template literal that starts at the backtick at `start`; decodes escapes without eval.
function readTemplate(src, start) {
  let out = '';
  for (let i = start + 1; i < src.length; i++) {
    const c = src[i];
    if (c === '`') return out;
    if (c === '$' && src[i + 1] === '{') throw new Error('template has an interpolation at ' + i);
    if (c === '\\') {
      const n = src[++i];
      const map = { n: '\n', t: '\t', r: '\r', b: '\b', f: '\f', v: '\v', 0: '\0' };
      if (n in map) out += map[n];
      else if (n === 'u') {
        if (src[i + 1] === '{') { const e = src.indexOf('}', i); out += String.fromCodePoint(parseInt(src.slice(i + 2, e), 16)); i = e; }
        else { out += String.fromCharCode(parseInt(src.slice(i + 1, i + 5), 16)); i += 4; }
      } else if (n === 'x') { out += String.fromCharCode(parseInt(src.slice(i + 1, i + 3), 16)); i += 2; }
      else if (n === '\n') { /* line continuation */ }
      else out += n; // \` \\ \$ and anything else
      continue;
    }
    out += c;
  }
  throw new Error('unterminated template at ' + start);
}

function frontmatter(md) {
  const m = md.match(/^---\n([\s\S]*?)\n---\n/);
  const meta = {};
  if (m) for (const line of m[1].split('\n')) { const i = line.indexOf(':'); if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim(); }
  return { meta, body: m ? md.slice(m[0].length) : md };
}

(async () => {
  const { path: bundlePath, src } = await findGuideBundle();
  const mapMatch = src.match(/\{("\.\.\/\.\.\/\.\.\/docs\/guide\/[^"]+\.md":[\w$]+,?)+\}/);
  if (!mapMatch) throw new Error('guide map not found in ' + bundlePath);
  const entries = [...mapMatch[0].matchAll(/"[./]*docs\/guide\/([^"]+)\.md":([\w$]+)/g)].map((m) => ({ file: m[1], v: m[2] }));

  const pages = entries.map(({ file, v }) => {
    const esc = v.replace(/\$/g, '\\$');
    const def = new RegExp('(?:^|[^\\w$.])' + esc + '\\s*=\\s*`').exec(src);
    if (!def) throw new Error(`definition of ${v} (${file}.md) not found`);
    const raw = readTemplate(src, def.index + def[0].length - 1);
    const { meta, body } = frontmatter(raw);
    const slug = file === 'README' ? '' : file;
    return { file: file + '.md', slug, href: '#/help' + (slug ? '/' + slug : ''), title: meta.title || file, group: meta.group || '', order: +meta.order || 999, raw, body };
  });
  pages.sort((a, b) => a.order - b.order);

  const totalChars = pages.reduce((a, p) => a + p.body.length, 0);
  const stamp = new Date().toISOString().slice(0, 10);
  let md = `# CRO AI — User guide (complete copy of the in-app Help)\n\n`;
  md += `- **Source:** ${ORIGIN}/#/help\n- **Captured:** ${stamp} from the app bundle \`${bundlePath}\` (original \`docs/guide/*.md\` source, verbatim)\n`;
  md += `- **Pages:** ${pages.length} · **Text:** ${totalChars.toLocaleString()} characters\n`;
  md += `- **Regenerate:** \`node testing/cro-ai-web-qa/extract-help-guide.js\` from \`my-playwright-project/\`\n\n`;
  md += `Links inside pages keep their original form (\`other-page.md\`); in the app each one opens \`#/help/<page-name>\`. Each page's front matter (title / group / order) is shown under its heading.\n\n`;
  md += `## Contents\n\n`;
  let group = null;
  for (const p of pages) {
    if (p.group !== group) { group = p.group; md += `\n**${group || 'Other'}**\n\n`; }
    md += `- [${p.title}](#guide-${p.slug || 'readme'}) — \`${p.href}\` · ${p.file}\n`;
  }
  for (const p of pages) {
    // Demote page headings one level so each page sits under its own H1 divider.
    let inFence = false;
    const body = p.body.split('\n').map((l) => {
      if (/^\s*(```|~~~)/.test(l)) inFence = !inFence;
      return !inFence && /^#{1,5} /.test(l) ? '#' + l : l;
    }).join('\n').trim();
    md += `\n\n---\n\n<a id="guide-${p.slug || 'readme'}"></a>\n\n# ${p.title}\n\n`;
    md += `> Page: \`${p.href}\` · File: \`docs/guide/${p.file}\` · Group: ${p.group} · Order: ${p.order}\n\n${body}\n`;
  }
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, md, 'utf8');
  console.log(`bundle ${bundlePath}`);
  for (const p of pages) console.log(`${String(p.order).padStart(3)} ${p.file.padEnd(26)} ${String(p.body.length).padStart(7)}  ${p.group} / ${p.title}`);
  console.log(`Wrote ${OUT} (${md.length.toLocaleString()} chars, ${pages.length} pages)`);
})().catch((e) => { console.error(e); process.exit(1); });

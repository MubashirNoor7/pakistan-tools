// Build-time pre-rendering for SEO (no new dependency).
// After `vite build`, writes one static HTML file per route into dist/, e.g.
// dist/tools/loan-emi-calculator/index.html, so Google and AI crawlers get the real
// title, description, canonical, H1, text and FAQ in the raw HTML (no JavaScript needed).
// React still loads and replaces the fallback text, so the visitor sees the normal app.
// Titles are read from the TOOLS list in src/App.jsx; everything else from src/seo-data.js.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function readTitles(appSrc) {
  const out = {};
  const re = /\{ id: '([a-z0-9]+)', title: (?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)")(?:, display: (?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)"))?/g;
  let m;
  while ((m = re.exec(appSrc))) {
    const title = m[2] !== undefined ? m[2].replace(/\\'/g, "'") : m[3].replace(/\\"/g, '"');
    const display = m[4] !== undefined ? m[4].replace(/\\'/g, "'") : (m[5] !== undefined ? m[5].replace(/\\"/g, '"') : null);
    out[m[1]] = { title, display: display || title };
  }
  return out;
}

function page(tpl, { title, desc, url, h1, body, jsonld }) {
  let h = tpl;
  h = h.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
  h = h.replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(desc)}$2`);
  h = h.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`);
  h = h.replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(title)}$2`);
  h = h.replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(desc)}$2`);
  h = h.replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`);
  h = h.replace('</head>', () => `<meta name="twitter:title" content="${esc(title)}" /><meta name="twitter:description" content="${esc(desc)}" /></head>`);
  if (jsonld) h = h.replace('</head>', `<script id="kalkio-faq-jsonld" type="application/ld+json">${JSON.stringify(jsonld)}</script>\n</head>`);
  h = h.replace('<div id="root"></div>', `<div id="root"><main style="font-family:system-ui,sans-serif;line-height:1.6;max-width:800px;margin:0 auto;padding:20px;overflow-wrap:anywhere"><h1>${esc(h1)}</h1>${body}</main></div>`);
  return h;
}

export async function prerender(root, dist) {
  const seo = await import(pathToFileURL(path.join(root, 'src/seo-data.js')).href);
  const { SEO_BY_ID, BASE_URL, HOME_TITLE, HOME_DESC, seoTitle, toolUrl, pageUrl } = seo;
  const { CONTENT_BY_ID, CONTENT_UPDATED } = await import(pathToFileURL(path.join(root, 'src/content.js')).href);
  const { CONTENT_MORE } = await import(pathToFileURL(path.join(root, 'src/content-more.js')).href);
  const ALL_GUIDES = { ...CONTENT_BY_ID, ...CONTENT_MORE };
  // Guide paragraphs can link to other tools with [[id|label]] tokens.
  const linkify = (x) => {
    const parts = x.split(/\[\[([a-z0-9]+)\|([^\]]+)\]\]/);
    let out = '';
    for (let i = 0; i < parts.length; i++) {
      if (i % 3 === 0) out += esc(parts[i]);
      else if (i % 3 === 1) { const s = SEO_BY_ID[parts[i]]; out += s ? `<a href="/tools/${s.slug}/">${esc(parts[i + 1])}</a>` : esc(parts[i + 1]); }
    }
    return out;
  };
  const guide = (id) => (ALL_GUIDES[id] || []).map((s) => `<h2>${esc(s.h)}</h2>` + s.p.map((x) => `<p>${linkify(x)}</p>`).join('') + (s.table ? `<div style="overflow-x:auto"><table><tr>${s.table.head.map((c) => `<th>${esc(c)}</th>`).join('')}</tr>${s.table.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table></div>` : '')).join('');
  // Default calculator result, rendered as plain text in the static HTML so
  // crawlers see the result without JavaScript. Figures are verified from the
  // same slabs the calculator uses: Rs 150,000/mo is Rs 1,800,000 a year,
  // tax Rs 72,000 a year (Rs 6,000 a month), take-home Rs 144,000 a month,
  // effective rate 4%, Slab 3 at 11%.
  const rates = JSON.parse(fs.readFileSync(path.join(root, 'public/rates.json'), 'utf8'));
  // Vercel copies public assets before closeBundle. Never backdate an editorial change.
  const sitemapPath = path.join(dist,'sitemap.xml');
  const rateDates = new Map(
    ['gold','zakat','fuel','fuelavg','petrolprice'].map(id => [
      toolUrl(SEO_BY_ID[id].slug), ['gold','zakat'].includes(id) ? rates.goldUpdated : rates.fuelUpdated
    ])
  );
  const sitemap = fs.readFileSync(path.join(root,'public/sitemap.xml'),'utf8');
  const today = new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Karachi'}).format(new Date());
  fs.writeFileSync(sitemapPath,sitemap.replace(/(<loc>([^<]+)<\/loc>\s*<lastmod>)([0-9-]+)/g, (_,prefix,url,previous) => {
    const next = rateDates.get(url);
    return prefix + (next && next > previous && next <= today && /^\d{4}-\d{2}-\d{2}$/.test(next) ? next : previous);
  }));
  const money = n => Number(n).toLocaleString('en-US', {maximumFractionDigits: 2});
  const goldRows = [24,22,21,18].map(k => {
    const price = rates.goldTola * (k / 24);
    return `<tr><th scope="row">${k}K</th><td>${money(price)}</td><td>${money(price * 10 / 11.664)}</td><td>${money(price / 11.664)}</td></tr>`;
  }).join('');
  const DEFAULT_RESULT = {
    petrolprice: `<p>Petrol Rs ${esc(rates.petrol)} per litre · Diesel Rs ${esc(rates.diesel)} per litre. Rate date: ${esc(rates.fuelUpdated)}. ${esc(rates.fuelSource)}</p><h2>What will a fill-up cost?</h2><p>20 litres of petrol: Rs ${money(20 * rates.petrol)}. 20 litres of diesel: Rs ${money(20 * rates.diesel)}.</p>`,
    gold: `<p>24K gold Rs ${esc(rates.goldTola)} per tola. Rate date: ${esc(rates.goldUpdated)}. ${esc(rates.goldSource)}</p><table><caption>Gold prices in rupees</caption><thead><tr><th>Karat</th><th>1 tola</th><th>10 g</th><th>1 g</th></tr></thead><tbody>${goldRows}</tbody></table>`,
    salarytax: '<h2>Calculator result: Rs 150,000 a month</h2><p>Monthly salary Rs 150,000: monthly tax Rs 6,000, monthly take-home Rs 144,000, yearly tax Rs 72,000. Effective rate 4%. Slab 3: Rs 1,200,001-2,200,000 at 11%.</p>',
  };
  const tpl = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
  const titles = readTitles(fs.readFileSync(path.join(root, 'src/App.jsx'), 'utf8'));
  const write = (rel, html) => { const f = path.join(dist, rel, 'index.html'); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); };
  const { TOOL_CONTEXT } = await import(pathToFileURL(path.join(root, 'src/tool-context.js')).href);
  const linksFor = id => '<h2>' + (id ? 'Related tools' : 'All tools') + '</h2><ul>' +
    (id ? TOOL_CONTEXT[id].related : Object.keys(SEO_BY_ID)).map(i =>
      `<li><a href="/tools/${SEO_BY_ID[i].slug}/">${esc(titles[i].display)}</a></li>`).join('') +
    '</ul>' + (id ? '<p><a href="/">All Kalkio tools</a></p>' : '');
  const allLinks = linksFor(null);
  let n = 0;
  for (const [id, s] of Object.entries(SEO_BY_ID)) {
    const t = titles[id];
    if (!t?.title || !TOOL_CONTEXT[id]?.tip) throw new Error('Missing tool metadata: ' + id);
    const faqs = s.faqs || [];
    const body = `<nav><a href="/">Kalkio</a> / ${esc(t.title)}</nav><p>${esc(s.desc)}</p>` + (DEFAULT_RESULT[id] || '') + `<details><summary>How to use this tool</summary><aside><strong>Practical tip</strong><p>${esc(TOOL_CONTEXT[id].tip)}</p></aside><p>Guide updated ${['gold','petrolprice','age','htmltovideo'].includes(id) ? '13 Dec 2026' : esc(CONTENT_UPDATED)}.</p>` + guide(id) + '</details>' + (faqs.length ? '<details><summary>Common questions</summary>' + faqs.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('') + '</details>' : '') + linksFor(id);
    const jsonld = faqs.length ? { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) } : null;
    write(`tools/${s.slug}`, page(tpl, { title: seoTitle(t.title), desc: s.desc, url: toolUrl(s.slug), h1: t.display.split(' | ')[0], body, jsonld }));
    n++;
  }
  const statics = [
    ['about', 'About | Kalkio', 'About Kalkio', 'About Kalkio: 64 free calculators and converters that run in your browser. No sign-up, no accounts.', `<p>About Kalkio: 64 free calculators and converters that run in your browser. No sign-up, no accounts.</p><h2>Why Kalkio</h2><p><b>Free, forever.</b> All 64 tools are free - no trial, no paywall, no hidden charge.</p><p><b>No sign-up.</b> No account, no email, nothing to remember - open a tool and use it.</p><p><b>Private by design.</b> Calculations and file conversions run in your browser. Check the date and source of saved prices and report errors on the feedback page.</p><p><b>Fast and simple.</b> Type your numbers and the answer appears straight away - no waiting, no clutter.</p><p><b>For everyone, everywhere.</b> Everyday tools for anyone, plus Pakistan-specific tools like Marla, salary tax and PTA tax.</p><p><a href="/">All Kalkio tools</a></p>`],
    ['contact', 'Contact | Kalkio', 'Contact Kalkio', 'Contact Kalkio by email. Tools run in your browser and no sign-up is needed.', '<p>Include the tool link, a sample input and the expected result. Email <a href="mailto:sammykhanmalng@gmail.com">sammykhanmalng@gmail.com</a> or <a href="/feedback/">report an issue</a>.</p>'],
    ['privacy', 'Privacy Policy | Kalkio', 'Privacy Policy', 'Kalkio privacy: tools run in your browser, file converters do not upload your files to a server, and no account is needed.', '<p>Saved tool choices stay in this browser. File conversions run locally. Kalkio uses Google Analytics to measure visits. IP lookup uses an external service and feedback is sent by email.</p>'],
    ['feedback', 'Feedback | Kalkio', 'Give feedback', 'Tell Kalkio your idea, report a problem with a tool, or suggest a new calculator. Every message goes to the Kalkio team by email.', '<p>Include an example and the result you expected. Leave out sensitive information. Email <a href="mailto:sammykhanmalng@gmail.com">sammykhanmalng@gmail.com</a>.</p>'],
  ];
  for (const [p, title, h1, desc, body] of statics) { write(p, page(tpl, { title, desc, url: pageUrl(`/${p}/`), h1, body: body || `<p>${esc(desc)}</p><p><a href="/">All Kalkio tools</a></p>` })); n++; }
  // Home page: intro + FAQ + all 64 tool links in the raw HTML, so crawlers see it
  // without JavaScript (same words as the live home page in src/App.jsx).
  const homeFaqs = [['Are the tools free?', 'Yes. All 64 tools are free and no sign-up is needed.'], ['Does my data leave my device?', 'Calculator inputs and file conversions stay in your browser. Online features such as IP lookup, analytics and feedback use network requests.'], ['Are tax results official?', 'No. Tax, bill and fuel results are estimates. Confirm official rates before a financial decision.']];
  const homeBody = `<p>${esc(HOME_DESC)}</p><h2>Common questions</h2>` + homeFaqs.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('') + allLinks + `<p><a href="/about/">About</a> · <a href="/contact/">Contact</a> · <a href="/privacy/">Privacy Policy</a> · <a href="/feedback/">Feedback</a> · <a href="mailto:sammykhanmalng@gmail.com">sammykhanmalng@gmail.com</a> · <a href="https://techdealsgo.com/">TechDealsGo</a> · <a href="https://freeforall-offers.vercel.app/">FreeForAll</a></p>`;
  const homeJsonld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: homeFaqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  write('', page(tpl, { title: HOME_TITLE, desc: HOME_DESC, url: pageUrl('/'), h1: '64 free calculators and converters', body: homeBody, jsonld: homeJsonld }));
  n++;
  return n;
}

export default function prerenderPlugin() {
  let root = process.cwd(); let outDir = 'dist';
  return {
    name: 'kalkio-prerender',
    apply: 'build',
    configResolved(c) { root = c.root; outDir = path.resolve(c.root, c.build.outDir); },
    async closeBundle() { const n = await prerender(root, outDir); console.log(`kalkio-prerender: wrote ${n} static pages`); },
  };
}
